const SIGNALS: Readonly<Record<number, string>> = { 1: 'SIGHUP', 2: 'SIGINT', 6: 'SIGABRT', 9: 'SIGKILL', 11: 'SIGSEGV', 15: 'SIGTERM' };

/** Exit code and signal behind a supervisor line such as `server exited rc=137 uptime=52s` (128 + n means signal n). */
export function exitCause(line: string): { exitCode: number | null; signal: string | null } {
  const code = /rc=(\d+)/.exec(line)?.[1];
  if (code === undefined) return { exitCode: null, signal: null };
  const exitCode = Number(code);
  return { exitCode, signal: exitCode > 128 ? (SIGNALS[exitCode - 128] ?? `signal ${exitCode - 128}`) : null };
}
