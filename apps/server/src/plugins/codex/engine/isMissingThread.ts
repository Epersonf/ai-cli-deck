import { CodexAppServerError } from './codexAppServerProcess.js';

const MISSING = /thread.*not found|not found.*thread/i;

/** True when the app-server says the saved thread it was asked to open does not exist (any more). */
export function isMissingThread(error: unknown): boolean {
  if (!(error instanceof CodexAppServerError)) return false;
  return MISSING.test(`${error.message} ${JSON.stringify(error.data ?? '')}`);
}
