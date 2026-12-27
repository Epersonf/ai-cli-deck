import type { SeenClient } from '@deck/shared';
import type { SeenClientStore } from '../../domain/agents/SeenClientStore.js';
import { JsonListFile } from './JsonListFile.js';

/** Clients seen, in one file readable only by the server's user. */
export class JsonSeenClientStore extends JsonListFile<SeenClient> implements SeenClientStore {}
