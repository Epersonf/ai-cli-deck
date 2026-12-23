/** One recorded server restart: why it happened and what the deck looked like just before. */
export interface CrashEntry {
  at: string;
  /** `crash` = uncaught error or killed without warning, `shutdown` = asked to stop (signal), `exit` = process ended on its own,
   * `update` = the restart came from installing a new release (the old process was stopped for it). */
  kind: 'crash' | 'shutdown' | 'exit' | 'update';
  cause: string;
  exitCode: number | null;
  signal: string | null;
  uptimeSeconds: number | null;
  memory: { rssMiB: number; freeMiB: number; totalMiB: number } | null;
  temperatureC: number | null;
  /** Processes alive at the last heartbeat; Android's limit on an app's child processes is 32. Missing in older entries. */
  processes?: number | null;
  workingChats: string[];
  recentEvents: string[];
}
