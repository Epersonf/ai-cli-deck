/** What routines need from the chats. */
export interface RoutineChats {
  exists(id: string): boolean;
  isArchived(id: string): boolean;
  name(id: string): string;
  /** Messages waiting for the chat to finish its answer. */
  queuedTexts(id: string): string[];
  send(id: string, text: string): Promise<void>;
}
