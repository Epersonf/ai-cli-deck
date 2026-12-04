// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { searchTools, type ToolEntry } from './toolEntry';
import { ToolsDialog } from './ToolsDialog';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const OFF = { caveman: false, graphify: false, toolDiet: false, graphifyReady: false, message: null };
const RTK = { enabled: false, binaryReady: false, supportedAgents: [], message: null };

let unmount = (): void => undefined;
afterEach(() => (unmount(), vi.restoreAllMocks()));

async function open() {
  vi.spyOn(api, 'agentTools').mockResolvedValue(OFF);
  vi.spyOn(api, 'tokenSaving').mockResolvedValue(RTK);
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  unmount = () => (act(() => root.unmount()), host.remove());
  await act(async () => root.render(<ToolsDialog onClose={() => undefined} />));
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
  it('lists every tool and narrows the list as you type', async () => {
    const { host, ids, search } = await open();
    expect(ids()).toEqual(['rtk', 'caveman', 'graphify', 'toolDiet']);
    await search('graph');
    expect(ids()).toEqual(['graphify']);
    await search('no such tool');
    expect(ids()).toEqual([]);
    expect(host.textContent).toContain('No tool matches');
    await search('');
    expect(ids()).toHaveLength(4);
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

  it('shows a failed RTK switch on the RTK row', async () => {
    const { host, toggle } = await open();
    vi.spyOn(api, 'setTokenSaving').mockRejectedValue(new Error('RTK bundle missing'));
    await toggle('rtk');
    expect(host.querySelector('[data-tool="rtk"] .error')?.textContent).toContain('bundle missing');
  });
});
