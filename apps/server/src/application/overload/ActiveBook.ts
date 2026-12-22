/** Who is running at the gate: in total, per chat, and per lane (a lane is one chat's place in the rotation). */
export class ActiveBook {
  total = 0;
  private readonly byChat = new Map<string, number>();
  private readonly byLane = new Map<string, number>();
  private readonly orders = new Map<string, number>();
  private nextOrder = 0;

  orderOf(lane: string): number {
    let order = this.orders.get(lane);
    if (order === undefined) { order = this.nextOrder++; this.orders.set(lane, order); }
    return order;
  }

  laneActive(lane: string): number { return this.byLane.get(lane) ?? 0; }
  chatActive(chatId: string): number { return this.byChat.get(chatId) ?? 0; }

  begin(lane: string, chatId?: string): void {
    this.total += 1;
    this.byLane.set(lane, this.laneActive(lane) + 1);
    if (chatId) this.byChat.set(chatId, this.chatActive(chatId) + 1);
  }

  end(lane: string, chatId?: string): void {
    this.total = Math.max(0, this.total - 1);
    decrement(this.byLane, lane);
    if (chatId) decrement(this.byChat, chatId);
  }

  /** Forgets a lane's place in the rotation once it runs nothing and waits for nothing. */
  prune(lane: string, waiting: boolean): void {
    if (!this.byLane.has(lane) && !waiting) this.orders.delete(lane);
  }
}

function decrement(map: Map<string, number>, key: string): void {
  const left = (map.get(key) ?? 1) - 1;
  if (left <= 0) map.delete(key); else map.set(key, left);
}
