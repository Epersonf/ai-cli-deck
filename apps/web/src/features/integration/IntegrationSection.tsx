import { useT } from '../../shared/i18n/store';
import { usePolling } from '../../shared/ui/usePolling';
import { useIntegration } from './integrationStore';

/** The special profile of the chats between integrated clients: under a divider, only when there is one. */
export function IntegrationSection({ onOpen }: { onOpen(): void }) {
  const t = useT();
  const chats = useIntegration((s) => s.chats);
  usePolling(() => useIntegration.getState().refresh(), 5000);
  if (chats.length === 0) return null;
  return (
    <div className="integration-section">
      <hr className="integration-divider" />
      <button type="button" className="profile-row" onClick={onOpen}>
        <span className="dot idle" />
        <h3>{t('integration.title')}</h3>
        <span className="profile-count">{chats.filter((chat) => !chat.archived).length}</span>
      </button>
    </div>
  );
}
