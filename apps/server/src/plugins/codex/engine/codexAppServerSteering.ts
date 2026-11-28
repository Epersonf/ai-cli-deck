import type { AgentConfig, AgentSink, AgentSpec, UserInput } from '../../../domain/agent.js';
import { CodexAppServerError } from './codexAppServerProcess.js';
import type { AppTurn } from './codexAppServerMap.js';
import type { CodexAppServerConnection } from './codexAppServerConnection.js';
import { codexAppServerTurnParams } from './codexAppServerThread.js';
import type { Json } from './codexJson.js';

interface Context {
  connection: CodexAppServerConnection | null;
  spec: AgentSpec;
  config: AgentConfig;
  turn: AppTurn | null;
}

/** Serializes user steer requests so a racing turn completion cannot reorder two inputs. */
export class CodexAppServerSteering {
  private queue: Promise<unknown> = Promise.resolve();
  pending = 0;

  constructor(private readonly sink: AgentSink) {}

  send(input: UserInput, accepted: () => void, context: () => Context, settled: () => void) {
    const result = this.queue.then(() => this.sendOne(input, accepted, context, settled));
    this.queue = result.then(() => undefined, () => undefined);
    return result;
  }

  private async sendOne(
    input: UserInput,
    accepted: () => void,
    context: () => Context,
    settled: () => void,
  ): Promise<boolean> {
    const { connection, spec, config, turn } = context();
    if (!connection || !connection.threadId || !turn?.id || turn.completion) return false;
    let params: Json;
    try {
      params = codexAppServerTurnParams(connection.threadId, spec, config, input);
    } catch {
      return false;
    }
    this.pending += 1;
    try {
      await connection.steer(turn.id, {
        clientUserMessageId: input.id,
        input: params['input'] as Json[],
      });
      accepted();
      return true;
    } catch (error) {
      if (error instanceof CodexAppServerError) return false;
      accepted(); // The request may have reached Codex; never queue a possible duplicate.
      this.sink.event({
        t: 'notice',
        level: 'info',
        text: 'Could not confirm delivery of this Codex message. It was not retried to avoid sending it twice.',
      });
      return true;
    } finally {
      this.pending -= 1;
      settled();
    }
  }
}
