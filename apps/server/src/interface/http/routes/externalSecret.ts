import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { ExecBody } from '@deck/shared';
import type { SecretBroker } from '../../../application/SecretBroker.js';
import { parseWith } from '../errors.js';

/** Secrets requested by an external client belong to no chat. */
export const EXTERNAL_SECRET_SCOPE = 'external';

const Body = z.object({
  prompt: z.string().min(1).max(300),
  command: z.string().min(1).max(4000),
  envName: z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*$/),
  cwd: z.string().max(1000).optional(),
});

interface ExternalSecretDeps {
  secretBroker: Pick<SecretBroker, 'request'>;
  machine: { exec(body: ExecBody, env: Record<string, string>): Promise<{ exitCode: number | null; timedOut: boolean; truncated: boolean }> };
  defaultCwd: string;
}

/** The user types the value in the deck; it reaches only the named command's environment, never the client. */
export function externalSecretRoutes(app: FastifyInstance, c: ExternalSecretDeps): void {
  app.post('/api/external/secret', async (request) => {
    const body = parseWith(Body, request.body);
    return c.secretBroker.request(
      EXTERNAL_SECRET_SCOPE,
      body.prompt,
      `Shell command using environment variable ${body.envName}`,
      async (secret) => {
        const { exitCode, timedOut, truncated } = await c.machine.exec(
          { command: body.command, cwd: body.cwd ?? c.defaultCwd, timeoutSec: 120 },
          { [body.envName]: secret },
        );
        return { exitCode, timedOut, truncated };
      },
      body.command,
    );
  });
}
