// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { api } from '../../shared/api/endpoints';
import { useProfiles } from './profilesStore';
import { ProfileDialog } from './ProfileDialog';

describe('ProfileDialog', () => {
  afterEach(() => vi.restoreAllMocks());
  it('sends one create request despite duplicate submits and a failed refresh', async () => {
    let finish!: (value: never) => void;
    const create = vi.spyOn(api, 'createProfile').mockImplementation(() => new Promise((resolve) => { finish = resolve as (value: never) => void; }));
    vi.spyOn(useProfiles.getState(), 'refresh').mockRejectedValue(new Error('refresh failed'));
    const onDone = vi.fn();
    useProfiles.setState({ templates: [{ id: 'codex', label: 'Codex', agent: 'codex', builtin: true, schema: 1, description: '', env: {}, model: null, fields: [], apiKey: null, home: null, install: null, plugin: { version: "1", hasTests: true } }] });
    const host = document.createElement('div');
    const root = createRoot(host);
    act(() => root.render(createElement(ProfileDialog, { onDone, onClose: () => undefined })));
    const input = host.querySelector('input');
    const form = host.querySelector('form');
    if (!input || !form) throw new Error('profile form missing');
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, 'Codex'); input.dispatchEvent(new Event('input', { bubbles: true }));
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(create).toHaveBeenCalledTimes(1);
    await act(async () => { finish({ id: 'created-profile' } as never); });
    await act(async () => { form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); });
    expect(create).toHaveBeenCalledTimes(1);
    expect(onDone).toHaveBeenCalledTimes(1);
    act(() => root.unmount());
  });
});
