// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { webhookApi } from '../../shared/api/webhookApi';
import { WebhookDialog } from './WebhookDialog';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const STATUS = {
  enabled: true,
  url: 'http://127.0.0.1:1/x',
  onlyMarked: false,
  allowLocal: false,
  hasSecret: false,
};

let unmount = (): void => undefined;
afterEach(() => (unmount(), vi.restoreAllMocks()));

async function open() {
  vi.spyOn(webhookApi, 'get').mockResolvedValue(STATUS);
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  unmount = () => (act(() => root.unmount()), host.remove());
  await act(async () => root.render(<WebhookDialog onClose={() => undefined} />));
  const save = () =>
    act(async () => (host.querySelector('button.primary') as HTMLButtonElement).click());
  return { host, save };
}

describe('webhook dialog', () => {
  it('says Saved after the server accepted the change', async () => {
    const { host, save } = await open();
    vi.spyOn(webhookApi, 'save').mockResolvedValue(STATUS);
    await save();
    expect(host.textContent).toContain('Saved');
  });

  it('shows the refusal, and not Saved, when the server rejects the address', async () => {
    const { host, save } = await open();
    vi.spyOn(webhookApi, 'save').mockRejectedValue(new Error('The webhook points to an internal network'));
    await save();
    expect(host.textContent).toContain('internal network');
    expect(host.textContent).not.toContain('Saved');
  });
});
