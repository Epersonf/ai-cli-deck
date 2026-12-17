import http from 'node:http';
import https from 'node:https';
import { pinnedLookup } from './pinnedLookup.js';

export interface PinnedPost {
  url: URL;
  /** The checked IPs to connect to; empty connects normally (local destinations allowed). */
  addresses: string[];
  headers: Record<string, string>;
  body: string;
  timeoutMs: number;
}

/** Sends the request and answers with the status. Never follows a redirect. */
export type Post = (request: PinnedPost) => Promise<number>;

/**
 * Connects to the checked IP while the URL keeps the original name, so the Host header and the TLS name
 * stay right and a DNS answer that changes between the check and the send cannot redirect the call.
 */
export const postPinned: Post = ({ url, addresses, headers, body, timeoutMs }) =>
  new Promise((resolve, reject) => {
    const open = url.protocol === 'https:' ? https.request : http.request;
    const request = open(url, {
      method: 'POST',
      headers: { ...headers, 'content-length': String(Buffer.byteLength(body)) },
      ...(addresses.length > 0 ? { lookup: pinnedLookup(addresses) } : {}),
    });
    const timer = setTimeout(() => {
      const error = new Error('Timed out');
      error.name = 'TimeoutError';
      request.destroy(error);
    }, timeoutMs);
    request.on('response', (response) => {
      response.resume();
      clearTimeout(timer);
      resolve(response.statusCode ?? 0);
    });
    request.on('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
    request.end(body);
  });
