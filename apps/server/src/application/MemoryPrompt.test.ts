import { describe, expect, it } from 'vitest';
import { MemoryPrompt } from './MemoryPrompt.js';

describe('MemoryPrompt', () => {
  it('adds retrieved notes without changing the visible user message', () => {
    const prompt = new MemoryPrompt();
    expect(prompt.apply('How should I answer?', 'Prefer concise Portuguese.')).toContain(
      'Prefer concise Portuguese.',
    );
    expect(prompt.apply('How should I answer?', '')).toBe('How should I answer?');
  });
});
