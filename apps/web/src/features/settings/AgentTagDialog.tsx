import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { DialogActions, FieldRow } from '../../shared/ui/DialogParts';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { AGENT_SCOPES, type AgentScope } from './agentPairing';
import { AgentScopeBoxes } from './AgentScopeBoxes';

interface Props {
  /** Saves the tag; a rejection shows its reason and keeps the form open. */
  onSave(tag: string, scopes: AgentScope[]): Promise<void>;
  onClose(): void;
}

/** The form that approves a Tailscale tag once; opened from the list of tags. */
export function AgentTagDialog({ onSave, onClose }: Props) {
  const t = useT();
  const [tag, setTag] = useState('');
  const [scopes, setScopes] = useState<AgentScope[]>([]);
  const [error, setError] = useState<string | null>(null);
  const save = (): void => {
    setError(null);
    onSave(tag, scopes).then(onClose).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Failed'));
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal tools-dialog" onClick={(event) => event.stopPropagation()} onSubmit={(event) => (event.preventDefault(), save())}>
        <ModalTitle title={t('ag.tags.add')} onClose={onClose} />
        <FieldRow label={t('ag.tags.name')} hint={t('ag.tags.hint')}>
          <input name="tag" value={tag} placeholder="tag:ai-client" autoCapitalize="none" autoCorrect="off" onChange={(event) => setTag(event.target.value)} />
        </FieldRow>
        <div className="pair-scopes"><AgentScopeBoxes asked={AGENT_SCOPES} chosen={scopes} onChange={setScopes} /></div>
        {error !== null && <p className="notice error">{error}</p>}
        <DialogActions>
          <button type="button" onClick={onClose}>{t('common.cancel')}</button>
          <button type="submit" className="primary" data-action="save-tag">{t('ag.approve')}</button>
        </DialogActions>
      </form>
    </div>
  );
}
