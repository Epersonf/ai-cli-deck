import { RoutineSchema, type Routine } from '@deck/shared';
import type { RoutineStore } from '../../domain/routine/RoutineStore.js';
import { SqlFile } from './SqlFile.js';

const SCHEMA = `CREATE TABLE IF NOT EXISTS routines (id TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS routine_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);`;

/** Routines and the owner's reported time zone in SQLite. */
export class SqliteRoutineStore implements RoutineStore {
  private constructor(
    private readonly file: SqlFile,
    private readonly cache: Map<string, Routine>,
  ) {}

  static async open(path: string): Promise<SqliteRoutineStore> {
    const file = await SqlFile.open(path, SCHEMA);
    const routines = file.rows('SELECT value FROM routines').map(({ value }) =>
      RoutineSchema.parse(JSON.parse(String(value))),
    );
    return new SqliteRoutineStore(file, new Map(routines.map((routine) => [routine.id, routine])));
  }

  list(): Routine[] {
    return [...this.cache.values()];
  }

  save(routine: Routine): Promise<void> {
    const checked = RoutineSchema.parse(routine);
    this.file.run('INSERT OR REPLACE INTO routines (id, value) VALUES (?, ?)', [checked.id, JSON.stringify(checked)]);
    this.cache.set(checked.id, checked);
    return this.file.save();
  }

  remove(id: string): Promise<void> {
    this.file.run('DELETE FROM routines WHERE id = ?', [id]);
    this.cache.delete(id);
    return this.file.save();
  }

  ownerTimeZone(): string | null {
    const row = this.file.rows('SELECT value FROM routine_settings WHERE key = ?', ['ownerTimeZone'])[0];
    return typeof row?.['value'] === 'string' ? row['value'] : null;
  }

  saveOwnerTimeZone(zone: string): Promise<void> {
    this.file.run('INSERT OR REPLACE INTO routine_settings (key, value) VALUES (?, ?)', ['ownerTimeZone', zone]);
    return this.file.save();
  }
}
