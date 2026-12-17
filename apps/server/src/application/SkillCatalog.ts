import type { AgentToolsSettings } from '@deck/shared';
import type { Skill } from './skill.js';
import { skillBody } from './skillBody.js';

export interface SkillFiles {
  cavemanSkill: string;
  grillMeSkill: string;
}

/** The optional prompt skills, read from their SKILL.md when switched on. */
export class SkillCatalog {
  private caveman = '';
  private grillMe = '';

  constructor(private readonly files: SkillFiles) {}

  async load(settings: AgentToolsSettings): Promise<void> {
    if (settings.caveman) this.caveman = await skillBody(this.files.cavemanSkill);
    if (settings.grillMe) this.grillMe = await skillBody(this.files.grillMeSkill);
  }

  enabled({ caveman, grillMe }: AgentToolsSettings): Skill[] {
    const skills: Skill[] = [];
    if (caveman) {
      skills.push({
        name: 'caveman',
        summary: 'Terse answers: drop filler, keep every technical fact.',
        always: true,
        body: this.caveman,
      });
    }
    if (grillMe) {
      skills.push({
        name: 'grill-me',
        summary: 'Interview the user about a plan. Use it ONLY when the user asks for it.',
        always: false,
        body: this.grillMeBody(),
      });
    }
    return skills;
  }

  /** On only when asked: otherwise the agent would interview the user in every chat. */
  private grillMeBody(): string {
    return [
      'Grill-me skill: use it ONLY when the user asks for it (for example "grill me", "me questione", "me interrogue sobre o plano").',
      'Never start it on your own. When asked, follow these instructions:',
      this.grillMe,
    ].join('\n');
  }
}
