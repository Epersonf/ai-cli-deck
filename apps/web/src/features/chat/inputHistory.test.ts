import { describe, expect, it } from 'vitest';
import { START, nextMode, shellCommand, stepHistory } from './inputHistory';

const must = <T>(value: T | null): T => {
  if (value === null) throw new Error('expected a step');
  return value;
};

describe('walking the sent messages', () => {
  const sent = ['one', 'two', 'three'];
  it('goes back from the newest and returns to the draft', () => {
    const a = must(stepHistory(sent, START, 'half typed', 'up'));
    expect(a.text).toBe('three');
    const b = must(stepHistory(sent, a.cursor, 'three', 'up'));
    expect(b.text).toBe('two');
    const c = must(stepHistory(sent, b.cursor, 'two', 'down'));
    const d = stepHistory(sent, c.cursor, 'three', 'down');
    expect(d).toEqual({ text: 'half typed', cursor: START });
  });
  it('stays on the oldest, and does nothing without history or when not browsing down', () => {
    let step = must(stepHistory(sent, START, '', 'up'));
    for (let i = 0; i < 5; i += 1) step = must(stepHistory(sent, step.cursor, '', 'up'));
    expect(step.text).toBe('one');
    expect(stepHistory([], START, '', 'up')).toBeNull();
    expect(stepHistory(sent, START, 'x', 'down')).toBeNull();
  });
});

describe('Shift+Tab', () => {
  it('cycles the modes but never into one that runs without asking', () => {
    const modes = ['default', 'acceptEdits', 'plan', 'bypassPermissions'] as const;
    expect(nextMode(modes, 'default')).toBe('acceptEdits');
    expect(nextMode(modes, 'plan')).toBe('default');
    expect(nextMode(['default', 'bypassPermissions'], 'default')).toBeNull();
  });
});

describe('the ! prefix', () => {
  it('takes a shell command', () => {
    expect(shellCommand('!ls -la')).toBe('ls -la');
    expect(shellCommand('! git status')).toBe('git status');
  });
  it('leaves plain text alone', () => {
    expect(shellCommand('!!')).toBeNull();
    expect(shellCommand('!')).toBeNull();
    expect(shellCommand('hello !ls')).toBeNull();
  });
});
