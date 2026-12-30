import { describe, expect, it } from 'vitest';
import { createRoutineKit } from '../../testing/routineKit.js';

const EVERY_HALF_HOUR = { chatId: 'chat-1', cron: '*/30 * * * *', message: 'go' };

describe('RoutineScheduler', () => {
  it('sends the message once when its time comes', async () => {
    const kit = createRoutineKit();
    const { id } = await kit.service.create(EVERY_HALF_HOUR);
    await kit.scheduler.tick();
    expect(kit.sent).toEqual([]);
    kit.clock.set('2026-12-29T11:30:05Z');
    await kit.scheduler.tick();
    await kit.scheduler.tick();
    expect(kit.sent).toEqual([{ chatId: 'chat-1', text: expect.stringMatching(new RegExp(`^\\[Routine ${id}[^\\n]*\\]\\ngo$`)) }]);
    expect(kit.service.list()[0]?.lastRun).toEqual({ at: '2026-12-29T11:30:05.000Z', outcome: 'sent' });
  });

  it('skips the runs missed while the deck was stopped', async () => {
    const kit = createRoutineKit();
    await kit.service.create(EVERY_HALF_HOUR);
    kit.clock.set('2026-12-29T15:10:00Z');
    const restarted = kit.restartScheduler();
    await restarted.tick();
    expect(kit.sent).toEqual([]);
    kit.clock.set('2026-12-29T15:30:00Z');
    await restarted.tick();
    expect(kit.sent).toHaveLength(1);
  });

  it('runs on demand without advancing the schedule window', async () => {
    const kit = createRoutineKit();
    const routine = await kit.service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'check' });
    const nextRun = kit.service.list()[0]?.nextRun;
    expect(await kit.scheduler.runNow(routine.id)).toBe('sent');
    expect(kit.service.list()[0]).toMatchObject({ nextRun, lastRun: { outcome: 'sent' } });
  });

  it('does not send to an archived chat', async () => {
    const kit = createRoutineKit();
    await kit.service.create(EVERY_HALF_HOUR);
    kit.chats.archive('chat-1');
    kit.clock.set('2026-12-29T11:30:00Z');
    await kit.scheduler.tick();
    expect(kit.sent).toEqual([]);
    expect(kit.service.list()[0]?.lastRun?.outcome).toBe('skippedArchived');
  });

  it('does not pile up while the previous message still waits in the queue', async () => {
    const kit = createRoutineKit();
    const { id } = await kit.service.create(EVERY_HALF_HOUR);
    kit.chats.enqueue('chat-1', `[Routine ${id} · earlier]\ngo`);
    kit.clock.set('2026-12-29T11:30:00Z');
    await kit.scheduler.tick();
    expect(kit.sent).toEqual([]);
    expect(kit.service.list()[0]?.lastRun?.outcome).toBe('skippedQueued');
  });

  it('records a failed delivery', async () => {
    const kit = createRoutineKit();
    await kit.service.create(EVERY_HALF_HOUR);
    kit.chats.fail();
    kit.clock.set('2026-12-29T11:30:00Z');
    await kit.scheduler.tick();
    expect(kit.service.list()[0]?.lastRun?.outcome).toBe('failed');
  });
});
