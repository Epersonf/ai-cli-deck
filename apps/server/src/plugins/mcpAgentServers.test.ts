import { describe, expect, it } from 'vitest';
import type { AgentSpec } from '../domain/agent.js';
import { McpAgentServers } from './mcpAgentServers.js';

const spec: AgentSpec = {
  kind: 'codex',
  cwd: '/work',
  env: { DECK_MCP_EPI_HEADER_0: 'Bearer test-only-access-value' },
  model: null,
  mode: 'default',
  effort: null,
  resumeId: null,
  fork: false,
  resumeAt: null,
  dropsTurn: null,
  mcpUrl: 'http://127.0.0.1/mcp/s',
  guide: '',
  mcpServers: {
    epi: {
      type: 'http',
      url: 'https://mcp.example.test/mcp',
      envHeaders: { Authorization: 'DECK_MCP_EPI_HEADER_0' },
    },
  },
};

describe('custom MCP agent config', () => {
  it('resolves protected headers from the child environment for ACP and Claude', () => {
    const adapters = new McpAgentServers(spec);
    expect(adapters.http()).toEqual([{
      type: 'http',
      name: 'epi',
      url: 'https://mcp.example.test/mcp',
      headers: [{ name: 'Authorization', value: 'Bearer test-only-access-value' }],
    }]);
    expect(adapters.claude()).toEqual({
      epi: {
        type: 'http',
        url: 'https://mcp.example.test/mcp',
        headers: { Authorization: 'Bearer test-only-access-value' },
      },
    });
  });
});
