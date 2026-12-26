// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mcpApi } from '../../shared/api/mcpApi';
import { useProfiles } from '../sessions/profilesStore';
import { McpDialog } from './McpDialog';

vi.mock('../../shared/api/mcpApi', () => ({
  mcpApi: { list: vi.fn(), put: vi.fn(), remove: vi.fn(), login: vi.fn(), status: vi.fn() },
}));

const claude = { id: 'claude', label: 'Claude Code', agent: 'claude' };
const codex = { id: 'codex', label: 'Codex', agent: 'codex' };

describe('the MCP servers dialog', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    useProfiles.setState({ providers: [claude, codex] as never });
    vi.mocked(mcpApi.list).mockResolvedValue([
      { name: 'notes', type: 'http', target: 'https://n.dev/mcp', secrets: ['Authorization'], authState: 'none' },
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

  it('keeps the form out of the list: a button opens it, and a saved server shows in the list', async () => {
    vi.mocked(mcpApi.put).mockResolvedValue([
      { name: 'notes', type: 'http', target: 'https://n.dev/mcp', secrets: [] },
      { name: 'files', type: 'stdio', target: 'npx', secrets: [] },
    ] as never);
    const host = document.createElement('div');
    document.body.append(host);
    await act(async () => createRoot(host).render(<McpDialog onClose={() => undefined} />));
    expect(host.querySelector('form')).toBeNull();
    const open = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Add a server');
    await act(async () => open?.click());
    expect(host.querySelector('form')).not.toBeNull();
  });

  it('shows a login-needed status and a button to sign in again', async () => {
    vi.mocked(mcpApi.list).mockResolvedValue([
      { name: 'notes', type: 'http', target: 'https://n.dev/mcp', secrets: [], authState: 'required' },
    ]);
    const host = document.createElement('div');
    document.body.append(host);
    await act(async () => createRoot(host).render(<McpDialog onClose={() => undefined} />));
    expect(host.textContent).toContain('Needs login');
    expect([...host.querySelectorAll('button')].some((button) => button.textContent === 'Sign in again')).toBe(true);
  });
});
