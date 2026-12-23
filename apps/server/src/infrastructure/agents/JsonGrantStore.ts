import type { AgentGrant } from '../../domain/agents/AgentGrant.js';
import type { GrantStore } from '../../domain/agents/GrantStore.js';
import { JsonListFile } from './JsonListFile.js';

/** Approved agents in one file readable only by the server's user, outside every workspace. */
export class JsonGrantStore extends JsonListFile<AgentGrant> implements GrantStore {}
