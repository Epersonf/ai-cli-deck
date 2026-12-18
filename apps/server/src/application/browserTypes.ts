import { invalid } from '../domain/errors.js';

/** One headless web page, driven only by the agent. */
export interface PageDriver {
  goto(url: string): Promise<void>;
  back(): Promise<void>;
  forward(): Promise<void>;
  reload(): Promise<void>;
  url(): string;
  title(): Promise<string>;
  screenshot(): Promise<Buffer>;
  /** Accessibility-style text outline of the page, for the agent. */
  outline(): Promise<string>;
  clickAt(x: number, y: number): Promise<void>;
  clickTarget(target: string): Promise<void>;
  fill(target: string, text: string): Promise<void>;
  type(text: string): Promise<void>;
  press(key: string): Promise<void>;
  scroll(dy: number, dx?: number): Promise<void>;
  /** Closes this page. */
  close(): Promise<void>;
  /** Calls `listener` once when the page is gone: closed here, or its browser died. */
  onClose(listener: () => void): void;
}

/** The real browser (Chromium) behind the pages; a fake in tests. */
export interface BrowserEngine {
  isInstalled(): boolean;
  install(): Promise<void>;
  newPage(): Promise<PageDriver>;
  shutdown(): Promise<void>;
}

export interface BrowserStatus {
  installed: boolean;
  installing: boolean;
  error: string | null;
}

export type BrowserInput =
  | { kind: 'click'; x: number; y: number }
  | { kind: 'type'; text: string }
  | { kind: 'key'; key: string }
  | { kind: 'scroll'; dy: number; dx?: number | undefined }
  | { kind: 'back' | 'forward' | 'reload' };

/** Turns an agent-provided address into http(s); rejects unsupported schemes. */
export function toHttpUrl(raw: string): string {
  const text = raw.trim();
  if (text === '') throw invalid('Empty address');
  let candidate = text;
  if (/^\d{2,5}$/.test(text)) candidate = `http://localhost:${text}`;
  else if (/^:\d{2,5}/.test(text)) candidate = `http://localhost${text}`;
  else if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(text)) {
    const local = /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(text);
    candidate = `${local ? 'http' : 'https'}://${text}`;
  }
  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    throw invalid(`Not a valid address: ${text}`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:')
    throw invalid('Only http(s) addresses');
  return url.toString();
}

export interface PageInfo {
  url: string;
  title: string;
}
