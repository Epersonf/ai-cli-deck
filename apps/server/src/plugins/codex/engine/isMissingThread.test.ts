import { describe, expect, it } from 'vitest';
import { CodexAppServerError } from './codexAppServerProcess.js';
import { isMissingThread } from './isMissingThread.js';

describe('isMissingThread', () => {
  it('recognises the app-server saying the thread is not there', () => {
    expect(isMissingThread(new CodexAppServerError('thread not found: abc', -32600, null))).toBe(true);
    expect(isMissingThread(new CodexAppServerError('failed', -32600, { reason: 'Thread Not Found' }))).toBe(true);
  });

  it('ignores other failures', () => {
    expect(isMissingThread(new CodexAppServerError('rate limited', 429, null))).toBe(false);
    expect(isMissingThread(new Error('thread not found'))).toBe(false);
  });
});
