import { z } from 'zod';

export const DesktopUpdateSchema = z.object({
  enabled: z.boolean(),
  available: z.boolean(),
  canUpdate: z.boolean(),
  commits: z.number().int().nonnegative(),
  current: z.string().nullable(),
  target: z.string().nullable(),
  reason: z
    .enum([
      'unsupported',
      'not-a-repository',
      'wrong-branch',
      'local-changes',
      'diverged',
      'check-failed',
    ])
    .nullable(),
});
export type DesktopUpdate = z.infer<typeof DesktopUpdateSchema>;
