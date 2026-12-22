import { describe, expect, it, vi } from 'vitest';
import type { TailnetLinkStatus } from './TailnetLinkStatus.js';
import type { TailnetControl } from './TailnetControl.js';
import { TailnetWatchdog } from './TailnetWatchdog.js';

const link = (state: TailnetLinkStatus['state']): TailnetLinkStatus => ({ state, url: null, loginUrl: null });

function setup(states: TailnetLinkStatus['state'][]) {
  let now = 0;
  const queue = [...states];
  const control: TailnetControl = {
    read: vi.fn(async () => link(queue.shift() ?? 'ready')),
    reconnect: vi.fn(async () => link('starting')),
  };
  const dog = new TailnetWatchdog(control, () => now, { graceMs: 20_000, retryMs: 30_000 });
  return { dog, control, advance: (ms: number) => { now += ms; } };
}

describe('TailnetWatchdog', () => {
  it('reconnects once the link stayed down past the grace period', async () => {
    const { dog, control, advance } = setup(['not-connected', 'not-connected', 'ready']);
    await dog.tick();
    expect(control.reconnect).not.toHaveBeenCalled();
    advance(21_000);
    await dog.tick();
    expect(control.reconnect).toHaveBeenCalledTimes(1);
    advance(4_000);
    await dog.tick();
    expect(dog.lastHealMs).toBe(25_000);
  });

  it('never touches a disabled or healthy link and resets the outage when it recovers', async () => {
    const { dog, control, advance } = setup(['disabled', 'ready', 'unavailable', 'ready', 'unavailable']);
    for (let i = 0; i < 5; i++) { advance(25_000); await dog.tick(); }
    expect(control.reconnect).not.toHaveBeenCalled();
  });

  it('waits the retry interval before reconnecting again', async () => {
    const { dog, control, advance } = setup(['error', 'error', 'error', 'error']);
    await dog.tick(); advance(21_000); await dog.tick();
    advance(10_000); await dog.tick();
    expect(control.reconnect).toHaveBeenCalledTimes(1);
    advance(31_000); await dog.tick();
    expect(control.reconnect).toHaveBeenCalledTimes(2);
  });

  it('survives a failing reconnect', async () => {
    const { dog, control, advance } = setup(['error', 'error']);
    vi.mocked(control.reconnect).mockRejectedValue(new Error('boom'));
    await dog.tick(); advance(21_000);
    await expect(dog.tick()).resolves.toBeUndefined();
  });

  it('keeps measuring the outage while the node is starting', async () => {
    const { dog, advance } = setup(['not-connected', 'not-connected', 'starting', 'ready']);
    await dog.tick(); advance(21_000); await dog.tick();
    advance(2_000); await dog.tick();
    advance(2_000); await dog.tick();
    expect(dog.lastHealMs).toBe(25_000);
  });
});
