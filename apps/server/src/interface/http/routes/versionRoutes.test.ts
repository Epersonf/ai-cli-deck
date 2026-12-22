import Fastify from 'fastify';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { versionRoutes } from './versionRoutes.js';
import { embeddedRelease } from './embeddedRelease.js';

const EMPTY = embeddedRelease({});

describe('GET /api/external/version', () => {
  it('returns the APK version and the running commit', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'ver-'));
    const gradle = join(dir, 'build.gradle.kts');
    await writeFile(gradle, 'versionCode = (System.getenv("X") ?: "10021").toInt()\nversionName = System.getenv("Y") ?: "0.1.21"');
    const app = Fastify();
    versionRoutes(app, { gradlePath: gradle, currentCommit: async () => 'abc', embedded: EMPTY });
    expect((await app.inject('/api/external/version')).json()).toEqual({ apk: { versionName: '0.1.21', versionCode: 10021 }, commit: 'abc' });
    await app.close();
    await rm(dir, { recursive: true, force: true });
  });
  it('answers nulls when the build file is missing', async () => {
    const app = Fastify();
    versionRoutes(app, { gradlePath: '/nonexistent/x', currentCommit: async () => null, embedded: EMPTY });
    expect((await app.inject('/api/external/version')).json()).toEqual({ apk: { versionName: null, versionCode: null }, commit: null });
    await app.close();
  });
  it('installed device: no repository, version and commit come from what the APK embedded', async () => {
    const embedded = embeddedRelease({ DECK_APK_VERSION_NAME: '0.1.24', DECK_APK_VERSION_CODE: '10024', DECK_BUILD_COMMIT: 'e76e52b-1797970000' });
    const app = Fastify();
    versionRoutes(app, { gradlePath: '/no/repo/android/app/build.gradle.kts', currentCommit: async () => null, embedded });
    expect((await app.inject('/api/external/version')).json()).toEqual({ apk: { versionName: '0.1.24', versionCode: 10024 }, commit: 'e76e52b' });
    await app.close();
  });
  it('ignores malformed embedded values', () => {
    expect(embeddedRelease({ DECK_APK_VERSION_CODE: 'abc', DECK_APK_VERSION_NAME: ' ' })).toEqual({ versionName: null, versionCode: null, commit: null });
  });
});
