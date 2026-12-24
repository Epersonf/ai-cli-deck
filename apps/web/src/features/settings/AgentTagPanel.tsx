import { useCallback, useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import type { AgentScope } from './agentPairing';
import { FullAccessNotice } from './FullAccessNotice';
import { RevokeButton } from './RevokeButton';
import { AgentTagDialog } from './AgentTagDialog';
import type { AgentTag } from './agentTags';

/** The Tailscale tags approved once (each node that used one is listed by name) and the button that approves another. */
export function AgentTagPanel() {
  const t = useT();
  const [tags, setTags] = useState<AgentTag[]>([]);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<AgentTag | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async (): Promise<void> => {
    try { setTags((await api.agentTags()).tags); } catch { /* the list keeps what it had */ }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const approve = async (tag: string, scopes: AgentScope[]): Promise<void> => {
    await api.approveAgentTag(tag, scopes);
    await load();
  };
  const revoke = (tag: string): void => {
    const before = tags;
    setTags(before.filter((item) => item.tag !== tag));
    api.revokeAgentTag(tag).catch((reason: unknown) => { setTags(before); setError(reason instanceof Error ? reason.message : 'Failed'); });
  };
  return (
    <section className="setting agent-pairing" data-testid="agent-tags">
      <h3>{t('ag.tags.title')}</h3>
      {tags.length === 0 && <p className="hint">{t('ag.tags.none')}</p>}
      {tags.map((item) => (
        <div key={item.tag} className="pair-agent" data-testid="agent-tag">
          <div className="pair-info">
            <strong>{item.tag}</strong>
            <small>{item.scopes.join(', ') || '—'}</small>
            <FullAccessNotice scopes={item.scopes} />
            {item.nodes.map((node) => <small key={node.id}>{node.name} · {node.ip}</small>)}
            <button type="button" data-action="edit-tag" onClick={() => setEditing(item)}>{t('ag.tags.edit')}</button>
          </div>
          <RevokeButton action="revoke-tag" onRevoke={() => revoke(item.tag)} />
        </div>
      ))}
      <button type="button" data-action="add-tag" onClick={() => setAdding(true)}>{t('ag.tags.add')}</button>
      {error !== null && <p className="notice error">{error}</p>}
      {adding && <AgentTagDialog onSave={approve} onClose={() => setAdding(false)} />}
      {editing && <AgentTagDialog tag={editing.tag} scopes={[...editing.scopes]} onSave={approve} onClose={() => setEditing(null)} />}
    </section>
  );
}
