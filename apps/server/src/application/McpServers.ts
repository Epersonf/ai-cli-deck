import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { McpServerSchema, type McpServer, type McpServerView } from '@deck/shared';
import { z } from 'zod';
import { notFound } from '../domain/errors.js';

const FileSchema = z.array(McpServerSchema);

/** The shape the Claude SDK takes for one server. */
export type McpSdkConfig =
  | { type: 'http' | 'sse'; url: string; headers?: Record<string, string>; envHeaders?: Record<string, string> }
  | { type?: 'stdio'; command: string; args?: string[]; env?: Record<string, string> };

/** The custom MCP servers of each profile, kept in the profile's own file (it may hold tokens: owner-only). */
export class McpServers {
  private readonly cache = new Map<string, McpServer[]>();
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private readonly dir: string) {}

  /** Reads every profile's file at startup, so an agent can be started without waiting for the disk. */
  async restore(): Promise<void> {
    const names = await readdir(this.dir).catch(() => [] as string[]);
    await Promise.all(
      names.filter((n) => n.endsWith('.json')).map((n) => this.load(n.slice(0, -'.json'.length))),
    );
  }

  private file(profile: string): string {
    return join(this.dir, `${profile.replace(/[^a-z0-9-]/gi, '_')}.json`);
  }

  async load(profile: string): Promise<McpServer[]> {
    const known = this.cache.get(profile);
    if (known) return known;
    let servers: McpServer[] = [];
    try {
      servers = FileSchema.parse(JSON.parse(await readFile(this.file(profile), 'utf8')));
    } catch {
      // no file, or one that does not read: no servers
    }
    this.cache.set(profile, servers);
    return servers;
  }

  /** Servers already read, for the synchronous start of an agent (`restore` fills it). */
  known(profile: string): McpServer[] {
    return this.cache.get(profile) ?? [];
  }

  async list(profile: string): Promise<McpServerView[]> {
    return (await this.load(profile)).map(describeMcpServer);
  }

  async get(profile: string, name: string): Promise<McpServer | null> {
    return (await this.load(profile)).find((server) => server.name === name) ?? null;
  }

  /** Adds a server, or replaces the one with the same name. */
  async put(profile: string, server: McpServer): Promise<McpServerView[]> {
    const rest = (await this.load(profile)).filter((s) => s.name !== server.name);
    await this.save(profile, [...rest, server]);
    return this.list(profile);
  }

  async remove(profile: string, name: string): Promise<McpServerView[]> {
    const all = await this.load(profile);
    if (!all.some((s) => s.name === name)) throw notFound(`MCP server ${name}`);
    await this.save(
      profile,
      all.filter((s) => s.name !== name),
    );
    return this.list(profile);
  }

  async forget(profile: string): Promise<void> {
    this.cache.delete(profile);
    await rm(this.file(profile), { force: true });
  }

  /** What an agent is started with. */
  sdk(profile: string): Record<string, McpSdkConfig> {
    return Object.fromEntries(this.known(profile).map((s) => [s.name, toSdk(s)]));
  }

  private save(profile: string, servers: McpServer[]): Promise<void> {
    this.cache.set(profile, servers);
    const written = this.queue.then(async () => {
      await mkdir(this.dir, { recursive: true });
      const temporary = `${this.file(profile)}.tmp`;
      await writeFile(temporary, JSON.stringify(servers), { mode: 0o600 });
      await rename(temporary, this.file(profile));
    });
    this.queue = written.catch(() => undefined);
    return written;
  }
}

export const describeMcpServer = (server: McpServer): McpServerView =>
  server.type === 'stdio'
    ? {
        name: server.name,
        type: 'stdio',
        target: [server.command, ...server.args].join(' '),
        secrets: Object.keys(server.env),
        authState: 'none',
      }
    : {
        name: server.name,
        type: server.type,
        target: server.url,
        secrets: Object.keys(server.headers),
        authState: 'none',
      };

function toSdk(server: McpServer): McpSdkConfig {
  if (server.type === 'stdio')
    return { type: 'stdio', command: server.command, args: server.args, env: server.env };
  return { type: server.type, url: server.url, headers: server.headers };
}
