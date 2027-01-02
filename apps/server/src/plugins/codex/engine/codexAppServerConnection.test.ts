import { describe, expect, it } from 'vitest';
import type { AgentConfig, AgentSpec } from '../../../domain/agent.js';
import { CodexAppServerConnection } from './codexAppServerConnection.js';
import { CodexAppServerError } from './codexAppServerProcess.js';
import type { Json } from './codexJson.js';

const config: AgentConfig = { model: null, mode: 'default', effort: null };
const spec = (extra: Partial<AgentSpec> = {}): AgentSpec => ({
  kind: 'codex',
  cwd: '/work',
  env: {},
  model: null,
  mode: 'default',
  effort: null,
  resumeId: 'old-thread',
  fork: false,
  resumeAt: null,
  dropsTurn: null,
  mcpUrl: 'http://127.0.0.1:1/mcp/s1',
  guide: 'guide',
  replay: (_id, text) => `HISTORY\n${text}`,
  ...extra,
});

class FakeServer {
  readonly calls: Array<{ method: string; params: Json }> = [];
  constructor(private readonly resumeError: Error | null) {}
  start(): Promise<void> {
    return Promise.resolve();
  }
  close(): void {}
  request(method: string, params: Json): Promise<Json> {
    this.calls.push({ method, params });
    if ((method === 'thread/resume' || method === 'thread/fork') && this.resumeError) return Promise.reject(this.resumeError);
    if (method === 'turn/start') return Promise.resolve({ turn: { id: 't1' } });
    return Promise.resolve({ thread: { id: method === 'thread/start' ? 'new-thread' : 'old-thread' } });
  }
}

function connect(server: FakeServer, s: AgentSpec) {
  const opened: string[] = [];
  let recovered = 0;
  const connection = new CodexAppServerConnection(
    s,
    (id) => opened.push(id),
    () => undefined,
    () => undefined,
    { server, recovered: () => (recovered += 1) },
  );
  return { connection, opened, recovered: () => recovered };
}
const text = (server: FakeServer): string =>
  JSON.stringify(server.calls.find((c) => c.method === 'turn/start')?.params);

describe('continuing a saved Codex thread', () => {
  it('uses full access in Android proot for thread start and turn', async () => {
    const server = new FakeServer(null);
    const { connection } = connect(server, spec({ resumeId: null, env: { ANDROID_ROOT: '/system' } }));
    await connection.startTurn(config, { id: 'u1', text: 'start', images: [] });
    expect(server.calls[0]?.params).toMatchObject({ sandbox: 'danger-full-access' });
    expect(server.calls[1]?.params).toMatchObject({ sandboxPolicy: { type: 'dangerFullAccess' } });
  });

  it('loads it into the new app-server process before the first turn', async () => {
    const server = new FakeServer(null);
    const { connection, opened } = connect(server, spec());
    await connection.startTurn(config, { id: 'u2', text: 'next', images: [] });
    expect(server.calls.map((c) => c.method)).toEqual(['thread/resume', 'turn/start']);
    expect(server.calls[0]?.params).toMatchObject({ threadId: 'old-thread', excludeTurns: true });
    expect(server.calls[0]?.params).toMatchObject({ approvalPolicy: 'on-request' });
    expect(server.calls[1]?.params).toMatchObject({ approvalPolicy: 'on-request' });
    expect(opened).toEqual(['old-thread']);
  });

  it('loads it only once, however many turns follow', async () => {
    const server = new FakeServer(null);
    const { connection } = connect(server, spec());
    await connection.startTurn(config, { id: 'u2', text: 'a', images: [] });
    await connection.startTurn(config, { id: 'u3', text: 'b', images: [] });
    expect(server.calls.filter((c) => c.method === 'thread/resume')).toHaveLength(1);
  });
});

describe('a Codex thread that is no longer there', () => {
  it('starts a new thread that carries the chat so far, and says so', async () => {
    const server = new FakeServer(new CodexAppServerError('thread not found', -32600, null));
    const { connection, opened, recovered } = connect(server, spec());
    await connection.startTurn(config, { id: 'u2', text: 'next', images: [] });
    expect(server.calls.map((c) => c.method)).toEqual([
      'thread/resume',
      'thread/start',
      'turn/start',
    ]);
    expect(text(server)).toContain('HISTORY');
    expect(JSON.stringify(server.calls[2]?.params)).toContain('new-thread');
    expect(opened).toEqual(['new-thread']);
    expect(recovered()).toBe(1);
  });

  it('does not hide other failures', async () => {
    const server = new FakeServer(new CodexAppServerError('rate limited', 429, null));
    const { connection } = connect(server, spec());
    await expect(connection.startTurn(config, { id: 'u2', text: 'x', images: [] })).rejects.toThrow(
      'rate limited',
    );
  });

  it('does not replace a fork that failed', async () => {
    const server = new FakeServer(new CodexAppServerError('thread not found', -32600, null));
    const { connection } = connect(server, spec({ fork: true }));
    server.calls.length = 0;
    await expect(
      connection.startTurn(config, { id: 'u2', text: 'x', images: [] }),
    ).rejects.toThrow();
  });
});
