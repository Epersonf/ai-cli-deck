/** An optional prompt skill: `body` is the full instruction, `summary` the one line shown on the diet. */
export interface Skill {
  name: string;
  summary: string;
  /** Applies to every answer, so an agent on the diet must load it at the start. */
  always: boolean;
  body: string;
}
