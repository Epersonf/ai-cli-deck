interface Viewport {
  height: number;
  offsetTop: number;
  addEventListener(type: 'resize' | 'scroll', listener: () => void): void;
  removeEventListener(type: 'resize' | 'scroll', listener: () => void): void;
}

/** The parts of the window this needs, so a test can stand in for it. */
export interface ViewportHost {
  visualViewport: Viewport | null;
  scrollTo(x: number, y: number): void;
  root: { style: { setProperty(name: string, value: string): void } };
}

/**
 * Keeps `--app-height` equal to the part of the screen that is really visible (the on-screen keyboard
 * not included), and the page scrolled back to the top when the browser pans it above the keyboard.
 * Returns a function that stops it.
 */
export function trackViewport(host: ViewportHost): () => void {
  const viewport = host.visualViewport;
  if (!viewport) return () => undefined;
  const update = (): void => {
    host.root.style.setProperty('--app-height', `${viewport.height}px`);
    if (viewport.offsetTop > 0) host.scrollTo(0, 0);
  };
  update();
  viewport.addEventListener('resize', update);
  viewport.addEventListener('scroll', update);
  return () => {
    viewport.removeEventListener('resize', update);
    viewport.removeEventListener('scroll', update);
  };
}
