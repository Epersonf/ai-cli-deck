import { McpServerListSchema, type McpServerInput } from '@deck/shared';
import { request } from './client';

const base = (profile: string): string => `/api/profiles/${encodeURIComponent(profile)}/mcp`;

/** The custom MCP servers of a profile. */
export const mcpApi = {
  list: (profile: string) => request(McpServerListSchema, 'GET', base(profile)),
  put: (profile: string, server: McpServerInput) =>
    request(McpServerListSchema, 'PUT', base(profile), server),
  remove: (profile: string, name: string) =>
    request(McpServerListSchema, 'DELETE', `${base(profile)}/${encodeURIComponent(name)}`),
};
