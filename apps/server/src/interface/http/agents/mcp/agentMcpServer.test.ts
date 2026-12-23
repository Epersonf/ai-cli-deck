import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { describe, expect, it, vi } from 'vitest';
import type { AgentGrant } from '../../../../domain/agents/AgentGrant.js';
import type { AgentScope } from '../../../../domain/agents/AgentScope.js';
import type { Container } from '../../../container.js';
import { agentMcpServer } from './agentMcpServer.js';

const session = { id: 'c1', provider: 'claude', cwd: '/work/app', status: 'idle', createdAt: 'x', lastMessageAt: null, name: 'Main', parentId: null, archivedAt: null, meta: {} };

function fakeDeck(mode: string) {
  const spies = {
    configure: vi.fn(), sendFromAgent: vi.fn().mockResolvedValue(undefined), interrupt: vi.fn(), record: vi.fn(),
    create: vi.fn().mockResolvedValue({ ...session, id: 'new1' }), read: vi.fn().mockResolvedValue({ content: 'hi' }),
  };
  const deck = {
    sessions: {
      list: () => [session, { ...session, id: 'old', archivedAt: 'y' }], get: (id: string) => (id === 'c1' || id === 'new1' ? session : undefined),
      snapshotEvents: async () => [{ t: 'user' }, { t: 'turn-start' }], config: () => ({ model: 'm', mode, effort: 'low', autoCompact: null }),
      configure: spies.configure, sendFromAgent: spies.sendFromAgent, interrupt: spies.interrupt, create: spies.create,
    },
    providers: { get: (id: string) => (id === 'claude' ? { id: 'claude', agent: 'claude' } : undefined), list: () => [{ id: 'claude', agent: 'claude' }] },
    catalog: { refresh: async () => undefined, choices: () => [{ id: 'm1' }], current: () => 'm1' },
    models: { defaultOf: () => null },
    workspace: { tree: async () => [{ name: 'a.ts' }], read: spies.read },
    gitReview: { review: async () => ({ files: [] }), diff: async () => ({ diff: '' }) },
    agentPairing: { record: spies.record },
    resolveCwd: (cwd: string) => cwd,
  } as unknown as Container;
  return { deck, spies };
}

async function connect(scopes: AgentScope[], mode = 'plan') {
  const { deck, spies } = fakeDeck(mode);
  const grant: AgentGrant = { node: { id: 'n1', name: 'duet', ip: '100.64.0.9' }, name: 'Duet', scopes, approvedAt: 'x' };
  const server = agentMcpServer(deck, grant, () => ['/work']);
  const [near, far] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: 't', version: '1' });
  await Promise.all([server.connect(far), client.connect(near)]);
  const names = async () => (await client.listTools()).tools.map((tool) => tool.name).sort();
  const call = (name: string, args: Record<string, unknown>) => client.callTool({ name, arguments: args });
  return { client, names, call, spies };
}

const text = (result: unknown): string => ((result as { content: { text: string }[] }).content[0]?.text ?? '');

