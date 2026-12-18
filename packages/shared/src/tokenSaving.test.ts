import { describe, expect, it } from 'vitest';
import { AgentToolsSettingsSchema } from './tokenSaving.js';

describe('AgentToolsSettingsSchema', () => {
  it('keeps Skill diet off for settings saved before the option existed', () => {
    expect(
      AgentToolsSettingsSchema.parse({ caveman: true, graphify: false, toolDiet: true }),
    ).toEqual({
      caveman: true,
      graphify: false,
      toolDiet: true,
      skillDiet: false,
      grillMe: false,
      browserHarness: false,
    });
  });
});
