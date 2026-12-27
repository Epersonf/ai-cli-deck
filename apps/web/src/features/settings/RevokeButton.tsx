import { useT } from '../../shared/i18n/store';
import { TrashIcon } from '../../shared/ui/Icons';

interface Props {
  action: 'revoke-agent' | 'revoke-tag' | 'forget-client';
  onRevoke(): void;
}

/** Icon-only revoke button: it never wraps, whatever the width of the row it sits in. */
export function RevokeButton({ action, onRevoke }: Props) {
  const t = useT();
  return (
    <button type="button" className="icon-btn revoke-btn danger" data-action={action} aria-label={t('ag.revoke')} title={t('ag.revoke')} onClick={onRevoke}>
      <TrashIcon size={18} />
    </button>
  );
}
