import type { ChatOrigin } from '@deck/shared';

/** What the agent reads for a message another chat sent: the text, headed by who sent it and when. */
export function originPrompt(text: string, origin: ChatOrigin): string {
  return `[Message from another chat: "${origin.name}" (id ${origin.sessionId}) at ${origin.at}. Reply with the send_to_chat tool if an answer is needed.]\n${text}`;
}
