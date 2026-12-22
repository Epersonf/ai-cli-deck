import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';

type ResourceStatus = Awaited<ReturnType<typeof api.resourcesStatus>>;
const percent = (value: number | null) => value === null ? 'unavailable' : `${value.toFixed(1)}%`;

export function ResourceMonitor() {
  const [status, setStatus] = useState<ResourceStatus | null>(null);
  const [draft, setDraft] = useState('42');
  const [error, setError] = useState('');
  const dirty = useRef(false);
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      void api.resourcesStatus().then((value) => {
        if (!alive) return;
        setStatus(value);
        if (!dirty.current) setDraft(String(value.thresholdC));
        setError('');
      }).catch((reason: unknown) => {
        if (alive) setError(reason instanceof Error ? reason.message : String(reason));
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 5_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  if (!status) return <div className="setting"><p className="hint">{error || 'Reading system resources…'}</p></div>;
  return (
    <div className="setting" data-testid="resource-monitor">
      <p className="hint">CPU: {percent(status.cpuPercent)} · memory used: {status.memoryUsedPercent.toFixed(1)}% · available: {Math.round(status.freeMemoryBytes / 1024 / 1024)} MiB</p>
      <p className="hint">Temperature: {status.temperatureC === null ? 'sensor unavailable' : `${status.temperatureC.toFixed(1)} °C`} · active chats: {status.activeChats} · queued chats: {status.queuedChats} · concurrent limit: {status.maxConcurrentChats}</p>
      <label>Pause new turns at <input aria-label="Temperature limit in Celsius" type="number" min="35" max="50" step="0.5" value={draft} onChange={(event) => { dirty.current = true; setDraft(event.currentTarget.value); }} /> °C</label>
      <button type="button" onClick={() => void api.setTemperatureLimit(Number(draft)).then((value) => { dirty.current = false; setStatus(value); setDraft(String(value.thresholdC)); setError(''); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)))}>Save temperature limit</button>
      {status.paused && <p role="status" className="hint error">{status.reason || 'New turns are paused until system resources recover.'}</p>}
      {error && <p className="hint error">{error}</p>}
    </div>
  );
}
