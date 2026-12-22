import type { FastifyInstance } from 'fastify';
import type { EmbeddedRelease } from './embeddedRelease.js';
import { readReleaseInfo, type ReleaseInfo } from './ReleaseInfo.js';

interface VersionDeps {
  gradlePath: string;
  currentCommit(): Promise<string | null>;
  embedded: EmbeddedRelease;
}

/** Lets an external client read the deck release (APK version) and the commit it runs. */
export function versionRoutes(app: FastifyInstance, deps: VersionDeps): void {
  app.get('/api/external/version', async (): Promise<{ apk: ReleaseInfo; commit: string | null }> => {
    const { embedded } = deps;
    const file = embedded.versionName && embedded.versionCode ? null : await readReleaseInfo(deps.gradlePath);
    return {
      apk: {
        versionName: embedded.versionName ?? file?.versionName ?? null,
        versionCode: embedded.versionCode ?? file?.versionCode ?? null,
      },
      commit: (await deps.currentCommit().catch(() => null)) ?? embedded.commit,
    };
  });
}
