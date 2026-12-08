import { describe, expect, it } from 'vitest';
import { ServerMessageSchema, parseClientMessage } from './protocol.js';

describe('parseClientMessage', () => {
  it('parses valid messages', () => {
    expect(parseClientMessage('{"type":"send","text":"hi"}')).toEqual({
      type: 'send',
      text: 'hi',
      images: [],
    });
    expect(parseClientMessage('{"type":"permission","id":"p1","allow":true}')?.type).toBe(
      'permission',
    );
    expect(parseClientMessage('{"type":"ping"}')).toEqual({ type: 'ping' });
    expect(parseClientMessage('{"type":"older","before":120}')).toEqual({
      type: 'older',
      before: 120,
    });
  });

  it('rejects unknown, malformed and out-of-range messages', () => {
    expect(parseClientMessage('{"type":"nope"}')).toBeNull();
    expect(parseClientMessage('not json')).toBeNull();
    expect(parseClientMessage('{"type":"config","mode":"yolo"}')).toBeNull();
    expect(parseClientMessage('{"type":"send"}')).toBeNull();
    expect(parseClientMessage('{"type":"older","before":-1}')).toBeNull();
    expect(parseClientMessage('{"type":"older"}')).toBeNull();
  });
});

describe('ServerMessageSchema pages', () => {
  const config = {
    agent: 'claude',
    model: null,
    mode: 'default',
    effort: null,
    autoCompact: null,
    modelChoices: [],
    effectiveModel: null,
    defaultModel: null,
    chatId: null,
  };

  it('a replay says where it begins, and 0 when it does not say', () => {
    const replay = { type: 'replay', events: [], busy: false, partials: [], config };
    expect(ServerMessageSchema.parse({ ...replay, start: 40 })).toMatchObject({ start: 40 });
    expect(ServerMessageSchema.parse(replay)).toMatchObject({ start: 0 });
  });

  it('an older page and a reset carry their start', () => {
    expect(ServerMessageSchema.parse({ type: 'older', events: [], start: 7 })).toEqual({
      type: 'older',
      events: [],
      start: 7,
    });
    expect(ServerMessageSchema.parse({ type: 'reset', events: [] })).toMatchObject({ start: 0 });
  });
});
