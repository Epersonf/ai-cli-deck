export class CodexMcpConfig {
  constructor(private readonly servers: Record<string, unknown>) {}

  values(): Record<string, string> {
    const config: Record<string, string> = {};
    for (const [name, value] of Object.entries(this.servers)) {
      const server = this.object(value);
      if (server['type'] !== 'http' || typeof server['url'] !== 'string') continue;
      config[`mcp_servers.${name}.url`] = JSON.stringify(server['url']);
      this.addHeaders(config, name, 'http_headers', server['headers']);
      this.addHeaders(config, name, 'env_http_headers', server['envHeaders']);
    }
    return config;
  }

  private addHeaders(config: Record<string, string>, name: string, field: string, value: unknown): void {
    const headers = this.strings(value);
    if (Object.keys(headers).length)
      config[`mcp_servers.${name}.${field}`] = `{ ${Object.entries(headers).map(([key, entry]) => `${JSON.stringify(key)} = ${JSON.stringify(entry)}`).join(', ')} }`;
  }

  private strings(value: unknown): Record<string, string> {
    return Object.fromEntries(Object.entries(this.object(value)).filter((entry): entry is [string, string] => typeof entry[1] === 'string'));
  }

  private object(value: unknown): Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
      ? value as Record<string, unknown>
      : {};
  }
}
