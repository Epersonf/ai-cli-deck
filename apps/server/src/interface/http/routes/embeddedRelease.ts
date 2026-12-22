import type { ReleaseInfo } from './ReleaseInfo.js';

export interface EmbeddedRelease extends ReleaseInfo {
  commit: string | null;
}

/** The release the Android app tells the server about at launch (the repository is not on the phone). */
export function embeddedRelease(env: NodeJS.ProcessEnv): EmbeddedRelease {
  const name = env['DECK_APK_VERSION_NAME']?.trim();
  const code = Number(env['DECK_APK_VERSION_CODE']);
  const commit = env['DECK_BUILD_COMMIT']?.trim().split('-')[0];
  return {
    versionName: name ? name : null,
    versionCode: Number.isInteger(code) && code > 0 ? code : null,
    commit: commit ? commit : null,
  };
}
