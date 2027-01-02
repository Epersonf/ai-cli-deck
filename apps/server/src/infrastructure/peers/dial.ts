import { isTailnetAddress } from '@deck/shared';
import { WebSocket } from 'ws';
import { SocksAgent, type SocksProxy } from '../network/socks5.js';
import { MAX_FRAME } from './maxFrame.js';
import { wsWire, type Wire } from './wire.js';

const DIAL_MS = 4_000;
/** Through the tailnet the first connection may need to find a route (direct or relayed). */
const TAILNET_DIAL_MS = 15_000;

/** How to reach a tailnet address: the proxy of this deck's embedded Tailscale node (null: it is not connected). */
export type TailnetRoute = () => Promise<SocksProxy | null>;

/** Opens a WebSocket to another deck's peer port (`/pair` or `/link`), through Tailscale for a tailnet address. */
export async function dial(address: string, path: '/pair' | '/link', tailnet?: TailnetRoute): Promise<Wire> {
  let agent: SocksAgent | undefined;
  let timeout = DIAL_MS;
  if (isTailnetAddress(address)) {
    const proxy = await tailnet?.();
    if (!proxy) throw new Error('Cannot reach a Tailscale address: turn on Tailscale in this deck first');
    timeout = TAILNET_DIAL_MS;
    agent = new SocksAgent(proxy, timeout);
  }
  const ws = new WebSocket(`ws://${address}${path}`, {
    handshakeTimeout: timeout,
    maxPayload: MAX_FRAME,
    ...(agent ? { agent } : {}),
  });
  const wire = wsWire(ws); // listening already: the first answer is never missed
  return new Promise((resolve, reject) => {
    ws.once('open', () => resolve(wire));
    ws.once('error', (error) => reject(new Error(`Cannot reach ${address}: ${error.message}`)));
  });
}
