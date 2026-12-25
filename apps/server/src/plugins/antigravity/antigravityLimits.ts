import { tmpdir } from 'node:os';
import type { AccountLimit } from '../../domain/agent.js';
import { obj, str, type Json } from '../codex/engine/codexJson.js';
import { AntigravityRpc } from './engine/antigravityRpc.js';

const GROUP = /^\s*-\s*\*\*(.+?)\*\*\s*$/;
const WINDOW =
  /^\s*-\s*(.+?) Limit Remaining:\s*([\d.]+)%(?:\s*\(resets (\d{4}-\d\d-\d\d) (\d\d:\d\d) UTC\))?/;

const slug = (text: string): string => text.toLowerCase().replace(/[^a-z0-9]+/g, '_');

/** The quota section of `agy`'s `/usage` answer, one window per line, grouped by model family. */
export function parseAntigravityUsage(text: string): AccountLimit[] {
  let group = '';
  return text.split('\n').flatMap((line): AccountLimit[] => {
    group = GROUP.exec(line)?.[1] ?? group;
    const found = WINDOW.exec(line);
    if (!found) return [];
    const [, name = '', remaining = '', day, time] = found;
    const window = /week/i.test(name) ? 'seven_day' : /hour/i.test(name) ? 'five_hour' : slug(name);
    const label = `${name} limit`;
    return [
      {
        key: group && !/gemini/i.test(group) ? `${slug(group)}_${window}` : window,
        label: group && !/gemini/i.test(group) ? `${group}: ${label}` : label,
        used: Math.min(1, Math.max(0, 1 - Number(remaining) / 100)),
        resetsAt: day ? `${day}T${time}:00.000Z` : null,
      },
    ];
  });
}

/** Asks the account its quota with the `/usage` command, which spends no model tokens. */
export async function antigravityLimits(env: Record<string, string>): Promise<AccountLimit[]> {
  let answer = '';
  const cwd = tmpdir();
  const rpc = new AntigravityRpc(
    cwd,
    env,
    (message: Json) => {
      const update = obj(obj(message['params'])?.['update']);
      if (update?.['sessionUpdate'] === 'agent_message_chunk')
        answer += str(obj(update['content'])?.['text']);
    },
    () => undefined,
  );
  try {
    await rpc.request('initialize', { protocolVersion: 1, clientCapabilities: {} });
    const session = await rpc.request('session/new', { cwd, mcpServers: [] });
    await rpc.request('session/prompt', {
      sessionId: str(session['sessionId']),
      prompt: [{ type: 'text', text: '/usage' }],
    });
    return parseAntigravityUsage(answer);
  } finally {
    rpc.close();
  }
}
