import type { FastifyInstance } from 'fastify';
import type { CrashEntry } from '../../../application/crash/CrashEntry.js';

interface CrashRouteDeps {
  crashJournal: { list(limit?: number): Promise<CrashEntry[]>; lastRestart(): Promise<CrashEntry | null> };
}

/** Lets an external client read why the server restarted. */
export function crashRoutes(app: FastifyInstance, c: CrashRouteDeps): void {
  app.get('/api/external/crashes', async () => ({ lastRestart: await c.crashJournal.lastRestart(), entries: await c.crashJournal.list(50) }));
}
