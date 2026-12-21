/** What happened to a chat that someone watching only its notifications (the AI client) needs to know. */
export type ChatSignal = 'turn-end' | 'error' | 'approval';

const STATUS: Record<ChatSignal, string> = { 'turn-end': 'idle', error: 'error', approval: 'approval' };

const SUMMARY_CHARS = 200;
const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim().slice(0, SUMMARY_CHARS);

/**
 * The structured phone notification of a chat event:
 * - title `deck:<signal>`, stable so a reader can match it;
 * - body `chat=<id> status=<idle|error|approval> titulo=<chat title>` first (the reader sees only the start), then a one-line summary;
 * - key unique to chat, signal and moment, so a later notification never replaces one not yet read.
 */
export function chatSignalNotification(input: {
  signal: ChatSignal;
  chatId: string;
  chatTitle: string;
  summary: string;
  at: number;
  seq: number;
}): { title: string; text: string; key: string } {
  const head = `chat=${input.chatId} status=${STATUS[input.signal]} titulo=${oneLine(input.chatTitle)}`;
  const summary = oneLine(input.summary);
  return {
    title: `deck:${input.signal}`,
    text: summary ? `${head}\n${summary}` : head,
    key: `${input.chatId}:${input.signal}:${input.at}:${input.seq}`,
  };
}
