import { appendFileSync, writeFileSync } from 'node:fs';
import { appendFile, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CrashEntry } from './CrashEntry.js';
import { exitCause } from './exitCause.js';
import { pruneLog } from './pruneLog.js';

type Sample = Pick<CrashEntry, 'memory' | 'temperatureC' | 'workingChats' | 'recentEvents'>;
interface RunState extends Sample { startedAt: string; lastSeen: string; ended: boolean; unreadable?: boolean }
const NOTE_LIMIT = 30;
const PRUNE_EVERY_MS = 3600_000;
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
  private readonly notes: string[] = [];
  private prunedAt = 0;

  constructor(private readonly d: CrashJournalDeps) {
    this.stateFile = join(d.dir, 'run-state.json');
    this.logFile = join(d.dir, 'crash-log.jsonl');
  }

  private now(): Date { return this.d.now?.() ?? new Date(); }

  /** Records the previous run's end (if it never ended cleanly), then starts the heartbeat. */
  async begin(heartbeatMs = 5000): Promise<void> {
    await mkdir(this.d.dir, { recursive: true });
    await this.prune();
    const previous = await this.readState();
    if (previous && !previous.ended) await this.recordCrash(previous);
    this.startedAt = this.now().toISOString();
    await this.beat();
    this.timer = setInterval(() => void this.beat(), heartbeatMs);
    this.timer.unref();
  }

  /** The last heartbeat; a file cut off by the kill is treated as an unclean end with nothing known about it. */
  private async readState(): Promise<RunState | null> {
    const text = await readFile(this.stateFile, 'utf8').catch(() => null);
    if (text === null) return null;
    try { return JSON.parse(text) as RunState; } catch {
      const lastSeen = (await stat(this.stateFile)).mtime.toISOString();
      return { memory: null, temperatureC: null, workingChats: [], recentEvents: [], startedAt: '', lastSeen, ended: false, unreadable: true };
    }
  }

  private async prune(): Promise<void> {
    this.prunedAt = this.now().getTime();
    const text = await readFile(this.logFile, 'utf8').catch(() => null);
    if (text === null) return;
    const kept = pruneLog(text, this.now());
    if (kept !== text) await writeFile(this.logFile, kept);
  }

  private async recordCrash(previous: RunState): Promise<void> {
    const found = (await this.d.supervisorEvents().catch(() => [] as SupervisorEvent[]))
      .filter((event) => (event.component === 'server' || event.component === 'app') && Date.parse(event.at) >= Date.parse(previous.lastSeen) && /\bexited\b.*\brc=\d+/.test(event.cause)).at(-1);
    const { exitCode, signal } = found ? exitCause(found.cause) : { exitCode: null, signal: null };
    const lost = previous.unreadable ? ' (the heartbeat file was unreadable, cut off by the kill)' : '';
    const cause = (found
      ? `Server process ended without a clean shutdown (${found.component}): ${found.cause}`
      : 'Server process ended without a clean shutdown (no exit code reported by the supervisor).') + lost;
    await this.append({
      at: this.now().toISOString(), kind: 'crash', cause, exitCode, signal,
      uptimeSeconds: previous.startedAt ? Math.round((Date.parse(previous.lastSeen) - Date.parse(previous.startedAt)) / 1000) : null,
      memory: previous.memory, temperatureC: previous.temperatureC, workingChats: previous.workingChats, recentEvents: previous.recentEvents,
    });
  }

  private async append(entry: CrashEntry): Promise<void> {
    this.last = entry;
    await appendFile(this.logFile, `${JSON.stringify(entry)}\n`);
  }

  /** Adds a line to the recent events kept with every heartbeat, so it survives into the next crash entry. */
  note(line: string): void {
    this.notes.push(line);
    if (this.notes.length > NOTE_LIMIT) this.notes.shift();
  }

  private sample(): Sample {
    const sample = this.d.sample();
    if (!this.notes.length) return sample;
    return { ...sample, recentEvents: [...sample.recentEvents, ...this.notes].sort().slice(-NOTE_LIMIT) };
  }

  private async beat(): Promise<void> {
    if (this.now().getTime() - this.prunedAt >= PRUNE_EVERY_MS) await this.prune();
    const state: RunState = { ...this.sample(), startedAt: this.startedAt, lastSeen: this.now().toISOString(), ended: false };
    const temporary = `${this.stateFile}.tmp`;
    await writeFile(temporary, JSON.stringify(state)).then(() => rename(temporary, this.stateFile)).catch(() => undefined);
  }

  /** Synchronous so it still completes while the process is going down. */
  recordEnd(kind: 'crash' | 'shutdown' | 'exit', cause: string, exitCode: number | null, signal: string | null): void {
    if (this.timer) clearInterval(this.timer);
    const sample = this.sample();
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
