import Fastify from 'fastify';
import websocket from '@fastify/websocket';
import { describe, expect, it, vi } from 'vitest';
import type { ChatEvent, ServerMessage } from '@deck/shared';
import { FakeChatLog } from '../../testing/fakeAgent.js';
import { agentBody, createHarness } from '../../testing/harness.js';
import type { Container } from '../container.js';
import { chatSocket } from './chatSocket.js';

const TURNS = 150;
const turn = (n: number): ChatEvent[] => [
  { t: 'user', id: `u${n}`, text: `ask ${n}`, attachments: [], at: '' },
  { t: 'text', id: `a${n}`, text: `answer ${n}` },
  { t: 'turn-end', error: null, costUsd: null, durationMs: null },
];

async function openLongChat() {
  const log = new FakeChatLog();
  const h = createHarness({ log });
  const { id } = await h.sessions.create(agentBody());
  log.logs.set(id, Array.from({ length: TURNS }, (_, n) => turn(n)).flat());
  const app = Fastify();
  await app.register(websocket);
  chatSocket(app, {
    sessions: h.sessions,
    bus: h.bus,
    approvals: { list: () => [] },
  } as unknown as Container);
  await app.ready();
  const messages: ServerMessage[] = [];
  // The conversation is sent as soon as the socket opens: listen before it can arrive.
  const socket = await app.injectWS(
    `/ws/sessions/${id}`,
    {},
    {
      onInit: (ws) =>
        ws.on('message', (raw) => messages.push(JSON.parse(raw.toString()) as ServerMessage)),
    },
  );
  const of = <T extends ServerMessage['type']>(type: T) =>
    messages.find((m): m is Extract<ServerMessage, { type: T }> => m.type === type);
  return { app, socket, messages, of };
}

describe('a long chat on the socket', { timeout: 20_000 }, () => {
  it('opens with the end of the conversation and gives the earlier steps when asked', async () => {
    const { app, socket, of } = await openLongChat();
    try {
      await vi.waitFor(() => expect(of('replay')).toBeDefined());
      const replay = of('replay');
      expect(replay?.events.length).toBeLessThan(TURNS * 3);
      expect(replay?.start).toBeGreaterThan(0);
      expect(replay?.events[0]?.t).toBe('user');

      socket.send(JSON.stringify({ type: 'older', before: replay?.start }));
      await vi.waitFor(() => expect(of('older')).toBeDefined());
      const older = of('older');
      expect(older?.events.length).toBeGreaterThan(0);
      expect((older?.start ?? 0) + (older?.events.length ?? 0) + (replay?.events.length ?? 0)).toBe(
        TURNS * 3,
      );
    } finally {
      socket.close();
      await app.close();
    }
  });
});
