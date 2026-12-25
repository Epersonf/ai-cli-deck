import type { RemoteControlInfo } from '@deck/shared';
import { invalid } from '../domain/errors.js';
import type { ProviderRegistry } from '../domain/provider.js';
import type {
  RemoteControlLauncher,
  RemoteControlProcess,
  RemoteControlStore,
} from '../domain/remoteControl.js';
import type { ProfileService } from './ProfileService.js';

export interface RemoteControlDeps {
  providers: ProviderRegistry;
  profiles: ProfileService;
  launcher: RemoteControlLauncher;
  store: RemoteControlStore;
  directory: string;
  port: number;
}

/** Keeps one `claude remote-control` running for each official Claude profile that has it checked. */
export class RemoteControlService {
  private readonly running = new Map<string, RemoteControlProcess>();
  private readonly errors = new Map<string, string>();
  private enabled = new Set<string>();

  constructor(private readonly deps: RemoteControlDeps) {}

  async load(): Promise<void> {
    this.enabled = new Set(await this.deps.store.load());
    for (const id of this.enabled) if (this.supports(id)) this.start(id);
  }

  /** The official provider only: Claude, on an account login, not another endpoint or an API key. */
  supports(id: string): boolean {
    const provider = this.deps.providers.get(id);
    if (!provider || provider.agent !== 'claude' || provider.keyState?.() === 'set') return false;
    return id === 'claude' || this.deps.profiles.list().some((p) => p.id === id && p.base === 'claude');
  }

  info(id: string): RemoteControlInfo | undefined {
    if (!this.supports(id)) return undefined;
    return {
      enabled: this.enabled.has(id),
      directory: this.deps.directory,
      error: this.errors.get(id) ?? null,
    };
  }

  async set(id: string, enabled: boolean): Promise<void> {
    if (!this.supports(id)) throw invalid('Remote Control needs an official Claude profile');
    this.stop(id);
    if (enabled) {
      this.enabled.add(id);
      this.start(id);
    } else this.enabled.delete(id);
    await this.deps.store.save([...this.enabled]);
  }

  async forget(id: string): Promise<void> {
    this.stop(id);
    if (this.enabled.delete(id)) await this.deps.store.save([...this.enabled]);
  }

  close(): void {
    for (const id of [...this.running.keys()]) this.stop(id);
  }

  private start(id: string): void {
    const provider = this.deps.providers.get(id);
    if (!provider) return;
    const { directory, port, launcher } = this.deps;
    const context = { sessionId: 'remote-control', cwd: directory, port, mcpUrl: '', guide: '' };
    const { env } = provider.buildAgent(context);
    this.errors.delete(id);
    const process = launcher.start({ id, name: provider.label, directory, env }, (reason) => {
      if (this.running.get(id) !== process) return;
      this.running.delete(id);
      this.errors.set(id, reason);
    });
    this.running.set(id, process);
  }

  private stop(id: string): void {
    const process = this.running.get(id);
    this.running.delete(id);
    this.errors.delete(id);
    process?.stop();
  }
}
