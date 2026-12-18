import { useEffect, useState } from 'react';
import type { MemoryEntry } from '@deck/shared';
import { memoryApi } from '../../shared/api/memoryApi';
import { useT } from '../../shared/i18n/store';

/** Lists semantic and explicit note links; selecting one opens it in the editor. */
export function MemoryRelations({
  note,
  profileId,
  onOpen,
}: {
  note: MemoryEntry | null;
  profileId: string | null;
  onOpen(entry: MemoryEntry): void;
}) {
  const t = useT();
  const [items, setItems] = useState<
    Array<{ entry: MemoryEntry; relation: 'semantic' | 'linked' }>
  >([]);
  useEffect(() => {
    if (!note) return setItems([]);
    memoryApi
      .related(note.id, profileId ?? 'global')
      .then(setItems)
      .catch(() => setItems([]));
  }, [note, profileId]);
  if (!note) return null;
  return (
    <section className="memory-relations">
      <h3>{t('memory.related')}</h3>
      {items.length === 0 ? (
        <p className="hint">{t('memory.relatedEmpty')}</p>
      ) : (
        items.map(({ entry, relation }) => (
          <button type="button" key={entry.id} onClick={() => onOpen(entry)}>
            {entry.title} · {t(`memory.relation.${relation}`)}
          </button>
        ))
      )}
    </section>
  );
}
