import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { forbidden, invalid } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const Kind = z.object({ kind: z.enum(['battery', 'device', 'memory', 'storage', 'sensors', 'network']) });
const OPEN = 'Phone access is off: turn it on in the Android app settings';

/** Phone readings and actions for external AI clients; the Android app audits each call and asks the person where it matters. */
export function phoneRoutes(app: FastifyInstance, c: Container): void {
  const phone = () => {
    if (!c.phone) throw forbidden(OPEN);
    return c.phone;
  };
  app.get('/api/phone/:kind', async (request) => phone().request('GET', `/${parseWith(Kind, request.params).kind}`));

  app.post('/api/phone/torch', async (request) => {
    const { on } = parseWith(z.object({ on: z.boolean() }), request.body);
    return phone().request('POST', '/torch', { on }, 15_000);
  });

  app.post('/api/phone/clock/:action', async (request) => {
    const { action } = parseWith(z.object({ action: z.enum(['alarm', 'timer', 'show', 'dismiss']) }), request.params);
    const args = parseWith(z.record(z.string(), z.union([z.string(), z.number()])), request.body ?? {});
    return phone().request('POST', `/clock/${action}`, args, 15_000);
  });

  app.post('/api/phone/install-apk', async (request) => {
    const { path } = parseWith(z.object({ path: z.string().min(1).max(500) }), request.body);
    if (!/^\/(?:sdcard|root)\/.+\.apk$/.test(path) || path.includes('..')) throw invalid('Path must be an .apk under /sdcard or /root');
    return phone().request('POST', '/install/apk', { path }, 90_000);
  });
}
