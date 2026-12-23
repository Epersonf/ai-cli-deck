/** Instructions for reaching the Deck from a cloud VM through Tailscale. */
export const tailnetSetup = `Tailscale setup (cloud VM or sandbox):
1. A cloud VM is not on your private network by default. It must join the tailnet before the Deck URL resolves.
2. Allow outbound access to *.tailscale.com (control plane, DERP relays and login) in the VM's network policy.
3. Install Tailscale on the VM and start it with a tailnet login or auth key.
4. Approve the node in the Tailscale admin console if device approval is on.
5. Restrict the ACL so the VM can reach only the Deck host and port, nothing else on the tailnet.
6. Pair without a token: POST /api/pair with {"name":"<your name>"} returns {"id"}. Ask the person for the code now shown on the Deck screen, then POST /api/pair/:id/confirm with {"code":"..."} to receive {"token"}. A wrong code ends the request and makes the next one wait longer. Send that token only in the x-deck-token header on every other request.
7. If the VM is recycled, its node disappears; repeat the install and approval steps, and remove stale nodes in the admin console.`;
