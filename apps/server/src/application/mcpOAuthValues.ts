import { z } from 'zod';
import type { McpOAuthRecord } from '../domain/mcpOAuth.js';

const TokenResponseSchema = z.object({
  access_token: z.string().min(1).optional(),
  token_type: z.string().optional(),
  refresh_token: z.string().optional(),
  expires_in: z.number().positive().optional(),
  error: z.string().optional(),
});

export function mcpOAuthTokens(value: unknown, now: number): McpOAuthRecord['tokens'] {
  const result = TokenResponseSchema.parse(value);
  if (!result.access_token) return undefined;
  const tokenType = result.token_type ?? 'Bearer';
  if (tokenType.toLowerCase() !== 'bearer') throw new Error('OAuth server returned an unsupported token type');
  return {
    accessToken: result.access_token,
    tokenType,
    ...(result.refresh_token ? { refreshToken: result.refresh_token } : {}),
    ...(result.expires_in ? { expiresAt: now + result.expires_in * 1000 } : {}),
  };
}
