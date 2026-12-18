import type { ChatMessageOrigin, ImageInput } from '@deck/shared';
import type { ChatBook } from './ChatBook.js';
import { MemoryPrompt } from './MemoryPrompt.js';
import type { TurnRunner } from './TurnRunner.js';
import type { LuaPlugins } from './LuaPlugins.js';

interface Deps {
  id: string;
  book: ChatBook;
  run: TurnRunner;
  uuid(): string;
  now(): Date;
  memoryContext?(query: string): Promise<string>;
  luaPlugins?: LuaPlugins;
}

/** Prepares user input for the active agent while keeping visible chat text unchanged. */
export class ChatSender {
  private readonly memoryPrompt = new MemoryPrompt();

  constructor(private readonly deps: Deps) {}

  async prompt(query: string, prompt: string): Promise<string> {
    let withMemory = prompt;
    try {
      withMemory = this.memoryPrompt.apply(prompt, (await this.deps.memoryContext?.(query)) ?? '');
    } catch {
      return withMemory;
    }
    try { return this.deps.luaPlugins?.prompt(withMemory) ?? withMemory; }
    catch { return withMemory; }
  }

  submit(
    text: string,
    images: readonly ImageInput[],
    prompt: string,
    origin?: ChatMessageOrigin,
  ): void {
    const attachments = images.map((image) => ({ mediaType: image.mediaType, name: image.name ?? null }));
    const id = this.deps.uuid();
    this.deps.book.add({
      t: 'user', id, text, attachments, at: this.deps.now().toISOString(),
      ...(origin ? { origin } : {}),
    });
    this.deps.run.enqueue(id, prompt, images);
  }

  async steer(busy: boolean, text: string, images: readonly ImageInput[]): Promise<boolean> {
    if (!busy) return false;
    const id = this.deps.uuid();
    const prompt = await this.prompt(text, text);
    return this.deps.run.steer({ id, text: prompt, images }, () => {
      this.deps.book.add({
        t: 'user', id, text,
        attachments: images.map((image) => ({ mediaType: image.mediaType, name: image.name ?? null })),
        at: this.deps.now().toISOString(),
      });
    });
  }
}
