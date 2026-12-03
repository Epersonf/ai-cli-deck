import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import type { TokenSavingStatus } from '@deck/shared';
import { useT } from '../../shared/i18n/store';

export function TokenSavingSection() {
  const t = useT();
  const [status, setStatus] = useState<TokenSavingStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    api.tokenSaving().then((value) => { if (alive) setStatus(value); }).catch((reason: unknown) => {
      if (alive) setError(reason instanceof Error ? reason.message : String(reason));
    });
    return () => { alive = false; };
  }, []);
  const toggle = async (enabled: boolean) => {
    setBusy(true);
    setError(null);
    try { setStatus(await api.setTokenSaving(enabled)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)); }
    finally { setBusy(false); }
  };
  return (
    <div className="setting">
      <h3>{t('tokenSaving.title')}</h3>
      <label className="check-row">
        <input type="checkbox" checked={status?.enabled ?? false} disabled={!status || busy} onChange={(event) => void toggle(event.target.checked)} />
        <span>{t('tokenSaving.enable')}</span>
      </label>
      <p className="hint">{t('tokenSaving.hint')}</p>
      {status?.enabled && <p className="hint">{t('tokenSaving.supported', { agents: status.supportedAgents.join(', ') })}</p>}
      {error && <p className="hint error">{error}</p>}
      {status?.message && <p className="hint">{status.message}</p>}
      {status?.enabled && !status.binaryReady && <p className="hint">{t('tokenSaving.buildRequired')}</p>}
    </div>
  );
}
