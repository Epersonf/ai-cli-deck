import type { McpServerView } from '@deck/shared';
import type { McpServer } from '@deck/shared';
import type { McpSdkConfig, McpServers } from './McpServers.js';
import type { McpOAuthStore } from './McpOAuthStore.js';
import { McpOAuthFlow, type McpOAuthLoginResult } from './McpOAuthFlow.js';
import { McpOAuthTokens, type McpOAuthState } from './McpOAuthTokens.js';

export class McpOAuthService {
  private readonly flow: McpOAuthFlow;
  private readonly tokens: McpOAuthTokens;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(
    private readonly servers: McpServers,
    private readonly store: McpOAuthStore,
    fetcher: typeof fetch = fetch,
    private readonly now: () => number = Date.now,
  ) {
    this.flow = new McpOAuthFlow(servers, store, fetcher, now);
    this.tokens = new McpOAuthTokens(store, fetcher, now);
  }

  start(): void {
    if (this.timer) return;
    void this.tokens.refreshExpiring().catch(() => undefined);
    this.timer = setInterval(() => void this.tokens.refreshExpiring().catch(() => undefined), 60_000);
    this.timer.unref?.();
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  login(profile: string, name: string, redirectUri: string): Promise<McpOAuthLoginResult> {
    return this.flow.start(profile, name, redirectUri);
  }

  status(profile: string, name: string): Promise<McpOAuthState> {
    return this.tokens.status(profile, name);
  }

  callback(profile: string, name: string, code: string, state: string): Promise<void> {
    return this.tokens.callback(profile, name, code, state);
  }

  async list(profile: string): Promise<McpServerView[]> {
    const servers = await this.servers.list(profile);
    await Promise.all(servers.map(async (server) => {
      const record = this.store.read(profile, server.name);
      if (server.type === 'stdio') {
        if (record) await this.store.remove(profile, server.name);
      } else if (record && record.resource !== server.target) {
        await this.tokens.requireLogin(profile, server.name);
      } else {
        await this.tokens.status(profile, server.name).catch(() => undefined);
      }
    }));
    await Promise.all(servers.map(async (server) => {
      if (this.tokens.authState(profile, server.name) !== 'authenticated') return;
      if (await this.flow.authorized(profile, server.name).catch(() => null) !== false) return;
      if (await this.tokens.refreshNow(profile, server.name) !== 'authenticated') return;
      if (await this.flow.authorized(profile, server.name).catch(() => null) === false)
        await this.tokens.requireLogin(profile, server.name);
    }));
    return servers.map((server) => ({
      ...server,
      authState: server.type === 'stdio' ? 'none' : this.tokens.authState(profile, server.name),
    }));
  }

  sdk(profile: string): Record<string, McpSdkConfig> {
    const result: Record<string, McpSdkConfig> = {};
    for (const server of this.servers.known(profile)) {
      if (server.type === 'stdio') {
        result[server.name] = { type: 'stdio', command: server.command, args: server.args, env: server.env };
      } else {
        const headers = this.headers(profile, server);
        result[server.name] = {
          type: server.type,
          url: server.url,
          ...(Object.keys(headers).length ? { envHeaders: this.envHeaders(server.name, headers) } : {}),
        };
      }
    }
    return result;
  }

  agentEnvironment(profile: string): Record<string, string> {
    const environment: Record<string, string> = {};
    for (const server of this.servers.known(profile)) {
      if (server.type === 'stdio') continue;
      for (const [index, value] of Object.values(this.headers(profile, server)).entries())
        environment[this.headerEnv(server.name, index)] = value;
    }
    return environment;
  }

  async remove(profile: string, name: string): Promise<void> {
    await this.store.remove(profile, name);
  }

  async forget(profile: string): Promise<void> {
    await Promise.all(this.store.all().filter((record) => record.profile === profile).map((record) => this.remove(profile, record.name)));
  }

  private headers(profile: string, server: Exclude<McpServer, { type: 'stdio' }>): Record<string, string> {
    const record = this.store.read(profile, server.name);
    const token = record?.resource === server.url && record.status === 'authenticated' ? record.tokens : undefined;
    const headers = { ...server.headers };
    if (token && (!token.expiresAt || token.expiresAt > this.now())) {
      for (const header of Object.keys(headers)) if (header.toLowerCase() === 'authorization') delete headers[header];
      headers['Authorization'] = `${token.tokenType} ${token.accessToken}`;
    }
    return headers;
  }

  private envHeaders(name: string, headers: Record<string, string>): Record<string, string> {
    return Object.fromEntries(Object.keys(headers).map((header, index) => [header, this.headerEnv(name, index)]));
  }

  private headerEnv(name: string, index: number): string {
    return `DECK_MCP_${name.toUpperCase()}_HEADER_${index}`;
  }
}
