import type { Json } from './codexJson.js';

/** What the connection needs from the Codex app-server process (a fake in tests). */
export interface AppServer {
  start(): Promise<void>;
  request(method: string, params: Json): Promise<Json>;
  close(): void;
}
