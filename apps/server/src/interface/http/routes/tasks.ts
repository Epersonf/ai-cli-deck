import { StartTaskBodySchema, type Session } from '@deck/shared';
import { machinePath } from '../../../infrastructure/machine/fileTransfer.js';
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { notFound } from '../../../domain/errors.js';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

const IdParams = z.object({ id: z.string().min(1) });
const FinishedQuery = z.object({ profile: z.string().min(1).optional() });

/** What the user sees of the background tasks: the list, a task's output, stop/clear,. */
export function taskRoutes(app: FastifyInstance, c: Container): void {
  app.get('/api/tasks', () => c.tasks.board.list());

  app.delete('/api/tasks/finished', (request, reply) => {
    c.tasks.board.removeFinished(parseWith(FinishedQuery, request.query).profile);
    return reply.code(204).send();
  });

  app.post('/api/tasks', async (request) => {
    const body = parseWith(StartTaskBodySchema, request.body);
    const owner = body.terminal ? c.sessions.get(body.terminal) : await tasksTerminal(c);
    if (!owner) throw notFound(`Terminal ${body.terminal ?? ''}`);
    const cwd = body.cwd ? machinePath(body.cwd) : owner.cwd;
    return c.tasks.runProcess(owner, body.command, body.name, cwd);
  });

  app.get('/api/tasks/:id/log', (request) => ({
    text: c.tasks.log(parseWith(IdParams, request.params).id),
  }));

  // Stops a running task; a finished one is cleared from the list.
  app.delete('/api/tasks/:id', async (request, reply) => {
    const { id } = parseWith(IdParams, request.params);
    c.tasks.board.remove(id);
    return reply.code(204).send();
  });

  // Every finished answer notifies by itself now; old apps still send this and need not know.
  app.post('/api/sessions/:id/notify-idle', (_request, reply) => reply.code(204).send());
}

const TASKS_TERMINAL = 'Background tasks';

/** The session that owns tasks started from another device: found, or opened once. */
async function tasksTerminal(c: Container): Promise<Session> {
  const open = c.sessions.list().find((s) => s.name === TASKS_TERMINAL);
  if (open) return open;
  const created = await c.sessions.create({
    provider: 'claude',
    cwd: '~',
    chatId: null,
  });
  return c.sessions.rename(created.id, TASKS_TERMINAL);
}
