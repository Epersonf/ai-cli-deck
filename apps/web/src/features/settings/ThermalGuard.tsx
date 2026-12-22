import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';

type ThermalStatus = Awaited<ReturnType<typeof api.thermalStatus>>;

export function ThermalGuard() {
  const [status, setStatus] = useState<ThermalStatus | null>(null);
  const [draft, setDraft] = useState('42');
  const [error, setError] = useState('');
  const dirty = useRef(false);
  useEffect(() => {
    let alive = true;
    const refresh = () => { void api.thermalStatus().then((value) => { if (alive) { setStatus(value); if (!dirty.current) setDraft(String(value.thresholdC)); setError(''); } }).catch((reason: unknown) => { if (alive) setError(reason instanceof Error ? reason.message : String(reason)); }); };
    refresh();
    const timer = window.setInterval(refresh, 10_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  if (!status) return <div className="setting"><h3>Phone temperature and chat load</h3><p className="hint">{error || 'Reading phone status…'}</p></div>;
  return <div className="setting" data-testid="thermal-guard">
    <h3>Phone temperature and chat load</h3>
    <p className="hint">Temperature: {status.temperatureC === null ? 'unavailable' : `${status.temperatureC.toFixed(1)} °C`} · active chats: {status.activeChats} · queued: {status.queuedChats} · concurrent limit: {status.maxConcurrentChats}</p>
    <label>Pause new turns at <input aria-label="Temperature limit in Celsius" type="number" min="35" max="50" step="0.5" value={draft} onChange={(event) => { dirty.current = true; setDraft(event.currentTarget.value); }} /> °C</label>
    <button type="button" onClick={() => void api.setThermalThreshold(Number(draft)).then((value) => { dirty.current = false; setStatus(value); setDraft(String(value.thresholdC)); setError(''); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)))}>Save limit</button>
    {status.paused && <p role="status" className="hint error">{status.reason || 'New turns are paused until resources recover.'}</p>}
    {error && <p className="hint error">{error}</p>}
  </div>;
}
