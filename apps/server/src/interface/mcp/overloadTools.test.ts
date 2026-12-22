import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from '../../application/ThermalExecutionGate.js';
import { registerOverloadTools } from './overloadTools.js';

describe('MCP overload controls', () => {
  it('shows queued chat work and the ten-chat default', async () => {
    const gate = new ThermalExecutionGate(undefined, null, undefined, () => 4 * 1024 * 1024 * 1024);
    expect(gate.settings().maxConcurrentChats).toBe(10);
    await gate.setSettings({ maxConcurrentChats: 1 }, 'deck-ui');
    const activeRelease = await gate.acquire(undefined, 'chat-active');
    const queued = gate.acquire(undefined, 'chat-waiting');
    const server = new McpServer({ name: 'test', version: '0' });
    registerOverloadTools(server, gate, 'chat-tool');
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    await server.connect(serverTransport);
    const client = new Client({ name: 'test-client', version: '0' });
    await client.connect(clientTransport);

    const response = await client.callTool({ name: 'resource_status', arguments: {} });
    const content = (response as { content: Array<{ type: string; text?: string }> }).content;
    const status = JSON.parse(content[0]?.type === 'text' ? content[0].text ?? '{}' : '{}') as {
      settings: { maxConcurrentChats: number };
      queue: Array<{ chatId: string | null }>;
      queueReason: string | null;
    };
    expect(status.settings.maxConcurrentChats).toBe(1);
    expect(status.queue).toMatchObject([{ chatId: 'chat-waiting' }]);
    expect(status.queueReason).toBe('Aguardando uma vaga de concorrência (limite 1).');

    activeRelease();
    (await queued)();
    await client.close();
    await server.close();
  });
});
