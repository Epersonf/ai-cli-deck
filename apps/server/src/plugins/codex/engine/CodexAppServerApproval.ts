import type { AgentSink, PermissionAnswer } from '../../../domain/agent.js';
import { str, type Json } from './codexJson.js';

type Pending = { resolve(value: Json): void; response(allow: boolean, always: boolean): Json };

/** Routes Codex app-server approval requests through the chat's existing permission card. */
export class CodexAppServerApproval {
  private readonly pending = new Map<string, Pending>();

  constructor(private readonly sink: AgentSink) {}

  request(method: string, params: Json): Promise<Json> {
    if (!['item/commandExecution/requestApproval', 'item/fileChange/requestApproval', 'item/permissions/requestApproval'].includes(method))
      return Promise.reject(new Error(`Unsupported Codex approval request: ${method}`));
    const id = str(params['approvalId']) || str(params['itemId']);
    if (!id) return Promise.reject(new Error('Codex approval request has no item id'));
    const command = method === 'item/commandExecution/requestApproval';
    const permissions = method === 'item/permissions/requestApproval';
    const actions = Array.isArray(params['availableDecisions']) ? params['availableDecisions'] : [];
    const canAlways = (command && actions.some((action) => action === 'acceptForSession')) || permissions;
    const input: Json = command
      ? { command: params['command'] ?? '', cwd: params['cwd'] ?? '', reason: params['reason'] ?? null }
      : permissions
        ? { permissions: params['permissions'] ?? {}, reason: params['reason'] ?? null }
        : { reason: params['reason'] ?? null, grantRoot: params['grantRoot'] ?? null };
    this.sink.event({
      t: 'permission',
      id,
      tool: command ? 'Bash' : permissions ? 'Permissions' : 'Edit',
      input,
      canAlways,
      reason: str(params['reason']) || null,
    });
    return new Promise((resolve) => this.pending.set(id, {
      resolve,
      response: (allow, always) => permissions
        ? { permissions: allow ? params['permissions'] ?? {} : {}, scope: always ? 'session' : 'turn' }
        : { decision: allow ? (always && canAlways ? 'acceptForSession' : 'accept') : 'decline' },
    }));
  }

  answer(id: string, answer: PermissionAnswer): void {
    const pending = this.pending.get(id);
    if (!pending) return;
    this.pending.delete(id);
    pending.resolve(pending.response(answer.allow, answer.always === true));
    this.sink.event({ t: 'permission-done', id, allowed: answer.allow });
  }
}
