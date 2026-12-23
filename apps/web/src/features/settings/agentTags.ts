import { z } from 'zod';
import { AGENT_SCOPES } from './agentPairing';

const ScopesSchema = z.array(z.enum(AGENT_SCOPES));

export const AgentTagsSchema = z.object({
  scopes: ScopesSchema,
  tags: z.array(z.object({
    tag: z.string(),
    scopes: ScopesSchema,
    approvedAt: z.string(),
    nodes: z.array(z.object({ id: z.string(), name: z.string(), ip: z.string(), firstSeenAt: z.string() })),
  })),
});
export type AgentTags = z.infer<typeof AgentTagsSchema>;
export type AgentTag = AgentTags['tags'][number];
