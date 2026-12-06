// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SteerDialog } from './SteerDialog';

let host: HTMLDivElement;
let root: Root;
const show = async (busy: boolean, onPick = vi.fn(), onEnded = vi.fn(), onClose = vi.fn()) => {
  await act(async () =>
    root.render(<SteerDialog busy={busy} onPick={onPick} onEnded={onEnded} onClose={onClose} />),
  );
  return { onPick, onEnded, onClose };
};
const press = async (label: RegExp) => {
  const button = [...host.querySelectorAll('button')].find((b) => label.test(b.textContent ?? ''));
  await act(async () => button?.click());
};

describe('the steer or queue question', () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    host = document.createElement('div');
    document.body.replaceChildren(host);
    root = createRoot(host);
  });

  it('hands back the choice made', async () => {
    const steer = await show(true);
    await press(/^Steer/);
    expect(steer.onPick).toHaveBeenCalledWith('steer');
    const queue = await show(true);
    await press(/^Queue/);
    expect(queue.onPick).toHaveBeenCalledWith('queue');
  });

  it('sends the message by itself when the answer ends while it is open', async () => {
    const { onPick, onEnded, onClose } = await show(true);
    expect(onEnded).not.toHaveBeenCalled();
    await show(false, onPick, onEnded, onClose);
    expect(onEnded).toHaveBeenCalledTimes(1);
    expect(onPick).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});
