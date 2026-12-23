import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { RESUME_TEXT } from './chatRepair.js';
import { isResumeText } from './isResumeText.js';
import { resumeText } from './resumeText.js';

const user = (text: string): ChatEvent => ({ t: 'user', id: text, text, attachments: [], at: 'x' });
const task = (id: string, title: string, state: 'running' | 'done' | 'failed' | 'stopped'): ChatEvent => ({ t: 'task', id, title, state });
const start: ChatEvent = { t: 'turn-start' };
const end: ChatEvent = { t: 'turn-end', error: null, costUsd: null, durationMs: null };

describe('what the deck says to carry on after a restart', () => {
  it('says only "continue" when a turn was cut and no task was running', () => {
    expect(resumeText([user('hi'), start])).toBe(RESUME_TEXT);
  });

  it('carries on a finished turn when a restart stopped a background task, naming it', () => {
    const text = resumeText([user('build it'), start, task('t1', 'npm run build', 'running'), end]);
    expect(text).toContain('npm run build');
    expect(text?.startsWith(RESUME_TEXT)).toBe(true);
  });

  it('names every stopped task when the turn was cut too', () => {
    const text = resumeText([user('go'), start, task('a', 'tests', 'running'), task('b', 'gradle build', 'running')]);
    expect(text).toContain('tests');
    expect(text).toContain('gradle build');
  });

  it('leaves tasks that already finished out, and does nothing when nothing was cut', () => {
    const events = [user('go'), start, task('a', 'tests', 'running'), task('a', 'tests', 'done'), task('b', 'lint', 'failed'), end];
    expect(resumeText(events)).toBeNull();
    expect(resumeText([user('hi'), start, end])).toBeNull();
  });

  it('names a task once however many times it reported', () => {
    const text = resumeText([user('go'), start, task('a', 'tests', 'running'), task('a', 'tests', 'running'), end]) ?? '';
    expect(text.split('tests')).toHaveLength(2);
  });

  it('does not carry on twice in a row, whatever the first carry-on said', () => {
    expect(resumeText([user(RESUME_TEXT), start])).toBeNull();
    const first = resumeText([user('go'), start, task('a', 'tests', 'running'), end]) ?? '';
    expect(resumeText([user(first), start, task('b', 'again', 'running'), end])).toBeNull();
  });

  it('carries on again once the person wrote something new', () => {
    const first = resumeText([user('go'), start, task('a', 'tests', 'running'), end]) ?? '';
    expect(resumeText([user(first), start, end, user('and now?'), start])).toBe(RESUME_TEXT);
  });

  it('has nothing to carry on without a message from the person', () => {
    expect(resumeText([start])).toBeNull();
  });

  it('keeps a very long list short', () => {
    const many = Array.from({ length: 30 }, (_, i) => task(String(i), `job ${i} ${'x'.repeat(300)}`, 'running'));
    const text = resumeText([user('go'), start, ...many, end]) ?? '';
    expect(text.length).toBeLessThan(2500);
    expect(text).toContain('and 20 more');
  });
});

describe('recognising the deck\'s own carry-on', () => {
  it('knows both forms and not a person\'s sentence', () => {
    expect(isResumeText(RESUME_TEXT)).toBe(true);
    expect(isResumeText(resumeText([user('go'), start, task('a', 'x', 'running'), end]) ?? '')).toBe(true);
    expect(isResumeText('continue with the tests please')).toBe(false);
  });
});
