/** The text a tool call answered with. */
export const text = (result: unknown): string => ((result as { content: { text: string }[] }).content[0]?.text ?? '');
