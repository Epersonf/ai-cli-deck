import type { AgentSink, PermissionAnswer } from '../../../domain/agent.js';
import { jsonList } from './antigravityMap.js';
import { obj, str, type Json } from '../../codex/engine/codexJson.js';
import type { PermissionMode } from '@deck/shared';

/** The only part of an ACP connection permission answers need. */
export interface AcpResponder {
  respond(id: unknown, result: Json): void;
}

interface Permission {
  rpcId: unknown;
  options: Json[];
}

/** Preserve the CLI's offered option ids, including allow-always and cancellation. */
export class AntigravityPermissions {
  private readonly pending = new Map<string, Permission>();
  constructor(
    private readonly sink: AgentSink,
    private readonly rpc: () => AcpResponder | null,
    private readonly prefix = 'agy',
    private readonly mode: () => PermissionMode = () => 'default',
  ) {}

  request(message: Json): void {
    const params = obj(message['params']) ?? {};
    const call = obj(params['toolCall']) ?? {};
    const options = jsonList(params['options']);
    const id = `${this.prefix}:permission:${String(message['id'])}`;
    const mode = this.mode();
    if (mode === 'acceptEdits' || mode === 'bypassPermissions') {
      const kind = str(call['kind']);
      const allow = mode === 'bypassPermissions' || kind === 'edit';
      const option = options.find((item) =>
        allow ? item['kind'] === 'allow_once' : item['kind'] === 'reject_once',
      );
      if (option) {
        this.rpc()?.respond(message['id'], {
          outcome: { outcome: 'selected', optionId: option['optionId'] },
        });
        this.sink.event({ t: 'permission-done', id, allowed: allow });
        return;
      }
    }
    this.pending.set(id, { rpcId: message['id'], options });
    this.sink.event({
      t: 'permission',
      id,
      tool: str(call['title']) || 'tool',
      input: call['rawInput'] ?? call,
      canAlways: options.some((option) => option['kind'] === 'allow_always'),
      reason: null,
    });
  }

  answer(id: string, answer: PermissionAnswer): void {
    const permission = this.pending.get(id);
    if (!permission) return;
    this.pending.delete(id);
    const preferred = answer.allow
      ? answer.always
        ? 'allow_always'
        : 'allow_once'
      : 'reject_once';
    const option =
      permission.options.find((item) => item['kind'] === preferred) ??
      (answer.allow && answer.always
        ? permission.options.find((item) => item['kind'] === 'allow_once')
        : undefined);
    this.rpc()?.respond(permission.rpcId, {
      outcome: option
        ? { outcome: 'selected', optionId: option['optionId'] }
        : { outcome: 'cancelled' },
    });
    this.sink.event({ t: 'permission-done', id, allowed: Boolean(option) && answer.allow });
  }

  cancel(silent = false): void {
    for (const [id, permission] of this.pending) {
      this.rpc()?.respond(permission.rpcId, { outcome: { outcome: 'cancelled' } });
      if (!silent) this.sink.event({ t: 'permission-done', id, allowed: false });
    }
    this.pending.clear();
  }
}
