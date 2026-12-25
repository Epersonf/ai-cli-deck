import {
  CreateProfileBodySchema,
  CreateSessionBodySchema,
  RenameProfileBodySchema,
  RenameSessionBodySchema,
  SetProfileSecretBodySchema,
  SetTokenSavingBodySchema,
} from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { removeProfile } from '../../../application/removeProfile.js';
import { forbidden, notFound } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';
import { phoneRoutes } from './phoneRoutes.js';

const IdParams = z.object({ id: z.string().min(1) });
const ForceQuery = z.object({ force: z.enum(['0', '1']).optional() });
const ArchiveBody = z.object({ archived: z.boolean() });

export function sessionRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/config', () => c.publicConfig);
  app.get('/api/token-saving', () => c.tokenSaving.status());
  app.put('/api/token-saving', async (request) => {
    const { enabled } = parseWith(SetTokenSavingBodySchema, request.body);
    return c.tokenSaving.setEnabled(enabled);
  });

  app.get('/api/providers', async (_request, reply) => {
    reply.header('cache-control', 'no-store');
    return Promise.all(
      c.providers.list().map(async (provider) => ({
        id: provider.id,
        label: provider.label,
        profile: c.profiles.has(provider.id),
        remoteControl: c.remoteControl.info(provider.id),
        agent: provider.agent,
        keyState: provider.keyState?.() ?? 'none',
        signIn: provider.signIn ?? 'account',
        ...(provider.authentication
          ? {
              authMethods: provider.authentication.methods.filter(
                (method) => method.flow !== 'key' || c.profiles.has(provider.id),
              ),
            }
          : {}),
        ...(await c.providerStatus(provider.id)),
      })),
    );
  });

  app.get('/api/sessions', () => c.sessions.list());

  app.get('/api/phone/audit', async () => {
    if (!c.phone) throw forbidden('Phone access is off: turn it on in the Android app settings');
    return c.phone.request('GET', '/audit');
  });

  app.post('/api/phone/update-request', async () => {
    if (!c.phone) throw forbidden('Phone access is off: turn it on in the Android app settings');
    return c.phone.request('POST', '/updates');
  });

  phoneRoutes(app, c);

  app.post('/api/sessions/:id/interrupt', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    c.sessions.get(id);
    c.sessions.interrupt(id);
    return { id, stopped: true };
  });

  app.get('/api/sessions/:id/images/:imageId', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { imageId } = parseWith(z.object({ imageId: z.string().min(1) }), request.params);
    const image = await c.sessions.image(id, imageId);
    if (!image) throw notFound('Image');
    return { mediaType: image.mediaType, data: image.data, name: image.name };
  });

  app.post('/api/sessions', async (request, reply) => {
    const body = parseWith(CreateSessionBodySchema, request.body);
    // parentId is only ever set by the server (side chats).
    return reply.code(201).send(await c.sessions.create({ ...body, parentId: null }));
  });

  app.delete('/api/sessions/:id', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    await c.sessions.remove(id);
    return reply.code(204).send();
  });

  app.patch('/api/sessions/:id', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { name } = parseWith(RenameSessionBodySchema, request.body);
    return c.sessions.rename(id, name);
  });

  app.patch('/api/sessions/:id/archive', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { archived } = parseWith(ArchiveBody, request.body);
    const session = await c.sessions.archive(id, archived);
    return { ...session, keptActive: archived ? c.sessions.workingChildren(id) : [] };
  });

  /** Sets the chat free from its parent in the chat tree; the clients hear about it as a session event. */
  app.delete('/api/sessions/:id/tree-parent', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    return c.sessions.setTreeParent(id, null);
  });

  app.post('/api/profiles', async (request, reply) => {
    const body = parseWith(CreateProfileBodySchema, request.body);
    return reply.code(201).send(await c.profiles.create(body));
  });

  app.delete('/api/profiles/:id', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { force } = parseWith(ForceQuery, request.query);
    const removed = await removeProfile(c, id, force === '1');
    await c.remoteControl.forget(id);
    return removed;
  });

  // Replaces the profile's API key (never read back: only its state is shown).
  app.put('/api/profiles/:id/secret', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    const { secret } = parseWith(SetProfileSecretBodySchema, request.body);
    await c.profiles.setSecret(id, secret);
    c.catalog.invalidate(id); // the endpoint may list other models with the new key
    void c.catalog.refresh(id);
    return reply.code(204).send();
  });

  app.patch('/api/profiles/:id', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { label } = parseWith(RenameProfileBodySchema, request.body);
    return c.profiles.rename(id, label);
  });

  // The person bases the session in another folder (the Files panel's "use this folder").
  app.put('/api/sessions/:id/cwd', (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { path } = parseWith(z.object({ path: z.string().min(1).max(1024) }), request.body);
    return c.sessions.setCwd(id, path);
  });

}
