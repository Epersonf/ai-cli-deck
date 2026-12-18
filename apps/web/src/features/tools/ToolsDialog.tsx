import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { searchTools, type ToolGroup } from './toolEntry';
import { ToolRow } from './ToolRow';
import { useTools } from './useTools';

/** One list of optional extras (tools or skills), each with its switch, searchable by name or description. */
export function ToolsDialog({ group, onClose }: { group: ToolGroup; onClose(): void }) {
  const t = useT();
  const tools = useTools();
  const groupTools = tools.filter((tool) => tool.group === group);
  const loading = groupTools.some((tool) => tool.loading);
  const [query, setQuery] = useState('');
  const found = searchTools(groupTools, query);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal tools-dialog" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t(`${group}.title`)} onClose={onClose} />
        <input
          type="search"
          value={query}
          placeholder={t(`${group}.search`)}
          aria-label={t(`${group}.search`)}
          onChange={(event) => setQuery(event.target.value)}
        />
        {loading ? (
          <p className="hint" role="status" aria-live="polite">
            {t('common.loading')}
          </p>
        ) : (
          <>
            {found.length === 0 && <p className="hint">{t(`${group}.none`)}</p>}
            <ul className="tool-list">
              {found.map((tool) => (
                <ToolRow key={tool.id} tool={tool} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