describe('MCP tools of a paired agent', () => {
  it.each([
    [[], []],
    [['read'], ['get_chat', 'get_chat_config', 'git_diff', 'git_status', 'list_chats', 'list_models']],
    [['files'], ['list_files', 'read_file']],
    [['send'], ['send_message', 'stop_chat']],
    [['create'], ['create_chat']],
  ] as [AgentScope[], string[]][])('offers for %j exactly %j', async (scopes, expected) => {
    expect(await (await connect(scopes)).names()).toEqual(expected);
  });

  it('offers every tool to a grant with full access', async () => {
    const { names } = await connect(['full']);
    expect(await names()).toEqual(await (await connect(['read', 'files', 'send', 'create'])).names());
  });

  it('never offers secrets, phone, memory, approvals, deleting or changing the permission mode', async () => {
    const all = await (await connect(['read', 'files', 'send', 'create'])).names();
    expect(all.filter((name) => /secret|phone|memory|approv|delete|archive|configure|permission|set_mode/.test(name))).toEqual([]);
  });

  it('describes every tool and every parameter', async () => {
    const { client } = await connect(['read', 'files', 'send', 'create']);
    for (const tool of (await client.listTools()).tools) {
      expect(tool.description?.length ?? 0, tool.name).toBeGreaterThan(20);
      for (const [name, schema] of Object.entries((tool.inputSchema.properties ?? {}) as Record<string, { description?: string }>)) {
        expect(schema.description?.length ?? 0, `${tool.name}.${name}`).toBeGreaterThan(5);
      }
    }
  });

  it('lists chats without the archived ones unless asked', async () => {
    const { call } = await connect(['read']);
    expect((JSON.parse(text(await call('list_chats', {}))) as unknown[]).length).toBe(1);
    expect((JSON.parse(text(await call('list_chats', { includeArchived: true }))) as unknown[]).length).toBe(2);
  });

  it('lists the models and efforts of a profile', async () => {
    const { call } = await connect(['read']);
    const parsed = JSON.parse(text(await call('list_models', { profile: 'claude' }))) as { models: unknown[]; efforts: string[]; modes?: unknown };
    expect(parsed.models).toHaveLength(1);
    expect(parsed.efforts.length).toBeGreaterThan(0);
    expect(parsed.modes).toBeUndefined();
  });

  it('sends a message with the model and effort applied first, attributed to the agent, and audits it', async () => {
    const { call, spies } = await connect(['send']);
    await call('send_message', { id: 'c1', text: 'run the tests', model: 'm2', effort: 'high' });
    expect(spies.configure).toHaveBeenCalledWith('c1', { model: 'm2', effort: 'high' });
    expect(spies.sendFromAgent).toHaveBeenCalledWith('c1', 'run the tests', expect.objectContaining({ name: 'Duet' }));
    expect(spies.record).toHaveBeenCalledWith(expect.objectContaining({ kind: 'action', nodeId: 'n1', detail: expect.stringContaining('send_message') }));
  });

  it.each(['acceptEdits', 'auto', 'bypassPermissions'])('sends to and stops a chat that runs without approval (%s mode), like the REST routes', async (mode) => {
    const { call, spies } = await connect(['send'], mode);
    await call('send_message', { id: 'c1', text: 'go' });
    await call('stop_chat', { id: 'c1' });
    expect(spies.sendFromAgent).toHaveBeenCalledWith('c1', 'go', expect.anything());
    expect(spies.interrupt).toHaveBeenCalledWith('c1');
  });

  it('cannot be made to change the permission mode through send_message', async () => {
    const { call, spies } = await connect(['send']);
    await call('send_message', { id: 'c1', text: 'x', mode: 'bypassPermissions' });
    expect(spies.configure).not.toHaveBeenCalledWith('c1', expect.objectContaining({ mode: expect.anything() }));
  });

  it('creates a chat in an allowed folder in the mode that asks, with model and effort', async () => {
    const { call, spies } = await connect(['create']);
    const result = await call('create_chat', { profile: 'claude', cwd: '/work/app', model: 'm2', effort: 'low' });
    expect(JSON.parse(text(result))).toMatchObject({ id: 'new1' });
    expect(spies.configure).toHaveBeenCalledWith('new1', { mode: 'default', model: 'm2', effort: 'low' });
  });

  it('refuses a chat outside the allowed folders', async () => {
    const { call, spies } = await connect(['create']);
    const result = await call('create_chat', { profile: 'claude', cwd: '/etc' });
    expect((result as { isError?: boolean }).isError).toBe(true);
    expect(spies.create).not.toHaveBeenCalled();
  });

  it('starts the new chat with instructions only when it may also send', async () => {
    const onlyCreate = await connect(['create']);
    expect((await onlyCreate.call('create_chat', { profile: 'claude', cwd: '/work/app', instructions: 'go' }) as { isError?: boolean }).isError).toBe(true);
    const both = await connect(['create', 'send']);
    await both.call('create_chat', { profile: 'claude', cwd: '/work/app', instructions: 'go' });
    expect(both.spies.sendFromAgent).toHaveBeenCalledWith('new1', 'go', expect.anything());
  });

  it('never reads a file that holds secrets', async () => {
    const { call, spies } = await connect(['files']);
    expect((await call('read_file', { id: 'c1', path: 'config/.env' }) as { isError?: boolean }).isError).toBe(true);
    expect(spies.read).not.toHaveBeenCalled();
    await call('read_file', { id: 'c1', path: 'src/a.ts' });
    expect(spies.read).toHaveBeenCalledWith('c1', 'src/a.ts');
  });

  it('stops a chat', async () => {
    const { call, spies } = await connect(['send']);
    await call('stop_chat', { id: 'c1' });
    expect(spies.interrupt).toHaveBeenCalledWith('c1');
  });
});
