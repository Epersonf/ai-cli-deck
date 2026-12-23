import { z } from 'zod';

export const AGENT_SCOPES = ['read', 'files', 'send', 'create', 'full'] as const;
export type AgentScope = (typeof AGENT_SCOPES)[number];

const NodeSchema = z.object({ id: z.string(), name: z.string(), ip: z.string() });
const ScopesSchema = z.array(z.enum(AGENT_SCOPES));

export const AgentPairingSchema = z.object({
  scopes: ScopesSchema,
  pending: z.array(z.object({ id: z.string(), node: NodeSchema, name: z.string(), scopes: ScopesSchema, code: z.string().regex(/^\d{6}$/), approvedScopes: ScopesSchema.nullable(), expiresAt: z.string() })),
  agents: z.array(z.object({ node: NodeSchema, name: z.string(), scopes: ScopesSchema, approvedAt: z.string() })),
});
export type AgentPairing = z.infer<typeof AgentPairingSchema>;
