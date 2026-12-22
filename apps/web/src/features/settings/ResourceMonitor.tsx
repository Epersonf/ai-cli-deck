import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';

type ResourceStatus = Awaited<ReturnType<typeof api.resourcesStatus>>;
type ResourceSettings = ResourceStatus['settings'];
type ChatResourceStatus = Awaited<ReturnType<typeof api.chatResourceSettings>>;
const percent = (value: number | null) => value === null ? 'unavailable' : `${value.toFixed(1)}%`;

export function ResourceMonitor() {
  const [status, setStatus] = useState<ResourceStatus | null>(null);
  const [draft, setDraft] = useState<ResourceSettings>({ maxConcurrentChats: 10, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95 });
  const [audit, setAudit] = useState<Awaited<ReturnType<typeof api.resourceAudit>>['entries']>([]);
  const [chats, setChats] = useState<Awaited<ReturnType<typeof api.sessions>>>([]);
  const [selectedChat, setSelectedChat] = useState('');
  const [chatDraft, setChatDraft] = useState<ChatResourceStatus['chatSettings'] | null>(null);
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
    void api.sessions().then((value) => { if (alive) { setChats(value.filter((chat) => !chat.archivedAt)); if (!selectedChat && value[0]) setSelectedChat(value[0].id); } }).catch(() => undefined);
    const timer = window.setInterval(refresh, 5_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, [selectedChat]);

  useEffect(() => {
    if (!selectedChat) { setChatDraft(null); return; }
    let alive = true;
    void api.chatResourceSettings(selectedChat).then((value) => { if (alive) setChatDraft(value.chatSettings); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)));
    return () => { alive = false; };
  }, [selectedChat]);

  if (!status) return <div className="setting"><p className="hint">{error || 'Reading system resources…'}</p></div>;
  return (
    <div className="setting" data-testid="resource-monitor">
      <p className="hint">CPU: {percent(status.cpuPercent)} · memory used: {status.memoryUsedPercent.toFixed(1)}% · available: {Math.round(status.freeMemoryBytes / 1024 / 1024)} MiB</p>
      <p className="hint">Temperature: {status.temperatureC === null ? 'sensor unavailable' : `${status.temperatureC.toFixed(1)} °C`} · active chats: {status.activeChats} · queued chats: {status.queuedChats} · effective concurrent limit: {status.maxConcurrentChats}</p>
      <div className="setting-grid">
        <label>Maximum concurrent chats <input aria-label="Maximum concurrent chats" type="number" min="1" max="32" value={draft.maxConcurrentChats} onChange={(event) => { dirty.current = true; setDraft({ ...draft, maxConcurrentChats: Number(event.currentTarget.value) }); }} /></label>
        <label>Pause at temperature (°C) <input aria-label="Temperature limit in Celsius" type="number" min="35" max="50" step="0.5" value={draft.temperatureLimitC} onChange={(event) => { dirty.current = true; setDraft({ ...draft, temperatureLimitC: Number(event.currentTarget.value) }); }} /></label>
        <label>Memory reserve (MiB) <input aria-label="Memory reserve in MiB" type="number" min="512" max="8192" value={draft.memoryReserveMiB} onChange={(event) => { dirty.current = true; setDraft({ ...draft, memoryReserveMiB: Number(event.currentTarget.value) }); }} /></label>
        <label>Memory budget per chat (MiB) <input aria-label="Memory budget per chat in MiB" type="number" min="128" max="2048" value={draft.memoryPerChatMiB} onChange={(event) => { dirty.current = true; setDraft({ ...draft, memoryPerChatMiB: Number(event.currentTarget.value) }); }} /></label>
        <label>Pause CPU at (%) <input aria-label="CPU pause limit" type="number" min="50" max="95" value={draft.cpuPausePercent} onChange={(event) => { dirty.current = true; setDraft({ ...draft, cpuPausePercent: Number(event.currentTarget.value) }); }} /></label>
      </div>
      <button type="button" onClick={() => void api.updateResourceSettings(draft).then((value) => { dirty.current = false; setStatus(value); setDraft(value.settings); setError(''); return api.resourceAudit(); }).then((history) => setAudit(history.entries.slice(0, 8))).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)))}>Save overload limits</button>
      <h4>Per-chat limits</h4>
      <label>Chat <select aria-label="Chat for overload settings" value={selectedChat} onChange={(event) => setSelectedChat(event.currentTarget.value)}><option value="">Select a chat</option>{chats.map((chat) => <option key={chat.id} value={chat.id}>{chat.name || `${chat.provider} · ${chat.cwd}`}</option>)}</select></label>
      {selectedChat && chatDraft && <div className="setting-grid">
        <label>Chat temperature limit (°C) <input aria-label="Chat temperature limit" type="number" min="35" max={status.settings.temperatureLimitC} step="0.5" value={chatDraft.temperatureLimitC} onChange={(event) => setChatDraft({ ...chatDraft, temperatureLimitC: Number(event.currentTarget.value) })} /></label>
        <label>Chat memory budget (MiB) <input aria-label="Chat memory budget" type="number" min="128" max={status.settings.memoryPerChatMiB} value={chatDraft.memoryBudgetMiB} onChange={(event) => setChatDraft({ ...chatDraft, memoryBudgetMiB: Number(event.currentTarget.value) })} /></label>
        <label>Chat concurrent turns <input aria-label="Chat concurrent turns" type="number" min="1" max={status.settings.maxConcurrentChats} value={chatDraft.maxConcurrentTurns} onChange={(event) => setChatDraft({ ...chatDraft, maxConcurrentTurns: Number(event.currentTarget.value) })} /></label>
        <button type="button" onClick={() => void api.updateChatResourceSettings(selectedChat, chatDraft).then((value) => { setChatDraft(value.chatSettings); setError(''); return api.resourceAudit(); }).then((history) => setAudit(history.entries.slice(0, 8))).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)))}>Save chat limits</button>
      </div>}
      {status.queuedChats > 0 && <>
        <h4>Work queue ({status.queuedChats})</h4>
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
