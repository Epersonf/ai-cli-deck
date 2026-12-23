import type { TagGrant } from '../../domain/agents/TagGrant.js';
import type { TagGrantStore } from '../../domain/agents/TagGrantStore.js';
import { JsonListFile } from './JsonListFile.js';

/** Approved tags in one file readable only by the server's user, outside every workspace. */
export class JsonTagGrantStore extends JsonListFile<TagGrant> implements TagGrantStore {}
