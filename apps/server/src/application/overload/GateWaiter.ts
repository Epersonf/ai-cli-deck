/** One turn waiting at the gate. */
export interface GateWaiter {
  resolve(release: () => void): void;
  reject(error: Error): void;
  signal?: AbortSignal;
  abort?: () => void;
  chatId?: string;
  queuedAt: number;
  lane: string;
  laneOrder: number;
}
