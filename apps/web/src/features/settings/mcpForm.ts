import type { McpServerInput } from '@deck/shared';

/** `KEY: value` or `KEY=value` per line, as typed in the form. Empty lines are skipped. */
export function parsePairs(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of text.split('\n')) {
    const at = line.search(/[:=]/);
    if (at <= 0) continue;
    out[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  return out;
}

/** Splits a command line into words; "double quotes" keep spaces together. */
export function parseArgs(text: string): string[] {
  return [...text.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2] ?? '');
}

export interface McpForm {
  name: string;
  type: 'http' | 'sse' | 'stdio';
  /** The URL (http, sse) or the whole command line (stdio). */
  target: string;
  /** Headers (http, sse) or environment variables (stdio). */
  pairs: string;
}

export function mcpBody(form: McpForm): McpServerInput {
  const name = form.name.trim().toLowerCase();
  const pairs = parsePairs(form.pairs);
  if (form.type !== 'stdio') return { type: form.type, name, url: form.target.trim(), headers: pairs };
  const [command = '', ...args] = parseArgs(form.target);
  return { type: 'stdio', name, command, args, env: pairs };
}
