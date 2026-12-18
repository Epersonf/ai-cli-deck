// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { SecretRequestDialog } from './SecretRequestDialog';
import { useSecretRequest } from './secretRequestStore';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let unmount = (): void => undefined;
afterEach(() => {
  unmount();
  useSecretRequest.setState({ requests: [] });
  vi.restoreAllMocks();
});

describe('secret request dialog', () => {
  it('sends the masked value directly to the waiting request', async () => {
    vi.spyOn(api, 'answerSecretRequest').mockResolvedValue({ accepted: true });
    useSecretRequest.setState({
      requests: [
        {
          sessionId: 's1',
          requestId: 'r1',
          prompt: 'API key',
          destination: 'Shell environment: API_KEY',
          details: 'client --token "$API_KEY"',
          expiresAt: Date.now() + 60_000,
        },
      ],
    });
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    unmount = () => (act(() => root.unmount()), host.remove());
    await act(async () => root.render(<SecretRequestDialog />));
    const input = host.querySelector('input') as HTMLInputElement;
    expect(input.type).toBe('password');
    expect(host.textContent).toContain('Shell environment: API_KEY');
    expect(host.querySelector('pre')).toBeNull();
    const details = host.querySelector('.secret-details-toggle') as HTMLButtonElement;
    expect(details).not.toBeNull();
    expect(details.getAttribute('aria-expanded')).toBe('false');
    act(() => details.click());
    expect(details.getAttribute('aria-expanded')).toBe('true');
    expect(host.querySelector('pre')?.textContent).toBe('client --token "$API_KEY"');
    act(() => details.click());
    expect(host.querySelector('pre')).toBeNull();
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
        input,
        'secret-value',
      );
      input.dispatchEvent(new Event('input', { bubbles: true }));
      host
        .querySelector('form')
        ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(api.answerSecretRequest).toHaveBeenCalledWith('s1', 'r1', 'secret-value');
    expect(host.textContent).not.toContain('secret-value');
  });

  it('clears input when a different secret request replaces the old one', async () => {
    useSecretRequest.setState({
      requests: [
        {
          sessionId: 's1',
          requestId: 'r1',
          prompt: 'First',
          destination: 'Browser form',
          expiresAt: Date.now() + 60_000,
        },
      ],
    });
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    unmount = () => (act(() => root.unmount()), host.remove());
    await act(async () => root.render(<SecretRequestDialog />));
    const input = host.querySelector('input') as HTMLInputElement;
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
        input,
        'stale-secret',
      );
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    act(() =>
      useSecretRequest.setState({
        requests: [
          {
            sessionId: 's1',
            requestId: 'r2',
            prompt: 'Second',
            destination: 'Browser form',
            expiresAt: Date.now() + 60_000,
          },
        ],
      }),
    );
    await act(async () => root.render(<SecretRequestDialog />));
    expect((host.querySelector('input') as HTMLInputElement).value).toBe('');
  });

  it('keeps the input responsive while the server acknowledgement is pending', async () => {
    let finish = (_value: { accepted: true }): void => undefined;
    vi.spyOn(api, 'answerSecretRequest').mockImplementation(
      () => new Promise((resolve) => (finish = resolve)),
    );
    useSecretRequest.setState({
      requests: [
        {
          sessionId: 's1',
          requestId: 'r3',
          prompt: 'Token',
          destination: 'Command',
          expiresAt: Date.now() + 60_000,
        },
      ],
    });
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    unmount = () => (act(() => root.unmount()), host.remove());
    await act(async () => root.render(<SecretRequestDialog />));
    const input = host.querySelector('input') as HTMLInputElement;

    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
        input,
        'first',
      );
      input.dispatchEvent(new Event('input', { bubbles: true }));
      host
        .querySelector('form')
        ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(
        input,
        'next',
      );
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    expect(input.value).toBe('next');
    await act(async () => finish({ accepted: true }));
  });
});
