/** Adds relevant saved context to the provider prompt while leaving the visible chat message untouched. */
export class MemoryPrompt {
  apply(prompt: string, context: string): string {
    if (context.trim() === '') return prompt;
    return `${prompt}\n\n<deck-memory>\n${context.trim()}\n</deck-memory>`;
  }
}
