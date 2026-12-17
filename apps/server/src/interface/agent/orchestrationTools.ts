import type { Container } from '../container.js';

export type OrchestrationDeps = Pick<Container, 'orchestration' | 'chatWatch'>;

/** What an agent may do with the other chats, scoped to ONE chat (the caller). */
export function createOrchestrationTools(deps: OrchestrationDeps, sessionId: string) {
  const { orchestration, chatWatch } = deps;
  return {
    listChats: (query?: string, limit?: number, deep?: boolean) =>
      orchestration.list(sessionId, {
        ...(query !== undefined && { query }),
        ...(limit !== undefined && { limit }),
        ...(deep !== undefined && { deep }),
      }),
    readChat: (chat: string, before?: number, limit?: number) =>
      orchestration.read(sessionId, chat, before, limit),
    createChat: (instructions: string, cwd?: string, asChild?: boolean) =>
      orchestration.create(sessionId, instructions, cwd, asChild),
    sendToChat: (chat: string, text: string) => orchestration.send(sessionId, chat, text),
    archiveChat: (chat: string, archived?: boolean) =>
      orchestration.archive(sessionId, chat, archived),
    linkChat: (chat: string | null, relation?: 'child' | 'parent') =>
      orchestration.link(sessionId, chat, relation),
    notifyWhenDone: (chat: string) => chatWatch.watch(sessionId, chat),
  };
}

export type OrchestrationTools = ReturnType<typeof createOrchestrationTools>;
