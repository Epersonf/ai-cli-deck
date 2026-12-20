// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it } from 'vitest';
import { AppErrorBoundary } from './AppErrorBoundary';

function BrokenApp(): never {
  throw new Error('render exploded');
}

describe('AppErrorBoundary', () => {
  it('shows render errors in the page', () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(<AppErrorBoundary><BrokenApp /></AppErrorBoundary>));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('render exploded');
    act(() => root.unmount());
  });
});
