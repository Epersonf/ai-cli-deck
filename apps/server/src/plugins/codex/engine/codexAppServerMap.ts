import type { ChatEvent } from '@deck/shared';
import type { AgentSink, UsageReading } from '../../../domain/agent.js';
import { providerRetry } from '../../../domain/providerRetry.js';
import { codexUsage } from './codexRollout.js';
import { friendlyError, RETRY_NOISE, type CodexState } from './codexState.js';
import { mapCodexLine } from './codexMap.js';
import { obj, str, type Json } from './codexJson.js';

export interface AppTurn {
  id: string | null;
  state: CodexState;
  startedAt: number;
  tokenUsage: Json | null;
  completion: Json | null;
  finishing: boolean;
}

const itemType: Record<string, string> = {
  agentMessage: 'agent_message',
  commandExecution: 'command_execution',
  fileChange: 'file_change',
  mcpToolCall: 'mcp_tool_call',
  webSearch: 'web_search',
  dynamicToolCall: 'mcp_tool_call',
};

function execItem(source: Json): Json {
  const type = str(source['type']);
  const item: Json = { ...source, type: itemType[type] ?? type };
  if (type === 'commandExecution') {
    item['aggregated_output'] = source['aggregatedOutput'];
    item['exit_code'] = source['exitCode'];
  } else if (type === 'mcpToolCall') {
    item['result'] = source['result'];
  } else if (type === 'dynamicToolCall') {
    item['server'] = source['namespace'];
    item['tool'] = source['tool'];
    item['arguments'] = source['arguments'];
    item['result'] = { content: source['contentItems'] };
  } else if (type === 'imageGeneration') {
    item['result'] = source['savedPath'];
  } else if (type === 'reasoning') {
    const parts = Array.isArray(source['summary']) ? source['summary'] : source['content'];
    item['text'] = Array.isArray(parts) ? parts.join('') : '';
  }
  return item;
}

function eventForTurn(turn: Json, state: CodexState): ChatEvent {
  const status = str(turn['status']);
  const details = obj(turn['error']);
  const message = str(details?.['message']) || state.lastError;
  if (status !== 'failed')
    return { t: 'turn-end', error: null, costUsd: null, durationMs: null };
  const retry = providerRetry(details ?? message ?? 'Codex turn failed');
  return {
    t: 'turn-end',
    error: friendlyError(message || 'The turn failed'),
    ...(retry ? { retry } : {}),
    costUsd: null,
    durationMs: null,
  };
}

export function codexAppServerNotification(
  message: Json,
  threadId: string | null,
  turn: AppTurn | null,
  sink: AgentSink,
): void {
  const method = str(message['method']);
  const params = obj(message['params']);
  if (!params || !turn) return;
  if (str(params['threadId']) && threadId && params['threadId'] !== threadId) return;
  if (str(params['turnId']) && turn.id && params['turnId'] !== turn.id) return;
  if (method === 'thread/tokenUsage/updated') {
    if (params['turnId'] === turn.id) turn.tokenUsage = obj(params['tokenUsage']);
  } else if (method === 'error') {
    if (params['willRetry'] !== true) {
      const error = obj(params['error']);
      const text = str(error?.['message']);
      if (text && !RETRY_NOISE.test(text)) turn.state.lastError = text;
    }
  } else if (method === 'turn/started') {
    const current = obj(params['turn']);
    if (current && (!turn.id || str(current['id']) === turn.id)) turn.id = str(current['id']) || turn.id;
  } else if (method === 'turn/completed') {
    const current = obj(params['turn']);
    if (current && (!turn.id || str(current['id']) === turn.id)) turn.completion = current;
  } else if (method === 'item/agentMessage/delta' || method === 'item/reasoning/summaryTextDelta') {
    const id = str(params['itemId']);
    const delta = str(params['delta']);
    if (id && delta) sink.delta(turn.state.itemPrefix + id, method.includes('reasoning') ? 'thinking' : 'text', delta);
  } else if (method === 'item/started' || method === 'item/completed') {
    const item = obj(params['item']);
    if (!item) return;
    const type = method === 'item/started' ? 'item.started' : 'item.completed';
    mapCodexLine({ type, item: execItem(item) }, turn.state, sink);
  }
}

export function codexAppServerTurnUsage(turn: AppTurn): UsageReading | null {
  const last = obj(turn.tokenUsage?.['last']);
  if (!last) return null;
  const number = (value: unknown): number =>
    typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : 0;
  const input = number(last['inputTokens']);
  const cached = Math.min(input, number(last['cachedInputTokens']));
  const write = number(last['cacheWriteInputTokens']);
  return {
    contextTokens: input + number(last['outputTokens']),
    ...(typeof turn.tokenUsage?.['modelContextWindow'] === 'number'
      ? { contextWindow: turn.tokenUsage['modelContextWindow'] }
      : {}),
    cache: {
      scope: 'turn',
      read: cached,
      write,
      uncached: Math.max(0, input - cached - write),
      ttlMs: null,
    },
    turn: {
      id: turn.state.itemPrefix,
      input,
      cached,
      output: number(last['outputTokens']),
      durationMs: Math.max(0, Date.now() - turn.startedAt),
      at: new Date().toISOString(),
    },
  };
}

export async function codexAppServerUsage(
  env: Record<string, string>,
  threadId: string,
  turn: AppTurn,
): Promise<UsageReading[]> {
  const recent = await codexUsage(env, threadId);
  const current = codexAppServerTurnUsage(turn);
  if (!current) return recent;
  return [...recent.filter((reading) => !reading.turn), current];
}

export function codexAppServerTurnEvent(turn: AppTurn, interrupted: boolean): ChatEvent | null {
  if (!turn.completion) return null;
  const event = eventForTurn(turn.completion, turn.state);
  return interrupted && event.t === 'turn-end' ? { ...event, error: null } : event;
}
