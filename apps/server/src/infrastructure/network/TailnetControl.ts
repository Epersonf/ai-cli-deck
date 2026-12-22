import type { TailnetLinkStatus } from './TailnetLinkStatus.js';

/** What the watchdog needs from the tailnet node. */
export interface TailnetControl {
  read(): Promise<TailnetLinkStatus>;
  reconnect(): Promise<TailnetLinkStatus>;
}
