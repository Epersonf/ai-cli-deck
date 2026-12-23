import type { AgentSpec } from '../domain/agent.js';
import { ChatCommandGate } from './ChatCommandGate.js';
import type { ThermalExecutionGate } from './ThermalExecutionGate.js';

/** The right of one chat to run at the gate: waiting for it, holding it, and giving it back. */
export class TurnSlot {
  private waiting: AbortController | null = null;
  private release: (() => void) | null = null;
  private commands: ChatCommandGate | null = null;

  constructor(private readonly gate: ThermalExecutionGate | undefined, private readonly chatId: string | undefined) {}

  /** Asks for the slot; by command (or with no gate) the turn itself needs none. */
  request(controller: AbortController, granted: (release?: () => void) => void, failed: (error: unknown) => void): void {
    this.waiting = controller;
    const { gate } = this;
    if (!gate || gate.settings().schedulingGranularity === 'command') { granted(); return; }
    void gate.acquire(controller.signal, this.chatId).then(granted).catch(failed);
  }

  /** The slot arrived: hold it until `drop`. */
  hold(release?: () => void): void {
    this.release?.();
    this.release = release ?? null;
    this.waiting = null;
  }

  /** Gives the slot back, or leaves the queue if it was still waiting (a delivered turn leaves nothing queued). */
  drop(): void {
    this.waiting?.abort();
    this.waiting = null;
    this.release?.();
    this.release = null;
  }

  /** By command, each command the agent runs takes its turn at the gate instead of the whole request. */
  withCommands(spec: AgentSpec): AgentSpec {
    if (!this.gate || !this.chatId) return spec;
    this.commands = new ChatCommandGate(this.gate, this.chatId, () => this.release !== null);
    return { ...spec, commandGate: this.commands };
  }

  /** The turn is over: any command still holding the gate (its end never reported) lets go. */
  endTurn(): void {
    this.drop();
    this.commands?.releaseAll();
  }

  dropCommands(): void {
    this.commands?.releaseAll();
    this.commands = null;
  }
}
