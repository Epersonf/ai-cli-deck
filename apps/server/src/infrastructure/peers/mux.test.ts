import { describe, expect, it, vi } from 'vitest';
import type { Head } from './frameCipher.js';
import type { SecureLink } from './channel.js';
import { Mux } from './mux.js';

class FakeLink implements SecureLink {
  readonly peerKey = Buffer.alloc(32);
  readonly peerPort = null;
  readonly peerAddr = null;
  readonly sent: Head[] = [];
  closed = false;
  private closeListeners: ((code: number) => void)[] = [];

  send(head: Head): void {
    this.sent.push(head);
  }
  onFrame(_listener: (head: Head, body: Buffer) => void): void {}
  onClose(listener: (code: number) => void): void {
    this.closeListeners.push(listener);
  }
  close(): void {
    this.closed = true;
    this.closeListeners.forEach((listener) => listener(1000));
  }
  buffered(): number {
    return 0;
  }
}

describe('idle peer links', () => {
  it('sends no idle heartbeat and closes an unused link', async () => {
    vi.useFakeTimers();
    try {
      const link = new FakeLink();
      new Mux(link, true, null);
      await vi.advanceTimersByTimeAsync(30_000);
      expect(link.sent).toEqual([]);
      expect(link.closed).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });

  it('keeps heartbeats only while a stream is open', async () => {
    vi.useFakeTimers();
    try {
      const link = new FakeLink();
      const mux = new Mux(link, true, null);
      const id = mux.open({ frame: () => undefined, drop: () => undefined });
      await vi.advanceTimersByTimeAsync(15_000);
      expect(link.sent).toContainEqual({ k: 'ping' });
      mux.end(id);
      link.sent.length = 0;
      await vi.advanceTimersByTimeAsync(30_000);
      expect(link.sent).toEqual([]);
      expect(link.closed).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});
