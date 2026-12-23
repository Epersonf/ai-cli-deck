import type { FastifyInstance } from 'fastify';
import type { HelperTerminal } from '../../../application/crash/HelperTerminal.js';

/** Exposes the Tailscale helper terminal output for in-app debugging. */
export function aiClientLogRoute(app: FastifyInstance, output: { read(): Promise<HelperTerminal> }): void {
  app.get('/api/integrations/ai-client/log', async () => output.read());
}
