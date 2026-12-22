import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';

type Limits = Awaited<ReturnType<typeof api.chatResourceSettings>>;

/** Per-chat overload limits, opened only from that chat's three-dot menu. */
export function ChatLimitsDialog({ chatId, onClose }: { chatId: string; onClose(): void }) {
  const t = useT();
  const [limits, setLimits] = useState<Limits | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let alive = true;
    void api.chatResourceSettings(chatId).then((value) => alive && setLimits(value)).catch((reason: unknown) => alive && setError(String(reason)));
    return () => { alive = false; };
  }, [chatId]);
  const draft = limits?.chatSettings;
  const ceiling = limits?.globalSettings;
  const edit = (patch: Partial<NonNullable<typeof draft>>): void => {
    if (limits && draft) setLimits({ ...limits, chatSettings: { ...draft, ...patch } });
  };
  const save = (): void => {
    if (!draft) return;
    void api.updateChatResourceSettings(chatId, draft).then((value) => { setLimits(value); onClose(); }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : String(reason)));
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('ov.chatTitle')} onClose={onClose} />
        <section className="setting" data-testid="chat-limits">
          {!draft || !ceiling ? <p className="hint">{error || t('ov.loading')}</p> : (
            <div className="setting-grid">
              <label>{t('ov.chatTurns')} <input aria-label="Chat concurrent turns" type="number" min="1" max={ceiling.maxConcurrentChats} value={draft.maxConcurrentTurns} onChange={(event) => edit({ maxConcurrentTurns: Number(event.currentTarget.value) })} /></label>
              <label>{t('ov.chatTemp')} <input aria-label="Chat temperature limit" type="number" min="35" max={ceiling.temperatureLimitC} step="0.5" value={draft.temperatureLimitC} onChange={(event) => edit({ temperatureLimitC: Number(event.currentTarget.value) })} /></label>
              <label>{t('ov.chatMem')} <input aria-label="Chat memory budget" type="number" min="128" max={ceiling.memoryPerChatMiB} value={draft.memoryBudgetMiB} onChange={(event) => edit({ memoryBudgetMiB: Number(event.currentTarget.value) })} /></label>
              <label>{t('ov.chatRamOne')} <input aria-label="Chat RAM limit" type="number" min="128" max={ceiling.chatMemoryLimitMiB} value={draft.memoryLimitMiB} onChange={(event) => edit({ memoryLimitMiB: Number(event.currentTarget.value) })} /></label>
              <label>{t('ov.chatCpuOne')} <input aria-label="Chat CPU limit" type="number" min="5" max={ceiling.chatCpuLimitPercent} value={draft.cpuLimitPercent} onChange={(event) => edit({ cpuLimitPercent: Number(event.currentTarget.value) })} /></label>
              <button type="button" onClick={save}>{t('ov.chatSave')}</button>
            </div>
          )}
          {error && draft && <p className="hint error">{error}</p>}
        </section>
      </div>
    </div>
  );
}
