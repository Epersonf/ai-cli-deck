import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { describe, expect, it } from 'vitest';
import { invalid } from '../../domain/errors.js';
import { registerSkillTool } from './skillTool.js';

async function connect() {
  const server = new McpServer({ name: 'test', version: '0' });
  registerSkillTool(server, (name) => {
    if (name !== 'caveman') throw invalid(`Unknown skill "${name}". Enabled skills: caveman.`);
    return { name, instructions: 'Short answers.' };
  });
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: 'test', version: '0' });
  await client.connect(clientSide);
  return client;
}
const textOf = (result: unknown): string =>
  (result as { content: Array<{ text: string }> }).content[0]?.text ?? '';

describe('load_skill tool', () => {
  it('is read-only and returns the full instructions', async () => {
    const client = await connect();
    const [tool] = (await client.listTools()).tools;
    expect(tool?.name).toBe('load_skill');
    expect(tool?.annotations?.readOnlyHint).toBe(true);
    const reply = await client.callTool({ name: 'load_skill', arguments: { name: 'caveman' } });
    expect(textOf(reply)).toContain('Short answers.');
  });

  it('answers an unknown name with a readable error', async () => {
    const client = await connect();
    const reply = await client.callTool({ name: 'load_skill', arguments: { name: 'nope' } });
    expect(reply.isError).toBe(true);
    expect(textOf(reply)).toContain('Unknown skill "nope". Enabled skills: caveman.');
  });
});
