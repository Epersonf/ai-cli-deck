import { useEffect, useState } from 'react';
import type { DesktopUpdate } from '@deck/shared';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';

interface Props {
  update: DesktopUpdate;
  onClose(): void;
}

type Phase = 'ready' | 'restarting' | 'failed';

export function DesktopUpdateDialog({ update, onClose }: Props) {
  const t = useT();
  const [phase, setPhase] = useState<Phase>('ready');
  const [working, setWorking] = useState(false);

  useEffect(() => {
    if (phase !== 'restarting') return undefined;
    let seconds = 0;
    const timer = window.setInterval(() => {
      seconds += 1;
      if (seconds >= 240) {
        window.clearInterval(timer);
        setPhase('failed');
      } else if (seconds > 4) {
        void api
          .config()
          .then(() => {
            window.clearInterval(timer);
            window.location.reload();
          })
          .catch(() => undefined);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const skip = async (): Promise<void> => {
    if (!update.target) return;
    setWorking(true);
    try {
      await api.skipDesktopUpdate(update.target);
      onClose();
    } catch {
      setPhase('failed');
    } finally {
      setWorking(false);
    }
  };
  const apply = async (): Promise<void> => {
    if (!update.target) return;
    setWorking(true);
    try {
      await api.applyDesktopUpdate(update.target);
      setPhase('restarting');
    } catch {
      setPhase('failed');
      setWorking(false);
    }
  };

  return (
    <div className="modal-backdrop desktop-update-backdrop">
      <section className="modal" role="alertdialog" aria-labelledby="desktop-update-title">
        <h2 id="desktop-update-title">{t('update.title')}</h2>
        {phase === 'restarting' ? (
          <p>{t('update.restarting')}</p>
        ) : phase === 'failed' ? (
          <p>{t('update.failed')}</p>
        ) : (
          <>
            <p>
              {t('update.body', {
                commits: update.commits,
                commit: update.target?.slice(0, 8) ?? '',
              })}
            </p>
            {!update.canUpdate && (
              <p className="warn-text">
                {t(update.reason === 'diverged' ? 'update.diverged' : 'update.localChanges')}
              </p>
            )}
          </>
        )}
        <div className="dialog-actions">
          {phase === 'ready' && (
            <>
              <button
                type="button"
                className="primary"
                disabled={!update.canUpdate || working}
                onClick={() => void apply()}
              >
                {t('update.apply')}
              </button>
              <button type="button" disabled={working} onClick={() => void skip()}>
                {t('update.skip')}
              </button>
              <button type="button" disabled={working} onClick={onClose}>
                {t('update.later')}
              </button>
            </>
          )}
          {phase === 'failed' && (
            <button type="button" onClick={() => window.location.reload()}>
              {t('update.retry')}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
