import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { AuthCli } from '../domain/signin.js';
import { FakeChild } from '../testing/fakeLoginChild.js';
import { SignInFlows } from './SignInFlows.js';

const opencode = readFileSync(
  new URL('./fixtures/opencode-2.4-device-login.txt', import.meta.url),
  'utf8',
);

describe('a device login', () => {
  it('shows the link and code, and never asks to paste a code back', () => {
    const flows = new SignInFlows({} as AuthCli, () => Promise.resolve(true), () => undefined);
    const child = new FakeChild();
    flows.start('opencode', 'opencode-login', 'codex-chatgpt', {}, () => child, true);
    child.say(opencode);
    expect(flows.current('opencode')).toMatchObject({
      url: 'https://opencode.ai/console/device?user_code=JXFW-NXVM&client_id=opencode-cli',
      code: 'JXFW-NXVM',
      needsCode: false,
    });
  });
});
