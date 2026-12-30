import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { describe, expect, it, vi } from 'vitest';
import { registerRoutineTools } from './routineTools.js';
import type { RoutineToolOperations } from '../agent/agentRoutineTools.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

describe('routine MCP tools', () => {
  it('registers run_routine and returns the delivery result with the current-chat queue note', async () => {
    const tools: RoutineToolOperations = {
      createRoutine: vi.fn(async () => ({ id: 'r1' }) as never),
      listRoutines: vi.fn(() => []),
      deleteRoutine: vi.fn(async () => undefined),
      runRoutine: vi.fn(async () => ({ id: 'r1', outcome: 'sent' as const, note: 'Queued for this chat after the current response.' })),
    };
    const server = new McpServer({ name: 'test', version: '1' });
    registerRoutineTools(server, tools);
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    const client = new Client({ name: 'test', version: '1' });
    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
    const names = (await client.listTools()).tools.map(({ name }) => name);
    expect(names).toEqual(['create_routine', 'list_routines', 'delete_routine', 'run_routine']);
    const result = await client.callTool({ name: 'run_routine', arguments: { id: 'r1' } });
    const content = (result as { content: Array<{ text: string }> }).content;
    expect(JSON.parse(content[0]?.text ?? '')).toEqual({ id: 'r1', outcome: 'sent', note: 'Queued for this chat after the current response.' });
    expect(tools.runRoutine).toHaveBeenCalledWith('r1');
    await server.close();
    await client.close();
  });
});
