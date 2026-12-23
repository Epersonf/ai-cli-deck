/** Instructions for reaching the Deck from a cloud computer through Tailscale, pairing without a token. */
export const tailnetSetup = `Tailscale setup (cloud computer or sandbox):
1. Your cloud computer is not on the owner's private network by default. It must join the tailnet before the Deck URL resolves.
2. The owner allows *.tailscale.com in Settings, Network access, so your network policy lets Tailscale reach its control plane and relays.
3. The owner authorizes installing Tailscale on your cloud computer. Install it and start it; give the owner the login link it prints.
4. The owner opens the link and approves the node in the Tailscale admin console. The ACL must reach only the Deck host and port, nothing else on the tailnet.
5. Ask to pair, with no token: POST /api/pairing/requests with {"name":"<your name>","scopes":["read"]} (scopes read, files, send and create are all denied until the owner grants them). It returns {"requestId","expiresAt"} and is valid for 10 minutes; one request per node may wait at a time.
6. Poll GET /api/pairing/requests/:id (only your own node can read it) until status is "approved". The Deck identifies your node through Tailscale, so you never receive or type the token. The owner approves, refuses or revokes in the Deck, and sees all connected agents there.
7. With read you may list providers, chats and sessions, read events and git status/diff. files reads files and the tree (never .env, keys or the token file). send posts messages and stops a chat that asks for approval. create makes chats only in allowed folders, always in a mode that asks for approval. Every other route is denied; approvals, performance limits and pairing belong to the owner.
8. If your machine is recycled its node disappears and pairing must be redone: install Tailscale again, get the node approved, and ask to pair again.
As an alternative, the owner can give you the Deck token instead. Send it only in the x-deck-token header, never in chat.`;
