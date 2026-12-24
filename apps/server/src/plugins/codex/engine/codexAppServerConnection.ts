import type { AgentConfig, AgentSpec, UserInput } from '../../../domain/agent.js';
import { obj, str, type Json } from './codexJson.js';
import type { AppServer } from './AppServer.js';
import { CodexAppServerProcess } from './codexAppServerProcess.js';
import { isMissingThread } from './isMissingThread.js';
import { codexAppServerTurnParams, openCodexThread } from './codexAppServerThread.js';

/** Owns the profile-scoped app-server process and its loaded Codex thread. */
export class CodexAppServerConnection {
  private readonly process: AppServer;
  threadId: string | null;

  constructor(
    private readonly spec: AgentSpec,
    private readonly threadOpened: (id: string) => void,
    notification: (message: Json) => void,
    exited: (error: Error) => void,
    private readonly options: {
      server?: AppServer;
      recovered?: () => void;
      serverRequest?: (method: string, params: Json) => Promise<Json>;
    } = {},
  ) {
    // A saved thread is not loaded in a new app-server process until it is resumed (or forked).
    this.threadId = null;
    this.process =
      options.server ??
      new CodexAppServerProcess(
        spec,
        (message) => {
          this.observeThread(message);
          notification(message);
        },
        exited,
        options.serverRequest,
      );
  }

  async startTurn(config: AgentConfig, input: UserInput): Promise<string> {
    await this.process.start();
    let result: Json;
    try {
      if (!this.threadId) this.setThread(await openCodexThread(this.process, this.spec, config));
      result = await this.startOnThread(config, input);
    } catch (error) {
      if (!this.spec.resumeId || this.spec.fork || !isMissingThread(error)) throw error;
      result = await this.startAgain(config, input);
    }
    return str(obj(result['turn'])?.['id']);
  }

  private startOnThread(config: AgentConfig, input: UserInput): Promise<Json> {
    return this.process.request(
      'turn/start',
      codexAppServerTurnParams(this.threadId ?? '', this.spec, config, input),
    );
  }

  /** The saved thread is gone: a new one carries the chat so far, which the deck kept. */
  private async startAgain(config: AgentConfig, input: UserInput): Promise<Json> {
    this.threadId = null;
    this.setThread(await openCodexThread(this.process, { ...this.spec, resumeId: null }, config));
    this.options.recovered?.();
    const text = this.spec.replay?.(input.id, input.text) ?? input.text;
    return this.startOnThread(config, { ...input, text });
  }

  steer(turnId: string, params: Json): Promise<Json> {
    return this.process.request('turn/steer', {
      threadId: this.threadId ?? '',
      expectedTurnId: turnId,
      ...params,
    });
  }

  interrupt(turnId: string): Promise<Json> {
    return this.process.request('turn/interrupt', {
      threadId: this.threadId ?? '',
      turnId,
    });
  }

  close(): void {
    this.process.close();
  }

  private observeThread(message: Json): void {
    if (message['method'] !== 'thread/started') return;
    const id = str(obj(obj(message['params'])?.['thread'])?.['id']);
    if (id) this.setThread(id);
  }

  private setThread(id: string): void {
    if (id === this.threadId) return;
    this.threadId = id;
    this.threadOpened(id);
  }
}
