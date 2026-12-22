import { orderCandidates, type SchedulingAlgorithm } from '../SchedulingAlgorithm.js';
import type { ActiveBook } from './ActiveBook.js';
import type { GateWaiter } from './GateWaiter.js';

/** The first waiting turn that may run now, picking among chats the way the algorithm says. */
export function nextLane(waiters: readonly GateWaiter[], book: ActiveBook, algorithm: SchedulingAlgorithm, lastOrder: number, eligible: (waiter: GateWaiter) => boolean): { index: number; lane: string } | null {
  const firstByLane = new Map<string, { lane: string; index: number; order: number; active: number }>();
  waiters.forEach((waiter, index) => {
    if (!firstByLane.has(waiter.lane)) firstByLane.set(waiter.lane, { lane: waiter.lane, index, order: waiter.laneOrder, active: book.laneActive(waiter.lane) });
  });
  for (const { lane, index } of orderCandidates(algorithm, [...firstByLane.values()], lastOrder)) {
    const waiter = waiters[index];
    if (waiter && eligible(waiter)) return { index, lane };
  }
  return null;
}
