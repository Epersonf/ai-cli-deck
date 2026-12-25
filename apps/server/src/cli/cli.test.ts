import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { HELP } from './help.js';
import { installSlashCommands } from './install.js';
import { parseArgs } from './parse.js';
import { run } from './run.js';
import { SLASH_FILES } from './slashCommands.js';

const command = (...argv: string[]) => {
  const parsed = parseArgs(argv);
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.command;
};

describe('parseArgs', () => {
  it('defaults to help and tolerates a leading /clideck', () => {
    expect(command()).toEqual({ name: 'help' });
    expect(command('/clideck', 'help')).toEqual({ name: 'help' });
    expect(command('--help')).toEqual({ name: 'help' });
  });

  it('parses screenshot and joins the free text of a reason', () => {
    expect(command('preview')).toEqual({ name: 'preview' });
    expect(command('worktree', 'refactor', 'auth', 'module')).toEqual({
      name: 'worktree',
      reason: 'refactor auth module',
    });
    expect(command('status', 'abc123')).toEqual({ name: 'status', requestId: 'abc123' });
    expect(command('title')).toEqual({ name: 'title', title: null });
    expect(command('title', 'Fix', 'login', 'bug')).toEqual({
      name: 'title',
      title: 'Fix login bug',
    });
    expect(command('install', '--force')).toEqual({ name: 'install', force: true });
  });

  it('parses the phone commands, including Wi-Fi', () => {
    expect(command('phone', 'battery')).toMatchObject({ name: 'phone', action: 'battery' });
    expect(command('phone', 'notify', 'hello', 'there', '--title', 'Hi')).toMatchObject({
      action: 'notify',
      text: 'hello there',
      title: 'Hi',
    });
    expect(command('phone', 'wifi')).toMatchObject({ action: 'wifi-status' });
    expect(command('phone', 'wifi', 'connect', 'Home', '--password', 'x')).toMatchObject({
      action: 'wifi-connect',
      args: ['Home', '--password', 'x'],
    });
    expect(parseArgs(['phone', 'wifi', 'connect'])).toMatchObject({ ok: false });
    expect(parseArgs(['phone', 'wifi', 'dance'])).toMatchObject({ ok: false });
    expect(parseArgs(['phone', 'notify'])).toMatchObject({ ok: false });
    expect(command('phone', 'help')).toMatchObject({ action: 'help' });
    expect(command('phone', 'sms', 'send', '--to', '+55', '--text', 'hi')).toMatchObject({
      action: 'call',
      args: ['sms', 'send', '--to', '+55', '--text', 'hi'],
    });
  });

  it('reports usage errors', () => {
    expect(parseArgs(['preview', '3000'])).toEqual({
      ok: false,
      error: 'usage: clideck preview',
    });
    expect(parseArgs(['worktree'])).toMatchObject({ ok: false });
    expect(parseArgs(['status'])).toMatchObject({ ok: false });
    expect(parseArgs(['dance'])).toMatchObject({ ok: false });
  });

  it('parses Skill diet catalog and read commands', () => {
    expect(command('skill', 'list')).toEqual({ name: 'skill', action: 'list', skill: null });
    expect(command('skill', 'read', 'caveman')).toEqual({
      name: 'skill',
      action: 'read',
      skill: 'caveman',
    });
    expect(parseArgs(['skill', 'read'])).toMatchObject({ ok: false });
  });
});

describe('help and slash commands', () => {
  it('documents every command', () => {
    for (const name of [
      'help',
      'whoami',
      'sessions',
      'port',
      'title',
      'preview',
      'worktree',
      'status',
      'install',
    ]) {
      expect(HELP).toContain(`  ${name}`);
    }
  });

  it('writes slash command files and keeps existing ones unless forced', async () => {
    const home = await mkdtemp(join(tmpdir(), 'deck-home-'));
    const first = await installSlashCommands(home, false);
    expect(first.every((line) => line.startsWith('wrote'))).toBe(true);
    const claude = await readFile(join(home, '.claude/commands/clideck.md'), 'utf8');
    expect(claude).toContain('!`clideck $ARGUMENTS`');
    expect(claude).toContain('allowed-tools: Bash(clideck:*)');
    expect((await installSlashCommands(home, false)).every((l) => l.startsWith('kept'))).toBe(true);
    expect((await installSlashCommands(home, true)).every((l) => l.startsWith('wrote'))).toBe(true);
    expect(SLASH_FILES).toHaveLength(2);
  });
});

describe('clideck port', () => {
  it('asks the deck for a short server port reservation even when PORT is inherited', async () => {
    const request = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ port: 4142 }),
    });
    const output = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    vi.stubGlobal('fetch', request);

    try {
      await expect(
        run(['port'], {
          DECK_URL: 'http://127.0.0.1:7842',
          DECK_SESSION_ID: 'session-1',
          PORT: '4100',
        }),
      ).resolves.toBe(0);
      expect(request).toHaveBeenCalledWith(
        'http://127.0.0.1:7842/agent/session-1/port',
        expect.objectContaining({ method: 'POST' }),
      );
      expect(output).toHaveBeenCalledWith('4142');
    } finally {
      output.mockRestore();
      vi.unstubAllGlobals();
    }
  });
});
