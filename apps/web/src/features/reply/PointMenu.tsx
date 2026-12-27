import { useLayoutEffect, useRef, useState } from 'react';
import type { MenuItem } from '../../shared/ui/KebabMenu';
import { placeMenu } from '../../shared/ui/placeMenu';
import { useAndroidBack } from '../layout/useAndroidBack';

interface Props {
  at: { x: number; y: number };
  items: readonly MenuItem[];
  onClose(): void;
}

/** A small menu where the finger is. */
export function PointMenu({ at, items, onClose }: Props) {
  const menu = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<{ top: number; left: number } | null>(null);
  useAndroidBack(() => (onClose(), true), 3);
  useLayoutEffect(() => {
    if (!menu.current) return;
    const { offsetWidth: width, offsetHeight: height } = menu.current;
    setPlace(placeMenu({ top: at.y, bottom: at.y, left: at.x, right: at.x + width }, { width, height }, { width: window.innerWidth, height: window.innerHeight }));
  }, [at]);
  return (
    <div className="menu-backdrop" onClick={(event) => (event.stopPropagation(), onClose())}>
      <div ref={menu} className="menu-pop" role="menu" style={place ?? { top: 0, left: 0, visibility: 'hidden' }}>
        {items.map((item) => (
          <button key={item.label} type="button" role="menuitem" onClick={(event) => (event.stopPropagation(), onClose(), item.onSelect())}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
