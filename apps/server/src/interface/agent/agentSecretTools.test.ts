import { describe, expect, it, vi } from 'vitest';
import { setupAgents } from '../../testing/agentKit.js';

describe('agent secret tool', () => {
  it('injects input into the chosen command and omits its output', async () => {
    const { h, a, deps, tools } = await setupAgents();
    let requestId = '';
    let destination = '';
    let details = '';
    h.bus.subscribe((event) => {
      if (event.kind === 'secret-request') {
        requestId = event.requestId;
        destination = event.destination;
        details = event.details ?? '';
      }
    });
    const execute = vi.spyOn(deps.machine, 'exec').mockImplementation(async (_body, env) => ({
      exitCode: 0,
      output: `used ${env?.['API_TOKEN']}`,
      truncated: false,
      timedOut: false,
      shell: '/bin/sh',
      platform: 'linux',
      cwd: '/work',
    }));

    const pending = tools.requestSecret('Enter API token', {
      kind: 'command',
      command: 'client --token "$API_TOKEN"',
      envName: 'API_TOKEN',
    });
    expect(destination).toContain('API_TOKEN');
    expect(details).toBe('client --token "$API_TOKEN"');
    expect(deps.secretBroker.answer(a.id, requestId, 'private-value')).toBe(true);
    const result = await pending;

    expect(result).toMatchObject({ exitCode: 0, timedOut: false });
    expect(result).not.toHaveProperty('output');
    expect(execute).toHaveBeenCalledWith(
      expect.objectContaining({ command: 'client --token "$API_TOKEN"' }),
      { API_TOKEN: 'private-value' },
    );
    expect(JSON.stringify(result)).not.toContain('private-value');
  });

  it('fills the selected browser field without returning the input', async () => {
    const { h, a, deps, tools } = await setupAgents();
    let requestId = '';
    let destination = '';
    h.bus.subscribe((event) => {
      if (event.kind === 'secret-request') {
        requestId = event.requestId;
        destination = event.destination;
      }
    });
    vi.spyOn(deps.browser, 'outline').mockResolvedValue({
      url: 'https://example.test/login',
      title: 'Login',
      outline: '',
    });
    const fill = vi.spyOn(deps.browser, 'fill').mockResolvedValue({
      url: 'https://example.test/login',
      title: 'Login',
    });

    const pending = tools.requestSecret('Enter password', {
      kind: 'browser',
      target: '#password',
    });
    await Promise.resolve();
    expect(destination).toContain('https://example.test');
    expect(deps.secretBroker.answer(a.id, requestId, 'private-value')).toBe(true);

    await expect(pending).resolves.toEqual({ filled: true, origin: 'https://example.test' });
    expect(fill).toHaveBeenCalledWith(a.id, '#password', 'private-value');
  });
});
