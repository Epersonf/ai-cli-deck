import { describe, expect, it } from 'vitest';
import { mcpBody, parseArgs, parsePairs } from './mcpForm';

describe('the MCP form', () => {
  it('reads headers and variables, one per line', () => {
    expect(parsePairs('Authorization: Bearer a:b\n\nTOKEN=x=y')).toEqual({
      Authorization: 'Bearer a:b',
      TOKEN: 'x=y',
    });
  });
  it('splits a command line and keeps quoted words together', () => {
    expect(parseArgs('npx -y "my server" --flag')).toEqual(['npx', '-y', 'my server', '--flag']);
  });
  it('builds a remote or a local server', () => {
    expect(mcpBody({ name: ' notes ', type: 'http', target: ' https://x.dev/mcp ', pairs: 'K: v' })).toEqual({
      type: 'http',
      name: 'notes',
      url: 'https://x.dev/mcp',
      headers: { K: 'v' },
    });
    expect(mcpBody({ name: 'files', type: 'stdio', target: 'npx -y srv', pairs: 'A=1' })).toEqual({
      type: 'stdio',
      name: 'files',
      command: 'npx',
      args: ['-y', 'srv'],
      env: { A: '1' },
    });
  });
  it('normalizes server names to lowercase', () => {
    expect(mcpBody({ name: 'Team_MCP', type: 'http', target: 'https://x.dev/mcp', pairs: '' }).name).toBe('team_mcp');
  });
});
