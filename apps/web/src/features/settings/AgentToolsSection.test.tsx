// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { AgentToolsSection } from './AgentToolsSection';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const OFF = { caveman: false, graphify: false, graphifyReady: false, message: null };

describe('Graphify switch', () => {
  it('says it is installing while it waits, then shows why it failed', async () => {
    vi.spyOn(api, 'agentTools').mockResolvedValue(OFF);
    let fail!: (error: Error) => void;
    vi.spyOn(api, 'setAgentTools').mockReturnValue(new Promise((_ok, reject) => (fail = reject)));
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    await act(async () => root.render(<AgentToolsSection />));

    await act(async () => host.querySelectorAll('input')[1]?.click());
    expect(host.querySelector('[role="status"]')?.textContent).toContain('Graphify');

    await act(async () => fail(new Error('Could not install Graphify: no network')));
    expect(host.querySelector('[role="status"]')).toBeNull();
    expect(host.querySelector('.error')?.textContent).toContain('no network');
    act(() => root.unmount());
  });
});
