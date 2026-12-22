import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { notFound } from '../../domain/errors.js';
import { createAgentTools } from '../agent/agentTools.js';
import { createDeviceTools } from '../agent/deviceTools.js';
import type { Container } from '../container.js';
import { buildMcpServer } from './mcpServer.js';

/** Builds the same chat-scoped MCP tool set for local and authenticated remote clients. */
export function sessionMcpServer(c: Container, sessionId: string): McpServer {
  const session = c.sessions.get(sessionId);
  if (!session) throw notFound(`Session ${sessionId}`);
  const local = c.network.status();
  const devices = {
    tools: createDeviceTools(c, {
      sessionId,
      name: session.name ?? session.provider,
      deviceId: local.id,
      deviceName: local.name,
    }),
    cwd: session.cwd,
  };
  const compact = c.providers.get(session.provider)?.compactTools === true;
  const loadSkill = c.agentTools.skillDiet() ? (name: string) => c.agentTools.readSkill(name) : null;
  return buildMcpServer(createAgentTools(c, sessionId), devices, compact, loadSkill, { gate: c.thermal, chatId: sessionId });
}
