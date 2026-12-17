/** Caps that keep chats started by chats from cascading, and keep tool results small. */
export const ORCHESTRATION_LIMITS = {
  /** A chat made by an agent may itself make chats, down to this depth. */
  maxDepth: 2,
  /** Chats one chat may create. */
  maxCreated: 10,
  /** Pending "tell me when it is done" requests of one chat. */
  maxWatches: 10,
  /** The end of the last answer sent when a watched chat finishes. */
  snippetChars: 800,
  /** One message of a paged read. */
  messageChars: 600,
  /** Chats in a listing or search. */
  listSize: 30,
  maxListSize: 100,
  /** A deep search looks at this many chats, or for this long, at most. */
  deepChats: 150,
  deepMs: 20_000,
  pageSize: 10,
  maxPageSize: 30,
} as const;
