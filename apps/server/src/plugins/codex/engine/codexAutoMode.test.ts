import { describe, expect, it } from 'vitest';
import { AGENT_MODES } from '@deck/shared';
import type { AgentConfig, AgentSpec, UserInput } from '../../../domain/agent.js';
import manifest from '../manifest.json' with { type: 'json' };
import { codexApproval } from './codexApproval.js';
import { codexAppServerTurnParams, openCodexThread } from './codexAppServerThread.js';

const spec: AgentSpec = {
  kind: 'codex',
  cwd: '/work',
  env: { ANDROID_ROOT: '/system' },
  model: null,
  mode: 'auto',
  effort: null,
  resumeId: null,
  fork: false,
  resumeAt: null,
  dropsTurn: null,
  mcpUrl: 'http://127.0.0.1:1/mcp/s',
  guide: '',
};
const config: AgentConfig = { model: null, mode: 'auto', effort: null, autoCompact: null };
const input: UserInput = { id: 'u1', text: 'hi', images: [] };

describe('Codex auto mode', () => {
  it('sends approval requests to the automatic reviewer, never to the person', () => {
    expect(codexApproval('auto')).toEqual({ approvalPolicy: 'on-request', approvalsReviewer: 'auto_review' });
  });

  it('gives the reviewer back to the person or to nobody in the other modes', () => {
    expect(codexApproval('default')).toEqual({ approvalPolicy: 'on-request', approvalsReviewer: 'user' });
    expect(codexApproval('plan')).toEqual({ approvalPolicy: 'never', approvalsReviewer: 'user' });
    expect(codexApproval('bypassPermissions')).toEqual({ approvalPolicy: 'never', approvalsReviewer: 'user' });
  });

  it('keeps the workspace sandbox on Android, unlike full access', async () => {
    const params: unknown[] = [];
    await openCodexThread(
      { request: (_method, sent) => (params.push(sent), Promise.resolve({ thread: { id: 't1' } })) },
      spec,
      config,
    );
    expect(params[0]).toMatchObject({ sandbox: 'workspace-write', approvalsReviewer: 'auto_review' });
    expect(codexAppServerTurnParams('t1', spec, config, input)).toMatchObject({
      sandboxPolicy: { type: 'workspaceWrite' },
      approvalPolicy: 'on-request',
      approvalsReviewer: 'auto_review',
    });
  });

  it('is offered by the plugin and by legacy profiles', () => {
    expect(manifest.features.modes).toContain('auto');
    expect(AGENT_MODES['codex']).toContain('auto');
  });
});
