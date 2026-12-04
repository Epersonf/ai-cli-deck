// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mcpApi } from '../../shared/api/mcpApi';
import { useProfiles } from '../sessions/profilesStore';
import { McpDialog } from './McpDialog';

vi.mock('../../shared/api/mcpApi', () => ({
  mcpApi: { list: vi.fn(), put: vi.fn(), remove: vi.fn() },
}));

const claude = { id: 'claude', label: 'Claude Code', agent: 'claude' };
const codex = { id: 'codex', label: 'Codex', agent: 'codex' };

describe('the MCP servers dialog', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    useProfiles.setState({ providers: [claude, codex] as never });
    vi.mocked(mcpApi.list).mockResolvedValue([
      { name: 'notes', type: 'http', target: 'https://n.dev/mcp', secrets: ['Authorization'] },
    ]);
  });

  it('lists the servers of a Claude profile and removes one', async () => {
    vi.mocked(mcpApi.remove).mockResolvedValue([]);
    const host = document.createElement('div');
    document.body.append(host);
    await act(async () => createRoot(host).render(<McpDialog onClose={() => undefined} />));
    expect(mcpApi.list).toHaveBeenCalledWith('claude');
    expect(host.textContent).toContain('notes');
    expect(host.textContent).toContain('https://n.dev/mcp');
    const remove = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Remove');
    await act(async () => remove?.click());
    expect(mcpApi.remove).toHaveBeenCalledWith('claude', 'notes');
    expect(host.textContent).toContain('No custom MCP servers');
  });
});
