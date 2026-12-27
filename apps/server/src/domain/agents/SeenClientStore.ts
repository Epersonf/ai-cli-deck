import type { SeenClient } from '@deck/shared';

/** Where the clients seen live between restarts. */
export interface SeenClientStore {
  load(): Promise<SeenClient[]>;
  save(clients: SeenClient[]): Promise<void>;
}
