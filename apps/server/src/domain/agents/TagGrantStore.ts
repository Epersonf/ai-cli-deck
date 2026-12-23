import type { TagGrant } from './TagGrant.js';

/** Where approved tags live between restarts. */
export interface TagGrantStore {
  load(): Promise<TagGrant[]>;
  save(grants: TagGrant[]): Promise<void>;
}
