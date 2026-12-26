import type { AgentSpec } from '../domain/agent.js';

export class McpAgentServers {
  constructor(private readonly spec: AgentSpec) {}

  http(): Record<string, unknown>[] {
    return Object.entries(this.spec.mcpServers ?? {}).flatMap(([name, value]) => {
      const config = this.object(value);
      const type = config['type'];
      const url = config['url'];
      if ((type !== 'http' && type !== 'sse') || typeof url !== 'string') return [];
      const headers = {
        ...this.strings(config['headers']),
        ...this.environmentHeaders(config['envHeaders']),
      };
      return [{
        type: 'http',
        name,
        url,
        headers: Object.entries(headers).map(([header, headerValue]) => ({ name: header, value: headerValue })),
      }];
    });
  }

  claude(): Record<string, unknown> {
    return Object.fromEntries(this.http().map((server) => {
      const headers = Object.fromEntries(
        (server['headers'] as Array<{ name: string; value: string }>).map((header) => [header.name, header.value]),
      );
      return [server['name'], {
        type: 'http',
        url: server['url'],
        ...(Object.keys(headers).length ? { headers } : {}),
      }];
    }));
  }

  private environmentHeaders(value: unknown): Record<string, string> {
    return Object.fromEntries(
      Object.entries(this.strings(value))
        .map(([header, variable]) => [header, this.spec.env[variable]])
        .filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
    );
  }

  private strings(value: unknown): Record<string, string> {
    return Object.fromEntries(
      Object.entries(this.object(value)).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
    );
  }

  private object(value: unknown): Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
      ? value as Record<string, unknown>
      : {};
  }
}
