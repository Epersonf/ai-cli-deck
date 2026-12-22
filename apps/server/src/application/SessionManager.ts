import type { SessionManagerDeps, CreateOptions } from './SessionManagerDeps.js';
export type { SessionManagerDeps, CreateOptions } from './SessionManagerDeps.js';
import { CHAT_META, type CreateSessionBody, type Session } from '@deck/shared';
import { LimitProbe } from './LimitProbe.js';
import { existingDir } from './cwd.js';
import { newSession } from './newSession.js';
import { RuntimeFactory } from './RuntimeFactory.js';
import { SessionChats } from './SessionChats.js';
import { SessionEdits } from './SessionEdits.js';
import { SessionRegistry, type Runtime } from './SessionRegistry.js';
import { withMeta } from './sessionMeta.js';
import { recoverDirectory } from './recoverDirectory.js';

/** The sessions: each one a conversation with an agent, started on its first message. */
export class SessionManager extends SessionChats {
  private readonly edits: SessionEdits;
  private readonly runtimes: RuntimeFactory;
  private readonly probe: LimitProbe;

  constructor(private readonly deps: SessionManagerDeps) {
    const reg = new SessionRegistry(deps.store, deps.bus);
    super(reg);
    this.edits = new SessionEdits(reg, deps.system);
    this.probe = new LimitProbe(deps.providers, deps.limits);
    this.runtimes = new RuntimeFactory({
      ...deps,
      reg,
      ...(deps.memoryContext ? { memoryContext: deps.memoryContext } : {}),
      remember: (id, patch) => void this.edits.remember(id, patch),
    });
    // The default model and the list of models are the same in every chat of that provider.
    const modelsMoved = (provider: string, defaultChanged: boolean): void => {
      for (const { session, chat } of reg.runtimes.values())
        if (session.provider === provider) chat.modelsChanged(defaultChanged);
    };
    deps.models.onDefaultChange((provider) => modelsMoved(provider, true));
    deps.catalog.onChange((provider) => modelsMoved(provider, false));
    // An account's limit is the same in every chat of that profile: tell them all when it moves.
    deps.limits.onChange((account) => {
      for (const { session, chat } of reg.runtimes.values()) {
        if (session.provider === account) chat.pushUsage();
      }
    });
  }

  /** Asks the chat's account for its usage windows now, so they show before its first answer. */
  readonly refreshLimits = (id: string): Promise<void> =>
    this.probe.refresh(this.reg.require(id).session.provider);

  /** Reads one profile's cached account usage and chat-level usage, optionally refreshing it. */
  readonly profileUsage = async (profileId: string, refresh = false) => {
    const provider = this.deps.providers.get(profileId);
    if (!provider) throw new Error(`Profile ${profileId} was not found`);
    if (refresh) await this.probe.refresh(profileId);
    const chats = this.reg.list().filter((session) => session.provider === profileId);
    return {
      profileId,
      profile: provider.label,
      limits: this.deps.limits.get(profileId),
      credits: this.deps.limits.credits(profileId),
      chats: chats.map(({ id, name, status }) => ({ id, title: name ?? 'New chat', status, usage: this.usage(id) })),
    };
  };

  readonly list = (): Session[] => this.reg.list();
  readonly get = (id: string): Session | undefined => this.reg.get(id);

  async create(body: CreateSessionBody, options: CreateOptions = {}): Promise<Session> {
    const { system, ports } = this.deps;
    const parentId = body.parentId ? this.reg.rootOf(body.parentId) : null;
    const cwd = await existingDir(system, body.cwd, false);
    const session = newSession({ ...body, parentId }, cwd, await ports.allocate(), {
      id: system.newId(),
      now: system.now(),
    });
    session.meta = options.meta ?? {};
    if (options.treeParentId) session.treeParentId = this.reg.require(options.treeParentId).session.id;
    const chatId = options.chatId ?? body.chatId;
    if (chatId) session.meta = withMeta(session.meta, CHAT_META.chat, chatId);
    if (chatId && options.fork) session.meta = withMeta(session.meta, CHAT_META.fork, 'true');
    try {
      if (options.briefingFrom)
        this.deps.launcher.inherit(this.reg.require(options.briefingFrom).session, session);
      const from = { chatId: chatId ?? null, fork: options.fork ?? false };
      this.reg.runtimes.set(session.id, { session, chat: this.runtimes.make(session, from) });
    } catch (error) {
      this.deps.launcher.forget(session.id);
      ports.release(session.port);
      throw error;
    }
    await this.reg.persist();
    this.deps.bus.publish({ kind: 'session', session });
    return this.get(session.id) ?? session;
  }

