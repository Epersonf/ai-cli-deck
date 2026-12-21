import type { DeckEvent } from '../domain/events.js';
import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';
import { TurnNotifier } from './TurnNotifier.js';

function setup(isViewed?: (id: string) => boolean) {
  const h = createHarness();
  const phone: Array<[string, string, unknown]> = [];
  new TurnNotifier({
    bus: h.bus,
    phone: { request: (m, p, b) => (phone.push([m, p, b]), Promise.resolve(null)) },
    label: (id) => h.sessions.get(id)?.name ?? id,
    ...(isViewed && { isViewed }),
  }).start();
  const notes = () =>
    h.events.filter((e): e is Extract<DeckEvent, { kind: 'notify' }> => e.kind === 'notify');
  return { h, phone, notes };
}

describe('telling the person an answer is done', () => {
  it('notifies every device and the phone with the chat name and the first line of the answer', async () => {
    const { h, phone, notes } = setup();
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'go');
    h.agent.last.reply('\nAll done.\nSecond line');
    expect(notes()).toEqual([
      { kind: 'notify', sessionId: id, title: id, text: 'All done.', reason: 'done' },
    ]);
    expect(phone).toEqual([
      [
        'POST',
        '/notify',
        {
          title: 'deck:turn-end',
          text: `chat=${id} status=idle titulo=${id}\nAll done.`,
          sessionId: id,
          key: expect.stringMatching(new RegExp(`^${id}:turn-end:\\d+:1$`)),
        },
      ],
    ]);
  });

  it('says why an answer failed (without the sign-in marker) and when approval is needed', async () => {
    const { h, notes, phone } = setup();
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'go');
    h.agent.last.sink.event({
      t: 'permission',
      id: 'p',
      tool: 'Bash',
      input: {},
      canAlways: false,
      reason: null,
    });
    h.agent.last.sink.event({
      t: 'turn-end',
      error: 'Not logged in',
      costUsd: null,
      durationMs: null,
    });
    expect(phone.map(([, , body]) => (body as { title: string; key: string }).title)).toEqual(['deck:approval', 'deck:error']);
    expect(new Set(phone.map(([, , body]) => (body as { key: string }).key)).size).toBe(2);
    expect(notes().map((n) => [n.reason, n.text])).toEqual([
      ['permission', 'Needs approval: Bash'],
      ['error', 'Not logged in'],
    ]);
  });

  it('does not notify for an answer the person stopped', async () => {
    const { h, notes } = setup();
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'go');
    h.sessions.interrupt(id);
    h.agent.last.sink.event({ t: 'turn-end', error: null, costUsd: null, durationMs: null });
    expect(notes()).toEqual([]);
    await h.sessions.send(id, 'again');
    h.agent.last.reply('ok');
    expect(notes()).toHaveLength(1);
  });
});

describe('a chat the person is looking at', () => {
  it('sends every turn event to the phone while keeping device notifications quiet', async () => {
    const { h, phone, notes } = setup(() => true);
    const { id } = await h.sessions.create(agentBody());
    await h.sessions.send(id, 'go');
    h.agent.last.reply('All done.');
    expect(notes()).toEqual([]);
    expect(phone).toHaveLength(1);
    expect((phone[0]?.[2] as { title: string; text: string; key: string })).toMatchObject({
      title: 'deck:turn-end',
      text: `chat=${id} status=idle titulo=${id}\nAll done.`,
    });
  });
});
