import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const script = readFileSync(
  fileURLToPath(new URL('../../../../android/app/src/main/assets/bootstrap.sh', import.meta.url)),
  'utf8',
);

describe('Android bootstrap', () => {
  it('installs python3-venv when a venv could not be created (needed by Graphify)', () => {
    // Ubuntu answers `python3 -m venv --help` without the package, so only ensurepip tells.
    expect(script).toMatch(
      /if ! python3 -c 'import ensurepip'[^\n]*\n(?:[^\n]*\n)*?\s*apt-get install[^\n]*python3-venv/,
    );
    expect(script).not.toContain('venv --help >');
  });
});
