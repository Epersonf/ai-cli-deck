import type { ChatEvent, McpServer } from '@deck/shared';

const EDGE = /[\s`"'<>()\[\]]|[.,;:!?](?=\s|$)/;

/**
 * True when the newest message of the chat was typed by the person (not sent by an agent) and names
 * exactly this server: its URL, or its whole command. Environment variables always need approval.
 */
export function mcpRequestedByUser(events: readonly ChatEvent[], server: McpServer): boolean {
  const last = [...events].reverse().find((event) => event.t === 'user');
  if (!last || last.t !== 'user' || last.origin !== undefined) return false;
  if (server.type === 'stdio' && Object.keys(server.env).length > 0) return false;
  const wanted = server.type === 'stdio' ? [server.command, ...server.args].join(' ') : server.url;
  const { text } = last;
  for (let at = text.indexOf(wanted); at >= 0; at = text.indexOf(wanted, at + 1)) {
    const before = at === 0 || EDGE.test(text.slice(at - 1, at));
    const rest = text.slice(at + wanted.length, at + wanted.length + 2);
    if (before && (rest === '' || EDGE.test(rest))) return true;
  }
  return false;
}
