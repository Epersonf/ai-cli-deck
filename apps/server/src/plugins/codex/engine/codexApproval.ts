import type { PermissionMode } from '@deck/shared';

/**
 * When Codex asks to leave its sandbox and who answers: in auto, its own reviewer, so the chat never stops.
 * The reviewer is always sent because app-server keeps the last one for the following turns.
 */
export function codexApproval(mode: PermissionMode): {
  approvalPolicy: 'on-request' | 'never';
  approvalsReviewer: 'user' | 'auto_review';
} {
  if (mode === 'auto') return { approvalPolicy: 'on-request', approvalsReviewer: 'auto_review' };
  if (mode === 'default') return { approvalPolicy: 'on-request', approvalsReviewer: 'user' };
  return { approvalPolicy: 'never', approvalsReviewer: 'user' };
}
