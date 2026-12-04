import { ExecResultSchema } from '@deck/shared';
import { request } from '../../shared/api/client';

const waiting = new Map<string, string[]>();

/** Runs a command in the chat's folder; its output goes with the next message, like `!` in the terminal. */
export async function runShell(sessionId: string, cwd: string, command: string): Promise<string> {
  const result = await request(ExecResultSchema, 'POST', '/api/exec', { command, cwd });
  const status = result.exitCode === 0 ? '' : ` (exit ${result.exitCode ?? 'timeout'})`;
  const block = `$ ${command}${status}\n${result.output.trimEnd()}`;
  waiting.set(sessionId, [...(waiting.get(sessionId) ?? []), block]);
  return block;
}

/** The message with the output of the commands run since the last one, once. */
export function withShellOutput(sessionId: string, text: string): string {
  const blocks = waiting.get(sessionId);
  if (!blocks) return text;
  waiting.delete(sessionId);
  return `Output of commands I ran in the terminal:\n\n${blocks.map((b) => `\`\`\`\n${b}\n\`\`\``).join('\n')}\n\n${text}`;
}

export const shellWaiting = (sessionId: string): number => waiting.get(sessionId)?.length ?? 0;
