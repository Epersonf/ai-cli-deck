import { describe, expect, it } from 'vitest';
import { agentBody, createHarness } from '../testing/harness.js';
import { FakeChatLog } from '../testing/fakeAgent.js';

describe('chats that were working when the server was killed', () => {
  it('carry on by themselves after the restart, once, without anyone typing', async () => {
    const log = new FakeChatLog();
    const first = createHarness({ log });
    const { id } = await first.sessions.create(agentBody());
    await first.sessions.send(id, 'refactor the module');
    first.agent.last.sink.event({ t: 'turn-start' });
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(first.sessions.get(id)?.status).toBe('working');

    // the server process is killed here: a new one starts from what is on disk
    const second = createHarness({ log, stored: first.store.saved });
    const resumed: string[] = [];
    await second.sessions.restore((resumedId) => resumed.push(resumedId));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(resumed).toEqual([id]); // the resume is reported, so the crash journal can note it
    expect(second.agent.runs).toHaveLength(1);
    expect(JSON.stringify(second.agent.last.sent)).toContain('continue');

    // killed again right after resuming: it does not resume twice in a row
    const third = createHarness({ log, stored: second.store.saved });
    const again: string[] = [];
    await third.sessions.restore((resumedId) => again.push(resumedId));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(again).toEqual([]);
    expect(third.agent.runs).toHaveLength(0);
  });
});
