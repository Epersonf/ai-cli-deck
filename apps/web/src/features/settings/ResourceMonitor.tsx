import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';

type ResourceStatus = Awaited<ReturnType<typeof api.resourcesStatus>>;
type ResourceSettings = ResourceStatus['settings'];
const percent = (value: number | null) => value === null ? 'unavailable' : `${value.toFixed(1)}%`;

export function ResourceMonitor() {
  const [status, setStatus] = useState<ResourceStatus | null>(null);
  const [draft, setDraft] = useState<ResourceSettings>({ maxConcurrentChats: 10, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin' });
  const [audit, setAudit] = useState<Awaited<ReturnType<typeof api.resourceAudit>>['entries']>([]);
  const [error, setError] = useState('');
  const dirty = useRef(false);
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      void Promise.all([api.resourcesStatus(), api.resourceAudit()]).then(([value, history]) => {
        if (!alive) return;
        setStatus(value);
        if (!dirty.current) setDraft(value.settings);
        setAudit(history.entries.slice(0, 8));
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
      <p className="hint">Temperature: {status.temperatureC === null ? 'sensor unavailable' : `${status.temperatureC.toFixed(1)} °C`} · active chats: {status.activeChats} · queued chats: {status.queuedChats} · configured limit: {status.maxConcurrentChats} · running now allowed: {status.effectiveConcurrentChats}</p>
      {status.limitReason && <p role="status" className="hint" data-testid="limit-reason">{status.limitReason}</p>}
      <div className="setting-grid">
        <label>Maximum concurrent chats <input aria-label="Maximum concurrent chats" type="number" min="1" max="32" value={draft.maxConcurrentChats} onChange={(event) => { dirty.current = true; setDraft({ ...draft, maxConcurrentChats: Number(event.currentTarget.value) }); }} /></label>
        <label>Pause at temperature (°C) <input aria-label="Temperature limit in Celsius" type="number" min="35" max="50" step="0.5" value={draft.temperatureLimitC} onChange={(event) => { dirty.current = true; setDraft({ ...draft, temperatureLimitC: Number(event.currentTarget.value) }); }} /></label>
        <label>Memory reserve (MiB) <input aria-label="Memory reserve in MiB" type="number" min="512" max="8192" value={draft.memoryReserveMiB} onChange={(event) => { dirty.current = true; setDraft({ ...draft, memoryReserveMiB: Number(event.currentTarget.value) }); }} /></label>
        <label>Memory budget per chat (MiB) <input aria-label="Memory budget per chat in MiB" type="number" min="128" max="2048" value={draft.memoryPerChatMiB} onChange={(event) => { dirty.current = true; setDraft({ ...draft, memoryPerChatMiB: Number(event.currentTarget.value) }); }} /></label>
        <label>Pause CPU at (%) <input aria-label="CPU pause limit" type="number" min="50" max="95" value={draft.cpuPausePercent} onChange={(event) => { dirty.current = true; setDraft({ ...draft, cpuPausePercent: Number(event.currentTarget.value) }); }} /></label>
        <label>Queue scheduler <select aria-label="Queue scheduler" value={draft.schedulingAlgorithm} onChange={(event) => { dirty.current = true; setDraft({ ...draft, schedulingAlgorithm: event.currentTarget.value as ResourceSettings['schedulingAlgorithm'] }); }}><option value="round-robin">Round-robin (default)</option><option value="fifo">First in, first out</option><option value="fewest-active">Fewest active first</option></select></label>
      </div>
      <button type="button" onClick={() => void api.updateResourceSettings(draft).then((value) => { dirty.current = false; setStatus(value); setDraft(value.settings); setError(''); return api.resourceAudit(); }).then((history) => setAudit(history.entries.slice(0, 8))).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)))}>Save overload limits</button>
      {status.queuedChats > 0 && <>
        <h4>Work queue ({status.queuedChats})</h4>
        <p role="status" className="hint">{status.queueReason}</p>
        <ol aria-label="Queued chats">{status.queue.map((item) => <li key={`${item.position}:${item.queuedAt}:${item.chatId ?? 'unassigned'}`} className="hint">{item.chatId ?? 'Unassigned work'} · waiting {Math.floor(item.waitingMs / 1000)}s</li>)}</ol>
        {status.queueTruncated && <p className="hint">Showing first {status.queue.length} queued turns.</p>}
      </>}
      {status.paused && <p role="status" className="hint error">{status.reason || 'New turns are paused until system resources recover.'}</p>}
      <h4>Recent settings changes</h4>
      {audit.length === 0 ? <p className="hint">No settings changes recorded.</p> : <ul>{audit.map((entry, index) => <li key={`${entry.at}:${entry.scope}:${entry.target}:${index}`} className="hint">{entry.at} · {entry.actor} · {entry.scope}{entry.scope === 'chat' ? ` ${entry.target}` : ''} · {Object.entries(entry.changed).map(([key, value]) => `${key}: ${String(value.before)} → ${String(value.after)}`).join(', ')}</li>)}</ul>}
      {error && <p className="hint error">{error}</p>}
    </div>
  );
}
