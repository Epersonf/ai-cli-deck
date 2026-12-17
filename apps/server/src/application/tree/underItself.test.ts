import { describe, expect, it } from 'vitest';
import { sessionOf } from '../orchestration/fakeSessions';
import { underItself } from './underItself';

const chats = [
  sessionOf('a'),
  sessionOf('b', { treeParentId: 'a' }),
  sessionOf('c', { treeParentId: 'b' }),
  sessionOf('d'),
];

describe('underItself', () => {
  it('is true for the chat itself', () => expect(underItself(chats, 'a', 'a')).toBe(true));
  it('is true under a child', () => expect(underItself(chats, 'a', 'b')).toBe(true));
  it('is true under a deep descendant', () => expect(underItself(chats, 'a', 'c')).toBe(true));
  it('is false for an unrelated chat', () => expect(underItself(chats, 'a', 'd')).toBe(false));
  it('is false when going up', () => expect(underItself(chats, 'c', 'a')).toBe(false));
  it('stops on a cycle already saved', () => {
    const bad = [sessionOf('x', { treeParentId: 'y' }), sessionOf('y', { treeParentId: 'x' })];
    expect(underItself(bad, 'z', 'x')).toBe(false);
  });
});
