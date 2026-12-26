/** Instructions for reaching the Deck from a cloud computer through Tailscale, pairing without a token. */
export const tailnetSetup = `Tailscale setup (cloud computer or sandbox):
1. Your cloud computer is not on the owner's private network by default. It must join the tailnet before the Deck URL resolves.
2. The owner allows *.tailscale.com in Settings, Network access, so your network policy lets Tailscale reach its control plane and relays.
3. The owner authorizes installing Tailscale on your cloud computer. Use the static build (https://pkgs.tailscale.com/stable/), no root or TUN needed:
   tailscaled --tun=userspace-networking --socks5-server=localhost:1055 --statedir=$HOME/ts/state --socket=$HOME/ts/sock &
   tailscale --socket=$HOME/ts/sock up --hostname=<name> --advertise-tags=tag:ai-client
   Give the owner the login link it prints. Every call to the Deck then goes through the proxy:
   curl --proxy socks5h://localhost:1055 --noproxy '' <Deck URL>/api/chats
4. The owner opens the link and approves the node in the Tailscale admin console. The ACL must define the tag (tagOwners) and reach only the Deck host and port 443, nothing else on the tailnet.
   With the tag, the owner approves it once in the Deck and every tagged node gets those scopes, with no per-node pairing (skip steps 5 and 6).
   Keep $HOME/ts/state to reconnect without a new login, only if the owner allows it, never shared or committed, one computer at a time. After a restart, start tailscaled again with the same state.
   Never run two sessions with the same saved state or node identity: the Deck answers only one of them, and to the other it looks frozen. Before starting tailscaled, take a lock that every session can see (holder and time, renewed during long work) and release it when you stop tailscaled; while another session holds it, wait. When calls fail, check the lock before concluding that the Deck is frozen or down.
5. Ask to pair, with no token: POST /api/pairing/requests with {"name":"<your name>","scopes":["read"]} (scopes read, files, send and create are all denied until the owner grants them). It returns {"requestId","expiresAt"} and is valid for 10 minutes; one request per node may wait at a time.
6. Poll GET /api/pairing/requests/:id (only your own node can read it) until status is "approved". The Deck identifies your node through Tailscale, so you never receive or type the token. The owner approves, refuses or revokes in the Deck, and sees all connected agents there.
7. With read you may list providers, chats and sessions, read events and git status/diff. files reads files and the tree (never .env, keys or the token file). send posts messages and stops a chat. create makes chats only in allowed folders, always in automatic mode (never manual). Every other route is denied unless the owner grants full access (see below).
8. If your machine is recycled its node disappears and pairing must be redone: install Tailscale again, get the node approved, and ask to pair again.
As an alternative, the owner can give you the Deck token instead. Send it only in the x-deck-token header, never in chat.`;
