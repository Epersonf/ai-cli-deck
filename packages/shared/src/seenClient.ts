import { z } from 'zod';

/** The header a client that uses the Deck token sends to say who it is. */
export const CLIENT_NAME_HEADER = 'x-deck-client';
/** The author of a message whose sender did not say who they are. */
export const DEFAULT_CLIENT_NAME = 'AI client';
export const SEEN_CLIENT_LIMITS = { name: 40, clients: 20 } as const;

/**
 * A client that used the Deck without a pairing of its own: with the token (the name is declared) or through an
 * approved Tailscale tag (the name is its node's).
 */
export const SeenClientSchema = z.object({
  name: z.string().min(1).max(SEEN_CLIENT_LIMITS.name),
  via: z.enum(['token', 'node']),
  firstSeenAt: z.string(),
  lastSeenAt: z.string(),
});
export type SeenClient = z.infer<typeof SeenClientSchema>;
