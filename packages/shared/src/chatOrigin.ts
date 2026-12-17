import { z } from 'zod';

/** Which chat sent a message that did not come from the person, and when. */
export const ChatOriginSchema = z.object({
  sessionId: z.string(),
  name: z.string(),
  at: z.string(),
});
export type ChatOrigin = z.infer<typeof ChatOriginSchema>;
