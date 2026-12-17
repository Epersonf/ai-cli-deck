import { useState } from 'react';
import type { WebhookStatus, WebhookTestResult } from '@deck/shared';
import { webhookApi } from '../../shared/api/webhookApi';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useServerSettings } from '../tools/useServerSettings';

const reason = (error: unknown): string => (error instanceof Error ? error.message : String(error));

/** Where to tell when a chat finishes answering: address, optional secret, and when. */
export function WebhookDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const { status, busy, error, save } = useServerSettings(webhookApi.get);
  const [draft, setDraft] = useState<Partial<WebhookStatus>>({});
  const [secret, setSecret] = useState('');
  const [result, setResult] = useState<WebhookTestResult | 'saved' | null>(null);
  if (!status) return <p className="hint">{error ?? '…'}</p>;
  const form = { ...status, ...draft };
  const change = (patch: Partial<WebhookStatus>): void => (
    setResult(null),
    setDraft({ ...draft, ...patch })
  );
  const apply = async (): Promise<void> => {
    const { enabled, url, onlyMarked, allowLocal } = form;
    const update = { enabled, url, onlyMarked, allowLocal, ...(secret !== '' && { secret }) };
    if (!(await save(webhookApi.save(update)))) return;
    setDraft({});
    setSecret('');
    setResult('saved');
  };
  const test = (): void =>
    void webhookApi
      .test()
      .then(setResult)
      .catch((e: unknown) => setResult({ ok: false, error: reason(e) }));
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('webhook.title')} onClose={onClose} />
        <p className="hint">{t('webhook.settingsHint')}</p>
        <label className="check">
          <input
            type="checkbox"
            checked={form.enabled}
            onChange={(e) => change({ enabled: e.target.checked })}
          />
          {t('webhook.enabled')}
        </label>
        <input
          type="url"
          value={form.url}
          placeholder="https://"
          aria-label={t('webhook.url')}
          onChange={(e) => change({ url: e.target.value })}
        />
        <input
          type="password"
          value={secret}
          autoComplete="off"
          placeholder={t('webhook.secret')}
          aria-label={t('webhook.secret')}
          onChange={(e) => (setResult(null), setSecret(e.target.value))}
        />
        {status.hasSecret && <p className="hint">{t('webhook.secretKept')}</p>}
        <label className="check">
          <input
            type="checkbox"
            checked={form.onlyMarked}
            onChange={(e) => change({ onlyMarked: e.target.checked })}
          />
          {t('webhook.onlyMarked')}
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={form.allowLocal}
            onChange={(e) => change({ allowLocal: e.target.checked })}
          />
          {t('webhook.allowLocal')}
        </label>
        <p className="hint">{t('webhook.allowLocalHint')}</p>
        <div className="row">
          <button type="button" className="primary" disabled={busy} onClick={() => void apply()}>
            {t('webhook.save')}
          </button>
          <button type="button" disabled={busy || status.url === ''} onClick={test}>
            {t('webhook.test')}
          </button>
        </div>
        {error && <p className="hint error">{error}</p>}
        {result === 'saved' && <p className="hint">{t('webhook.saved')}</p>}
        {result && result !== 'saved' && (
          <p className={`hint${result.ok ? '' : ' error'}`}>
            {result.ok ? t('webhook.testOk') : t('webhook.testFail', { error: result.error ?? '' })}
          </p>
        )}
      </div>
    </div>
  );
}
