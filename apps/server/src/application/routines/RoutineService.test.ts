import { describe, expect, it } from 'vitest';
import { createRoutineKit } from '../../testing/routineKit.js';

describe('RoutineService', () => {
  it('creates a routine in the time zone of the owner and lists it with its next run', async () => {
    const { service } = createRoutineKit();
    await service.rememberTimeZone('America/Sao_Paulo');
    await service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: ' check the builds ' });
    expect(service.list()).toEqual([
      expect.objectContaining({
        message: 'check the builds',
        timeZone: 'America/Sao_Paulo',
        chatName: 'Name of chat-1',
        nextRun: '2026-12-29T12:00:00.000Z',
        lastRun: null,
      }),
    ]);
  });

  it('falls back to the server time zone and prefers an explicit one', async () => {
    const { service } = createRoutineKit();
    const plain = await service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'a' });
    const asked = await service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'b', timeZone: 'Europe/Lisbon' });
    expect([plain.timeZone, asked.timeZone]).toEqual(['UTC', 'Europe/Lisbon']);
  });

  it('runs a routine immediately without changing its schedule', async () => {
    const kit = createRoutineKit();
    const routine = await kit.service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'check' });
    const nextRun = routine.nextRun;
    const result = await kit.service.runNow(routine.id);
    expect(result).toBe('sent');
    expect(kit.service.list()[0]).toMatchObject({ nextRun, lastRun: { at: '2026-12-29T11:10:00.000Z', outcome: 'sent' } });
    expect(kit.sent).toHaveLength(1);
  });

  it.each(['archived', 'queued', 'failed'] as const)('records manual run outcome: %s', async (state) => {
    const kit = createRoutineKit();
    const routine = await kit.service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'check' });
    if (state === 'archived') kit.chats.archive('chat-1');
    if (state === 'queued') kit.chats.enqueue('chat-1', `[Routine ${routine.id} · earlier]\\ngo`);
    if (state === 'failed') kit.chats.fail();
    const outcome = await kit.service.runNow(routine.id);
    expect(outcome).toBe({ archived: 'skippedArchived', queued: 'skippedQueued', failed: 'failed' }[state]);
    expect(kit.service.list()[0]?.lastRun?.outcome).toBe(outcome);
  });

  it.each([
    [{ chatId: 'gone', cron: '0 9 * * *', message: 'a' }, /Chat gone/],
    [{ chatId: 'chat-1', cron: 'nope', message: 'a' }, /5 fields/],
    [{ chatId: 'chat-1', cron: '0 0 31 2 *', message: 'a' }, /never/],
    [{ chatId: 'chat-1', cron: '0 9 * * *', message: '  ' }, /empty/],
    [{ chatId: 'chat-1', cron: '0 9 * * *', message: 'a', timeZone: 'Mars/Base' }, /time zone/],
  ])('refuses %o', async (input, reason) => {
    const { service } = createRoutineKit();
    await expect(service.create(input)).rejects.toThrow(reason);
    expect(service.list()).toEqual([]);
  });

  it('removes one routine, or all routines of a deleted chat', async () => {
    const { service } = createRoutineKit();
    const first = await service.create({ chatId: 'chat-1', cron: '0 9 * * *', message: 'a' });
    await service.create({ chatId: 'chat-2', cron: '0 9 * * *', message: 'b' });
    await service.remove(first.id);
    await expect(service.remove(first.id)).rejects.toThrow(/Routine/);
    expect(service.hasAny()).toBe(true);
    await service.removeForChat('chat-2');
    expect(service.hasAny()).toBe(false);
  });
});
