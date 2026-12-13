import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { app, utilityProcess } from 'electron/main';
import type { UtilityProcess } from 'electron/main';
import { AuthStatusSchema } from '@deck/shared';

/** Owns a local Deck server when needed and reuses an existing healthy one. */
export class ServerHost {
  private child: UtilityProcess | null = null;
  private port = 7842;
  private starting: Promise<string> | null = null;

  get baseUrl(): string {
    return `http://127.0.0.1:${this.port}`;
  }

  get ownsServer(): boolean {
    return this.child !== null;
  }

  start(): Promise<string> {
    this.starting ??= this.launch().finally(() => (this.starting = null));
    return this.starting;
  }

  private async launch(): Promise<string> {
    await app.whenReady();
    this.port = await this.configuredPort();
    for (let attempt = 0; attempt < 4; attempt += 1) {
      if (await this.isHealthy()) return this.baseUrl;
      await new Promise<void>((resolveWait) => setTimeout(resolveWait, 500));
    }
    if (await this.isHealthy()) return this.baseUrl;
    const child = utilityProcess.fork(this.serverEntry(), [], {
      cwd: this.serverDirectory(),
      env: this.serverEnvironment(),
      execArgv: app.isPackaged ? [] : ['--import', 'tsx'],
      serviceName: 'CLI Deck server',
      stdio: 'ignore',
    });
    this.child = child;
    try {
      await new Promise<void>((resolveSpawn, rejectSpawn) => {
        child.once('spawn', () => resolveSpawn());
        child.once('exit', (code) => rejectSpawn(new Error(`Deck server exited with code ${code}.`)));
      });
      await this.waitUntilHealthy();
      return this.baseUrl;
    } catch (error) {
      this.child.kill();
      this.child = null;
      throw error;
    }
  }

  async stop(): Promise<void> {
    const child = this.child;
    if (!child) return;
    this.child = null;
    const exited = new Promise<void>((resolveExit) => child.once('exit', () => resolveExit()));
    child.postMessage('stop');
    await Promise.race([exited, new Promise<void>((resolveExit) => setTimeout(resolveExit, 8000))]);
    if (child.pid !== undefined) child.kill();
  }

  private async configuredPort(): Promise<number> {
    const fromEnvironment = Number(process.env['DECK_PORT']);
    if (Number.isInteger(fromEnvironment) && fromEnvironment > 0 && fromEnvironment < 65536)
      return fromEnvironment;
    try {
      const config: unknown = JSON.parse(await readFile(join(this.configDirectory(), 'config.json'), 'utf8'));
      if (typeof config === 'object' && config !== null && 'port' in config) {
        const port = config.port;
        if (typeof port === 'number' && Number.isInteger(port) && port > 0 && port < 65536)
          return port;
      }
    } catch {
      // A missing config uses the server's default port.
    }
    return 7842;
  }

  private async isHealthy(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/api/auth`, {
        signal: AbortSignal.timeout(1200),
      });
      return response.ok && AuthStatusSchema.safeParse(await response.json()).success;
    } catch {
      return false;
    }
  }

  private async waitUntilHealthy(): Promise<void> {
    for (let attempt = 0; attempt < 90; attempt += 1) {
      if (await this.isHealthy()) return;
      if (this.child?.pid === undefined) throw new Error('Deck server exited during startup.');
      await new Promise<void>((resolveWait) => setTimeout(resolveWait, 500));
    }
    throw new Error('Deck server did not become healthy within 45 seconds.');
  }

  private serverEntry(): string {
    return app.isPackaged
      ? join(app.getAppPath(), 'dist', 'server.mjs')
      : join(app.getAppPath(), 'src', 'serverRunner.ts');
  }

  private serverRoot(): string {
    return app.isPackaged
      ? join(process.resourcesPath, 'deck')
      : join(app.getAppPath(), '..', '..');
  }

  private serverDirectory(): string {
    return join(this.serverRoot(), 'apps', 'server');
  }

  private legacyDataDirectory(): string {
    return join(app.getPath('documents'), 'CLIDeck', 'Data');
  }

  private configDirectory(): string {
    const configured = process.env['DECK_CONFIG_DIR'];
    if (configured) return configured;
    const legacy = join(this.legacyDataDirectory(), 'config');
    return existsSync(legacy) ? legacy : join(app.getPath('userData'), 'config');
  }

  private stateDirectory(): string {
    const configured = process.env['DECK_STATE_DIR'];
    if (configured) return configured;
    const legacyData = this.legacyDataDirectory();
    return existsSync(legacyData)
      ? join(legacyData, 'state')
      : join(app.getPath('userData'), 'state');
  }

  private serverEnvironment(): Record<string, string> {
    return {
      ...Object.fromEntries(
        Object.entries(process.env).filter((entry): entry is [string, string] =>
          typeof entry[1] === 'string',
        ),
      ),
      DECK_APP_ROOT: this.serverRoot(),
      DECK_CONFIG_DIR: this.configDirectory(),
      DECK_DESKTOP_SHELL: '1',
      DECK_EMBEDDED_SERVER: '1',
      DECK_STATE_DIR: this.stateDirectory(),
      DECK_STATIC_DIR: join(this.serverRoot(), 'apps', 'web', 'dist'),
    };
  }
}
