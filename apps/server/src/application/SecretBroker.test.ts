import { describe, expect, it } from 'vitest';
import { EventBus } from '../domain/events.js';
import { SecretBroker } from './SecretBroker.js';

describe('secret broker', () => {
  it('delivers input to the chosen consumer without returning its value', async () => {
    const bus = new EventBus();
    const broker = new SecretBroker(bus, () => 'request-1');
    let event: unknown;
    bus.subscribe((next) => (event = next));
    const request = broker.request(
      'chat-1',
      'API token',
      'shell env: API_TOKEN',
      (secret) => ({ accepted: secret === 'private-value' }),
      'client --token "$API_TOKEN"',
    );

    expect(event).toMatchObject({
      kind: 'secret-request',
      sessionId: 'chat-1',
      requestId: 'request-1',
      prompt: 'API token',
      destination: 'shell env: API_TOKEN',
      details: 'client --token "$API_TOKEN"',
    });
    expect(broker.answer('other-chat', 'request-1', 'private-value')).toBe(false);
    expect(broker.answer('chat-1', 'request-1', 'private-value')).toBe(true);
    await expect(request).resolves.toEqual({ accepted: true });
  });
});
