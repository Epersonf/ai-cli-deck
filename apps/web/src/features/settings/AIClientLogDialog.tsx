import { useT } from '../../shared/i18n/store';
import type { MessageKey } from '../../shared/i18n/en';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { HelperTerminalLog } from './HelperTerminalLog';

export interface LogEntry {
  at: string;
  state: string;
  stage: string | undefined;
  cause: string | null | undefined;
}

/** Detailed connection events, kept out of the main screen. */
export function AIClientLogDialog({ entries, onClose }: { entries: readonly LogEntry[]; onClose(): void }) {
  const t = useT();
  const stage = (value: string): string => {
    const key = `ov.stage.${value}` as MessageKey;
    return t(key) === key ? value : t(key);
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('ai.logTitle')} onClose={onClose} />
        {entries.length === 0 ? <p className="hint">{t('ai.logEmpty')}</p> : (
          <ol data-testid="ai-client-log">
            {[...entries].reverse().map((entry, index) => (
              <li key={`${entry.at}:${index}`} className="hint">
                {new Date(entry.at).toLocaleTimeString()} · {entry.state}{entry.stage ? ` · ${stage(entry.stage)}` : ''}{entry.cause ? ` · ${entry.cause}` : ''}
              </li>
            ))}
          </ol>
        )}
        <HelperTerminalLog />
      </div>
    </div>
  );
}
