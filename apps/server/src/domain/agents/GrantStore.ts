import type { AgentGrant } from './AgentGrant.js';

/** Where approved agents live between restarts. */
export interface GrantStore {
  load(): Promise<AgentGrant[]>;
  save(grants: AgentGrant[]): Promise<void>;
}
