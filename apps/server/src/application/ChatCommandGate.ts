import type { CommandGate } from '../domain/agent.js';
import type { ThermalExecutionGate } from './ThermalExecutionGate.js';

/** Gives one chat's commands their turn at the gate when round-robin is by command; by request it does nothing. */
export class ChatCommandGate implements CommandGate {
  private readonly held = new Map<string, () => void>();
  /** Counts the times everything was released, so a slot granted after that is given straight back. */
  private epoch = 0;

  constructor(
    private readonly gate: ThermalExecutionGate,
    private readonly chatId: string,
    private readonly holdsRequestSlot: () => boolean,
  ) {}

  async enter(commandId: string, signal?: AbortSignal): Promise<void> {
    if (this.holdsRequestSlot() || this.gate.settings().schedulingGranularity !== 'command') return;
    const epoch = this.epoch;
    const release = await this.gate.acquire(signal, this.chatId);
    if (epoch !== this.epoch) { release(); return; }
    this.held.get(commandId)?.();
    this.held.set(commandId, release);
  }

  leave(commandId: string): void {
    this.held.get(commandId)?.();
    this.held.delete(commandId);
  }

  releaseAll(): void {
    this.epoch += 1;
    for (const id of [...this.held.keys()]) this.leave(id);
  }
}
