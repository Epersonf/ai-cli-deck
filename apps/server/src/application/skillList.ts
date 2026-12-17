import type { Skill } from './skill.js';

/** The short briefing of the skill diet: names and one line each; the full text comes from `load_skill`. */
export function skillList(skills: readonly Skill[]): string {
  if (skills.length === 0) return '';
  const lines = skills.map(
    ({ name, summary, always }) =>
      `- ${name}: ${summary}${always ? ' Applies to ALL your answers: call load_skill for it right now, at the start of the chat.' : ''}`,
  );
  return [
    'Skills available. To use one, call the `load_skill` tool of the deck MCP server with its name to get the full instructions; load only the ones that apply.',
    ...lines,
  ].join('\n');
}