  /** After a server restart: every saved session is back, idle, with its conversation on disk. */
  async restore(onResumed: (id: string) => void = () => undefined): Promise<void> {
    let recovered = false;
    for (const saved of await this.deps.store.load()) {
      this.deps.ports.reserve(saved.port);
      const cwd = await recoverDirectory(saved.cwd, this.deps.system);
      recovered ||= cwd !== saved.cwd;
      const session: Session = { ...saved, cwd, status: 'idle' };
      const from = {
        chatId: session.meta[CHAT_META.chat] ?? null,
        fork: session.meta[CHAT_META.fork] === 'true',
      };
      this.reg.runtimes.set(session.id, { session, chat: this.runtimes.make(session, from) });
    }
    if (recovered) await this.reg.persist();
    await Promise.all(
      [...this.reg.runtimes.values()]
        .filter((r) => r.session.meta[CHAT_META.retry])
        .map((r) => r.chat.restoreRetry()),
    );
    for (const r of this.reg.runtimes.values()) {
      void r.chat.resumeCut().then((resumed) => { if (resumed) onResumed(r.session.id); }).catch(() => undefined);
    }
  }

  async remove(id: string): Promise<void> {
    const runtime = this.reg.require(id);
    for (const child of this.reg.childrenOf(id)) await this.remove(child.id);
    for (const kid of this.reg.list().filter((s) => s.treeParentId === id))
      this.reg.update(kid.id, { treeParentId: null });
    runtime.chat.close();
    await this.deps.log.remove(id);
    this.deps.launcher.forget(id);
    this.deps.usageHistoryStore?.remove(id);
    this.deps.queueStore?.remove(id);
    this.deps.ports.release(runtime.session.port);
    this.reg.runtimes.delete(id);
    this.deps.bus.publish({ kind: 'removed', sessionId: id });
    await this.reg.persist();
  }

  /** Children that stay active when their parent is archived because they are still working. */
  workingChildren(id: string): string[] {
    return this.reg.childrenOf(id).filter((child) => child.status === 'working').map((child) => child.id);
  }

  async archive(id: string, archived: boolean): Promise<Session> {
    const archivedAt = archived ? new Date().toISOString() : null;
    // Archiving a parent never takes a child that is still working out of sight; restoring brings all back.
    for (const child of this.reg.childrenOf(id)) {
      if (archived && child.status === 'working') continue;
      this.reg.update(child.id, { archivedAt });
    }
    this.reg.update(id, { archivedAt });
    await this.reg.persist();
    const session = this.get(id);
    if (!session) throw new Error(`Session ${id} disappeared while archiving`);
    return session;
  }

  async switchProvider(id: string, provider: string): Promise<void> {
    const runtime: Runtime = this.reg.require(id);
    runtime.chat.close();
    this.deps.launcher.forget(id);
    this.deps.usageHistoryStore?.remove(id);
    this.reg.update(id, {
      provider,
      meta: withMeta(
        withMeta(withMeta(runtime.session.meta, CHAT_META.chat, ''), CHAT_META.fork, ''),
        CHAT_META.retry,
        '',
      ),
    });
    const session = this.reg.require(id).session;
    const chat = this.runtimes.make(session, { chatId: null, fork: false });
    await chat.seed(runtime.chat.recent());
    this.reg.runtimes.set(id, { session, chat });
    await this.reg.persist();
  }

  readonly setTreeParent = (id: string, treeParentId: string | null) =>
    this.edits.setTreeParent(id, treeParentId);
  readonly setMeta = (id: string, key: string, value: string) => this.edits.setMeta(id, key, value);
  readonly rename = (id: string, name: string | null) => this.edits.rename(id, name);
  readonly setCwd = (id: string, path: string) => this.edits.setCwd(id, path);
  readonly applyWorktree = (id: string, path: string, branch: string) =>
    this.edits.applyWorktree(id, path, branch);
}
