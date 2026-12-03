import claude from '../claude/index.js';
import type { PluginContext } from '../../domain/providerPlugin.js';
import { deepseekCredits } from './credits.js';

/** Claude Code on DeepSeek; additionally reads the official API balance endpoint. */
export default function create(ctx: PluginContext) {
  const hooks = claude(ctx);
  return {
    ...hooks,
    discoverCredits: () => deepseekCredits(ctx.env()['ANTHROPIC_AUTH_TOKEN']),
  };
}
