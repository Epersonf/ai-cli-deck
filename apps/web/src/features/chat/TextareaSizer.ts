/** Sizes a chat textarea without forcing layout when the browser can size it from its content. */
export class TextareaSizer {
  constructor(private readonly contentSizing: boolean) {}

  fit(textarea: HTMLTextAreaElement, maxHeight: number): void {
    if (this.contentSizing) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }
}
