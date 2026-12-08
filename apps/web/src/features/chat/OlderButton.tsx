import { useT } from '../../shared/i18n/store';

interface Props {
  loading: boolean;
  onClick(): void;
}

/** Top of a long conversation: brings the messages before the ones shown. */
export function OlderButton({ loading, onClick }: Props) {
  const t = useT();
  return (
    <button type="button" className="older-btn" disabled={loading} onClick={onClick}>
      {loading ? t('chat.olderLoading') : t('chat.older')}
    </button>
  );
}
