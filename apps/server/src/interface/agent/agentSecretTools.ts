import type { ExecBody } from '@deck/shared';
import { invalid } from '../../domain/errors.js';
import type { Container } from '../container.js';

export type SecretDestination =
  | { kind: 'browser'; target: string }
  | { kind: 'command'; command: string; envName: string }
  | { kind: 'dotenv'; path: string; key: string };

/** Prompts privately, then sends the value straight to one bounded destination. */
export function agentSecretTools(
  deps: Pick<Container, 'sessions' | 'browser' | 'secretBroker' | 'machine' | 'secretEnv'>,
  sessionId: string,
) {
  return {
    requestSecret: async (prompt: string, destination: SecretDestination): Promise<unknown> => {
      const session = deps.sessions.get(sessionId);
      if (!session) throw new Error('Chat session is no longer available.');
      if (destination.kind === 'browser') {
        const { url } = await deps.browser.outline(sessionId);
        const origin = new URL(url).origin;
        if (origin === 'null')
          throw invalid('Navigate to an HTTP or HTTPS page before requesting a secret.');
        return deps.secretBroker.request(
          sessionId,
          prompt,
          `Browser origin ${origin}, field ${destination.target}`,
          async (secret) => {
            await deps.browser.fill(sessionId, destination.target, secret);
            return { filled: true, origin };
          },
        );
      }
      if (destination.kind === 'command') {
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(destination.envName))
          throw new Error('Environment variable name is invalid.');
        return deps.secretBroker.request(
          sessionId,
          prompt,
          `Shell command using environment variable ${destination.envName}`,
          async (secret) => {
            const body: ExecBody = {
              command: destination.command,
              cwd: session.cwd,
              timeoutSec: 120,
            };
            const result = await deps.machine.exec(body, { [destination.envName]: secret });
            return {
              exitCode: result.exitCode,
              timedOut: result.timedOut,
              truncated: result.truncated,
              cwd: result.cwd,
            };
          },
          destination.command,
        );
      }
      return deps.secretBroker.request(
        sessionId,
        prompt,
        `Environment file ${destination.path}, key ${destination.key}`,
        (secret) => deps.secretEnv.write(session.cwd, destination.path, destination.key, secret),
      );
    },
  };
}
