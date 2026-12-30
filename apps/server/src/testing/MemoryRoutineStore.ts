import type { Routine } from '@deck/shared';
import type { RoutineStore } from '../domain/routine/RoutineStore.js';

export class MemoryRoutineStore implements RoutineStore {
  private readonly routines = new Map<string, Routine>();
  private zone: string | null = null;

  list(): Routine[] {
    return [...this.routines.values()];
  }

  save(routine: Routine): Promise<void> {
    this.routines.set(routine.id, routine);
    return Promise.resolve();
  }

  remove(id: string): Promise<void> {
    this.routines.delete(id);
    return Promise.resolve();
  }

  ownerTimeZone(): string | null {
    return this.zone;
  }

  saveOwnerTimeZone(zone: string): Promise<void> {
    this.zone = zone;
    return Promise.resolve();
  }
}
