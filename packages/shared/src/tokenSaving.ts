import { z } from 'zod';

export const TokenSavingStatusSchema = z.object({
  enabled: z.boolean(),
  binaryReady: z.boolean(),
  supportedAgents: z.array(z.string()),
  message: z.string().nullable(),
});
export type TokenSavingStatus = z.infer<typeof TokenSavingStatusSchema>;

export const SetTokenSavingBodySchema = z.object({ enabled: z.boolean() });
export type SetTokenSavingBody = z.infer<typeof SetTokenSavingBodySchema>;

export const TokenSavingStateSchema = z.object({ enabled: z.boolean() });
export type TokenSavingState = z.infer<typeof TokenSavingStateSchema>;

export const AgentToolsSettingsSchema = z.object({
  caveman: z.boolean(),
  /** The grill-me skill: the agent interviews the user about a plan, only when asked. */
  grillMe: z.boolean().default(false),
  /** Browser Harness instructions loaded as an optional skill. */
  browserHarness: z.boolean().default(false),
  graphify: z.boolean(),
  /** Claude agents load MCP tools on demand (tool search) instead of listing every schema in each request. */
  toolDiet: z.boolean().default(false),
  /** Agents get a short list of the enabled skills and load each one on demand (`load_skill`). */
  skillDiet: z.boolean().default(false),
});
export type AgentToolsSettings = z.infer<typeof AgentToolsSettingsSchema>;

export const AgentToolsStatusSchema = AgentToolsSettingsSchema.extend({
  graphifyReady: z.boolean(),
  browserHarnessReady: z.boolean(),
  message: z.string().nullable(),
});
export type AgentToolsStatus = z.infer<typeof AgentToolsStatusSchema>;
