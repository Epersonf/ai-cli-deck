import type { ProviderInfo } from '@deck/shared';
import type { Container } from '../../container.js';

const UNCHECKED = {
  status: 'missing',
  hint: 'Could not check this provider',
  canInstall: false,
  setupId: null,
} as const;

/** Every launchable provider; one whose check fails is listed as unavailable instead of emptying the list. */
export async function listProviders(c: Container): Promise<ProviderInfo[]> {
  return Promise.all(
    c.providers.list().map(async (provider) => ({
      id: provider.id,
      label: provider.label,
      profile: c.profiles.has(provider.id),
      remoteControl: c.remoteControl.info(provider.id),
      agent: provider.agent,
      keyState: provider.keyState?.() ?? 'none',
      signIn: provider.signIn ?? 'account',
      ...(provider.authentication
        ? {
            authMethods: provider.authentication.methods.filter(
              (method) => method.flow !== 'key' || c.profiles.has(provider.id),
            ),
          }
        : {}),
      ...(await c.providerStatus(provider.id).catch(() => UNCHECKED)),
    })),
  );
}
