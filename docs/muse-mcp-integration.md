# Muse and client integration

The Deck exposes a narrow, audited REST API for chat clients such as Muse and Claude Duet. Each caller can choose any short `author` display name when sending a message. That name appears in the chat as the message author; it does not grant identity or permissions.

## Network setup

Keep the Deck bound to `127.0.0.1`. Publish only the required API paths through Tailscale Serve, which provides HTTPS on the device's full MagicDNS name. Do not use Tailscale Funnel, a tailnet IP URL, or a public reverse proxy.

Add only the device's full MagicDNS hostname to `allowedHosts` in `~/.config/ai-cli-deck/config.json`, for example `"allowedHosts": ["phone.example-tailnet.ts.net"]`. Restart the Deck after changing the config. This permits that exact Host header while the server remains on loopback.

Configure the applicable routes with Tailscale Serve path mounts to the Deck's local port. Publish `/api/chats`, `/api/sessions`, `/api/files`, `/api/providers`, and `/api/approvals`. Keep the integration-token management route available only to the normal Deck login. Do not publish the Deck on `0.0.0.0` for this integration.

## Token setup

Open Settings, then Integrations. Enter the full `https://<device>.<tailnet>.ts.net` URL. Select **Create or rotate token**. Copy the displayed token directly into the client's credential vault, then use **Copy Muse setup prompt** or **Copy Claude Duet setup prompt**. The prompt contains the base URL and API instructions, never the token.

The prompt uses the current Deck access token in `x-deck-token`. On the exact allowlisted MagicDNS hostname, requests with that token are restricted to the chat, file-read, Git-read, and approval API routes below. Local Deck use stays unchanged. A separate integration token is optional; the Deck stores only its SHA-256 digest, sends it as `Authorization: Bearer <token>`, and revokes it immediately when rotated or deleted.

## API operations

- `GET /api/providers`, `GET /api/chats`, and `GET /api/sessions`: discover profiles, agents, and chats.
- `POST /api/chats`: create a chat with agent, profile, model, and working directory.
- `GET /api/chats/:id` and `GET /api/chats/:id/events?after=N`: read history and poll execution state.
- `POST /api/chats/:id/messages`: submit a prompt with `{ "text": "...", "author": "any display name" }`.
- `GET /api/files?sessionId=:id&path=...` and `GET /api/chats/:id/tree`: read files within that chat's workspace.
- `GET /api/chats/:id/git` and `GET /api/chats/:id/git/diff?path=...`: inspect Git status and diffs.
- `GET /api/approvals`, `POST /api/approvals/:id/decision`, and `POST /api/chats/:id/permissions/:permissionId/decision`: inspect and answer existing Deck approval requests.
- `PATCH /api/chats/:id/archive` and `DELETE /api/chats/:id`: archive, restore, or delete a chat when the person requests it.

The token has no generic shell, task execution, file-write, commit, or push endpoint. Chat agents still use the Deck's normal approval flow. This integration leaves approval decisions manual; a client may submit a decision only after the person authorizes that approval.

Calls are rate limited and audited with route, chat ID, and result. Authorization headers and request bodies are not included in audit records. Muse initiates requests and can poll for completion; the Deck needs no callback URL.
