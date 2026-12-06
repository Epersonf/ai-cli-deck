import { useState } from 'react';
import type { McpServerView } from '@deck/shared';
import { mcpApi } from '../../shared/api/mcpApi';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { mcpBody, type McpForm } from './mcpForm';

interface Props {
  profile: string;
  /** The profile's servers after the new one was saved. */
  onSaved(servers: McpServerView[]): void;
  onClose(): void;
}

const EMPTY: McpForm = { name: '', type: 'http', target: '', pairs: '' };

/** The form that adds a custom MCP server to a Claude profile; opened from the list. */
export function McpAddDialog({ profile, onSaved, onClose }: Props) {
  const t = useT();
  const [form, setForm] = useState<McpForm>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const stdio = form.type === 'stdio';

  const save = (): void => {
    setError(null);
    mcpApi
      .put(profile, mcpBody(form))
      .then((servers) => (onSaved(servers), onClose()))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'failed'));
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="modal tools-dialog mcp-form"
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => (event.preventDefault(), save())}
      >
        <ModalTitle title={t('mcp.add')} onClose={onClose} />
        <input
          value={form.name}
          placeholder={t('mcp.name')}
          aria-label={t('mcp.name')}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
        <select
          value={form.type}
          aria-label={t('mcp.type')}
          onChange={(event) => setForm({ ...form, type: event.target.value as McpForm['type'] })}
        >
          <option value="http">HTTP</option>
          <option value="sse">SSE</option>
          <option value="stdio">{t('mcp.local')}</option>
        </select>
        <input
          value={form.target}
          placeholder={stdio ? t('mcp.command') : 'https://…/mcp'}
          aria-label={stdio ? t('mcp.command') : 'URL'}
          onChange={(event) => setForm({ ...form, target: event.target.value })}
        />
        <textarea
          rows={3}
          value={form.pairs}
          placeholder={stdio ? t('mcp.env') : t('mcp.headers')}
          aria-label={stdio ? t('mcp.env') : t('mcp.headers')}
          onChange={(event) => setForm({ ...form, pairs: event.target.value })}
        />
        {error && <p className="hint error">{error}</p>}
        <button type="submit" className="primary" disabled={form.name === '' || form.target === ''}>
          {t('mcp.addButton')}
        </button>
      </form>
    </div>
  );
}
