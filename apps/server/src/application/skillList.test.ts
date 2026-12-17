import { describe, expect, it } from 'vitest';
import { skillList } from './skillList.js';

const caveman = { name: 'caveman', summary: 'Terse answers.', always: true, body: 'FULL' };
const grill = { name: 'grill-me', summary: 'Plan interview.', always: false, body: 'FULL' };

describe('skillList', () => {
  it('lists names and summaries, never the body', () => {
    const text = skillList([caveman, grill]);
    expect(text).toContain('- caveman: Terse answers. Applies to ALL your answers');
    expect(text).toContain('- grill-me: Plan interview.');
    expect(text).not.toContain('FULL');
    expect(text).toContain('load_skill');
  });

  it('only the always-on skill is told to load at the start', () => {
    expect(skillList([grill])).not.toContain('right now');
  });

  it('is empty without skills', () => {
    expect(skillList([])).toBe('');
  });
});
