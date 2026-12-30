import { invalid } from '../errors.js';
import { parseCronField } from './parseCronField.js';
import { wallClock } from './wallClock.js';
import type { WallTime } from './WallTime.js';

const MINUTE = 60_000;
/** Far enough to reach the next leap day. */
const HORIZON = 5 * 366 * 24 * 60 * MINUTE;

/** A five field cron expression: minute, hour, day of month, month, day of week (0 or 7 is Sunday). */
export class CronSchedule {
  private constructor(
    private readonly minutes: Set<number>,
    private readonly hours: Set<number>,
    private readonly days: Set<number>,
    private readonly months: Set<number>,
    private readonly weekdays: Set<number>,
    private readonly anyDay: boolean,
    private readonly anyWeekday: boolean,
  ) {}

  static parse(expression: string): CronSchedule {
    const fields = expression.trim().split(/\s+/);
    const [minute, hour, day, month, weekday] = fields;
    if (fields.length !== 5 || !minute || !hour || !day || !month || !weekday)
      throw invalid('A cron expression needs 5 fields: minute hour day-of-month month day-of-week');
    const weekdays = parseCronField(weekday, 0, 7);
    if (weekdays.delete(7)) weekdays.add(0);
    return new CronSchedule(
      parseCronField(minute, 0, 59),
      parseCronField(hour, 0, 23),
      parseCronField(day, 1, 31),
      parseCronField(month, 1, 12),
      weekdays,
      day.startsWith('*'),
      weekday.startsWith('*'),
    );
  }

  /** The first matching minute strictly after `after`, on the clock of `timeZone`; null when none comes. */
  next(after: number, timeZone: string): number | null {
    const read = wallClock(timeZone);
    let at = (Math.floor(after / MINUTE) + 1) * MINUTE;
    while (at <= after + HORIZON) {
      const wall = read(at);
      if (!this.matchesDay(wall))
        at += (wall.hour < 23 ? (23 - wall.hour) * 60 - wall.minute : 60 - wall.minute) * MINUTE;
      else if (!this.hours.has(wall.hour)) at += (60 - wall.minute) * MINUTE;
      else if (!this.minutes.has(wall.minute)) at += MINUTE;
      else return at;
    }
    return null;
  }

  /** Classic cron: with both day fields restricted, either one is enough. */
  private matchesDay({ month, day, weekday }: WallTime): boolean {
    if (!this.months.has(month)) return false;
    const byDay = this.days.has(day);
    const byWeekday = this.weekdays.has(weekday);
    if (this.anyDay || this.anyWeekday) return (this.anyDay || byDay) && (this.anyWeekday || byWeekday);
    return byDay || byWeekday;
  }
}
