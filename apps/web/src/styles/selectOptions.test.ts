import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('select dropdown styling', () => {
  const css = readFileSync(join(__dirname, 'controls.css'), 'utf8');
  it('gives the option list its own background and text color so it is readable', () => {
    expect(css).toMatch(/select option[^{]*\{[^}]*background:[^}]*color:/s);
  });
  it('asks for a dark native popup', () => {
    expect(css).toMatch(/select\s*\{\s*color-scheme:\s*dark/);
  });
});
