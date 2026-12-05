import { describe, expect, it } from 'vitest';
import { placeMenu } from './placeMenu';

const screen = { width: 400, height: 800 };
const menu = { width: 180, height: 120 };
const at = (top: number, bottom: number, left = 300, right = 340) => ({ top, bottom, left, right });

describe('placeMenu', () => {
  it('opens below the button, right edges aligned, when there is room', () => {
    expect(placeMenu(at(100, 140), menu, screen)).toEqual({ top: 144, left: 160 });
  });

  it('flips above the button when it would run past the bottom of the screen', () => {
    expect(placeMenu(at(740, 780), menu, screen)).toEqual({ top: 616, left: 160 });
  });

  it('keeps the menu inside the screen on the left', () => {
    expect(placeMenu(at(100, 140, 0, 30), menu, screen).left).toBe(8);
  });

  it('stays inside the screen when there is room on neither side', () => {
    const tall = { width: 180, height: 700 };
    expect(placeMenu(at(300, 340), tall, screen).top).toBe(8);
  });
});
