import type { ChatConfig, ChatEvent } from '@deck/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { useChats } from './chatStore';

const config = {
  agent: 'claude',
  model: null,
  mode: 'default',
  effort: null,
  autoCompact: null,
  modelChoices: [],
  effectiveModel: null,
  defaultModel: null,
  chatId: null,
} satisfies ChatConfig;
const user = (id: string): ChatEvent => ({ t: 'user', id, text: id, attachments: [], at: '' });
const state = () => useChats.getState().byId['s'];
const open = (events: ChatEvent[], start: number): void =>
  useChats.getState().replay('s', { events, start, partials: [], busy: false, config });

describe('chat store pages', () => {
  beforeEach(() => useChats.setState({ byId: {} }));

  it('remembers where the opened part of the conversation begins', () => {
    open([user('new')], 40);
    expect(state()).toMatchObject({ start: 40, loadingOlder: false });
  });

  it('puts an older page above the rows and keeps what was running', () => {
    open([user('new'), { t: 'task', id: 't', title: 'dev', state: 'running' }], 40);
    useChats.getState().beginOlder('s');
    useChats.getState().older('s', [user('old')], 12);
    expect(state()?.blocks.map((b) => (b.kind === 'user' ? b.text : b.kind))).toEqual([
      'old',
      'new',
    ]);
    expect(state()).toMatchObject({ start: 12, loadingOlder: false });
    expect(state()?.tasks).toEqual([{ id: 't', title: 'dev', state: 'running' }]);
  });

  it('asks for older steps once at a time, from where the rows begin', () => {
    open([user('new')], 40);
    expect(useChats.getState().beginOlder('s')).toBe(40);
    expect(useChats.getState().beginOlder('s')).toBeNull();
    expect(state()?.loadingOlder).toBe(true);
  });

  it('does not ask when nothing older is left', () => {
    open([user('new')], 0);
    expect(useChats.getState().beginOlder('s')).toBeNull();
    expect(state()?.loadingOlder).toBe(false);
  });

  it('an empty page means nothing older is left, and a page already shown is ignored', () => {
    open([user('new')], 40);
    useChats.getState().beginOlder('s');
    useChats.getState().older('s', [], 40);
    expect(state()).toMatchObject({ start: 0, loadingOlder: false });
    open([user('new')], 40);
    useChats.getState().older('s', [user('dup')], 40);
    expect(state()?.blocks).toHaveLength(1);
  });

  it('starts over on a new replay or a reset, even while a page was awaited', () => {
    open([user('new')], 40);
    useChats.getState().beginOlder('s');
    open([user('again')], 30);
    expect(state()).toMatchObject({ start: 30, loadingOlder: false });
    useChats.getState().beginOlder('s');
    useChats.getState().reset('s', [user('edited')], 0);
    expect(state()).toMatchObject({ start: 0, loadingOlder: false });
  });
});
