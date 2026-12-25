import { AutoCompactTrigger } from './AutoCompactTrigger.js';
import type { ChatConfig, ChatEvent, ChatMessageOrigin, ChatUsage, ImageInput } from '@deck/shared';
import type { AgentConfig, PermissionAnswer } from '../domain/agent.js';
import { invalid } from '../domain/errors.js';
import type { ChatSnapshot } from './ChatSnapshot.js';
import type { RuntimeDeps } from './RuntimeDeps.js';
export type { RuntimeDeps } from './RuntimeDeps.js';
import { runtimeWiring } from './runtimeWiring.js';
import type { ChatRetry } from './ChatRetry.js';
import type { ChatCompaction } from './ChatCompaction.js';
import { ChatBook } from './ChatBook.js';
import { ChatEdits } from './ChatEdits.js';
import { ChatSettings } from './ChatSettings.js';
import type { ChatTuning } from './ChatTuning.js';
import { MessageQueue } from './MessageQueue.js';
import type { TurnRunner } from './TurnRunner.js';
import { ChatSender } from './ChatSender.js';
/** One session's conversation: its steps, the answer being written, and the agent run behind it. */
export class ChatRuntime {
  private readonly book: ChatBook;
  private readonly settings: ChatSettings;
  private readonly edits: ChatEdits;
  private readonly tuning: ChatTuning;
  private readonly runner: TurnRunner;
  private busyNow = false;
  private closing = false;
  private readonly autoCompact = new AutoCompactTrigger();
  private readonly compaction: ChatCompaction;
  private readonly retry: ChatRetry;
  private readonly sender: ChatSender;
  readonly queue: MessageQueue;

  constructor(private readonly deps: RuntimeDeps) {
    this.book = new ChatBook(deps.id, deps.log, deps.bus, (text) => deps.luaPlugins?.response(text) ?? text, deps.now);
    const self = this;
    this.queue = new MessageQueue(deps.id, deps.bus, deps.uuid, {
      get isBusy() { return self.isBusy; },
      send: (text, images, prompt, origin) => self.send(text, images, prompt, origin ? { sessionId: origin.sessionId, name: origin.name, calledAt: origin.at } : undefined),
      steerWhileBusy: (text, images) => self.steerWhileBusy(text, images),
      interrupt: () => self.interrupt(),
    }, deps.queueStore ?? null);
    this.settings = new ChatSettings(deps.initial, deps.info);
    this.edits = new ChatEdits(deps, this.book, this.settings);
    ({
      runner: this.runner,
      tuning: this.tuning,
      compaction: this.compaction,
      retry: this.retry,
    } = runtimeWiring(deps, this.book, this.settings, {
      config: () => this.config(),
      isBusy: () => this.busyNow,
      setBusy: (busy, force) => this.setBusy(busy, force),
      submitCompact: () => this.sender.submit('/compact', [], '/compact'),
      pushUsage: () => this.pushUsage(),
    }));
    this.sender = new ChatSender({
      id: deps.id,
      book: this.book,
      run: this.runner,
      uuid: deps.uuid,
      now: deps.now,
      ...(deps.memoryContext ? { memoryContext: deps.memoryContext } : {}),
      ...(deps.luaPlugins ? { luaPlugins: deps.luaPlugins } : {}),
    });
  }

  readonly ready = (): Promise<void> => this.book.ready();
  readonly lastAnswer = (): string => this.book.lastAnswer();
  readonly recent = (): readonly ChatEvent[] => this.book.all();
  readonly usage = (): ChatUsage => this.deps.meter.current();
  readonly config = (): ChatConfig => ({
    ...this.settings.view(),
    ...this.compaction.view(),
    retry: this.retry.view(),
  });
  readonly capabilities = () => this.compaction.capabilities();
  /** After a restart: carries on a turn it cut short or tasks it stopped, so the user does not have to type "continue". */
  async resumeCut(): Promise<boolean> {
    await this.ready();
    const text = this.book.takeCut();
    if (text === null) return false;
    this.sender.submit(text, [], text);
    return true;
  }
  readonly restoreRetry = (): Promise<void> => this.retry.restore();
  readonly chooseRetry = (id: string, action: 'wait' | 'now' | 'cancel'): Promise<void> =>
    this.retry.choose(id, action);
  readonly compact = (): Promise<void> => this.compaction.compact();

