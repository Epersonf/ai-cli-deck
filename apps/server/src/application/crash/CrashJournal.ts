import { appendFileSync, writeFileSync } from 'node:fs';
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CrashEntry } from './CrashEntry.js';
import { exitCause } from './exitCause.js';
import { pruneLog } from './pruneLog.js';

type Sample = Pick<CrashEntry, 'memory' | 'temperatureC' | 'workingChats' | 'recentEvents'>;
interface RunState extends Sample { startedAt: string; lastSeen: string; ended: boolean }
interface SupervisorEvent { at: string; component: string; cause: string }

export interface CrashJournalDeps {
  dir: string;
  sample(): Sample;
  supervisorEvents(): Promise<SupervisorEvent[]>;
  now?(): Date;
}

/**
 * Persistent record of server restarts. A heartbeat keeps the last known memory, temperature and working
 * chats on disk; the next start turns a heartbeat that never ended cleanly into a crash entry, with the
 * exit code and signal the Android supervisor saw. Signals and uncaught errors are recorded on the spot.
 */
export class CrashJournal {
  private readonly stateFile: string;
  private readonly logFile: string;
  private startedAt = '';
  private timer: NodeJS.Timeout | null = null;
  private last: CrashEntry | null = null;

  constructor(private readonly d: CrashJournalDeps) {
    this.stateFile = join(d.dir, 'run-state.json');
    this.logFile = join(d.dir, 'crash-log.jsonl');
  }

  private now(): Date { return this.d.now?.() ?? new Date(); }

  /** Records the previous run's end (if it never ended cleanly), then starts the heartbeat. */
  async begin(heartbeatMs = 5000): Promise<void> {
    await mkdir(this.d.dir, { recursive: true });
    await this.prune();
    const previous = await readFile(this.stateFile, 'utf8').then((text) => JSON.parse(text) as RunState).catch(() => null);
    if (previous && !previous.ended) await this.recordCrash(previous);
    this.startedAt = this.now().toISOString();
    await this.beat();
    this.timer = setInterval(() => void this.beat(), heartbeatMs);
    this.timer.unref();
  }

  private async prune(): Promise<void> {
    const text = await readFile(this.logFile, 'utf8').catch(() => null);
    if (text === null) return;
    const kept = pruneLog(text, this.now());
    if (kept !== text) await writeFile(this.logFile, kept);
  }

  private async recordCrash(previous: RunState): Promise<void> {
    const found = (await this.d.supervisorEvents().catch(() => [] as SupervisorEvent[]))
      .filter((event) => event.component === 'server' && Date.parse(event.at) >= Date.parse(previous.lastSeen) && /exited rc=/.test(event.cause)).at(-1);
    const { exitCode, signal } = found ? exitCause(found.cause) : { exitCode: null, signal: null };
    const cause = found
      ? `Server process ended without a clean shutdown: ${found.cause}`
      : 'Server process ended without a clean shutdown (no exit code reported by the supervisor).';
    await this.append({
      at: this.now().toISOString(), kind: 'crash', cause, exitCode, signal,
      uptimeSeconds: Math.round((Date.parse(previous.lastSeen) - Date.parse(previous.startedAt)) / 1000),
      memory: previous.memory, temperatureC: previous.temperatureC, workingChats: previous.workingChats, recentEvents: previous.recentEvents,
    });
  }

  private async append(entry: CrashEntry): Promise<void> {
    this.last = entry;
    await appendFile(this.logFile, `${JSON.stringify(entry)}\n`);
  }

  private async beat(): Promise<void> {
    const state: RunState = { ...this.d.sample(), startedAt: this.startedAt, lastSeen: this.now().toISOString(), ended: false };
    await writeFile(this.stateFile, JSON.stringify(state)).catch(() => undefined);
  }

  /** Synchronous so it still completes while the process is going down. */
  recordEnd(kind: 'crash' | 'shutdown' | 'exit', cause: string, exitCode: number | null, signal: string | null): void {
    if (this.timer) clearInterval(this.timer);
    const sample = this.d.sample();
    const entry: CrashEntry = {
      at: this.now().toISOString(), kind, cause: cause.slice(0, 2000), exitCode, signal,
      uptimeSeconds: this.startedAt ? Math.round((this.now().getTime() - Date.parse(this.startedAt)) / 1000) : null, ...sample,
    };
    this.last = entry;
    try {
      appendFileSync(this.logFile, `${JSON.stringify(entry)}\n`);
      writeFileSync(this.stateFile, JSON.stringify({ ...sample, startedAt: this.startedAt, lastSeen: entry.at, ended: true }));
    } catch { /* Disk trouble must not hide the original failure. */ }
  }

  /** Newest entries first. */
  async list(limit = 50): Promise<CrashEntry[]> {
    const text = await readFile(this.logFile, 'utf8').catch(() => '');
    const entries: CrashEntry[] = [];
    for (const line of text.split('\n')) {
      try { if (line) entries.push(JSON.parse(line) as CrashEntry); } catch { /* A partial last line is ignored. */ }
    }
    return entries.reverse().slice(0, limit);
  }

  /** The reason for the latest restart of this deck, if any was recorded. */
  async lastRestart(): Promise<CrashEntry | null> {
    return this.last ?? (await this.list(1))[0] ?? null;
  }

  stop(): void { if (this.timer) clearInterval(this.timer); }
}
