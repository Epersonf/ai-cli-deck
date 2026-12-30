import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';
import type { AgentScope } from '../../../../domain/agents/AgentScope.js';
import type { Container } from '../../../container.js';
import { agentMcpServer } from './agentMcpServer.js';
import { fakeDeck } from './fakeDeck.js';

/** Connects an MCP client to the server of an agent approved for these scopes, over a deck whose chats run in this mode. */
export async function connect(scopes: AgentScope[], mode = 'plan', integration?: Container['integration'], subscriptions?: Container['subscriptions'], routines?: Container['routines']) {
  const { deck, spies } = fakeDeck(mode, integration, subscriptions);
  if (routines) deck.routines = routines;
  const grant: AgentGrant = { node: { id: 'n1', name: 'duet', ip: '100.64.0.9' }, name: 'Duet', scopes, approvedAt: 'x' };
  const server = agentMcpServer(deck, grant, () => ['/work']);
  const [near, far] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: 't', version: '1' });
  await Promise.all([server.connect(far), client.connect(near)]);
  const names = async () => (await client.listTools()).tools.map((tool) => tool.name).sort();
  const call = (name: string, args: Record<string, unknown>) => client.callTool({ name, arguments: args });
  return { client, names, call, spies };
}
