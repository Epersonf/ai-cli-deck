import { describe, expect, it } from 'vitest';
import type { TagGrant } from '../../domain/agents/TagGrant.js';
import { TagPairing } from './TagPairing.js';

const vm = { id: 'nVM', name: 'cloud-vm', ip: '100.64.0.7', tags: ['tag:ai-client'] };
const laptop = { id: 'nLAP', name: 'laptop', ip: '100.64.0.8', tags: [] };

function setup(stored: TagGrant[] = []) {
  let now = 1000;
  const saved: TagGrant[][] = [];
  const audit: string[] = [];
  const tags = new TagPairing({
    now: () => now,
    store: { load: async () => stored, save: async (grants) => void saved.push(structuredClone(grants)) },
    audit: { record: (event) => void audit.push(`${event.kind}:${event.nodeId}`) },
  });
  return { tags, saved, audit, advance: (ms: number) => (now += ms) };
}

describe('tag pairing', () => {
  it('gives a node nothing until the owner approves its tag', () => {
    expect(setup().tags.grantFor(vm)).toBeNull();
  });

  it('gives a node with an approved tag the scopes approved for the tag, named after the node', async () => {
    const { tags } = setup();
    await tags.approve('tag:ai-client', ['read', 'send']);
    expect(tags.grantFor(vm)).toMatchObject({ node: { id: 'nVM', name: 'cloud-vm', ip: '100.64.0.7' }, name: 'cloud-vm', scopes: ['read', 'send'] });
    expect(tags.grantFor(laptop)).toBeNull();
  });

  it('accepts the tag without its prefix and refuses a name that is not a tag', async () => {
    const { tags } = setup();
    await tags.approve('ai-client', ['read']);
    expect(tags.tags()[0]?.tag).toBe('tag:ai-client');
    await expect(tags.approve('tag:bad name', ['read'])).rejects.toThrow('tag');
  });

  it('adds up the scopes of every approved tag on a node, in the canonical order', async () => {
    const { tags } = setup();
    await tags.approve('tag:ai-client', ['send']);
    await tags.approve('tag:reader', ['read']);
    expect(tags.grantFor({ ...vm, tags: ['tag:reader', 'tag:ai-client'] })?.scopes).toEqual(['read', 'send']);
  });

  it('lists each node that used the tag by name, saving only when a node is new or renamed', async () => {
    const { tags, saved, advance } = setup();
    await tags.approve('tag:ai-client', ['read']);
    const before = saved.length;
    tags.grantFor(vm);
    tags.grantFor(vm);
    await tags.settled();
    expect(saved.length).toBe(before + 1);
    advance(5000);
    tags.grantFor({ ...vm, name: 'renamed-vm' });
    await tags.settled();
    expect(saved.length).toBe(before + 2);
    expect(tags.tags()[0]?.nodes).toEqual([{ id: 'nVM', name: 'renamed-vm', ip: '100.64.0.7', firstSeenAt: new Date(1000).toISOString() }]);
  });

  it('changing the scopes of a tag keeps the nodes it has seen', async () => {
    const { tags } = setup();
    await tags.approve('tag:ai-client', ['read']);
    tags.grantFor(vm);
    await tags.approve('tag:ai-client', ['read', 'files']);
    expect(tags.tags()[0]).toMatchObject({ scopes: ['read', 'files'], nodes: [{ id: 'nVM' }] });
  });

  it('stops giving access the moment the owner revokes the tag', async () => {
    const { tags, audit } = setup();
    await tags.approve('tag:ai-client', ['read']);
    await tags.revoke('tag:ai-client');
    expect(tags.grantFor(vm)).toBeNull();
    expect(audit).toContain('tag-revoked:tag:ai-client');
    await expect(tags.revoke('tag:ai-client')).rejects.toThrow('not found');
  });

  it('restores the approved tags after a restart', async () => {
    const stored: TagGrant[] = [{ tag: 'tag:ai-client', scopes: ['read'], approvedAt: 'x', nodes: [] }];
    const { tags } = setup(stored);
    await tags.restore();
    expect(tags.grantFor(vm)?.scopes).toEqual(['read']);
  });
});
