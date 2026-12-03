import type { AgentSink, AgentSpec } from '../../../domain/agent.js';
import { OpenCodeSession } from './opencodeSession.js';

/** OpenCode exposes compaction as its built-in ACP `/compact` command. */
export async function compactOpenCode(
  spec: AgentSpec,
  sink: AgentSink,
  signal: AbortSignal,
): Promise<void> {
  if (!spec.resumeId || spec.fork)
    throw new Error('Send a message in this chat before compacting it');
  if (signal.aborted) throw new Error('Compaction cancelled');
  const session = new OpenCodeSession(spec, {
    event: () => undefined,
    delta: () => undefined,
    chatId: () => undefined,
    model: () => undefined,
    usage: () => undefined,
    ended: () => undefined,
  });
  const onAbort = () => {
    if (session.id) session.rpc?.notify('session/cancel', { sessionId: session.id });
  };
  signal.addEventListener('abort', onAbort, { once: true });
  const timer = setTimeout(onAbort, 300_000);
  timer.unref();
  try {
    await session.open(
      () => undefined,
      () => undefined,
    );
    if (signal.aborted) throw new Error('Compaction cancelled');
    await session.prompt({ id: 'deck-compact', text: '/compact', images: [] });
    if (signal.aborted) throw new Error('Compaction cancelled');
    sink.usage({ compacted: true });
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', onAbort);
    session.close();
  }
}
