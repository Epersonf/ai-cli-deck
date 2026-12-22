import type { CrashJournal } from './CrashJournal.js';

/** Writes the cause to the journal before the process goes down, for errors and for stop signals. */
export function installCrashHandlers(journal: CrashJournal, target: NodeJS.Process = process): void {
  const fatal = (cause: string) => (error: unknown): void => {
    journal.recordEnd('crash', `${cause}: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`, 1, null);
    target.exit(1);
  };
  target.on('uncaughtException', fatal('Uncaught exception'));
  target.on('unhandledRejection', fatal('Unhandled promise rejection'));
  for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP'] as const) {
    target.on(signal, () => {
      journal.recordEnd('shutdown', `Received ${signal}`, null, signal);
      target.exit(0);
    });
  }
}
