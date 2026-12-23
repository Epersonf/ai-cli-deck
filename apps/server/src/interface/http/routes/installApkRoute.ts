import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { forbidden, invalid } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { apkPath } from '../../agent/apkPath.js';
import { parseWith } from '../errors.js';

/** Lets an external client start Android's installer for a generated APK (e.g. in Downloads); the person confirms on the phone. */
export function installApkRoute(app: FastifyInstance, c: Container): void {
  app.post('/api/external/install-apk', async (request) => {
    const { path } = parseWith(z.object({ path: z.string().min(1).max(500) }), request.body);
    const apk = apkPath(path);
    if (!apk) throw invalid('Path must be an .apk under /sdcard (Downloads), /storage/emulated/0 or /root');
    if (!c.phone) throw forbidden('Phone access is off: turn it on in the Android app settings');
    return c.phone.request('POST', '/install/apk', { path: apk }, 90_000);
  });
}
