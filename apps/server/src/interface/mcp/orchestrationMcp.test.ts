import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { describe, expect, it, vi } from 'vitest';
import { ChatOrchestration } from '../../application/orchestration/ChatOrchestration.js';
import { ChatWatch } from '../../application/orchestration/ChatWatch.js';
import { fakeSessions, sessionOf } from '../../application/orchestration/fakeSessions.js';
import { createOrchestrationTools } from '../agent/orchestrationTools.js';
import { registerOrchestrationTools } from './orchestrationMcp.js';

async function connect() {
  const fake = fakeSessions([sessionOf('me'), sessionOf('worker', { name: 'Worker' })]);
  const label = (id: string) => fake.all.get(id)?.name ?? id;
  const now = () => new Date('2026-01-01T00:00:00.000Z');
  const orchestration = new ChatOrchestration({ sessions: fake.sessions, label, now });
  const chatWatch = new ChatWatch({
    sessions: fake.sessions,
    settle: { subscribe: () => vi.fn() },
    label,
    now,
  });
  const server = new McpServer({ name: 't', version: '0' });
  registerOrchestrationTools(server, createOrchestrationTools({ orchestration, chatWatch }, 'me'));
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: 'test', version: '0' });
  await client.connect(clientSide);
  return { client, fake };
}

const textOf = (result: unknown): string =>
  (result as { content: Array<{ text: string }> }).content[0]?.text ?? '';

describe('orchestration MCP tools', () => {
  it('offers the seven tools', async () => {
    const { client } = await connect();
    const names = (await client.listTools()).tools.map((t) => t.name).sort();
    expect(names).toEqual([
      'archive_chat',
      'create_chat',
      'link_chat',
      'list_chats',
      'notify_when_done',
      'read_chat',
      'send_to_chat',
    ]);
  });

  it('searches by name through list_chats', async () => {
    const { client } = await connect();
    const found = JSON.parse(
      textOf(await client.callTool({ name: 'list_chats', arguments: { query: 'WORKER' } })),
    );
    expect(found.chats.map((c: { id: string }) => c.id)).toEqual(['worker']);
    const none = JSON.parse(
      textOf(await client.callTool({ name: 'list_chats', arguments: { query: 'zzz' } })),
    );
    expect(none.message).toContain('Nenhuma conversa encontrada');
  });

  it('answers a refused action as an error result, not a crash', async () => {
    const { client } = await connect();
    const result = await client.callTool({ name: 'archive_chat', arguments: { chat: 'me' } });
    expect(result.isError).toBe(true);
    expect(textOf(result)).toContain('itself');
  });

  it('links the other chat under this one', async () => {
    const { client, fake } = await connect();
    const result = await client.callTool({
      name: 'link_chat',
      arguments: { chat: 'worker', relation: 'parent' },
    });
    expect(JSON.parse(textOf(result))).toEqual({ id: 'worker', treeParentId: 'me' });
    expect(fake.all.get('worker')?.treeParentId).toBe('me');
  });

  it('sets this chat free when chat is null', async () => {
    const { client, fake } = await connect();
    await client.callTool({ name: 'link_chat', arguments: { chat: 'worker', relation: 'child' } });
    expect(fake.all.get('me')?.treeParentId).toBe('worker');
    const result = await client.callTool({ name: 'link_chat', arguments: { chat: null } });
    expect(JSON.parse(textOf(result))).toEqual({ id: 'me', treeParentId: null });
    expect(fake.all.get('me')?.treeParentId).toBeNull();
  });

  it('creates a child by default and a loose chat with as_child false', async () => {
    const { client, fake } = await connect();
    const child = JSON.parse(
      textOf(await client.callTool({ name: 'create_chat', arguments: { instructions: 'go' } })),
    );
    const loose = JSON.parse(
      textOf(
        await client.callTool({
          name: 'create_chat',
          arguments: { instructions: 'go', as_child: false },
        }),
      ),
    );
    expect(fake.all.get(child.id)?.treeParentId).toBe('me');
    expect(fake.all.get(loose.id)?.treeParentId).toBeNull();
  });

  it('refuses to wait for a chat that is not answering', async () => {
    const { client } = await connect();
    const result = await client.callTool({
      name: 'notify_when_done',
      arguments: { chat: 'worker' },
    });
    expect(result.isError).toBe(true);
  });
});
