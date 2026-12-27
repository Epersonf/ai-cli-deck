// @vitest-environment jsdom
import { quoteReply, splitQuote } from '@deck/shared';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { beforeEach, describe, expect, it } from 'vitest';
import { MessageActions } from './MessageActions';
import { useReply } from './replyStore';

describe('holding a message', () => {
  beforeEach(() => { (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true; });

  it('offers to answer or copy it, and remembers the answered one', async () => {
    const host = document.createElement('div');
    const root = createRoot(host);
    await act(async () => root.render(<MessageActions chatId="c" id="m1" author="User" text={'ship   it'}><p>ship it</p></MessageActions>));
    await act(async () => host.querySelector('p')?.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })));
    const items = [...host.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
    expect(items).toHaveLength(2);
    await act(async () => items[0]?.click());
    expect(useReply.getState().byId['c']).toEqual({ id: 'm1', author: 'User', excerpt: 'ship it' });
    expect(host.querySelector('[role="menu"]')).toBeNull();
    await act(async () => root.unmount());
  });

  it('quotes the answered line above the answer, and takes it apart to show it', () => {
    const sent = quoteReply({ author: 'User', excerpt: 'ship it' }, 'done');
    expect(sent).toBe('> User: ship it\n\ndone');
    expect(splitQuote(sent)).toEqual({ quote: 'User: ship it', body: 'done' });
    expect(splitQuote('plain')).toEqual({ quote: null, body: 'plain' });
  });
});
