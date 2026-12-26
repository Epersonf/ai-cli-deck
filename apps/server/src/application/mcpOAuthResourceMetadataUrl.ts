import { isSafeMcpOAuthUrl } from './isSafeMcpOAuthUrl.js';

export function mcpOAuthResourceMetadataUrl(challenge: string | undefined): URL | undefined {
  const match = challenge?.match(/(?:^|[\s,])resource_metadata\s*=\s*(?:"((?:\\.|[^"])*)"|([^,\s]+))/i);
  const value = match?.[1]?.replace(/\\(.)/g, '$1') ?? match?.[2];
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!isSafeMcpOAuthUrl(url)) throw new Error('unsafe');
    return url;
  } catch {
    throw new Error('MCP server returned an invalid OAuth metadata URL');
  }
}
