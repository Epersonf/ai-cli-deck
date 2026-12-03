import type { TokenSavingStatus } from '@deck/shared';
import { JsonTokenSavingStore } from '../infrastructure/store/JsonTokenSavingStore.js';
import { RtkHooks } from './RtkHooks.js';

/** Persists the global RTK preference and delegates native agent hook management. */
export class TokenSavingService {
  private enabled = false;
  private message: string | null = null;

  constructor(
    private readonly store: JsonTokenSavingStore,
    private readonly hooks: RtkHooks,
  ) {}

  async restore(): Promise<void> {
    this.enabled = (await this.store.load()).enabled;
    if (!this.enabled) return;
    try { await this.hooks.setEnabled(true); }
    catch (error) { this.message = error instanceof Error ? error.message : String(error); }
  }

  status(): TokenSavingStatus {
    return {
      enabled: this.enabled,
      binaryReady: this.hooks.binaryReady,
      supportedAgents: this.hooks.supportedAgents(),
      message: this.message,
    };
  }

  binFor(providerId: string): string | null {
    return this.enabled ? this.hooks.binFor(providerId) : null;
  }

  setProfiles(profiles: Parameters<RtkHooks['setProfiles']>[0]): void {
    this.hooks.setProfiles(profiles);
  }

  registerProfile(profile: Parameters<RtkHooks['registerProfile']>[0]): Promise<void> {
    return this.enabled ? this.hooks.registerProfile(profile) : Promise.resolve();
  }

  async setEnabled(enabled: boolean): Promise<TokenSavingStatus> {
    await this.hooks.setEnabled(enabled);
    await this.store.save({ enabled });
    this.enabled = enabled;
    this.message = null;
    return this.status();
  }
}
