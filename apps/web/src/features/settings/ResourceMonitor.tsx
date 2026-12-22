import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { newestFirst } from './auditOrder';
import { Shimmer } from '../../shared/ui/Shimmer';
import { resourceCache } from './resourceCache';
import { ChatUsageCharts } from './ChatUsageCharts';
import { ResourceHistoryDialog } from './ResourceHistoryDialog';

type ResourceStatus = Awaited<ReturnType<typeof api.resourcesStatus>>;
type ResourceSettings = ResourceStatus['settings'];
type Audit = Awaited<ReturnType<typeof api.resourceAudit>>['entries'];
const INITIAL: ResourceSettings = { maxConcurrentChats: 10, temperatureLimitC: 42, memoryReserveMiB: 900, memoryPerChatMiB: 600, cpuPausePercent: 95, schedulingAlgorithm: 'round-robin', schedulingGranularity: 'request', chatMemoryLimitMiB: 2048, chatCpuLimitPercent: 100 };

/** Global overload protection: host load, the configured and effective limits, the queue, and recent changes. */
export function ResourceMonitor() {
  const t = useT();
  const [status, setStatus] = useState<ResourceStatus | null>(resourceCache.status);
  const [draft, setDraft] = useState<ResourceSettings>(resourceCache.status?.settings ?? INITIAL);
  const [audit, setAudit] = useState<Audit | null>(resourceCache.audit);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [error, setError] = useState('');
  const dirty = useRef(false);
  const fail = (reason: unknown): void => setError(reason instanceof Error ? reason.message : String(reason));
  const edit = (patch: Partial<ResourceSettings>): void => { dirty.current = true; setDraft({ ...draft, ...patch }); };
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      // Each section loads on its own: whichever answer arrives first is shown first.
      void api.resourcesStatus().then((value) => {
        if (!alive) return;
        resourceCache.status = value;
        setStatus(value);
        if (!dirty.current) setDraft(value.settings);
        setError('');
      }).catch((reason: unknown) => { if (alive) fail(reason); });
      void api.resourceAudit().then((history) => {
        if (!alive) return;
        resourceCache.audit = newestFirst(history.entries);
        setAudit(resourceCache.audit);
      }).catch(() => undefined);
    };
    refresh();
    const timer = window.setInterval(refresh, 5_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  const save = (): void => void api.updateResourceSettings(draft)
    .then((value) => { dirty.current = false; setStatus(value); setDraft(value.settings); setError(''); return api.resourceAudit(); })
    .then((history) => { resourceCache.audit = newestFirst(history.entries); setAudit(resourceCache.audit); }).catch(fail);

  const number = (label: string, value: number, key: keyof ResourceSettings, min: number, max: number, step = 1) => (
    <label>{label} <input aria-label={label} type="number" min={min} max={max} step={step} value={value} onChange={(event) => edit({ [key]: Number(event.currentTarget.value) })} /></label>
  );
  return (
    <div className="setting" data-testid="resource-monitor">
      {!status ? <><Shimmer name="status" />{error && <p className="hint error">{error}</p>}</> : <>
      <p className="hint">{t('ov.stats', { cpu: status.cpuPercent === null ? t('ov.unavailable') : `${status.cpuPercent.toFixed(1)}%`, mem: status.memoryUsedPercent.toFixed(1), free: Math.round(status.freeMemoryBytes / 1024 / 1024) })}</p>
      <p className="hint">{t('ov.tempLine', { temp: status.temperatureC === null ? t('ov.sensorOff') : `${status.temperatureC.toFixed(1)} °C`, active: status.activeChats, queued: status.queuedChats, configured: status.maxConcurrentChats, effective: status.effectiveConcurrentChats })}</p>
      {status.limitReason && <p role="status" className="hint" data-testid="limit-reason">{status.limitReason}</p>}
      </>}
      <div className="setting-grid">
        {number(t('ov.maxChats'), draft.maxConcurrentChats, 'maxConcurrentChats', 1, 32)}
        {number(t('ov.tempLimit'), draft.temperatureLimitC, 'temperatureLimitC', 35, 50, 0.5)}
        {number(t('ov.memReserve'), draft.memoryReserveMiB, 'memoryReserveMiB', 512, 8192)}
        {number(t('ov.memPerChat'), draft.memoryPerChatMiB, 'memoryPerChatMiB', 128, 2048)}
        {number(t('ov.cpuPause'), draft.cpuPausePercent, 'cpuPausePercent', 50, 95)}
        <label>{t('ov.scheduler')} <select aria-label={t('ov.scheduler')} value={draft.schedulingAlgorithm} onChange={(event) => edit({ schedulingAlgorithm: event.currentTarget.value as ResourceSettings['schedulingAlgorithm'] })}>
          <option value="round-robin">{t('ov.rr')}</option><option value="fifo">{t('ov.fifo')}</option><option value="fewest-active">{t('ov.fewest')}</option>
        </select></label>
        <label>{t('ov.granularity')} <select aria-label={t('ov.granularity')} value={draft.schedulingGranularity} onChange={(event) => edit({ schedulingGranularity: event.currentTarget.value as ResourceSettings['schedulingGranularity'] })}>
          <option value="request">{t('ov.granReq')}</option><option value="command">{t('ov.granCmd')}</option>
        </select></label>
        {number(t('ov.chatMemLimit'), draft.chatMemoryLimitMiB, 'chatMemoryLimitMiB', 128, 16384)}
        {number(t('ov.chatCpuLimit'), draft.chatCpuLimitPercent, 'chatCpuLimitPercent', 5, 100)}
      </div>
      <button type="button" onClick={save}>{t('ov.save')}</button>
      <ChatUsageCharts />
      {status && status.queuedChats > 0 && <>
        <h4>{t('ov.queue', { count: status.queuedChats })}</h4>
        <p role="status" className="hint">{status.queueReason}</p>
        <ol aria-label={t('ov.queued')}>{status.queue.map((item) => <li key={`${item.position}:${item.queuedAt}:${item.chatId ?? 'unassigned'}`} className="hint">{t('ov.waiting', { chat: item.chatId ?? t('ov.unassigned'), seconds: Math.floor(item.waitingMs / 1000) })}</li>)}</ol>
        {status.queueTruncated && <p className="hint">{t('ov.truncated', { count: status.queue.length })}</p>}
      </>}
      {status?.paused && <p role="status" className="hint error">{status.reason || t('ov.paused')}</p>}
      <h4>{t('ov.recent')}</h4>
      {audit === null ? <Shimmer name="history" block /> : audit.length === 0 ? <p className="hint">{t('ov.none')}</p> : <>
        <ul>{audit.slice(0, 8).map((entry, index) => <li key={`${entry.at}:${entry.scope}:${entry.target}:${index}`} className="hint">{entry.at} · {entry.actor} · {entry.scope}{entry.scope === 'chat' ? ` ${entry.target}` : ''} · {Object.entries(entry.changed).map(([key, value]) => `${key}: ${String(value.before)} → ${String(value.after)}`).join(', ')}</li>)}</ul>
        <button type="button" data-action="view-history" onClick={() => setHistoryOpen(true)}>{t('ov.viewAll')}</button>
      </>}
      {historyOpen && <ResourceHistoryDialog entries={audit ?? []} onClose={() => setHistoryOpen(false)} />}
      {error && <p className="hint error">{error}</p>}
    </div>
  );
}
