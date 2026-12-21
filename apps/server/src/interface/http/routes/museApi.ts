import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';
import { museChatRoutes } from './museChatRoutes.js';
import { museWorkspaceRoutes } from './museWorkspaceRoutes.js';

/** Registers Muse's bounded aliases over the deck's chat and workspace services. */
export function museApiRoutes(app: FastifyInstance, c: Container): void {
  museChatRoutes(app, c);
  museWorkspaceRoutes(app, c);
}
