import { join } from 'node:path';
import type { ProviderRegistry } from '../../domain/provider.js';
import { TokenSavingService } from '../../application/TokenSavingService.js';
import { RtkHooks } from '../../application/RtkHooks.js';
import { runRtkCommand } from '../machine/runRtkCommand.js';
import { runInstallCommand } from '../machine/runInstallCommand.js';
import { AgentToolsService } from '../../application/AgentToolsService.js';
import { McpServers } from '../../application/McpServers.js';
import { McpOAuthService } from '../../application/McpOAuthService.js';
import { createProfileService } from './profileWiring.js';
import type { ProviderStatusResolver } from './status.js';
import { JsonTokenSavingStore } from '../store/JsonTokenSavingStore.js';
import { SqliteMcpOAuthStore } from '../store/SqliteMcpOAuthStore.js';

/** Connects the global RTK setting to provider profile registration and restores it from disk. */
export async function tokenSavingWiring(deps: {
  configDir: string;
  stateDir: string;
  appDir: string;
  providers: ProviderRegistry;
  status: ProviderStatusResolver;
}) {
  const hooks = new RtkHooks({
    stateDir: deps.stateDir,
    bundleDir: join(deps.appDir, 'vendor', 'rtk'),
    providers: deps.providers,
    run: runRtkCommand,
  });
  const tokenSaving = new TokenSavingService(
    new JsonTokenSavingStore(join(deps.stateDir, 'token-saving.json')),
    hooks,
  );
  const agentTools = new AgentToolsService({
    stateDir: deps.stateDir,
    graphifySource: join(deps.appDir, '..', '..', 'dependencies', 'graphify'),
    cavemanSkill: join(deps.appDir, '..', '..', 'dependencies', 'caveman', 'skills', 'caveman', 'SKILL.md'),
    grillMeSkill: join(deps.appDir, '..', '..', 'dependencies', 'grill-me', 'skills', 'grill-me', 'SKILL.md'),
    browserHarnessSkill: join(deps.appDir, '..', '..', 'dependencies', 'browser-harness', 'skills', 'browser-harness', 'SKILL.md'),
    run: runInstallCommand,
  });
  const profiles = await createProfileService({
    configDir: deps.configDir,
    providers: deps.providers,
    status: deps.status,
    profileRegistered: (profile) => tokenSaving.registerProfile(profile),
  });
  tokenSaving.setProfiles(profiles.profiles.list());
  await tokenSaving.restore();
  await agentTools.restore();
  const mcpServers = new McpServers(join(deps.stateDir, 'mcp'));
  await mcpServers.restore();
  const mcpOAuthStore = await SqliteMcpOAuthStore.open(
    join(deps.stateDir, 'mcp-oauth.sqlite'),
    join(deps.stateDir, 'mcp-oauth.key'),
  );
  const mcpOAuth = new McpOAuthService(mcpServers, mcpOAuthStore);
  mcpOAuth.start();
  /** What the agent launcher asks of these services (RTK, Graphify, Caveman, tool diet, custom MCP). */
  const launcherHooks = {
    tokenSavingBin: (providerId: string) => tokenSaving.binFor(providerId),
    graphifyBin: () => agentTools.graphifyBin(),
    browserHarnessBin: () => agentTools.browserHarnessBin(),
    agentToolsBriefing: (offerGraphify: boolean) => agentTools.briefing(offerGraphify),
    toolDiet: () => agentTools.toolDiet(),
    mcpServers: (providerId: string) => mcpOAuth.sdk(providerId),
    mcpEnvironment: (providerId: string) => mcpOAuth.agentEnvironment(providerId),
  };
  return { ...profiles, tokenSaving, agentTools, mcpServers, mcpOAuth, launcherHooks };
}
