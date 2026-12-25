import { describe, expect, it } from 'vitest';
import type { WorktreePort } from '../domain/ports.js';
import { createHarness, agentBody } from '../testing/harness.js';
import { ApprovalService, worktreePathFor } from './ApprovalService.js';

function setup() {
  const h = createHarness();
  const added: Array<{ repoDir: string; branch: string; targetPath: string }> = [];
  const worktrees: WorktreePort = {
    add: (input) => {
      added.push(input);
      return Promise.resolve();
    },
  };
  const approvals = new ApprovalService({
    sessions: h.sessions,
    worktrees,
    system: h.system,
    bus: h.bus,
  });
  return { h, approvals, added };
}

describe('ApprovalService worktree flow', () => {
  it('proposing never touches git', async () => {
    const { h, approvals, added } = setup();
    const { id } = await h.sessions.create(agentBody('/work', true));
    const request = approvals.propose(id, 'parallel work');
    expect(request).toMatchObject({ status: 'pending', resultPath: null, kind: 'worktree' });
    expect(added).toHaveLength(0);
    expect(h.sessions.get(id)?.cwd).toBe('/work');
  });

  it('refuses proposals when worktrees are off for the session', async () => {
    const { h, approvals } = setup();
    const { id } = await h.sessions.create(agentBody('/work', false));
    expect(() => approvals.propose(id, 'why')).toThrow('disabled');
  });

  it('creates the worktree only after approval and updates the session', async () => {
    const { h, approvals, added } = setup();
    const { id } = await h.sessions.create(agentBody('/work', true));
    const request = approvals.propose(id, 'why');
    const done = await approvals.decide(request.id, 'approve');
    expect(added).toEqual([
      { repoDir: '/work', branch: `deck/${id}`, targetPath: worktreePathFor('/work', id) },
    ]);
    expect(done).toMatchObject({ status: 'approved', resultPath: `/work-deck-${id}` });
    expect(h.sessions.get(id)).toMatchObject({ cwd: `/work-deck-${id}` });
    expect(approvals.get(request.id).status).toBe('approved');
  });

  it('rejecting never creates a worktree', async () => {
    const { h, approvals, added } = setup();
    const { id } = await h.sessions.create(agentBody('/work', true));
    const request = approvals.propose(id, 'why');
    expect((await approvals.decide(request.id, 'reject')).status).toBe('rejected');
    expect(added).toHaveLength(0);
    expect(h.sessions.get(id)?.worktree.path).toBeNull();
  });

  it('cannot decide twice and reuses the pending request', async () => {
    const { h, approvals } = setup();
    const { id } = await h.sessions.create(agentBody('/work', true));
    const first = approvals.propose(id, 'a');
    expect(approvals.propose(id, 'b').id).toBe(first.id);
    await approvals.decide(first.id, 'reject');
    await expect(approvals.decide(first.id, 'approve')).rejects.toThrow('already rejected');
  });

  it('keeps the request pending when git fails', async () => {
    const h = createHarness();
    const failing: WorktreePort = { add: () => Promise.reject(new Error('git boom')) };
    const approvals = new ApprovalService({
      sessions: h.sessions,
      worktrees: failing,
      system: h.system,
      bus: h.bus,
    });
    const { id } = await h.sessions.create(agentBody('/work', true));
    const request = approvals.propose(id, 'why');
    await expect(approvals.decide(request.id, 'approve')).rejects.toThrow('git boom');
    expect(approvals.get(request.id).status).toBe('pending');
    expect(h.sessions.get(id)?.worktree.path).toBeNull();
  });
});

describe('ApprovalService folder flow', () => {
  it('only moves the session base folder once the user approves', async () => {
    const { h, approvals } = setup();
    const { id } = await h.sessions.create(agentBody('/work', false));
    const request = await approvals.proposeFolder(id, '/work', 'x').catch((e: Error) => e);
    expect(request).toBeInstanceOf(Error); // already based there

    const asked = await approvals.proposeFolder(id, '/other', 'work mostly here');
    expect(asked).toMatchObject({ kind: 'folder', status: 'pending', path: '/other' });
    expect(h.sessions.get(id)?.cwd).toBe('/work');
    expect((await approvals.proposeFolder(id, '/other', 'again')).id).toBe(asked.id);

    const done = await approvals.decide(asked.id, 'approve');
    expect(done).toMatchObject({ status: 'approved', resultPath: '/other' });
    expect(h.sessions.get(id)?.cwd).toBe('/other');
  });

  it('rejecting leaves the folder alone', async () => {
    const { h, approvals } = setup();
    const { id } = await h.sessions.create(agentBody('/work', false));
    const asked = await approvals.proposeFolder(id, '/other', 'why');
    await approvals.decide(asked.id, 'reject');
    expect(h.sessions.get(id)?.cwd).toBe('/work');
  });
});

describe('ApprovalService MCP flow', () => {
  it('adds the server, secrets included, only after approval', async () => {
    const h = createHarness();
    const added: unknown[] = [];
    const approvals = new ApprovalService({
      sessions: h.sessions,
      worktrees: { add: () => Promise.resolve() },
      system: h.system,
      bus: h.bus,
      mcp: { add: (_, server) => Promise.resolve(void added.push(server)) },
    });
    const { id } = await h.sessions.create(agentBody('/work', false));
    const server = { type: 'http' as const, name: 'x', url: 'https://a.test', headers: { k: 'v' } };
    const request = approvals.proposeMcp(id, server, 'why');
    expect(request.mcp).toMatchObject({ target: 'https://a.test', secrets: ['k'] });
    expect(added).toHaveLength(0);
    await approvals.decide(request.id, 'approve');
    expect(added).toEqual([server]);
  });
});
