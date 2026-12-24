import type { PluginContext, PluginHooks } from '../../domain/providerPlugin.js';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { agentGuide } from '../../infrastructure/providers/agentGuide.js';
import { opencodeAccounts, opencodeAuth } from './auth.js';
import { opencodeDriver } from './engine/opencodeDriver.js';
import { opencodeBinary, opencodeModels } from './opencodeModels.js';

export default function create(ctx: PluginContext): PluginHooks {
  const binary = (environment: Record<string, string> = ctx.loginEnv()): string =>
    ctx.resolve('opencode') ?? opencodeBinary(environment);
  const env = () => ({ ...ctx.env(), DECK_OPENCODE_BIN: binary(ctx.env()) });
  return {
    installed: async () => ctx.resolve('opencode') !== null || binary() !== 'opencode',
    install: async () => {
      const prefix = join(homedir(), '.opencode');
      const result = await ctx.run(['npm', 'install', '-g', '--prefix', prefix, '@opencode/cli']);
      return {
        ok: result.code === 0 && (ctx.resolve('opencode') !== null || binary() !== 'opencode'),
        output: result.output,
      };
    },
    // The account is the `opencode` integration; the CLI needs both names when it has no terminal.
    login: () => ctx.startLogin([binary(), 'auth', 'login', 'opencode', '--method', 'device']),
    auth: async (forLogin = false) => {
      const environment = forLogin ? ctx.loginEnv() : ctx.statusEnv();
      const key = Boolean(ctx.env()['OPENCODE_API_KEY']);
      if (key) return opencodeAuth(null, true);
      const answer = await ctx.run(
        [binary(environment), 'auth', 'list', '--format', 'json'],
        10_000,
        forLogin ? 'login' : 'status',
      );
      return opencodeAuth(answer);
    },
    logout: async () => {
      const listed = await ctx.run([binary(), 'auth', 'list', '--format', 'json'], 10_000, 'login');
      for (const account of opencodeAccounts(listed.output)) {
        const args = [binary(), 'auth', 'logout', account.provider];
        if (account.name) args.push(account.name);
        const result = await ctx.run(args, 15_000, 'login');
        if (result.code !== 0) throw new Error(result.output || 'OpenCode sign-out failed');
      }
    },
    discoverModels: () => opencodeModels(env()),
    driver: opencodeDriver,
    guide: agentGuide,
  };
}
