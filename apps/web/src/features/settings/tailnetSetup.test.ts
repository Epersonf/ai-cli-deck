import { describe, expect, it } from 'vitest';
import { integrationPrompt } from './integrationPrompt';

describe('AI client Tailscale setup instructions', () => {
  const prompt = integrationPrompt('https://deck.example.ts.net');

  it('explains that a cloud VM must join the tailnet', () => {
    expect(prompt).toContain('cloud VM');
    expect(prompt).toContain('join the tailnet');
  });

  it('lists the steps: allow domains, install, approve, restrict ACL', () => {
    expect(prompt).toContain('*.tailscale.com');
    expect(prompt).toContain('Install Tailscale');
    expect(prompt).toContain('Approve the node');
    expect(prompt).toContain('ACL');
    expect(prompt).toContain('only the Deck');
  });

  it('pairs by a code read on the Deck instead of asking for a token', () => {
    expect(prompt).toContain('POST /api/pair');
    expect(prompt).toContain('/api/pair/:id/confirm');
    expect(prompt).toContain('code now shown on the Deck screen');
  });

  it('requires the token header and warns about node loss on recycle', () => {
    expect(prompt).toContain('x-deck-token header');
    expect(prompt).toContain('recycled');
  });
});
