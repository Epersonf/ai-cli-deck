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
  graphify: z.boolean(),
});
export type AgentToolsSettings = z.infer<typeof AgentToolsSettingsSchema>;

export const AgentToolsStatusSchema = AgentToolsSettingsSchema.extend({
  graphifyReady: z.boolean(),
  message: z.string().nullable(),
});
export type AgentToolsStatus = z.infer<typeof AgentToolsStatusSchema>;
