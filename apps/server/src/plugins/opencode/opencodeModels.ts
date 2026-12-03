import type { ModelListing } from '../../domain/provider.js';
import { homedir } from 'node:os';
import { opencodeCommand, OpenCodeRpc } from './engine/opencodeRpc.js';
import { values } from './engine/opencodeConfig.js';
import { obj, str, type Json } from '../codex/engine/codexJson.js';

function modelListing(session: Json): ModelListing {
  const options = Array.isArray(session['configOptions'])
    ? (session['configOptions'] as Json[])
    : [];
  const model = options.find((item) => item['category'] === 'model');
  const choices = values(model?.['options']).flatMap((item) => {
    const id = str(item['value']) || str(item['id']);
    return id
      ? [
          {
            id,
            label: str(item['name']) || str(item['label']) || id,
            description: str(item['description']) || null,
          },
        ]
      : [];
  });
  return { choices, current: str(model?.['currentValue']) || null };
}

/** Reads the project's enabled model catalog through ACP, without sending a prompt. */
export async function opencodeModels(env: Record<string, string>): Promise<ModelListing> {
  const cwd = env['DECK_OPENCODE_CWD'] || env['HOME'] || homedir();
  const rpc = new OpenCodeRpc(
    cwd,
    env,
    () => undefined,
    () => undefined,
  );
  let sessionId: string | null = null;
  let canDelete = false;
  try {
    const initialized = await rpc.request(
      'initialize',
      {
        protocolVersion: 1,
        clientCapabilities: {},
        clientInfo: { name: 'ai-cli-deck', version: '0.1.0' },
      },
      10_000,
    );
    const capabilities = obj(initialized['agentCapabilities']) ?? {};
    canDelete = Boolean(obj(capabilities['sessionCapabilities'])?.['delete']);
    const opened = await rpc.request('session/new', { cwd, mcpServers: [] }, 20_000);
    sessionId = str(opened['sessionId']) || null;
    return modelListing(opened);
  } finally {
    if (sessionId && canDelete)
      await rpc.request('session/delete', { sessionId }, 5000).catch(() => ({}));
    rpc.close();
  }
}

export function opencodeBinary(env: Record<string, string>): string {
  return opencodeCommand(env);
}
