import { create } from 'zustand';

/** A message to bring into view in a chat: the one that another chat sent at that moment. */
export interface MessageFocus {
  /** The chat to open. */
  sessionId: string;
  /** The chat that sent the message. */
  from: string;
  /** When it was sent (the origin time kept with the message). */
  at: string;
}

interface FocusState {
  target: MessageFocus | null;
  focus(target: MessageFocus): void;
  clear(): void;
}

export const useMessageFocus = create<FocusState>()((set) => ({
  target: null,
  focus: (target) => set({ target }),
  clear: () => set({ target: null }),
}));
