import { Readable } from 'node:stream';
import { describe, expect, it } from 'vitest';
import type { TunnelRequest } from '../../infrastructure/peers/tunnelClient.js';
import type { DeviceDeps } from './deviceRoute.js';
import { createDeviceTools } from './deviceTools.js';

describe('paired device chat messages', () => {
  it('attributes the send to the calling chat and device', async () => {
    const captured: { device: string; path: string; body: string }[] = [];
    const deps = {
      network: {
        status: () => ({ id: 'phone', name: 'Phone' }),
        peers: () => [
          { id: 'pc', name: 'PC', addresses: [], pairedAt: 'now', lastSeen: null, online: true },
        ],
      },
      device: (id: string | null) => async (request: TunnelRequest) => {
        const chunks: Buffer[] = [];
        for await (const chunk of request.body ?? []) chunks.push(Buffer.from(chunk as Uint8Array));
        captured.push({
          device: id ?? 'here',
          path: request.path,
          body: Buffer.concat(chunks).toString(),
        });
        return { status: 200, headers: {}, body: Readable.from(['{}']) };
      },
    } as unknown as DeviceDeps;
    const tools = createDeviceTools(deps, {
      sessionId: 'orchestrator',
      name: 'Coordinator',
      deviceId: 'phone',
      deviceName: 'Phone',
    });
    await tools.send('PC', 'target-chat', 'check the build');
    expect(captured[0]).toMatchObject({ device: 'pc', path: '/api/sessions/target-chat/input' });
    expect(JSON.parse(captured[0]?.body ?? '{}')).toMatchObject({
      text: 'check the build',
      origin: {
        sessionId: 'orchestrator',
        name: 'Coordinator',
        deviceId: 'phone',
        deviceName: 'Phone',
      },
    });
  });
});
