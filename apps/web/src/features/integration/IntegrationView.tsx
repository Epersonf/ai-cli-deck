import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { IntegrationRow } from './IntegrationRow';
import { useIntegration } from './integrationStore';

/** The chats of the integration profile, with the archived ones behind a toggle. */
export function IntegrationView({ onBack, onPick }: { onBack(): void; onPick(id: string): void }) {
  const t = useT();
  const chats = useIntegration((s) => s.chats);
  const [archived, setArchived] = useState(false);
  const rows = chats.filter((chat) => chat.archived === archived);
  return (
    <>
      <div className="profile-head">
        <button type="button" className="drawer-back" aria-label={t('switcher.back')} title={t('switcher.back')} onClick={onBack}>
          ←
        </button>
        <h3>{t('integration.title')}</h3>
      </div>
      <p className="hint">{t('integration.hint')}</p>
      <button type="button" className="drawer-archived-button" aria-pressed={archived} onClick={() => setArchived(!archived)}>
        {t('switcher.archived')}
      </button>
      {rows.length === 0 && <p className="empty">{t(archived ? 'switcher.noArchived' : 'switcher.empty')}</p>}
      <ul className="session-list">
        {rows.map((chat) => (
          <li key={chat.id}>
            <IntegrationRow chat={chat} onPick={() => onPick(chat.id)} />
          </li>
        ))}
      </ul>
    </>
  );
}
