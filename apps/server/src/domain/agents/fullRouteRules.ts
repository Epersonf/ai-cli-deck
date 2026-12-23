const ID = '[A-Za-z0-9._-]+';

/**
 * The routes beyond the four plain scopes that the Deck token reaches: running commands on the phone, deciding
 * approvals, changing a chat's mode, secrets, the browser, resources, deleting chats. A paired agent reaches them
 * only with full access. Nothing that belongs to the owner alone (pairing, tags, settings, login) is listed.
 */
export const FULL_ROUTE_RULES: readonly RegExp[] = [
  /^GET \/api\/phone\/(?:audit|battery|device|memory|storage|sensors|network)$/,
  /^POST \/api\/phone\/(?:torch|install-apk|update-request)$/,
  new RegExp(`^GET /api/providers/${ID}/models$`),
  new RegExp(`^(?:GET|PATCH) /api/chats/${ID}/config$`),
  new RegExp(`^GET /api/(?:chats|sessions)/${ID}/(?:git/review|chat)$`),
  new RegExp(`^POST /api/chats/${ID}/permissions/${ID}/decision$`),
  new RegExp(`^DELETE /api/chats/${ID}$`),
  new RegExp(`^PATCH /api/chats/${ID}/archive$`),
  /^GET \/api\/approvals$/,
  new RegExp(`^POST /api/approvals/${ID}/decision$`),
  /^POST \/api\/external\/(?:exec|install-apk|browser|secret)$/,
  /^GET \/api\/external\/(?:exec\/audit|crashes|version)$/,
  /^(?:GET|PUT) \/api\/resources\/performance$/,
  /^GET \/api\/resources\/performance\/(?:audit|usage)$/,
  new RegExp(`^(?:GET|PUT) /api/chats/${ID}/resources$`),
];
