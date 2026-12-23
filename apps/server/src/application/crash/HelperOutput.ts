import { readFile } from 'node:fs/promises';
import type { HelperTerminal } from './HelperTerminal.js';

const HELPER_COMMAND = '/opt/deck-tsnet';

/** Reads what the Tailscale helper printed to the terminal, so failures can be debugged from the app. */
export class HelperOutput {
  constructor(private readonly path: string, private readonly maxLines = 200) {}

  async read(): Promise<HelperTerminal> {
    const text = await readFile(this.path, 'utf8').catch(() => '');
    const lines = text.split('\n').filter((line) => line !== '');
    return { command: HELPER_COMMAND, lines: lines.slice(-this.maxLines) };
  }
}
