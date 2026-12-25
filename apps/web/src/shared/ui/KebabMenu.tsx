import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useT } from '../i18n/store';
import { placeMenu, type Anchor } from './placeMenu';

export interface MenuItem {
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  /** Shown greyed out and not clickable; `hint` says why. */
  disabled?: boolean;
  /** Present for an on/off entry: drawn as a checkbox. */
  checked?: boolean;
  hint?: string;
  onSelect(): void;
}

interface Props {
  items: MenuItem[];
}

/** A "⋮" button that opens a small popover of actions. */
export function KebabMenu({ items }: Props) {
  const t = useT();
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const close = (): void => (setAnchor(null), setPos(null));

  // Measured once drawn (hidden until then), so it can flip above the button or slide back on screen.
  useLayoutEffect(() => {
    if (!anchor || !pop.current) return;
    const { offsetWidth: width, offsetHeight: height } = pop.current;
    setPos(placeMenu(anchor, { width, height }, { width: window.innerWidth, height: window.innerHeight }));
  }, [anchor]);

  useEffect(() => {
    if (!anchor) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [anchor]);

  const toggle = (): void => {
    if (anchor || !button.current) return close();
    setAnchor(button.current.getBoundingClientRect());
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className="close kebab"
        title={t('menu.more')}
        aria-label={t('menu.more')}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        onClick={toggle}
      >
        <svg width="18" height="18" viewBox="0 0 100 100" aria-hidden fill="currentColor">
          <circle cx="50" cy="20" r="9" />
          <circle cx="50" cy="50" r="9" />
          <circle cx="50" cy="80" r="9" />
        </svg>
      </button>
      {anchor && (
        <div className="menu-backdrop" onClick={close}>
          <div
            ref={pop}
            className="menu-pop"
            role="menu"
            style={pos ?? { top: 0, left: 0, visibility: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                role={item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
                aria-checked={item.checked}
                className={item.danger ? 'danger' : undefined}
                disabled={item.disabled}
                title={item.disabled ? item.hint : undefined}
                onClick={() => (close(), item.onSelect())}
              >
                {item.icon}
                {item.checked !== undefined && <span aria-hidden>{item.checked ? '\u2611' : '\u2610'}</span>}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
