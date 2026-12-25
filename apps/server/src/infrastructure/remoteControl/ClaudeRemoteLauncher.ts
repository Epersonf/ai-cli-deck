import { spawn } from 'node:child_process';
import { stripAnsi } from '../../application/stripAnsi.js';
import type {
  RemoteControlLauncher,
  RemoteControlProcess,
  RemoteControlTarget,
} from '../../domain/remoteControl.js';
import { claudeCommand } from '../../plugins/claude/binary.js';
import { trustFolder } from './trustFolder.js';

const BLOCKED = ['ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_BASE_URL', 'CLAUDECODE'];
const TAIL = 400;

export class ClaudeRemoteLauncher implements RemoteControlLauncher {
  start(target: RemoteControlTarget, onExit: (reason: string) => void): RemoteControlProcess {
    const env: NodeJS.ProcessEnv = Object.fromEntries(
      Object.entries({ ...process.env, ...target.env }).filter(([name]) => !BLOCKED.includes(name)),
    );
    let output = '';
    try {
      trustFolder(target.directory, env['CLAUDE_CONFIG_DIR']);
    } catch (error) {
      queueMicrotask(() => onExit(`Could not trust the folder: ${String(error)}`));
      return { stop: () => undefined };
    }
    const child = spawn(claudeCommand(env), ['remote-control', '--name', target.name], {
      cwd: target.directory,
      env,
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const keep = (chunk: Buffer): void => {
      output = (output + chunk.toString('utf8')).slice(-TAIL);
    };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    child.stdin.on('error', () => undefined);
    // The first run asks "Enable Remote Control? (y/n)".
    child.stdin.write('y\n');
    child.on('error', (error) => onExit(error.message));
    child.on('exit', (code) => onExit(stripAnsi(output).trim() || `exit ${code}`));
    return { stop: () => void child.kill('SIGTERM') };
  }
}
