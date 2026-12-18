import { z } from 'zod';

/** An image produced by the assistant and kept in the chat for replay on every device. */
export const AssistantImageEventSchema = z.object({
  t: z.literal('image'),
  id: z.string(),
  mediaType: z.string().regex(/^image\//),
  data: z.string(),
  name: z.string().min(1).max(200),
  at: z.string().optional(),
});
