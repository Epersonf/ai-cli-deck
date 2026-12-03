import { AgentToolsSettingsSchema } from '@deck/shared';
import type { FastifyInstance } from 'fastify';
import type { Container } from '../../container.js';
import { parseWith } from '../errors.js';

/** Global switches for the optional Caveman and Graphify chat tools. */
export function agentToolsRoutes(app: FastifyInstance, container: Container): void {
  app.get('/api/agent-tools', () => container.agentTools.status());
  app.put('/api/agent-tools', (request) =>
    container.agentTools.update(parseWith(AgentToolsSettingsSchema, request.body)),
  );
}
