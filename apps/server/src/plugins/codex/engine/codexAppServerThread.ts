import type { AgentConfig, AgentSpec } from '../../../domain/agent.js';
import { obj, str, type Json } from './codexJson.js';
import { codexAppServerInput } from './codexAppServerInput.js';
import type { AppServer } from './AppServer.js';
import { codexApproval } from './codexApproval.js';

const sandboxMode = (mode: AgentConfig['mode']): string =>
  mode === 'plan' ? 'read-only' : mode === 'bypassPermissions' ? 'danger-full-access' : 'workspace-write';

const sandboxPolicy = (mode: AgentConfig['mode'], spec: AgentSpec): Json =>
  mode === 'plan'
    ? { type: 'readOnly' }
    : sandboxModeForSpec(mode, spec) === 'danger-full-access'
      ? { type: 'dangerFullAccess' }
      : { type: 'workspaceWrite' };

const sandboxModeForSpec = (mode: AgentConfig['mode'], spec: AgentSpec): string =>
  mode === 'default' && isProot(spec.env) ? 'danger-full-access' : sandboxMode(mode);

function isProot(env: Record<string, string>): boolean {
  return env['ANDROID_ROOT'] !== undefined || env['PREFIX']?.includes('/com.termux/') === true;
}

/** Creates, resumes, or forks one thread using the profile and briefing already chosen by Deck. */
export async function openCodexThread(
  server: Pick<AppServer, 'request'>,
  spec: AgentSpec,
  config: AgentConfig,
): Promise<string> {
  const method = spec.resumeId ? (spec.fork ? 'thread/fork' : 'thread/resume') : 'thread/start';
  const params: Json = {
    cwd: spec.cwd,
    developerInstructions: spec.guide,
    sandbox: sandboxModeForSpec(config.mode, spec),
    ...codexApproval(config.mode),
  };
  if (config.model) params['model'] = config.model;
  // The history would come back as one line, past what Node can hold as a string, and kill the deck.
  if (spec.resumeId) Object.assign(params, { threadId: spec.resumeId, excludeTurns: true });
  const result = await server.request(method, params);
  const thread = obj(result['thread']);
  const id = str(thread?.['id']);
  if (!id) throw new Error('Codex app-server returned no thread id');
  return id;
}

/** Per-turn overrides keep model, effort and permission mode changes effective in a live server. */
export function codexAppServerTurnParams(
  threadId: string,
  spec: AgentSpec,
  config: AgentConfig,
  input: Parameters<typeof codexAppServerInput>[0],
): Json {
  return {
    threadId,
    cwd: spec.cwd,
    input: codexAppServerInput(input),
    ...codexApproval(config.mode),
    sandboxPolicy: sandboxPolicy(config.mode, spec),
    ...(config.model ? { model: config.model } : {}),
    ...(config.effort ? { effort: config.effort } : {}),
    clientUserMessageId: input.id,
  };
}
