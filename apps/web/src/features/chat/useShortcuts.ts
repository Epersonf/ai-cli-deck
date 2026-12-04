import { AGENT_MODES } from '@deck/shared';
import { useRef, type KeyboardEvent } from 'react';
import { toast } from '../../shared/ui/toast';
import { useSessions } from '../sessions/sessionsStore';
import { useChats } from './chatStore';
import { sendChat } from './connection';
import { START, nextMode, shellCommand, stepHistory, type HistoryCursor } from './inputHistory';
import { runShell } from './shellOutput';

/** Terminal habits for the message box: ↑/↓ through sent messages, Shift+Tab for the mode, `!command`. */
export function useShortcuts(sessionId: string, text: string, setText: (text: string) => void) {
  const cursor = useRef<HistoryCursor>(START);
  const sent = (): string[] =>
    (useChats.getState().byId[sessionId]?.blocks ?? []).flatMap((b) =>
      b.kind === 'user' && b.text.trim() !== '' ? [b.text] : [],
    );

  /** True when the key was used. */
  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>): boolean => {
    if (event.nativeEvent.isComposing) return false;
    if (event.key === 'Tab' && event.shiftKey) {
      const config = useChats.getState().byId[sessionId]?.config;
      const next = config && nextMode(config.features?.modes ?? AGENT_MODES[config.agent] ?? [], config.mode);
      if (next) sendChat(sessionId, { type: 'config', mode: next });
      event.preventDefault();
      return true;
    }
    const up = event.key === 'ArrowUp';
    if (!up && event.key !== 'ArrowDown') return false;
    const { selectionStart: at, selectionEnd: end } = event.currentTarget;
    const edge = up ? at === 0 && end === 0 : cursor.current.at !== null && at === text.length;
    if (event.shiftKey || event.altKey || !edge) return false;
    const step = stepHistory(sent(), cursor.current, text, up ? 'up' : 'down');
    if (!step) return false;
    cursor.current = step.cursor;
    setText(step.text);
    event.preventDefault();
    return true;
  };

  /** Runs `!command` and holds its output for the next message; false when the text is not one. */
  const runBang = (value: string): boolean => {
    const command = shellCommand(value);
    const cwd = useSessions.getState().sessions.find((s) => s.id === sessionId)?.cwd;
    if (command === null || !cwd) return false;
    void runShell(sessionId, cwd, command)
      .then((block) => toast(block.split('\n').slice(0, 3).join(' ⏎ ').slice(0, 140)))
      .catch((error: unknown) => toast(error instanceof Error ? error.message : 'failed'));
    return true;
  };

  const sentNow = (): void => {
    cursor.current = START;
  };
  return { onKey, runBang, sentNow };
}
