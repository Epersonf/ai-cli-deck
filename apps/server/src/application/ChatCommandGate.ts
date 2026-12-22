import type { CommandGate } from '../domain/agent.js';
import type { ThermalExecutionGate } from './ThermalExecutionGate.js';

/** Gives one chat's commands their turn at the gate when round-robin is by command; by request it does nothing. */
export class ChatCommandGate implements CommandGate {
  private readonly held = new Map<string, () => void>();

  constructor(
    private readonly gate: ThermalExecutionGate,
    private readonly chatId: string,
    private readonly holdsRequestSlot: () => boolean,
  ) {}

  async enter(commandId: string, signal?: AbortSignal): Promise<void> {
    if (this.holdsRequestSlot() || this.gate.settings().schedulingGranularity !== 'command') return;
    this.held.set(commandId, await this.gate.acquire(signal, this.chatId));
  }

  leave(commandId: string): void {
    this.held.get(commandId)?.();
    this.held.delete(commandId);
  }

  releaseAll(): void {
    for (const id of [...this.held.keys()]) this.leave(id);
  }
}
