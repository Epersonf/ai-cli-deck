interface Size {
  width: number;
  height: number;
}

/** The sides of the button that opens a menu, in screen coordinates. */
export interface Anchor {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

const GAP = 4;
const EDGE = 8;

/**
 * Where a menu goes: under its button with the right edges aligned, or above the button when it would
 * run past the bottom of the screen; always kept inside the screen.
 */
export function placeMenu(
  button: Anchor,
  menu: Size,
  screen: Size,
): { top: number; left: number } {
  const below = button.bottom + GAP;
  const above = button.top - GAP - menu.height;
  const top = below + menu.height <= screen.height - EDGE ? below : above;
  const left = button.right - menu.width;
  return {
    top: Math.max(EDGE, Math.min(top, screen.height - EDGE - menu.height)),
    left: Math.max(EDGE, Math.min(left, screen.width - EDGE - menu.width)),
  };
}
