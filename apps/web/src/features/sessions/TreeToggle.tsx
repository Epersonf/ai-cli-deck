import { useT } from '../../shared/i18n/store';
import { ChevronIcon } from '../../shared/ui/ChevronIcon';
import { useCollapsed } from './collapsedStore';

interface Props {
  id: string;
  kids: number;
  collapsed: boolean;
}

/** The arrow that folds or unfolds the children of a chat (a 40px touch target). */
export function TreeToggle({ id, kids, collapsed }: Props) {
  const t = useT();
  const label = t(collapsed ? 'switcher.tree.expand' : 'switcher.tree.collapse', { n: kids });
  return (
    <button
      type="button"
      className={`tree-toggle${collapsed ? ' folded' : ''}`}
      aria-expanded={!collapsed}
      aria-label={label}
      title={label}
      onClick={() => useCollapsed.getState().toggle(id)}
    >
      <ChevronIcon />
      {collapsed && <small>{kids}</small>}
    </button>
  );
}
