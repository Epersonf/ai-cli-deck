/** The requests an external AI client (holding the deck token) may make; everything else is refused. */
export function aiClientScope(method: string, url: string): boolean {
  const path = url.split('?')[0] ?? url;
  return (
    (method === 'GET' && ['/api/chats', '/api/chats/titles', '/api/sessions', '/api/providers', '/api/files'].includes(path)) ||
    (method === 'GET' && /^\/api\/phone\/(?:audit|battery|device|memory|storage|sensors|network)$/.test(path)) ||
    (method === 'POST' && (path === '/api/phone/torch' || path === '/api/phone/install-apk')) ||
    (method === 'POST' && path === '/api/phone/update-request') ||
    (method === 'POST' && path === '/api/chats') ||
    (method === 'GET' && /^\/api\/providers\/[A-Za-z0-9._-]+\/models$/.test(path)) ||
    (/^(?:GET|PATCH) \/api\/chats\/[A-Za-z0-9._-]+\/config$/.test(`${method} ${path}`)) ||
    (/^GET \/api\/(?:chats|sessions)\/[A-Za-z0-9._-]+(?:\/(?:events|tree|file|git|git\/review|git\/diff|chat))?$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/chats\/[A-Za-z0-9._-]+\/(?:messages|stop)$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/sessions\/[A-Za-z0-9._-]+\/interrupt$/.test(`${method} ${path}`)) ||
    (/^POST \/api\/chats\/[A-Za-z0-9._-]+\/permissions\/[A-Za-z0-9._-]+\/decision$/.test(`${method} ${path}`)) ||
    (/^DELETE \/api\/chats\/[A-Za-z0-9._-]+$/.test(`${method} ${path}`)) ||
    (/^PATCH \/api\/chats\/[A-Za-z0-9._-]+\/archive$/.test(`${method} ${path}`)) ||
    (method === 'GET' && path === '/api/approvals') ||
    (/^POST \/api\/approvals\/[A-Za-z0-9._-]+\/decision$/.test(`${method} ${path}`)) ||
    (method === 'POST' && path === '/api/external/exec') ||
    (method === 'POST' && path === '/api/external/install-apk') ||
    (method === 'POST' && path === '/api/external/browser') ||
    (method === 'POST' && path === '/api/external/secret') ||
    (method === 'GET' && path === '/api/external/exec/audit') ||
    (method === 'GET' && path === '/api/external/crashes') ||
    (method === 'GET' && path === '/api/external/version') ||
    ((method === 'GET' || method === 'PUT') && path === '/api/resources/performance') ||
    (method === 'GET' && (path === '/api/resources/performance/audit' || path === '/api/resources/performance/usage')) ||
    /^GET \/api\/chats\/[A-Za-z0-9._-]+\/resources$/.test(`${method} ${path}`) ||
    /^PUT \/api\/chats\/[A-Za-z0-9._-]+\/resources$/.test(`${method} ${path}`)
  );
}
