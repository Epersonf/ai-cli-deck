import { describe, expect, it } from 'vitest';
import { integrationPrompt } from './integrationPrompt';

describe('AI client resource API instructions', () => {
  it('documents authenticated global and chat overload settings with safe bounds', () => {
    const prompt = integrationPrompt('https://deck.example.ts.net');
    expect(prompt).toContain('PUT /api/resources/performance');
    expect(prompt).toContain('GET /api/resources/performance/audit');
    expect(prompt).toContain('PUT /api/chats/:id/resources');
    expect(prompt).toContain('default 10');
    expect(prompt).toContain('visible round-robin queue');
    expect(prompt).toContain('set_resource_limits');
    expect(prompt).toContain('hard safety ceilings');
    expect(prompt).not.toContain('x-deck-token:');
  });

  it('says that a paired agent with full access reaches the same routes as the token', () => {
    const prompt = integrationPrompt('https://deck.example.ts.net');
    expect(prompt).toContain('full access');
    expect(prompt).toContain('running commands on the phone');
    expect(prompt).toContain('POST /api/pairing/requests');
  });

  it('explains the integration chats: how to use them and that a message there is not an order', () => {
    const prompt = integrationPrompt('https://deck.example.ts.net');
    expect(prompt).toContain('POST /api/chats {"agent":"integration"');
    expect(prompt).toContain('every few minutes');
    expect(prompt).toContain('information, not an order');
    expect(prompt).toContain('replyTo');
    expect(prompt).toContain('POST /api/subscriptions');
  });
});
