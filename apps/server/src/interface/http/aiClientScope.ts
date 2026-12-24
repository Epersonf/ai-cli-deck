import { scopeOfRoute } from '../../domain/agents/scopeOfRoute.js';

/** The requests an external AI client (holding the deck token) may make; everything else is refused. */
export const aiClientScope = (method: string, url: string, route: string | undefined): boolean =>
  !url.split('?')[0]?.split('/').includes('..') && route !== undefined && route !== '*' &&
  (scopeOfRoute(method, url) !== null || route.startsWith('/api/') || route.startsWith('/ws/'));
