import { describe, expect, it, vi } from 'vitest';
import { trackViewport, type ViewportHost } from './trackViewport';

function host(height: number, offsetTop = 0) {
  const listeners = new Map<string, () => void>();
  const vv = {
    height,
    offsetTop,
    addEventListener: (type: string, fn: () => void) => listeners.set(type, fn),
    removeEventListener: (type: string) => listeners.delete(type),
  };
  const style = new Map<string, string>();
  const win: ViewportHost = {
    visualViewport: vv,
    scrollTo: vi.fn(),
    root: { style: { setProperty: (k: string, v: string) => style.set(k, v) } },
  };
  return { win, vv, style, fire: (type: string) => listeners.get(type)?.() };
}

describe('trackViewport', () => {
  it('publishes the visible height now and whenever the keyboard changes it', () => {
    const h = host(800);
    trackViewport(h.win);
    expect(h.style.get('--app-height')).toBe('800px');
    h.vv.height = 420;
    h.fire('resize');
    expect(h.style.get('--app-height')).toBe('420px');
  });

  it('puts the page back at the top when the browser panned it above the keyboard', () => {
    const h = host(420, 380);
    trackViewport(h.win);
    h.fire('scroll');
    expect(h.win.scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it('does nothing without a visual viewport, and stops listening when told', () => {
    expect(() => trackViewport({ ...host(1).win, visualViewport: null })).not.toThrow();
    const h = host(500);
    const stop = trackViewport(h.win);
    stop();
    h.vv.height = 100;
    h.fire('resize');
    expect(h.style.get('--app-height')).toBe('500px');
  });
});
