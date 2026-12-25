import type { ChatEvent, McpServer } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { mcpRequestedByUser } from './mcpRequestedByUser.js';

const server: McpServer = { type: 'http', name: 'x', url: 'https://mcp.example.com/mcp', headers: {} };
const said = (text: string, fromAgent = false): ChatEvent[] => [
  {
    t: 'user',
    id: '1',
    text,
    attachments: [],
    at: '2026-01-01T00:00:00Z',
    ...(fromAgent && { origin: { sessionId: 's', name: 'bot', calledAt: '2026-01-01T00:00:00Z' } }),
  },
];

describe('mcpRequestedByUser', () => {
  it('accepts the exact URL typed by the person', () => {
    expect(mcpRequestedByUser(said('add https://mcp.example.com/mcp.'), server)).toBe(true);
  });
  it('refuses agent messages, other hosts and prefixes', () => {
    expect(mcpRequestedByUser(said('add https://mcp.example.com/mcp', true), server)).toBe(false);
    expect(mcpRequestedByUser(said('add https://mcp.example.com/mcp-evil'), server)).toBe(false);
    expect(mcpRequestedByUser(said('add an mcp'), server)).toBe(false);
  });
});
