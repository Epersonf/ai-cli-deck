import type { ChatEvent } from '@deck/shared';
import { RESUME_TASKS_LEAD, RESUME_TEXT, closeDangling } from './chatRepair.js';
import { isResumeText } from './isResumeText.js';

const MAX_LISTED = 10;
const MAX_TITLE = 120;

/**
 * What the deck says to carry on after a restart, or null when there is nothing to carry on: a turn the restart cut
 * short, or background tasks it stopped (named, so the agent can start again the ones still needed). It never carries
 * on twice in a row: when the last message is already a carry-on of the deck, the person has to write.
 */
export function resumeText(events: readonly ChatEvent[]): string | null {
  const lastUser = events.findLast((event) => event.t === 'user');
  if (lastUser?.t !== 'user' || isResumeText(lastUser.text)) return null;
  const fixes = closeDangling(events);
  const titles = [...new Set(fixes.flatMap((fix) => (fix.t === 'task' ? [fix.title.slice(0, MAX_TITLE)] : [])))];
  if (titles.length > 0) {
    const more = titles.length > MAX_LISTED ? `; and ${titles.length - MAX_LISTED} more` : '';
    return `${RESUME_TASKS_LEAD} ${titles.slice(0, MAX_LISTED).join('; ')}${more}. Start again the ones that are still needed.`;
  }
  return fixes.some((fix) => fix.t === 'turn-end') ? RESUME_TEXT : null;
}
