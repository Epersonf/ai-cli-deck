import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';
import { aiClientChatRoutes } from './aiClientChatRoutes.js';
import { aiClientWorkspaceRoutes } from './aiClientWorkspaceRoutes.js';

/** Registers AI client's bounded aliases over the deck's chat and workspace services. */
export function aiClientApiRoutes(app: FastifyInstance, c: Container): void {
  aiClientChatRoutes(app, c);
  aiClientWorkspaceRoutes(app, c);
}
