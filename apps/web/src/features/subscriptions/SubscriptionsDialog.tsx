import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useAndroidBack } from '../layout/useAndroidBack';
import { reportFailure } from '../sessions/reportFailure';
import { sessionTime } from '../sessions/sessionTime';
import { SubscriptionForm } from './SubscriptionForm';
import { useSubscriptions } from './subscriptionsStore';

export function SubscriptionsHost() {
  const open = useSubscriptions((s) => s.open);
  return open ? <SubscriptionsDialog /> : null;
}

/** Every listener of chat events, the integrated clients' too; the form for a new one is its own screen. */
function SubscriptionsDialog() {
  const t = useT();
  const { items, close, refresh, remove } = useSubscriptions();
  const [adding, setAdding] = useState(false);
  useAndroidBack(() => (adding ? setAdding(false) : close(), true), 2);
  const done = (): void => (setAdding(false), void refresh().catch(reportFailure));
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('subscriptions.title')} onClose={close} />
        {adding ? (
          <SubscriptionForm onDone={done} />
        ) : (
          <>
            <button type="button" className="primary" onClick={() => setAdding(true)}>{t('subscriptions.new')}</button>
            {items.length === 0 && <p className="empty">{t('subscriptions.empty')}</p>}
            <ul className="subscription-list">
              {items.map((item) => (
                <li key={item.id}>
                  <strong>{item.event}</strong> <small>{item.owner}</small>
                  {item.kind === 'chat' ? (
                    <><small>{t('subscriptions.observerRelation')}</small><code>{item.observerChatId ?? item.target} ← {item.chatId}</code></>
                  ) : <code>{item.target}</code>}
                  {item.lastDelivery && (
                    <small>{sessionTime(item.lastDelivery.at)} {item.lastDelivery.error ?? t('subscriptions.delivered')}</small>
                  )}
                  <button type="button" onClick={() => void remove(item.id).catch(reportFailure)}>{t('subscriptions.remove')}</button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
