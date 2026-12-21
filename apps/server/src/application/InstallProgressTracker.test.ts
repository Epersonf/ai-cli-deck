import { describe, expect, it } from 'vitest';
import { InstallProgressTracker } from './InstallProgressTracker.js';

const plan = [
  { step: 'venv', weight: 10 },
  { step: 'pip', weight: 30 },
  { step: 'browser', weight: 60 },
] as const;

describe('install progress', () => {
  it('has nothing to show before an install starts', () => {
    expect(new InstallProgressTracker().snapshot()).toBeUndefined();
  });

  it('weights each step and never reaches 100 until it is done', () => {
    const tracker = new InstallProgressTracker();
    tracker.start([...plan]);
    expect(tracker.snapshot()).toMatchObject({ state: 'running', percent: 0, step: 'venv' });
    tracker.begin(1);
    expect(tracker.snapshot()).toMatchObject({ percent: 10, step: 'pip' });
    tracker.begin(2);
    tracker.line('Downloading chromium |■■■■    | 50% of 150 MiB');
    expect(tracker.snapshot()?.percent).toBe(70);
    tracker.line('100%');
    expect(tracker.snapshot()?.percent).toBe(99);
    tracker.done();
    expect(tracker.snapshot()).toMatchObject({ state: 'done', percent: 100 });
  });

  it('keeps the bar from moving backwards and ignores versions that are not percentages', () => {
    const tracker = new InstallProgressTracker();
    tracker.start([...plan]);
    tracker.begin(2);
    tracker.line('40%');
    tracker.line('Collecting pydantic==2.5.1');
    tracker.line('12%');
    expect(tracker.snapshot()?.percent).toBe(10 + 30 + 24);
  });

  it('keeps only the last lines and marks a failure', () => {
    const tracker = new InstallProgressTracker();
    tracker.start([...plan]);
    for (let i = 0; i < 100; i += 1) tracker.line(`line ${i}`);
    tracker.fail();
    const snapshot = tracker.snapshot();
    expect(snapshot?.lines).toHaveLength(40);
    expect(snapshot?.lines.at(-1)).toBe('line 99');
    expect(snapshot?.state).toBe('error');
  });
});
