import type { ChatSignal } from '../../domain/subscription/ChatSignal.js';

/** The JSON a subscriber gets; `text` sums it up (it is what a Claude Code routine reads). */
export function signalBody(signal: ChatSignal, at: string): string {
  const from = signal.sender ? ` from ${signal.sender}` : '';
  const said = signal.message ?? signal.error;
  const text = `${signal.event} in "${signal.title}" (chat ${signal.chatId})${from}${said ? `: ${said}` : ''}`;
  return JSON.stringify({ ...signal, at, text });
}
