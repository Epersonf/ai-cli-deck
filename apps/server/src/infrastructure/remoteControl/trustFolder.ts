import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

/** Records the folder as trusted in Claude's own config, as its trust dialog would. */
export function trustFolder(directory: string, configDir: string | undefined): void {
  const file = join(configDir ?? homedir(), '.claude.json');
  let config: { projects?: Record<string, Record<string, unknown>> } = {};
  try {
    config = JSON.parse(readFileSync(file, 'utf8')) as typeof config;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
  const projects = (config.projects ??= {});
  projects[directory] = { ...projects[directory], hasTrustDialogAccepted: true };
  writeFileSync(`${file}.deck`, JSON.stringify(config, null, 2), { mode: 0o600 });
  renameSync(`${file}.deck`, file);
}
