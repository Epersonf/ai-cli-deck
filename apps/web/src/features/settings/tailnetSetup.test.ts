import { describe, expect, it } from 'vitest';
import { integrationPrompt } from './integrationPrompt';

describe('AI client Tailscale setup instructions', () => {
  const prompt = integrationPrompt('https://deck.example.ts.net');

  it('tells the owner to allow *.tailscale.com in Settings, Network access', () => {
    expect(prompt).toContain('*.tailscale.com');
    expect(prompt).toContain('Settings, Network access');
  });

  it('explains the cloud computer joins the tailnet and the owner approves the node, ACL only to the Deck', () => {
    expect(prompt).toContain('cloud computer');
    expect(prompt).toContain('join the tailnet');
    expect(prompt).toContain('owner authorizes installing Tailscale');
    expect(prompt).toContain('approves the node');
    expect(prompt).toContain('ACL');
    expect(prompt).toContain('only the Deck');
  });

  it('pairs without a token: the client never receives or types it', () => {
    expect(prompt).toContain('POST /api/pairing/requests');
    expect(prompt).toContain('GET /api/pairing/requests/:id');
    expect(prompt).toContain('never receive or type the token');
    expect(prompt).toContain('scopes read, files, send and create');
    expect(prompt).not.toContain('/api/pair/:id/confirm');
  });

  it('says the node disappears when recycled, that the owner sees all connected agents, and that the token stays an alternative', () => {
    expect(prompt).toContain('recycled');
    expect(prompt).toContain('pairing must be redone');
    expect(prompt).toContain('all connected agents');
    expect(prompt).toContain('x-deck-token');
    expect(prompt).toContain('alternative');
  });

  it('forbids two sessions on the same identity and requires checking the lock before blaming the Deck', () => {
    expect(prompt).toContain('Never run two sessions with the same saved state');
    expect(prompt).toContain('take a lock');
    expect(prompt).toContain('release it');
    expect(prompt).toContain('check the lock before concluding that the Deck is frozen');
  });
});
