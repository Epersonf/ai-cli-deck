import type { AgentConfig, AgentSpec, UserInput } from '../../../domain/agent.js';
import { obj, str, type Json } from './codexJson.js';
import { CodexAppServerProcess } from './codexAppServerProcess.js';
import { codexAppServerTurnParams, openCodexThread } from './codexAppServerThread.js';

/** Owns the profile-scoped app-server process and its loaded Codex thread. */
export class CodexAppServerConnection {
  private readonly process: CodexAppServerProcess;
  threadId: string | null;

  constructor(
    private readonly spec: AgentSpec,
    private readonly threadOpened: (id: string) => void,
    notification: (message: Json) => void,
    exited: (error: Error) => void,
  ) {
    this.threadId = spec.resumeId;
    this.process = new CodexAppServerProcess(
      spec,
      (message) => {
        this.observeThread(message);
        notification(message);
      },
      exited,
    );
  }

  async startTurn(config: AgentConfig, input: UserInput): Promise<string> {
    await this.process.start();
    if (!this.threadId) {
      this.setThread(await openCodexThread(this.process, this.spec, config));
    }
    const result = await this.process.request(
      'turn/start',
      codexAppServerTurnParams(this.threadId!, this.spec, config, input),
    );
    return str(obj(result['turn'])?.['id']);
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
