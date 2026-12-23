import { scopeOfRoute } from '../../domain/agents/scopeOfRoute.js';

/** The requests an external AI client (holding the deck token) may make; everything else is refused. */
export const aiClientScope = (method: string, url: string): boolean => scopeOfRoute(method, url) !== null;
