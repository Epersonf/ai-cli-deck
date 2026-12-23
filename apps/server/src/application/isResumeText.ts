import { RESUME_TASKS_LEAD, RESUME_TEXT } from './chatRepair.js';

/** Whether a message is one the deck wrote itself to carry on after a restart, not something a person typed. */
export function isResumeText(text: string): boolean {
  return text === RESUME_TEXT || text.startsWith(RESUME_TASKS_LEAD);
}
