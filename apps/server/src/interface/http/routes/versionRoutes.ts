import type { FastifyInstance } from 'fastify';
import { readReleaseInfo, type ReleaseInfo } from './ReleaseInfo.js';

interface VersionDeps {
  gradlePath: string;
  currentCommit(): Promise<string | null>;
}

/** Lets an external client read the deck release (APK version) and the commit it runs. */
export function versionRoutes(app: FastifyInstance, deps: VersionDeps): void {
  app.get('/api/external/version', async (): Promise<{ apk: ReleaseInfo; commit: string | null }> => ({
    apk: await readReleaseInfo(deps.gradlePath),
    commit: await deps.currentCommit().catch(() => null),
  }));
}
