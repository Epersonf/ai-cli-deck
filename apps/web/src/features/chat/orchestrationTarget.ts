import { z } from 'zod';

/** The chat an orchestration call acted on, and when its message was sent (create and send only). */
export interface ChatTarget {
  chatId: string;
  at: string | null;
}

const ChatInput = z.object({ chat: z.string().min(1) });
const Made = z.object({ id: z.string().min(1), at: z.string().optional() });
const Sent = z.object({ at: z.string().optional() });

const NAME =
  /(?:^|__)(create_chat|send_to_chat|archive_chat|read_chat|notify_when_done|link_chat|unlink_chat)$/;

function json(output: string): unknown {
  try {
    return JSON.parse(output);
  } catch {
    return null;
  }
}

/** Which chat a tool card of the chat tools points at; null when it has none (yet). */
export function orchestrationTarget(
  name: string,
  input: unknown,
  output: string,
): ChatTarget | null {
  const tool = NAME.exec(name)?.[1];
  if (!tool) return null;
  if (tool === 'create_chat') {
    const made = Made.safeParse(json(output));
    return made.success ? { chatId: made.data.id, at: made.data.at ?? null } : null;
  }
  const chat = ChatInput.safeParse(input);
  if (!chat.success) return null;
  const sent = tool === 'send_to_chat' ? Sent.safeParse(json(output)) : null;
  return { chatId: chat.data.chat, at: sent?.success ? (sent.data.at ?? null) : null };
}
