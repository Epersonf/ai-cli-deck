import { useEffect, useState } from 'react';
import type { AgentToolsStatus } from '@deck/shared';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';

export function AgentToolsSection() {
  const t = useT();
  const [status, setStatus] = useState<AgentToolsStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    api.agentTools().then((value) => { if (active) setStatus(value); }).catch((reason: unknown) => {
      if (active) setError(reason instanceof Error ? reason.message : String(reason));
    });
    return () => { active = false; };
  }, []);
  const set = async (key: 'caveman' | 'graphify', enabled: boolean) => {
    if (!status) return;
    setBusy(true);
    setInstalling(key === 'graphify' && enabled && !status.graphifyReady);
    setError(null);
    try { setStatus(await api.setAgentTools({ caveman: key === 'caveman' ? enabled : status.caveman, graphify: key === 'graphify' ? enabled : status.graphify })); }
    catch (reason) { setError(reason instanceof Error ? reason.message : String(reason)); }
    finally { setBusy(false); setInstalling(false); }
  };
  return (
    <div className="setting">
      <h3>{t('agentTools.title')}</h3>
      <label className="check-row">
        <input type="checkbox" checked={status?.caveman ?? false} disabled={!status || busy} onChange={(event) => void set('caveman', event.target.checked)} />
        <span>{t('agentTools.caveman')}</span>
      </label>
      <p className="hint">{t('agentTools.cavemanHint')}</p>
      <label className="check-row">
        <input type="checkbox" checked={status?.graphify ?? false} disabled={!status || busy} onChange={(event) => void set('graphify', event.target.checked)} />
        <span>{t('agentTools.graphify')}</span>
      </label>
      <p className="hint">{t(status?.graphifyReady ? 'agentTools.graphifyReady' : 'agentTools.graphifyHint')}</p>
      {installing && <p className="hint" role="status">{t('agentTools.graphifyInstalling')}</p>}
      {status?.message && <p className="hint error">{status.message}</p>}
      {error && <p className="hint error">{error}</p>}
    </div>
  );
}
