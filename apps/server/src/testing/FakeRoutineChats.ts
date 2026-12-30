import type { RoutineChats } from '../application/routines/RoutineChats.js';

export class FakeRoutineChats implements RoutineChats {
  readonly sent: { chatId: string; text: string }[] = [];
  private readonly archived = new Set<string>();
  private readonly waiting = new Map<string, string[]>();
  private broken = false;

  constructor(private readonly ids: readonly string[]) {}

  archive(id: string): void {
    this.archived.add(id);
  }

  enqueue(id: string, text: string): void {
    this.waiting.set(id, [...(this.waiting.get(id) ?? []), text]);
  }

  fail(): void {
    this.broken = true;
  }

  exists(id: string): boolean {
    return this.ids.includes(id);
  }

  isArchived(id: string): boolean {
    return this.archived.has(id);
  }

  name(id: string): string {
    return `Name of ${id}`;
  }

  queuedTexts(id: string): string[] {
    return this.waiting.get(id) ?? [];
  }

  send(chatId: string, text: string): Promise<void> {
    if (this.broken) return Promise.reject(new Error('no agent'));
    this.sent.push({ chatId, text });
    return Promise.resolve();
  }
}
