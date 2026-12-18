// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { TextareaSizer } from './TextareaSizer';

describe('textarea sizing', () => {
  it('uses browser content sizing without measuring on each key', () => {
    const textarea = document.createElement('textarea');
    textarea.style.height = '42px';

    new TextareaSizer(true).fit(textarea, 220);

    expect(textarea.style.height).toBe('42px');
  });

  it('keeps the measured fallback within its maximum', () => {
    const textarea = document.createElement('textarea');
    Object.defineProperty(textarea, 'scrollHeight', { configurable: true, value: 300 });

    new TextareaSizer(false).fit(textarea, 220);

    expect(textarea.style.height).toBe('220px');
  });
});
