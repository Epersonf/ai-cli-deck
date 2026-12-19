import type { ChatConfig, ChatEvent, ChatUsage } from '@deck/shared';
import { create } from 'zustand';
import { applyDelta, applyEvent, fromReplay, type Block, type PartialText } from './blocks';
import { filesMayHaveChanged } from '../files/filesTick';
import { olderBlocks } from './olderBlocks';
import { tasksFrom, upsertTask, type ChatTask } from './tasks';

export interface ChatState {
  blocks: Block[];
  /** Where the first row's step is in the whole conversation; 0 when nothing older is left to ask for. */
  start: number;
  /** An older page was asked for and has not come yet. */
  loadingOlder: boolean;
  /** The agent is answering. */
  busy: boolean;
  /** The chat socket is connected (the conversation on screen is current). */
  online: boolean;
  /** True once the server has sent the conversation (before that the pane would look empty by mistake). */
  loaded: boolean;
  config: ChatConfig | null;
  tasks: ChatTask[];
  usage: ChatUsage | null;
}

const EMPTY: ChatState = {
  blocks: [],
  start: 0,
  loadingOlder: false,
  busy: false,
  online: false,
  loaded: false,
  config: null,
  tasks: [],
  usage: null,
};

interface ChatsState {
  byId: Record<string, ChatState>;
  replay(
    id: string,
    data: {
      events: ChatEvent[];
      start: number;
      partials: PartialText[];
      busy: boolean;
      config: ChatConfig;
    },
  ): void;
  /** A rewind happened: the chat shown is replaced by these events (which begin at `start`). */
  reset(id: string, events: ChatEvent[], start: number): void;
  /** Marks an older page as asked for; returns where to ask from, or null when nothing is left or one is on its way. */
  beginOlder(id: string): number | null;
  /** The page asked for: its rows go above the ones shown. */
  older(id: string, events: ChatEvent[], start: number): void;
  event(id: string, event: ChatEvent): void;
  optimisticSend(
    id: string,
    seq: number,
    text: string,
    attachments: { mediaType: string; name: string | null }[],
    retryMessage: import('@deck/shared').ClientMessage,
  ): void;
  acknowledge(id: string, seq: number): void;
  failSend(id: string, seq: number): void;
  retrySend(id: string, oldSeq: number, newSeq: number): void;
  delta(id: string, delta: PartialText): void;
  setBusy(id: string, busy: boolean): void;
  setConfig(id: string, config: ChatConfig): void;
  setUsage(id: string, usage: ChatUsage): void;
  setOnline(id: string, online: boolean): void;
  forget(id: string): void;
}

export const useChats = create<ChatsState>()((set, get) => {
  const patch = (id: string, change: (chat: ChatState) => Partial<ChatState>): void =>
    set((s) => {
      const chat = s.byId[id] ?? EMPTY;
      return { byId: { ...s.byId, [id]: { ...chat, ...change(chat) } } };
    });
  return {
    byId: {},
    replay: (id, data) =>
      patch(id, () => ({
        blocks: fromReplay(data.events, data.partials),
        start: data.start,
        loadingOlder: false,
        tasks: tasksFrom(data.events),
        busy: data.busy,
        config: data.config,
        loaded: true,
      })),
    reset: (id, events, start) =>
      patch(id, () => ({
        blocks: fromReplay(events, []),
        start,
        loadingOlder: false,
        tasks: tasksFrom(events),
      })),
    beginOlder: (id) => {
      const chat = get().byId[id];
      if (!chat || chat.start === 0 || chat.loadingOlder) return null;
      patch(id, () => ({ loadingOlder: true }));
      return chat.start;
    },
    older: (id, events, start) =>
      patch(id, (chat) =>
        // A page nobody asked for (the chat was replayed meanwhile) does not belong above these rows.
        !chat.loadingOlder
          ? {}
          : {
              blocks: [...olderBlocks(events, start), ...chat.blocks],
              start: events.length === 0 ? 0 : start,
              loadingOlder: false,
            },
      ),
    optimisticSend: (id, seq, text, attachments, retryMessage) =>
      patch(id, (chat) => ({
        blocks: [
          ...chat.blocks,
          {
            kind: 'user',
            id: `pending-${seq}`,
            text,
            attachments,
            pending: true,
            retryMessage,
            optimistic: true,
          },
        ],
      })),
    acknowledge: (id, seq) =>
      patch(id, (chat) => ({
        blocks: chat.blocks.map((block) =>
          block.kind === 'user' && block.id === `pending-${seq}`
            ? { ...block, pending: false }
            : block,
        ),
      })),
    failSend: (id, seq) =>
      patch(id, (chat) => ({
        blocks: chat.blocks.map((block) =>
          block.kind === 'user' && block.id === `pending-${seq}`
            ? { ...block, pending: false, failed: true }
            : block,
        ),
      })),
    retrySend: (id, oldSeq, newSeq) =>
      patch(id, (chat) => ({
        blocks: chat.blocks.map((block) =>
          block.kind === 'user' && block.id === `pending-${oldSeq}`
            ? { ...block, id: `pending-${newSeq}`, pending: true, failed: false }
            : block,
        ),
      })),
    event: (id, event) => {
      if (event.t === 'tool-result' || event.t === 'turn-end') filesMayHaveChanged(id);
      patch(id, (chat) => {
        const pendingIndex =
          event.t === 'user'
            ? chat.blocks.findIndex(
                (block) => block.kind === 'user' && block.optimistic && block.text === event.text,
              )
            : -1;
        return {
          blocks:
            pendingIndex >= 0
              ? chat.blocks.map((block, index) =>
                  index === pendingIndex
                    ? { ...applyEvent([], event)[0]!, optimistic: false, pending: false }
                    : block,
                )
              : applyEvent(chat.blocks, event),
          ...(event.t === 'task' ? { tasks: upsertTask(chat.tasks, event) } : {}),
          // A turn that starts or ends moves the busy light even if the `busy` message is late.
          ...(event.t === 'turn-start'
            ? { busy: true }
            : event.t === 'turn-end'
              ? { busy: false }
              : {}),
        };
      });
    },
    delta: (id, delta) => patch(id, (chat) => ({ blocks: applyDelta(chat.blocks, delta) })),
    setBusy: (id, busy) => patch(id, () => ({ busy })),
    setConfig: (id, config) => patch(id, () => ({ config })),
    setUsage: (id, usage) => patch(id, () => ({ usage })),
    setOnline: (id, online) => patch(id, () => ({ online })),
    forget: (id) =>
      set((s) => ({
        byId: Object.fromEntries(Object.entries(s.byId).filter(([key]) => key !== id)),
      })),
  };
});

export const useChat = (id: string): ChatState => useChats((s) => s.byId[id] ?? EMPTY);