  get isBusy(): boolean {
    return this.busyNow;
  }

  /** Gives the active provider a chance to accept input without waiting for this turn to end. */
  async steerWhileBusy(text: string, images: readonly ImageInput[] = []): Promise<boolean> {
    return this.sender.steer(this.busyNow, text, images);
  }
  /** The conversation: all of it, or with `newest` only its newest steps (and where they begin). */
  snapshot(newest = false): ChatSnapshot {
    this.deps.info.models.refresh();
    const page = newest ? this.book.recent() : { events: [...this.book.all()], start: 0 };
    return { ...page, busy: this.busyNow, partials: this.book.pending(), config: this.config() };
  }
  readonly older = (before: number) => this.book.older(before);
  readonly image = (id: string) => this.book.image(id);
  async appendImage(data: Buffer, name: string): Promise<string> {
    await this.ready();
    const id = this.deps.uuid();
    this.book.add({
      t: 'image', id, mediaType: 'image/jpeg', data: data.toString('base64'), name,
      at: this.deps.now().toISOString(),
    });
    return id;
  }
  readonly pushUsage = (): void =>
    this.deps.bus.publish({ kind: 'usage', sessionId: this.deps.id, usage: this.usage() });
  async send(text: string, images: readonly ImageInput[] = [], prompt = text, origin?: ChatMessageOrigin): Promise<void> {
    await this.ready();
    if (
      (this.deps.info.features?.compaction === 'native' ||
        (!this.deps.info.features && this.deps.info.agent === 'codex')) &&
      text.trim() === '/compact' &&
      images.length === 0
    )
      return this.compact();
    this.sender.submit(text, images, await this.sender.prompt(text, prompt), origin);
  }
  async rewind(userId: string, text: string, images: readonly ImageInput[], files: boolean) {
    await this.ready();
    if (this.busyNow) throw invalid('Stop the answer before editing a message');
    this.runner.close();
    await this.send(text, images, await this.edits.goBack(userId, text, files));
  }
  readonly interrupt = (): void => {
    if (this.retry.view()) this.retry.cancel();
    else if (this.compaction.active) this.compaction.interrupt();
    else this.runner.interrupt();
  };
  readonly answer = (permissionId: string, answer: PermissionAnswer): void =>
    this.runner.run?.answer(permissionId, answer);
  readonly stopTask = (taskId: string): void => this.runner.run?.stopTask(taskId);
  readonly reloadMcp = (servers: Record<string, unknown>) => this.runner.reloadMcp(servers);
  readonly configure = (patch: Partial<AgentConfig>): void => this.tuning.configure(patch);
  readonly modelsChanged = (defaultChanged: boolean): void =>
    this.tuning.modelsChanged(defaultChanged);
  /** A line of information in the chat. */
  readonly notice = (text: string): void => this.book.add({ t: 'notice', level: 'info', text });
  readonly seed = (events: readonly ChatEvent[]): Promise<void> => this.book.replace(events);
  async clear(): Promise<void> {
    this.close();
    await this.edits.startOver();
    this.tuning.push();
  }

  close(): void {
    this.closing = true;
    this.retry.cancel(false);
    this.compaction.close();
    this.queue.drain(); // closing: nothing waiting goes out when the answer ends
    this.runner.close();
    this.book.dropPartials();
    this.setBusy(false);
    this.closing = false;
  }
  private setBusy(busy: boolean, force = false): void {
    if (!force && busy === this.busyNow) return;
    this.busyNow = busy;
    this.deps.busy(busy);
    this.deps.bus.publish({ kind: 'busy', sessionId: this.deps.id, busy });
    if (!busy) this.idle();
  }
  private idle(): void {
    const flush = () => void this.queue.flush().catch(() => undefined);
    const compacting = !this.closing && this.autoCompact.idle({
      kind: this.deps.info.agent,
      limit: this.settings.view().autoCompact,
      used: this.usage().contextTokens,
      compact: () => this.compaction.compact(),
      failed: flush,
    });
    if (!compacting) flush();
  }
}
