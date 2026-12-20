// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { useSessions } from '../sessions/sessionsStore';
import { sideChatsSelector } from './sideStore';

describe('sideChatsSelector', () => {
  it('keeps the selected array stable when sessions do not change', () => {
    let renders = 0;
    function Probe(): null {
      useSessions(sideChatsSelector('parent'));
      renders += 1;
      return null;
    }
    const root = createRoot(document.createElement('div'));
    act(() => root.render(createElement(Probe)));
    expect(renders).toBe(1);
    act(() => root.unmount());
  });
});
