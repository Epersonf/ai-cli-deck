// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { searchTools, type ToolEntry, type ToolGroup } from './toolEntry';
import { ToolsDialog } from './ToolsDialog';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const OFF = {
  caveman: false,
  grillMe: false,
  browserHarness: false,
  graphify: false,
  toolDiet: false,
  skillDiet: false,
  graphifyReady: false,
  browserHarnessReady: false,
  message: null,
  installs: {},
};
const RTK = { enabled: false, binaryReady: false, supportedAgents: [], message: null };

let unmount = (): void => undefined;
afterEach(() => (unmount(), vi.restoreAllMocks()));

async function open(group: ToolGroup = 'tools') {
  vi.spyOn(api, 'agentTools').mockResolvedValue(OFF);
  vi.spyOn(api, 'tokenSaving').mockResolvedValue(RTK);
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  unmount = () => (act(() => root.unmount()), host.remove());
  await act(async () => root.render(<ToolsDialog group={group} onClose={() => undefined} />));
  const ids = () =>
    [...host.querySelectorAll('[data-tool]')].map((row) => row.getAttribute('data-tool'));
  const search = async (text: string) => {
    const input = host.querySelector('input[type="search"]') as HTMLInputElement;
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
    await act(async () => {
      set?.call(input, text);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  };
  const toggle = (id: string) =>
    act(async () => (host.querySelector(`[data-tool="${id}"] input`) as HTMLInputElement).click());
  return { host, ids, search, toggle };
}

describe('tools dialog', () => {
  it('shows loading state before server settings arrive', async () => {
    let resolveTools!: (value: typeof OFF) => void;
    let resolveRtk!: (value: typeof RTK) => void;
    vi.spyOn(api, 'agentTools').mockReturnValue(new Promise((resolve) => (resolveTools = resolve)));
    vi.spyOn(api, 'tokenSaving').mockReturnValue(new Promise((resolve) => (resolveRtk = resolve)));
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    unmount = () => (act(() => root.unmount()), host.remove());
    await act(async () => root.render(<ToolsDialog group="skills" onClose={() => undefined} />));

    expect(host.querySelector('[role="status"]')?.textContent).toContain('Loading');
    expect(host.querySelector('input[type="checkbox"]')).toBeNull();

    await act(async () => {
      resolveTools(OFF);
      resolveRtk(RTK);
    });
    expect(host.querySelector('[data-tool="grillMe"] input')).not.toBeNull();
  });

  it('lists the tools apart from the skills and narrows the list as you type', async () => {
    const { host, ids, search } = await open();
    expect(ids()).toEqual(['rtk', 'graphify', 'toolDiet', 'skillDiet']);
    await search('graph');
    expect(ids()).toEqual(['graphify']);
    await search('no such tool');
    expect(ids()).toEqual([]);
    expect(host.textContent).toContain('No tool matches');
    await search('');
    expect(ids()).toHaveLength(4);
  });

  it('lists only the skills, searchable the same way', async () => {
    const { host, ids, search } = await open('skills');
    expect(ids()).toEqual(['caveman', 'grillMe', 'browserHarness']);
    expect(host.querySelector('h2, h3')?.textContent).toBe('Skills');
    await search('GRILL');
    expect(ids()).toEqual(['grillMe']);
    await search('graph');
    expect(ids()).toEqual([]);
    expect(host.textContent).toContain('No skill matches');
  });

  it('saves the Grill-me switch together with the others', async () => {
    const { toggle } = await open('skills');
    const save = vi.spyOn(api, 'setAgentTools').mockResolvedValue({ ...OFF, grillMe: true });
    await toggle('grillMe');
    expect(save).toHaveBeenCalledWith({
      caveman: false,
      grillMe: true,
      browserHarness: false,
      graphify: false,
      toolDiet: false,
      skillDiet: false,
    });
  });

  it('ignores case and accents, and needs every word', () => {
    const tool = { id: 'x', name: 'Economia', description: 'Compactação de saída' } as ToolEntry;
    expect(searchTools([tool], 'COMPACTACAO saida')).toHaveLength(1);
    expect(searchTools([tool], 'saida grafo')).toHaveLength(0);
  });

  it('says Graphify is installing while it waits, then why it failed', async () => {
    const { host, toggle } = await open();
    let fail!: (error: Error) => void;
    vi.spyOn(api, 'setAgentTools').mockReturnValue(new Promise((_ok, reject) => (fail = reject)));
    await toggle('graphify');
    expect(host.querySelector('[role="status"]')?.textContent).toContain('Graphify');
    await act(async () => fail(new Error('Could not install Graphify: no network')));
    expect(host.querySelector('[role="status"]')).toBeNull();
    expect(host.querySelector('[data-tool="graphify"] .error')?.textContent).toContain(
      'no network',
    );
  });

  it('follows an install with a bar and the command output while the switch request waits', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const { host, toggle } = await open();
      vi.spyOn(api, 'setAgentTools').mockReturnValue(new Promise(() => undefined));
      await toggle('graphify');
      expect(host.querySelector('[role="progressbar"]')).toBeNull();
      vi.mocked(api.agentTools).mockResolvedValue({
        ...OFF,
        installs: { graphify: { state: 'running', percent: 42, step: 'pip', lines: ['Collecting networkx'] } },
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1100);
      });
      const bar = host.querySelector('[data-tool="graphify"] [role="progressbar"]');
      expect(bar?.getAttribute('aria-valuenow')).toBe('42');
      expect(host.querySelector('[data-tool="graphify"]')?.textContent).toContain('Installing packages');
      expect(host.querySelector('[data-tool="graphify"] .install-log')?.textContent).toContain('Collecting networkx');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows a failed RTK switch on the RTK row', async () => {
    const { host, toggle } = await open();
    vi.spyOn(api, 'setTokenSaving').mockRejectedValue(new Error('RTK bundle missing'));
    await toggle('rtk');
    expect(host.querySelector('[data-tool="rtk"] .error')?.textContent).toContain('bundle missing');
  });
});
