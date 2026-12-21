import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const IdParams = z.object({ id: z.string().min(1).max(128) });
const TreeQuery = z.object({
  path: z.string().max(4000).default(''),
  hidden: z.enum(['true', 'false']).default('false'),
  ignored: z.enum(['true', 'false']).default('false'),
});
const FileQuery = z.object({ path: z.string().min(1).max(4000) });

/** Read-only workspace and Git aliases scoped to one chat's working directory. */
export function aiClientWorkspaceRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/chats/:id/tree', async (request) => {
    const { id } = parseWith(IdParams, request.params);
    const query = parseWith(TreeQuery, request.query);
    const entries = await c.workspace.tree(id, query.path, {
      hidden: query.hidden === 'true', ignored: query.ignored === 'true',
    });
    return { entries };
  });
  app.get('/api/chats/:id/file', (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { path } = parseWith(FileQuery, request.query);
    return c.workspace.read(id, path);
  });
  app.get('/api/chats/:id/git', (request) => c.gitReview.review(parseWith(IdParams, request.params).id));
  app.get('/api/chats/:id/git/diff', (request) => {
    const { id } = parseWith(IdParams, request.params);
    const { path } = parseWith(FileQuery, request.query);
    return c.gitReview.diff(id, path);
  });
}
