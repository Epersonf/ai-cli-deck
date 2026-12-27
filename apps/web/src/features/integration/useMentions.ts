import { useState, type KeyboardEvent } from 'react';
import type { Suggestion } from '../chat/useSuggestions';
import { mentionMatches } from './mentionMatches';

/** The members offered while an `@name` is typed, picked by tap or with the arrows and Enter. */
export function useMentions(text: string, members: readonly string[], setText: (value: string) => void) {
  const [index, setIndex] = useState(0);
  const items: Suggestion[] = mentionMatches(text, members).map((name) => ({ key: name, label: `@${name}`, detail: '', insert: `@${name} ` }));
  const active = Math.min(index, items.length - 1);
  const pick = (item: Suggestion): void => {
    setText(`${text.slice(0, text.lastIndexOf('@'))}${item.insert}`);
    setIndex(0);
  };
  /** True when the key was used by the list. */
  const onKey = (event: KeyboardEvent): boolean => {
    const chosen = items[active];
    if (!chosen) return false;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      setIndex((active + (event.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length);
    } else if (event.key === 'Enter' || event.key === 'Tab') {
      pick(chosen);
    } else return false;
    event.preventDefault();
    return true;
  };
  return { items, index: active, pick, onKey };
}
