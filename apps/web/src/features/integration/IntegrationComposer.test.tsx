// @vitest-environment jsdom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { integrationApi } from '../../shared/api/integrationApi';
import { useReply } from '../reply/replyStore';
import { IntegrationComposer } from './IntegrationComposer';

vi.mock('../../shared/api/integrationApi', () => ({ integrationApi: { send: vi.fn(async () => undefined) } }));

const type = async (field: HTMLTextAreaElement | null, value: string, event: string) => act(async () => {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value')?.set?.call(field, value);
  field?.dispatchEvent(new Event(event, { bubbles: true }));
});

describe('the owner writing in an integration chat', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('tags a client picked after @, answers the held message and clears the field', async () => {
    const sent = vi.fn();
    // A form only submits when it is in the document.
    const host = document.body.appendChild(document.createElement('div'));
    const root = createRoot(host);
    await act(async () => root.render(<IntegrationComposer chatId="integration-1" members={['Muse']} onSent={sent} />));
    await act(async () => useReply.getState().start('integration-1', 'integration-1:0', 'Muse', 'ready?'));
    await type(host.querySelector('textarea'), 'open the PR @mu', 'input');
    await act(async () => host.querySelector<HTMLButtonElement>('.mention-list button')?.click());
    expect(host.querySelector('textarea')?.value).toBe('open the PR @Muse ');
    await act(async () => host.querySelector<HTMLButtonElement>('button[type="submit"]')?.click());
    expect(integrationApi.send).toHaveBeenCalledWith('integration-1', 'open the PR @Muse', 'integration-1:0');
    expect(useReply.getState().byId['integration-1']).toBeUndefined();
    expect(sent).toHaveBeenCalledOnce();
    expect(host.querySelector('textarea')?.value).toBe('');
    await act(async () => root.unmount());
    host.remove();
  });
});
