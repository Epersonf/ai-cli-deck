import { chmod, copyFile, mkdir, stat } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Profile } from '@deck/shared';
import type { ProviderContext, ProviderRegistry } from '../domain/provider.js';
import { unavailable } from '../domain/errors.js';

const TARGETS = ['claude', 'codex', 'antigravity', 'opencode'] as const;
type Target = (typeof TARGETS)[number];

export interface RtkHooksDeps {
  stateDir: string;
  bundleDir: string;
  providers: ProviderRegistry;
  run(file: string, args: string[], env: Record<string, string>): Promise<string>;
  platform?: NodeJS.Platform;
  arch?: string;
}

/** Installs and removes RTK's native hooks in global and private profile homes. */
export class RtkHooks {
  private profiles: Profile[] = [];
  private readonly binDir: string;
  private readonly executable: string;

  constructor(private readonly deps: RtkHooksDeps) {
    this.binDir = join(deps.stateDir, 'token-saving', 'bin');
    this.executable = join(this.binDir, (deps.platform ?? process.platform) === 'win32' ? 'rtk.exe' : 'rtk');
  }

  get binaryReady(): boolean {
    try { return existsSync(this.executable) && statSync(this.executable).isFile(); }
    catch { return false; }
  }

  supportedAgents(): string[] {
    return [...TARGETS];
  }

  binFor(providerId: string): string | null {
    const provider = this.deps.providers.get(providerId);
    return this.binaryReady && provider && this.target(provider.agent) ? this.binDir : null;
  }

  setProfiles(profiles: readonly Profile[]): void {
    this.profiles = [...profiles];
  }

  async registerProfile(profile: Profile): Promise<void> {
    this.profiles = [...this.profiles.filter((item) => item.id !== profile.id), profile];
    const provider = this.deps.providers.get(profile.id);
    const target = provider ? this.target(provider.agent) : null;
    if (target && this.binaryReady) await this.applyTarget(target, true, this.profileHome(profile.id, target));
  }

  async setEnabled(enabled: boolean): Promise<void> {
    if (enabled) await this.ensureBinary();
    if (!this.binaryReady) return;
    await this.synchronize(enabled);
  }

  private target(agent: string): Target | null {
    if (agent === 'claude' || agent === 'codex' || agent === 'antigravity' || agent === 'opencode') return agent;
    return null;
  }

  private profileHome(id: string, target: Target): Record<string, string> {
    const name = target === 'claude' ? 'CLAUDE_CONFIG_DIR' : target === 'codex' ? 'CODEX_HOME' : null;
    const context: ProviderContext = { sessionId: '', cwd: '', port: 0, mcpUrl: '', guide: '' };
    const home = name ? this.deps.providers.get(id)?.shellEnv?.(context)?.[name] : undefined;
    return home && name ? { [name]: home } : {};
  }

  private async synchronize(enabled: boolean): Promise<void> {
    const environments = new Map<Target, Record<string, string>[]>(TARGETS.map((target) => [target, [{}]]));
    for (const profile of this.profiles) {
      const provider = this.deps.providers.get(profile.id);
      const target = provider ? this.target(provider.agent) : null;
      const home = target ? this.profileHome(profile.id, target) : {};
      if (target && Object.keys(home).length) environments.get(target)?.push(home);
    }
    for (const target of TARGETS) {
      const seen = new Set<string>();
      for (const env of environments.get(target) ?? []) {
        const key = JSON.stringify(env);
        if (seen.has(key)) continue;
        seen.add(key);
        await this.applyTarget(target, enabled, env);
      }
    }
  }

  private async applyTarget(target: Target, enabled: boolean, profileEnv: Record<string, string>): Promise<void> {
    const args = target === 'claude'
      ? ['init', '-g', '--hook-only', '--auto-patch'] // else it asks, assumes no and succeeds
      : target === 'codex'
        ? ['init', '-g', '--codex']
        : target === 'antigravity'
          ? ['init', '-g', '--agent', target, '--auto-patch']
          : ['init', '-g', '--opencode', '--auto-patch'];
    if (!enabled) args.push('--uninstall');
    const separator = (this.deps.platform ?? process.platform) === 'win32' ? ';' : ':';
    const path = process.env.PATH ? `${this.binDir}${separator}${process.env.PATH}` : this.binDir;
    try {
      await this.deps.run(this.executable, args, { ...this.environment(), ...profileEnv, PATH: path });
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw unavailable(`RTK could not update the ${target} hooks: ${detail.slice(-600)}`);
    }
  }

  private async ensureBinary(): Promise<void> {
    if (this.binaryReady) return;
    const platform = this.deps.platform ?? process.platform;
    const arch = this.deps.arch ?? process.arch;
    const platformName = platform === 'win32' ? 'windows' : platform === 'darwin' ? 'macos' : 'linux';
    const archName = arch === 'arm64' ? 'arm64' : arch === 'x64' ? 'x64' : arch;
    const suffix = platform === 'win32' ? '.exe' : '';
    const source = join(this.deps.bundleDir, `${platformName}-${archName}`, `rtk${suffix}`);
    try { await stat(source); }
    catch { throw unavailable(`RTK bundle missing for ${platformName}-${archName}. Build it with scripts/build-rtk-bundle.sh.`); }
    await mkdir(this.binDir, { recursive: true });
    await copyFile(source, this.executable);
    if (platform !== 'win32') await chmod(this.executable, 0o755);
  }

  private environment(): Record<string, string> {
    return Object.fromEntries(Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined));
  }
}
