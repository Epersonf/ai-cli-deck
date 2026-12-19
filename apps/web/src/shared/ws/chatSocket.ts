import { ServerMessageSchema, TOKEN_QUERY, WS_PATH } from '@deck/shared';
import type { ClientMessage, ServerMessage } from '@deck/shared';
import { socketUrl as deckSocket } from '../api/base';
import { getToken } from '../api/token';
import { createOutbox } from './inputOutbox';

export interface SocketHandlers {
  onOpen(): void;
  onMessage(message: ServerMessage): void;
  onClose(): void;
}

export interface ChatSocket {
  send(message: ClientMessage): number | undefined;
  close(): void;
}

const NOT_FOUND_CLOSE = 4404;
/** Silence this long makes the client ask; a link that stays silent for `DEAD_MS` is dropped and rebuilt. */
const QUIET_MS = 3500;
const DEAD_MS = 12_000;
const WATCH_MS = 2000;
/** An unconfirmed message older than this is not sent again after a reconnect (it would surprise the user). */
const OUTBOX_MAX_AGE_MS = 60_000;

function sessionSocketUrl(sessionId: string): string {
  const token = getToken();
  const query = token === null ? '' : `?${TOKEN_QUERY}=${encodeURIComponent(token)}`;
  return deckSocket(`${WS_PATH}/${encodeURIComponent(sessionId)}${query}`);
}

/** WebSocket for one session's chat with automatic reconnect (the server replays the conversation). */
export function openChatSocket(sessionId: string, handlers: SocketHandlers): ChatSocket {
  let socket: WebSocket | null = null;
  let stopped = false;
  let attempt = 0;
  let lastHeard = Date.now();
  let retry: number | undefined;
  let watchdog: number | undefined;
  const cid = Math.random().toString(36).slice(2, 12);
  const outbox = createOutbox(OUTBOX_MAX_AGE_MS);

  const raw = (message: ClientMessage): void => {
    if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
  };
  /** A `send` waits in the outbox until the server confirms it; every other message is fire and forget. */
  const send = (message: ClientMessage): number | undefined => {
    if (message.type !== 'send') {
      raw(message);
      return undefined;
    }
    const seq = outbox.add(JSON.stringify(message));
    raw({ ...message, cid, seq });
    return seq;
  };

  const connect = (): void => {
    window.clearTimeout(retry);
    const ws = new WebSocket(sessionSocketUrl(sessionId));
    socket = ws;
    ws.onopen = () => {
      attempt = 0;
      lastHeard = Date.now();
      // Whatever the server never confirmed goes again; it applies each number once.
      for (const item of outbox.pending()) {
        raw({ ...(JSON.parse(item.data) as ClientMessage), cid, seq: item.seq } as ClientMessage);
      }
      handlers.onOpen();
      window.clearInterval(watchdog);
      watchdog = window.setInterval(watch, WATCH_MS);
    };
    ws.onmessage = (event: MessageEvent<unknown>) => {
      lastHeard = Date.now();
      if (typeof event.data !== 'string') return;
      try {
        const parsed = ServerMessageSchema.safeParse(JSON.parse(event.data));
        if (!parsed.success) return;
        if (parsed.data.type === 'ack') outbox.ack(parsed.data.seq);
        handlers.onMessage(parsed.data);
      } catch {
        // ignore malformed frames
      }
    };
    ws.onclose = (event) => {
      if (socket !== ws) return; // an older link that was replaced
      window.clearInterval(watchdog);
      handlers.onClose();
      if (stopped || event.code === NOT_FOUND_CLOSE) return;
      attempt += 1;
      retry = window.setTimeout(connect, Math.min(500 * 2 ** attempt, 5000));
    };
  };

  /** A phone's link often dies without a close event: ask when it is quiet, rebuild it when it stays so. */
  const watch = (): void => {
    const quiet = Date.now() - lastHeard;
    if (quiet > DEAD_MS) socket?.close();
    else if (quiet > QUIET_MS) raw({ type: 'ping' });
  };

  /** Back on the network or on screen: do not wait out the backoff, and check the link we have. */
  const wake = (): void => {
    if (stopped || document.visibilityState === 'hidden') return;
    if (!socket || socket.readyState === WebSocket.CLOSED) {
      attempt = 0;
      connect();
    } else if (socket.readyState === WebSocket.OPEN) {
      lastHeard = Math.min(lastHeard, Date.now() - DEAD_MS + 3000); // must answer within ~3 s
      raw({ type: 'ping' });
    }
  };
  window.addEventListener('online', wake);
  document.addEventListener('visibilitychange', wake);

  connect();
  return {
    send,
    close: () => {
      stopped = true;
      window.clearInterval(watchdog);
      window.clearTimeout(retry);
      window.removeEventListener('online', wake);
      document.removeEventListener('visibilitychange', wake);
      socket?.close();
    },
  };
}
