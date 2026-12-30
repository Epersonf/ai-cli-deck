import { describe, expect, it } from 'vitest';
import { CronSchedule } from './CronSchedule.js';

const next = (cron: string, from: string, zone = 'UTC'): string | null => {
  const at = CronSchedule.parse(cron).next(Date.parse(from), zone);
  return at === null ? null : new Date(at).toISOString();
};

describe('CronSchedule', () => {
  it('runs every 30 minutes from 9 to 18 on weekdays', () => {
    const cron = '*/30 9-18 * * 1-5';
    expect(next(cron, '2026-12-29T08:00:00Z')).toBe('2026-12-29T09:00:00.000Z');
    expect(next(cron, '2026-12-29T09:00:00Z')).toBe('2026-12-29T09:30:00.000Z');
    expect(next(cron, '2026-12-29T18:30:00Z')).toBe('2026-12-30T09:00:00.000Z');
    expect(next(cron, '2027-01-01T18:30:00Z')).toBe('2027-01-04T09:00:00.000Z');
  });

  it('reads the clock of the given time zone', () => {
    expect(next('0 9 * * *', '2026-12-29T11:00:00Z', 'America/Sao_Paulo')).toBe('2026-12-29T12:00:00.000Z');
    expect(next('0 9 * * *', '2026-12-29T12:00:00Z', 'America/Sao_Paulo')).toBe('2026-12-30T12:00:00.000Z');
  });

  it('accepts lists, stepped ranges and both names of Sunday', () => {
    expect(next('0,15 8-12/2 * * *', '2026-12-29T08:15:00Z')).toBe('2026-12-29T10:00:00.000Z');
    expect(next('0 0 * * 7', '2026-12-29T00:00:00Z')).toBe('2027-01-03T00:00:00.000Z');
  });

  it('matches day of month OR day of week when both are restricted', () => {
    expect(next('0 0 1 * 1', '2026-12-29T00:00:00Z')).toBe('2027-01-01T00:00:00.000Z');
    expect(next('0 0 1 * 1', '2027-01-01T00:00:00Z')).toBe('2027-01-04T00:00:00.000Z');
  });

  it('finds a leap day and gives up on a date that never comes', () => {
    expect(next('0 0 29 2 *', '2026-03-01T00:00:00Z')).toBe('2028-02-29T00:00:00.000Z');
    expect(next('0 0 31 2 *', '2026-01-01T00:00:00Z')).toBeNull();
  });

  it.each(['* * *', '61 * * * *', '*/0 * * * *', 'a * * * *', '5-1 * * * *'])('refuses %s', (cron) => {
    expect(() => CronSchedule.parse(cron)).toThrow();
  });
});
