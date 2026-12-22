import { AutoCompactSchema, EffortSchema, PermissionModeSchema } from '@deck/shared';
import { z } from 'zod';
import type { AgentConfig } from '../domain/agent.js';

/**
 * The agent parameters an API/MCP client may set on a chat, or on one message.
 * Left out: unchanged. `null` on model/effort/autoCompact: back to the provider's default.
 */
export const ChatParamsSchema = z
  .object({
    model: z.string().min(1).max(200).nullable(),
    mode: PermissionModeSchema,
    effort: EffortSchema.nullable(),
    autoCompact: AutoCompactSchema.nullable(),
  })
  .partial()
  .strict();
export type ChatParams = z.infer<typeof ChatParamsSchema>;

/** Drops keys that were not sent, so `configure` never overwrites a setting with undefined. */
export function toConfigPatch(params: ChatParams): Partial<AgentConfig> {
  return {
    ...(params.model !== undefined && { model: params.model }),
    ...(params.mode !== undefined && { mode: params.mode }),
    ...(params.effort !== undefined && { effort: params.effort }),
    ...(params.autoCompact !== undefined && { autoCompact: params.autoCompact }),
  };
}
