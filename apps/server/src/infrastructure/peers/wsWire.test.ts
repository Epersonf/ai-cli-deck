import { EventEmitter } from 'node:events';
import type { WebSocket } from 'ws';
import { describe, expect, it } from 'vitest';
import { wsWire } from './wire.js';

describe('a wire whose socket fails', () => {
  it('leaves the process alive: the close that follows is what ends the link', () => {
    const socket = new EventEmitter();
    wsWire(socket as unknown as WebSocket);
    expect(() => socket.emit('error', new Error('Max payload size exceeded'))).not.toThrow();
  });
});
