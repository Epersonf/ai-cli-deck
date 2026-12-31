import { SUBSCRIPTION_LIMITS, type SubscriptionFields, type SubscriptionView } from '@deck/shared';
import type { ChatSignal } from '../../domain/subscription/ChatSignal.js';
import type { Subscription } from '../../domain/subscription/Subscription.js';
import type { SubscriptionActor } from '../../domain/subscription/SubscriptionActor.js';
import type { SubscriptionStore } from '../../domain/subscription/SubscriptionStore.js';
import { conflict, forbidden, invalid, notFound } from '../../domain/errors.js';
import { ClientRateLimiter } from '../ClientRateLimiter.js';
import { postPinned, type Post } from '../webhook/postPinned.js';
import { resolveHost, vetTarget, type Resolve } from '../webhook/vetTarget.js';
import { ChatObserverSubscriptions } from './ChatObserverSubscriptions.js';
import { deliverUrl } from './deliverUrl.js';
import { signalBody } from './signalBody.js';
import { subscriptionView } from './subscriptionView.js';

interface Deps {
  store: SubscriptionStore;
  newId(): string;
  now(): number;
  chatExists(id: string): boolean;
  chatProfile(id: string): string | null;
  sendToChat(observerId: string, text: string): Promise<void>;
  /** Whether a paired node still holds its grant, and with full access. */
  accessOf(nodeId: string): 'none' | 'scoped' | 'full';
  runScript(script: string, env: Record<string, string>): Promise<string | null>;
  post?: Post;
  resolve?: Resolve;
}

/** The listeners of chat events: registered by the owner and the integrated clients, told when something happens. */
export class Subscriptions {
  private readonly limiter = new ClientRateLimiter(SUBSCRIPTION_LIMITS.perMinute);
  private readonly chatObservers: ChatObserverSubscriptions;
  private scripts: Promise<unknown> = Promise.resolve();
  private waiting = 0;

  constructor(private readonly d: Deps) {
    this.chatObservers = new ChatObserverSubscriptions({ store: d.store, newId: d.newId, now: d.now, chatProfile: d.chatProfile, sendToChat: d.sendToChat });
  }

  /** A paired agent sees its own; the owner and token clients see all. */
  list(actor: SubscriptionActor): SubscriptionView[] {
    return this.visible(actor).map(subscriptionView);
  }

  async add(actor: SubscriptionActor, fields: SubscriptionFields): Promise<SubscriptionView> {
    const { event, chatId = null, url, headers = {}, script, observerChatId } = fields;
    const targets = [url, script, observerChatId].filter((target) => target !== undefined).length;
    if (targets !== 1) throw invalid('Give exactly one url, script, or observerChatId');
    if (observerChatId !== undefined) {
      if (Object.keys(headers).length > 0) throw invalid('Headers only apply to url subscriptions');
      return subscriptionView(await this.chatObservers.add(actor, event, chatId, observerChatId));
    }
    if (script !== undefined && !actor.full) throw forbidden('Running a script needs full access');
    if (Object.keys(headers).length > SUBSCRIPTION_LIMITS.headers) throw invalid('Too many headers');
    if (chatId !== null && !this.d.chatExists(chatId)) throw notFound(`Chat ${chatId}`);
    if (this.d.store.list().length >= SUBSCRIPTION_LIMITS.total) throw conflict('Too many subscriptions: remove one first');
    if (url !== undefined) await vetTarget(url, actor.full, this.d.resolve ?? resolveHost);
    const { full, ...owner } = actor;
    const subscription: Subscription = {
      id: this.d.newId(),
      event,
      chatId,
      action: url === undefined ? { kind: 'script', script: script ?? '' } : { kind: 'url', url, headers, allowLocal: full },
      owner,
      createdAt: this.time(),
      lastDelivery: null,
    };
    await this.d.store.save(subscription);
    return subscriptionView(subscription);
  }

  async remove(actor: SubscriptionActor, id: string): Promise<void> {
    if (!this.visible(actor).some((subscription) => subscription.id === id)) throw notFound('Subscription');
    await this.d.store.remove(id);
  }

  /** Tells every listener of this event; resolves when all have been tried. */
  async dispatch(signal: ChatSignal): Promise<void> {
    const heard = this.d.store.list().filter((subscription) => this.wants(subscription, signal));
    if (signal.event === 'onDelete') await this.chatObservers.removeForChat(signal.chatId);
    await Promise.all(heard.filter((subscription) => subscription.action.kind !== 'chat').map((subscription) => this.deliver(subscription, signal)));
    for (const subscription of heard.filter((candidate) => candidate.action.kind === 'chat')) await this.deliver(subscription, signal);
  }

  private visible(actor: SubscriptionActor): Subscription[] {
    return this.d.store.list().filter((subscription) => actor.via !== 'node' || subscription.owner.id === actor.id);
  }

  private wants(subscription: Subscription, signal: ChatSignal): boolean {
    const { id, event, chatId, owner, action } = subscription;
    if (event !== signal.event || (chatId !== null && chatId !== signal.chatId)) return false;
    // A client is not told about what it wrote itself: answering on arrival would loop.
    if (action.kind === 'chat') {
      if (owner.via === 'node' && this.d.accessOf(owner.id) !== 'full') return false;
      return this.chatObservers.wants(subscription, signal);
    }
    if (owner.via !== 'owner' && signal.sender === owner.name) return false;
    if (owner.via === 'node') {
      const access = this.d.accessOf(owner.id);
      const needsFull = action.kind === 'script' || (action.kind === 'url' && action.allowLocal);
      if (access === 'none' || (needsFull && access !== 'full')) return false;
    }
    return this.limiter.consume(id, this.d.now());
  }

  private async deliver(subscription: Subscription, signal: ChatSignal): Promise<void> {
    const { action } = subscription;
    const at = this.time();
    const body = signalBody(signal, at);
    const error = action.kind === 'url'
      ? await deliverUrl({ ...action, body }, this.d.post ?? postPinned, this.d.resolve ?? resolveHost)
      : action.kind === 'script'
        ? await this.queue(action.script, { DECK_EVENT: body, DECK_EVENT_NAME: signal.event, DECK_CHAT_ID: signal.chatId })
        : await this.chatObservers.deliver(subscription, signal, at);
    if (this.d.store.list().some((kept) => kept.id === subscription.id)) await this.d.store.save({ ...subscription, lastDelivery: { at, error } });
  }

  /** Scripts run one at a time: a phone only takes so many processes. */
  private async queue(script: string, env: Record<string, string>): Promise<string | null> {
    if (this.waiting >= SUBSCRIPTION_LIMITS.perMinute) return 'Too many scripts waiting';
    this.waiting += 1;
    const run = this.scripts.then(() => this.d.runScript(script, env)).catch(() => 'The script could not run');
    this.scripts = run;
    return run.finally(() => (this.waiting -= 1));
  }

  private time(): string {
    return new Date(this.d.now()).toISOString();
  }
}
