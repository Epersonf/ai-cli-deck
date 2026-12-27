import { INTEGRATION_AGENT, INTEGRATION_LIMITS } from '@deck/shared';
import { z } from 'zod';

/** The body of `POST /api/chats` that asks for an integration chat instead of an agent's one. */
export const IntegrationCreateSchema = z.object({
  agent: z.literal(INTEGRATION_AGENT),
  title: z.string().trim().min(1).max(INTEGRATION_LIMITS.title),
});
