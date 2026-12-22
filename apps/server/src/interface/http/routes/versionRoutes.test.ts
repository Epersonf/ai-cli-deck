import Fastify from 'fastify';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { versionRoutes } from './versionRoutes.js';

describe('GET /api/external/version', () => {
  it('returns the APK version and the running commit', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'ver-'));
    const gradle = join(dir, 'build.gradle.kts');
    await writeFile(gradle, 'versionCode = (System.getenv("X") ?: "10021").toInt()\nversionName = System.getenv("Y") ?: "0.1.21"');
    const app = Fastify();
    versionRoutes(app, { gradlePath: gradle, currentCommit: async () => 'abc' });
    expect((await app.inject('/api/external/version')).json()).toEqual({ apk: { versionName: '0.1.21', versionCode: 10021 }, commit: 'abc' });
    await app.close();
    await rm(dir, { recursive: true, force: true });
  });
  it('answers nulls when the build file is missing', async () => {
    const app = Fastify();
    versionRoutes(app, { gradlePath: '/nonexistent/x', currentCommit: async () => null });
    expect((await app.inject('/api/external/version')).json()).toEqual({ apk: { versionName: null, versionCode: null }, commit: null });
    await app.close();
  });
});
