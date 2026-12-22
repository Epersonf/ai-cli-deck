import type { api } from '../../shared/api/endpoints';

type Status = Awaited<ReturnType<typeof api.resourcesStatus>>;
type Audit = Awaited<ReturnType<typeof api.resourceAudit>>['entries'];

/** Last values received, so reopening the screen paints at once while fresh data is fetched. */
export const resourceCache: { status: Status | null; audit: Audit | null } = { status: null, audit: null };
