import { createHash, timingSafeEqual } from 'node:crypto';
import { isLoopbackAddress } from '../http/guards.js';

/** Accepts localhost requests with a dedicated SHA-256 bearer token. */
export function aiClientAuthorized(
  authorization: string | undefined,
  expectedHash: string | undefined,
  address: string,
): boolean {
  if (!isLoopbackAddress(address)) return false;
  if (!expectedHash || !/^[a-f0-9]{64}$/i.test(expectedHash)) return false;
  const token = authorization?.match(/^Bearer ([A-Za-z0-9_-]{32,256})$/)?.[1];
  if (!token) return false;
  const actual = createHash('sha256').update(token).digest();
  const expected = Buffer.from(expectedHash, 'hex');
  return timingSafeEqual(actual, expected);
}

