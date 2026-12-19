export interface Attachment {
  mediaType: string;
  name: string | null;
}
export interface MessageOrigin {
  sessionId: string;
  name: string;
  calledAt: string;
  deviceId?: string | undefined;
  deviceName?: string | undefined;
}

/** What the chat draws: the conversation's events folded into rows. */
export type Block =
  | {
      kind: 'user';
      id: string;
      text: string;
      attachments: Attachment[];
      pending?: boolean;
      failed?: boolean;
      retryMessage?: import('@deck/shared').ClientMessage;
      optimistic?: boolean;
      at?: string;
      origin?: MessageOrigin;
    }
  | { kind: 'text'; id: string; text: string; streaming: boolean; at?: string }
  | { kind: 'thinking'; id: string; text: string; streaming: boolean }
  | {
      kind: 'image';
      id: string;
      sourceId: string;
      mediaType: string;
      data: string;
      name: string;
      at?: string;
    }
  | {
      kind: 'tool';
      id: string;
      name: string;
      input: unknown;
      result: { output: string; isError: boolean } | null;
    }
  | {
      kind: 'permission';
      id: string;
      tool: string;
      input: unknown;
      canAlways: boolean;
      reason: string | null;
      state: 'pending' | 'allowed' | 'denied';
    }
  | { kind: 'notice'; id: string; level: 'info' | 'error'; text: string }
  | {
      kind: 'turn';
      id: string;
      error: string | null;
      costUsd: number | null;
      durationMs: number | null;
    };

export interface PartialText {
  id: string;
  kind: 'text' | 'thinking';
  text: string;
}
