import { readFile } from 'node:fs/promises';

export interface ReleaseInfo {
  versionName: string | null;
  versionCode: number | null;
}

const NAME = /versionName\s*=.*?\?:\s*"([^"]+)"/;
const CODE = /versionCode\s*=.*?\?:\s*"(\d+)"/;

/** Reads the Android release the deck ships (the APK version) from its Gradle build file. */
export async function readReleaseInfo(gradlePath: string): Promise<ReleaseInfo> {
  const text = await readFile(gradlePath, 'utf8').catch(() => '');
  const code = CODE.exec(text)?.[1];
  return { versionName: NAME.exec(text)?.[1] ?? null, versionCode: code ? Number(code) : null };
}
