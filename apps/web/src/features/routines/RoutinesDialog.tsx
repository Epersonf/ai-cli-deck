import { useT } from '../../shared/i18n/store';
import { usePolling } from '../../shared/ui/usePolling';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useAndroidBack } from '../layout/useAndroidBack';
import { reportFailure } from '../sessions/reportFailure';
import { sessionTime } from '../sessions/sessionTime';
import { useRoutines } from './routinesStore';

/** Scheduled messages; agents create them in chat. */
export function RoutinesDialog() {
  const t = useT();
  const { items, close, refresh, remove, runNow } = useRoutines();
  usePolling(refresh, 30_000);
  useAndroidBack(() => (close(), true), 2);
  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('routines.title')} onClose={close} />
        <p className="hint">{t('routines.serverNote')}</p>
        {items.length === 0 && <p className="empty">{t('routines.empty')}</p>}
        <ul className="subscription-list routine-list">
          {items.map((item) => (
            <li key={item.id} data-routine={item.id}>
              <strong>{item.title || item.id}</strong>
              <div><small>{t('routines.cron')}: </small><code>{item.cron}</code></div>
              <div><small>{t('routines.timeZone')}: </small>{item.timeZone}</div>
              <div><small>{t('routines.nextRun')}: </small>{item.nextRun ? sessionTime(item.nextRun) : '—'}</div>
              <div><small>{t('routines.chat')}: </small>{item.chatName}</div>
              <div><small>{t('routines.lastRun')}: </small>{item.lastRun ? `${sessionTime(item.lastRun.at)} · ${t(`routines.outcome.${item.lastRun.outcome}`)}` : '—'}</div>
              <p><small>{t('routines.message')}: </small>{item.message}</p>
              <button type="button" data-action="run-routine" onClick={() => void runNow(item.id).catch(reportFailure)}>{t('routines.runNow')}</button>
              <button type="button" onClick={() => void remove(item.id).catch(reportFailure)}>{t('routines.delete')}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
