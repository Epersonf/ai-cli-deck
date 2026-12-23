import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import type { FastifyInstance } from 'fastify';
import { forbidden } from '../../../../domain/errors.js';
import type { Container } from '../../../container.js';
import { agentOf } from '../agentOf.js';
import { agentMcpServer } from './agentMcpServer.js';
import { AGENT_MCP_PATH } from './agentMcpPath.js';

const NOT_ALLOWED = { jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed: use POST' }, id: null };

/** Stateless Streamable HTTP MCP endpoint for paired agents, reached over the tailnet; the node decides the tools. */
export function agentMcpRoute(app: FastifyInstance, deck: Container, folders: () => readonly string[]): void {
  app.post(AGENT_MCP_PATH, async (request, reply) => {
    const grant = agentOf(request);
    if (!grant) throw forbidden('Only a paired agent may use this endpoint');
    const server = agentMcpServer(deck, grant, folders);
    const transport = new StreamableHTTPServerTransport({});
    reply.hijack();
    reply.raw.on('close', () => { void transport.close(); void server.close(); });
    await server.connect(transport);
    await transport.handleRequest(request.raw, reply.raw, request.body);
  });
  app.get(AGENT_MCP_PATH, (_request, reply) => reply.code(405).send(NOT_ALLOWED));
  app.delete(AGENT_MCP_PATH, (_request, reply) => reply.code(405).send(NOT_ALLOWED));
}
