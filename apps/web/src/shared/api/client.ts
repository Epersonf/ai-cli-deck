import { TOKEN_HEADER } from '@deck/shared';
import { z } from 'zod';
import { API_BASE } from './base';
import { getToken } from './token';
import { notifyUnauthorized } from './unauthorized';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** The parsed JSON body of the error response (e.g. `triesLeft`, `wait`), or null. */
    readonly data: unknown = null,
  ) {
    super(message);
  }
}

async function errorBody(response: Response): Promise<{ message: string; data: unknown }> {
  try {
    const data: unknown = await response.json();
    const message = (data as { error?: unknown }).error;
    return { message: typeof message === 'string' ? message : response.statusText, data };
  } catch {
    return { message: response.statusText, data: null };
  }
}

async function failure(response: Response): Promise<ApiError> {
  const { message, data } = await errorBody(response);
  return new ApiError(response.status, message, data);
}

/** No call waits forever: a server that never answers becomes an error the screen can show. */
export const REQUEST_TIMEOUT_MS = 60_000;

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Sends a request to the deck this page shows and validates the response against `schema`. */
export const request = <T>(schema: z.ZodType<T>, method: Method, path: string, body?: unknown, options?: Pick<RequestInit, 'signal'>) =>
  send(schema, method, API_BASE + path, body, options);

/** The same, always to this deck (the one serving the page), even on a paired deck's app. */
export const requestHere = <T>(
  schema: z.ZodType<T>,
  method: Method,
  path: string,
  body?: unknown,
) => send(schema, method, path, body);

async function send<T>(
  schema: z.ZodType<T>,
  method: Method,
  path: string,
  body?: unknown,
  options?: Pick<RequestInit, 'signal'>,
): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token !== null) headers[TOKEN_HEADER] = token;
  if (body !== undefined) headers['content-type'] = 'application/json';
  const limit = new AbortController();
  const timer = window.setTimeout(() => limit.abort(new DOMException('Request timed out', 'TimeoutError')), REQUEST_TIMEOUT_MS);
  const init: RequestInit = { method, headers, signal: options?.signal ?? limit.signal };
  if (body !== undefined) init.body = JSON.stringify(body);
  try {
    return await receive(schema, path, await fetch(path, init));
  } finally {
    window.clearTimeout(timer);
  }
}

async function receive<T>(schema: z.ZodType<T>, path: string, response: Response): Promise<T> {
  if (!response.ok) {
    const error = await failure(response);
    // A wrong one-time code also answers 401 (with `triesLeft`), but that is not a lost session.
    const wrongCode = typeof (error.data as { triesLeft?: unknown } | null)?.triesLeft === 'number';
    if (response.status === 401 && !path.endsWith('/api/login') && !wrongCode) notifyUnauthorized();
    throw error;
  }
  if (response.status === 204) return schema.parse(undefined);
  return schema.parse(await response.json());
}

/** A link to `path` on the deck this page shows, with the token (for `<img>`, `<video>`, downloads). */
export function withToken(path: string): string {
  const token = getToken();
  const url = API_BASE + path;
  if (token === null) return url;
  return `${url}${url.includes('?') ? '&' : '?'}token=${encodeURIComponent(token)}`;
}

const UploadedSchema = z.object({ path: z.string() });

/** MIME type to a short file extension for pasted images. */
export function extensionOf(mime: string): string {
  const sub = mime.split('/')[1]?.split('+')[0]?.toLowerCase() ?? '';
  return /^[a-z0-9]{1,5}$/.test(sub) ? (sub === 'jpeg' ? 'jpg' : sub) : 'png';
}

/** POSTs a file/blob as the raw body (streamed by the server) and returns where it was saved. */
export async function sendRaw(path: string, body: Blob): Promise<{ path: string }> {
  const headers: Record<string, string> = { 'content-type': 'application/octet-stream' };
  const token = getToken();
  if (token !== null) headers[TOKEN_HEADER] = token;
  const response = await fetch(API_BASE + path, { method: 'POST', headers, body });
  if (response.status === 401) notifyUnauthorized();
  if (!response.ok) throw await failure(response);
  return UploadedSchema.parse(await response.json());
}
