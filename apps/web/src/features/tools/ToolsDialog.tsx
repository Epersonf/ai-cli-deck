import { useState } from 'react';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { searchTools } from './toolEntry';
import { ToolRow } from './ToolRow';
import { useTools } from './useTools';

/** The optional tools of the deck, each with its switch, searchable by name or description. */
export function ToolsDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const tools = useTools();
  const [query, setQuery] = useState('');
  const found = searchTools(tools, query);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal tools-dialog" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('tools.title')} onClose={onClose} />
        <input
          type="search"
          value={query}
          placeholder={t('tools.search')}
          aria-label={t('tools.search')}
          onChange={(event) => setQuery(event.target.value)}
        />
        {found.length === 0 && <p className="hint">{t('tools.none')}</p>}
        <ul className="tool-list">
          {found.map((tool) => (
            <ToolRow key={tool.id} tool={tool} />
          ))}
        </ul>
      </div>
    </div>
  );
}
