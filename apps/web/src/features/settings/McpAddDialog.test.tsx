// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mcpApi } from '../../shared/api/mcpApi';
import { McpAddDialog } from './McpAddDialog';

vi.mock('../../shared/api/mcpApi', () => ({ mcpApi: { put: vi.fn(), login: vi.fn() } }));

const type = async (el: Element | null, value: string) =>
  act(async () => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, 'value')?.set?.call(el, value);
    el?.dispatchEvent(new Event('input', { bubbles: true }));
  });

describe('the add MCP server dialog', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  });

  it('saves the server for the profile, hands back the new list and closes', async () => {
    const saved = [{ name: 'notes', type: 'http', target: 'https://n.dev/mcp', secrets: [], authState: 'none' }];
    vi.mocked(mcpApi.put).mockResolvedValue(saved as never);
    vi.mocked(mcpApi.login).mockResolvedValue({ status: 'none' });
    vi.spyOn(window, 'open').mockReturnValue(null);
    const onSaved = vi.fn();
    const onClose = vi.fn();
    const host = document.createElement('div');
    document.body.append(host);
    await act(async () =>
      createRoot(host).render(<McpAddDialog profile="claude" onSaved={onSaved} onClose={onClose} />),
    );
    const submit = host.querySelector<HTMLButtonElement>('button[type=submit]');
    expect(submit?.disabled).toBe(true);
    const inputs = host.querySelectorAll('input');
    await type(inputs[0] ?? null, 'notes');
    await type(inputs[1] ?? null, 'https://n.dev/mcp');
    await act(async () => submit?.click());
    expect(mcpApi.put).toHaveBeenCalledWith('claude', expect.objectContaining({ name: 'notes' }));
    expect(mcpApi.login).toHaveBeenCalledWith('claude', 'notes');
    expect(onSaved).toHaveBeenCalledWith(saved);
    expect(onClose).toHaveBeenCalled();
  });
});
