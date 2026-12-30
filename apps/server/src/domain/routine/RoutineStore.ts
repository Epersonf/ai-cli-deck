import type { Routine } from '@deck/shared';

export interface RoutineStore {
  list(): Routine[];
  save(routine: Routine): Promise<void>;
  remove(id: string): Promise<void>;
  /** The time zone the owner's app last reported; the server's own clock may be another. */
  ownerTimeZone(): string | null;
  saveOwnerTimeZone(zone: string): Promise<void>;
}
