/** One switchable tool as the list shows it. A new tool is one more of these (see useTools). */
/** Which list of the deck an entry belongs to: tools, or skills (prompts the agent follows). */
export type ToolGroup = 'tools' | 'skills';

/** An install under way (or failed): a bar and the tail of the command output. */
export interface ToolProgress {
  percent: number;
  label: string;
  lines: string[];
  failed: boolean;
}

export interface ToolEntry {
  id: string;
  group: ToolGroup;
  name: string;
  description: string;
  notes: { text: string; kind?: 'error' | 'status' }[];
  progress?: ToolProgress;
  enabled: boolean;
  loading: boolean;
  /** Not loaded yet, or a change is being applied. */
  disabled: boolean;
  toggle(enabled: boolean): void;
}

const fold = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Every typed word must appear in the name or the description; case and accents do not matter. */
export function searchTools(tools: readonly ToolEntry[], query: string): ToolEntry[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  return tools.filter((tool) => {
    const text = fold(`${tool.id} ${tool.name} ${tool.description}`);
    return words.every((word) => text.includes(word));
  });
}
