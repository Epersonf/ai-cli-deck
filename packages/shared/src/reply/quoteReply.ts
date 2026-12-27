/** The message that answers another one, as the agent of a chat reads it: the quoted line, then the answer. */
export function quoteReply(reply: { author: string; excerpt: string } | null, text: string): string {
  return reply ? `> ${reply.author}: ${reply.excerpt}\n\n${text}`.trim() : text;
}
