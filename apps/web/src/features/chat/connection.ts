import type { ClientMessage, ServerMessage } from '@deck/shared';
import { openChatSocket, type ChatSocket } from '../../shared/ws/chatSocket';
import { useApprovals } from '../approvals/approvalsStore';
import { useSessions } from '../sessions/sessionsStore';
import { useChats } from './chatStore';
import { useQueue } from './queueStore';

const sockets = new Map<string, ChatSocket>();
const sendTimers = new Map<string, number>();

/** Routes one server message of a session's socket to the store that shows it. */
export function dispatchMessage(sessionId: string, message: ServerMessage): void {
  const chats = useChats.getState();
  switch (message.type) {
    case 'replay':
      chats.replay(sessionId, message);
      break;
    case 'event':
      chats.event(sessionId, message.event);
      break;
    case 'delta':
      chats.delta(sessionId, message);
      break;
    case 'reset':
      chats.reset(sessionId, message.events, message.start);
      break;
    case 'older':
      chats.older(sessionId, message.events, message.start);
      break;
    case 'usage':
      chats.setUsage(sessionId, message.usage);
      break;
    case 'busy':
      chats.setBusy(sessionId, message.busy);
      break;
    case 'queue':
      useQueue.getState().set(sessionId, message.items);
      break;
    case 'config':
      chats.setConfig(sessionId, message.config);
      break;
    case 'status':
      useSessions.getState().upsert(message.session);
      break;
    case 'approval-request':
      useApprovals.getState().receive(message.request);
      break;
    case 'ack':
      window.clearTimeout(sendTimers.get(`${sessionId}:${message.seq}`));
      sendTimers.delete(`${sessionId}:${message.seq}`);
      chats.acknowledge(sessionId, message.seq);
      break;
    case 'pong':
      break;
  }
}

/** Keeps a session's chat connected (also while its pane is hidden); returns what ends it. */
export function connectChat(sessionId: string): () => void {
  const socket = openChatSocket(sessionId, {
    onOpen: () => useChats.getState().setOnline(sessionId, true),
    onClose: () => useChats.getState().setOnline(sessionId, false),
    onMessage: (message) => dispatchMessage(sessionId, message),
  });
  sockets.set(sessionId, socket);
  return () => {
    socket.close();
    if (sockets.get(sessionId) === socket) sockets.delete(sessionId);
    useChats.getState().forget(sessionId);
  };
}

/** Asks the server for the page of steps before the ones shown (nothing happens when there is none). */
export function loadOlder(sessionId: string): void {
  const before = useChats.getState().beginOlder(sessionId);
  if (before !== null) sendChat(sessionId, { type: 'older', before });
}

export function sendChat(sessionId: string, message: ClientMessage): number | undefined {
  const seq = sockets.get(sessionId)?.send(message);
  if (message.type === 'send' && seq !== undefined) {
    const key = `${sessionId}:${seq}`;
    sendTimers.set(
      key,
      window.setTimeout(() => useChats.getState().failSend(sessionId, seq), 12_000),
    );
  }
  return seq;
}

export function retryPending(sessionId: string, seq: number, message: ClientMessage): void {
  const next = sendChat(sessionId, message);
  if (next !== undefined) useChats.getState().retrySend(sessionId, seq, next);
}
