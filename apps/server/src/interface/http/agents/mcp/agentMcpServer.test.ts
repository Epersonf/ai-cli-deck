/* eslint-disable max-lines -- Existing paired-agent MCP integration suite stays together. */
import { describe, expect, it } from 'vitest';
import { connect } from './connectAgent.js';
import type { AgentScope } from '../../../../domain/agents/AgentScope.js';
import { text } from './toolText.js';
import { createRoutineKit } from '../../../../testing/routineKit.js';

describe('MCP tools of a paired agent', () => {
  it.each([
    [[], []],
    [['read'], ['get_chat', 'get_chat_config', 'get_server_log', 'git_diff', 'git_status', 'list_chats', 'list_models']],
    [['files'], ['list_files', 'read_file']],
    [['send'], ['send_message', 'stop_chat']],
    [['create'], ['create_chat']],
  ] as [AgentScope[], string[]][])('offers for %j exactly %j', async (scopes, expected) => {
    expect(await (await connect(scopes)).names()).toEqual(expected);
  });

  it('offers every tool to a grant with full access', async () => {
    const { names } = await connect(['full']);
    const scoped = await (await connect(['read', 'files', 'send', 'create'])).names();
    expect([...(await names())].sort()).toEqual([...scoped, 'add_mcp_server'].sort());
  });

  it('offers routine controls only to paired agents with full access', async () => {
    const routines = createRoutineKit().service;
    const full = await (await connect(['full'], 'plan', undefined, undefined, routines)).names();
    const read = await (await connect(['read'], 'plan', undefined, undefined, routines)).names();
    expect(full).toEqual(expect.arrayContaining(['create_routine', 'list_routines', 'delete_routine', 'run_routine']));
    expect(read).not.toContain('create_routine');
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

  it('lets a paired read agent inspect recent server errors and audits the read', async () => {
    const { call, spies } = await connect(['read']);
    const entries = JSON.parse(text(await call('get_server_log', { limit: 5 }))) as unknown[];
    expect(entries).toEqual([
      {
        at: '2026-12-25T00:00:00.000Z',
        method: 'GET',
        path: '/api/chats/c1',
        status: 500,
        message: 'database connection refused',
      },
    ]);
    expect(spies.serverLog).toHaveBeenCalledWith(5);
    expect(spies.record).toHaveBeenCalledWith(
      expect.objectContaining({ detail: 'mcp get_server_log' }),
    );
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
    const result = await call('send_message', { id: 'c1', text: 'x', mode: 'bypassPermissions' });
    expect((result as { isError?: boolean }).isError).toBe(true);
    expect(spies.configure).not.toHaveBeenCalled();
    expect(spies.sendFromAgent).not.toHaveBeenCalled();
  });

  it('lets full access set the permission mode with a message, like the token', async () => {
    const { call, spies } = await connect(['full']);
    await call('send_message', { id: 'c1', text: 'x', mode: 'plan' });
    expect(spies.configure).toHaveBeenCalledWith('c1', { mode: 'plan' });
    expect(spies.sendFromAgent).toHaveBeenCalled();
  });

  it('lets full access create a chat in any folder, with full access unless it picks another', async () => {
    const { call, spies } = await connect(['full']);
    expect((await call('create_chat', { profile: 'claude', cwd: '/etc' }) as { isError?: boolean }).isError).toBeFalsy();
    expect(spies.configure).toHaveBeenCalledWith('new1', { mode: 'bypassPermissions' });
    await call('create_chat', { profile: 'claude', cwd: '/etc', mode: 'bypassPermissions', instructions: 'go' });
    expect(spies.configure).toHaveBeenCalledWith('new1', { mode: 'bypassPermissions' });
    expect(spies.sendFromAgent).toHaveBeenCalledWith('new1', 'go', expect.anything());
  });

  it('refuses a mode on create_chat without full access', async () => {
    const { call, spies } = await connect(['create']);
    const result = await call('create_chat', { profile: 'claude', cwd: '/work/app', mode: 'plan' });
    expect((result as { isError?: boolean }).isError).toBe(true);
    expect(spies.create).not.toHaveBeenCalled();
  });

  it('creates a chat in an allowed folder with full access, with model and effort', async () => {
    const { call, spies } = await connect(['create']);
    const result = await call('create_chat', { profile: 'claude', cwd: '/work/app', model: 'm2', effort: 'low' });
    expect(JSON.parse(text(result))).toMatchObject({ id: 'new1' });
    expect(spies.configure).toHaveBeenCalledWith('new1', { mode: 'bypassPermissions', model: 'm2', effort: 'low' });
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
