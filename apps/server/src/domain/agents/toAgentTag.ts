import { isAgentTag } from './isAgentTag.js';

/** The tag the owner meant, with the `tag:` prefix added when it was left out; null when it is not a tag. */
export function toAgentTag(raw: string): string | null {
  const text = raw.trim();
  const tag = text.startsWith('tag:') ? text : `tag:${text}`;
  return isAgentTag(tag) ? tag : null;
}
