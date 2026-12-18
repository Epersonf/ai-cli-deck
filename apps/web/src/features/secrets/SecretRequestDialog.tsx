import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { useSecretRequest } from './secretRequestStore';
import './secretRequest.css';

/** A private prompt that sends the value to its selected destination. */
export function SecretRequestDialog() {
  const t = useT();
  const pending = useSecretRequest((state) => state.requests[0] ?? null);
  const clear = useSecretRequest((state) => state.clear);
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const [detailsRequestId, setDetailsRequestId] = useState<string | null>(null);
  const detailsOpen = detailsRequestId === pending?.requestId;
  useEffect(() => {
    setSecret('');
    setError('');
  }, [pending?.requestId]);
  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(
      () => clear(pending.requestId),
      Math.max(0, pending.expiresAt - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [clear, pending]);
  if (!pending) return null;

  const answer = async (value: string): Promise<void> => {
    setSecret('');
    try {
      await api.answerSecretRequest(pending.sessionId, pending.requestId, value);
      clear(pending.requestId);
    } catch {
      setError(t('secretRequest.error'));
    }
  };
  const submit = (event: FormEvent): void => {
    event.preventDefault();
    if (secret !== '') void answer(secret);
  };
  const cancel = (): void => void answer('');

  return (
    <div className="modal-backdrop">
      <section className="modal secret-request-dialog" role="dialog" aria-modal="true">
        <ModalTitle title={t('secretRequest.title')} onClose={cancel} />
        <p>{pending.prompt}</p>
        <p className="secret-destination">{pending.destination}</p>
        {pending.details && (
          <div className="secret-details">
            <button
              type="button"
              className="link-button secret-details-toggle"
              aria-expanded={detailsOpen}
              onClick={() => setDetailsRequestId(detailsOpen ? null : pending.requestId)}
            >
              {t(detailsOpen ? 'secretRequest.hideDetails' : 'secretRequest.details')}
            </button>
            {detailsOpen && <pre className="secret-command">{pending.details}</pre>}
          </div>
        )}
        <form onSubmit={submit}>
          <input
            type="password"
            autoComplete="new-password"
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
            aria-label={pending.prompt}
            autoFocus
          />
          {error && <p className="notice error">{error}</p>}
          <div className="row">
            <button type="button" onClick={cancel}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="primary" disabled={secret === ''}>
              {t('secretRequest.submit')}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
