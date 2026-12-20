import type { ReactNode } from 'react';
import { useT } from '../../shared/i18n/store';
import { RefreshIcon, SlidersIcon, TransferIcon, TrashIcon } from '../../shared/ui/Icons';

interface ToolProps {
  tip: string;
  onClick(): void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}

/** Icon-only button; the name shows as a tooltip on hover/focus and is the accessible label. */
function Tool({ tip, onClick, disabled, danger, children }: ToolProps) {
  return (
    <button
      type="button"
      className={danger ? 'tool-btn danger' : 'tool-btn'}
      data-tip={tip}
      aria-label={tip}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

interface Props {
  busy: boolean;
  canDelete: boolean;
  onRefresh(): void;
  onTransfer(): void;
  onOptions(): void;
  onDelete(): void;
  isRepo: boolean;
  onGit(): void;
}

/** The explorer toolbar: one joined group of icon buttons. */
export function TreeTools({
  busy,
  canDelete,
  onRefresh,
  onTransfer,
  onOptions,
  onDelete,
  isRepo,
  onGit,
}: Props) {
  const t = useT();
  return (
    <div className="tree-tools">
      <div className="tool-group" role="toolbar">
        <Tool tip={t('common.refresh')} onClick={onRefresh}>
          <RefreshIcon />
        </Tool>
        <Tool tip={t('files.transfer')} onClick={onTransfer} disabled={busy}>
          <TransferIcon />
        </Tool>
        <Tool tip={t('files.options')} onClick={onOptions}>
          <SlidersIcon />
        </Tool>
        {isRepo && (
          <Tool tip={t('nav.changes')} onClick={onGit}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="6" cy="5" r="2" />
              <circle cx="6" cy="19" r="2" />
              <circle cx="18" cy="5" r="2" />
              <path d="M6 7v10M18 7a6 6 0 0 1-6 6H8" />
            </svg>
          </Tool>
        )}
        <Tool tip={t('files.delete')} onClick={onDelete} disabled={!canDelete} danger>
          <TrashIcon />
        </Tool>
      </div>
    </div>
  );
}
