import { toast } from '../../shared/ui/toast';

/** A failed action must be seen: the reason shows on screen as a short message. */
export function reportFailure(reason: unknown): void {
  toast(reason instanceof Error && reason.message !== '' ? reason.message : 'Failed');
}
