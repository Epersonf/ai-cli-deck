# AI client and client integration

The Deck exposes a narrow, audited REST API for chat clients such as AI client and Claude Duet. Each caller can choose any short `author` display name when sending a message. That name appears in the chat as the message author; it does not grant identity or permissions.

## Network setup

Keep the Deck bound to `127.0.0.1`. Publish only the required API paths through Tailscale Serve, which provides HTTPS on the device's full MagicDNS name. Do not use Tailscale Funnel, a tailnet IP URL, or a public reverse proxy.

Add only the device's full MagicDNS hostname to `allowedHosts` in `~/.config/ai-cli-deck/config.json`, for example `"allowedHosts": ["phone.example-tailnet.ts.net"]`. Restart the Deck after changing the config. This permits that exact Host header while the server remains on loopback.

Configure the applicable routes with Tailscale Serve path mounts to the Deck's local port. Publish `/api/chats`, `/api/sessions`, `/api/files`, `/api/providers`, `/api/approvals`, and `/api/external/exec`. Keep integration-token management available only to the normal Deck login. Do not publish the Deck on `0.0.0.0` for this integration.

## Token setup

Open Settings, then Integrations. Enter the full `https://<device>.<tailnet>.ts.net` URL. Select **Create or rotate token**. Copy the displayed token directly into the client's credential vault, then use **Copy AI client setup prompt** or **Copy Claude Duet setup prompt**. The prompt contains the base URL and API instructions, never the token.

The prompt uses the current Deck access token in `x-deck-token`. On the exact allowlisted MagicDNS hostname, requests with that token are restricted to the documented chat, workspace, approval, and terminal execution routes below. Local Deck use stays unchanged. A separate integration token is optional; the Deck stores only its SHA-256 digest, sends it as `Authorization: Bearer <token>`, and revokes it immediately when rotated or deleted.

## API operations

- `GET /api/providers`, `GET /api/chats`, and `GET /api/sessions`: discover profiles, agents, and chats.
- `POST /api/chats`: create a chat with agent, profile, model, and working directory.
- `GET /api/chats/:id` and `GET /api/chats/:id/events?after=N`: read history and poll execution state.
- `POST /api/chats/:id/messages`: submit a prompt with `{ "text": "...", "author": "any display name" }`.
- `GET /api/files?sessionId=:id&path=...` and `GET /api/chats/:id/tree`: read files within that chat's workspace.
- `GET /api/chats/:id/git` and `GET /api/chats/:id/git/diff?path=...`: inspect Git status and diffs.
- `GET /api/approvals`, `POST /api/approvals/:id/decision`, and `POST /api/chats/:id/permissions/:permissionId/decision`: inspect and answer existing Deck approval requests.
- `GET /api/providers/:profile/models`: models, reasoning efforts, permission modes and auto-compaction support the profile offers, for the client's picker. Returns `{ profile, agent, defaultModel, models: [{ id, label, description }], efforts, modes, autoCompact }`. Model lists are discovered at run time and may be empty; any model id is still accepted.
- `GET /api/chats/:id/config` and `PATCH /api/chats/:id/config`: read or change a chat's agent parameters. Body fields, all optional: `model` (string or `null` for the default), `mode`, `effort` (`low|medium|high|xhigh|max` or `null`), `autoCompact` (`"off"`, a context-token threshold from 10000 to 10000000, or `null` for the agent default). Omitted fields stay unchanged; unknown fields or invalid values return 400. The response is the full chat config.
- Per message: `POST /api/chats/:id/messages` also accepts `"config": { ...same fields }`. It is applied immediately before the message is sent and stays on the chat until changed again (send the previous values to go back).
- `PATCH /api/chats/:id/archive` and `DELETE /api/chats/:id`: archive, restore, or delete a chat when the person requests it.

The API also exposes direct terminal execution to the authenticated client. This endpoint runs commands without per-command approval and grants the caller the same access as a local terminal. Keep the MagicDNS host allowlist and token private.

`POST /api/external/exec` requires the current Deck access token in the `x-deck-token` header. It accepts JSON `{ "command": "...", "cwd": "/path", "timeoutSec": 120 }`. `command` is required; `cwd` is optional and defaults to the Deck default directory. `timeoutSec` is an integer from 1 through 280 and defaults to 120. The response contains `stdout`, `stderr`, `truncated`, `exitCode`, `durationMs`, `timedOut`, and `cwd`. Each output stream is capped at 200,000 characters; `truncated` reports discarded output. Timeout kills the command process tree and returns a null `exitCode`.

`GET /api/external/exec/audit` uses the same `x-deck-token` header and returns persistent audit entries with time, command, working directory, exit code, duration, and timeout state. The token is never stored in audit records. This endpoint runs arbitrary shell commands with the server process privileges and has no per-command approval. Treat its token as equivalent to local terminal access: keep it only in a trusted credential vault, restrict MagicDNS host allowlisting, and never expose either endpoint through a public proxy or Funnel. Chat approval decisions remain manual and unchanged.

Calls are rate limited and audited with route, chat ID, and result. Authorization headers and request bodies are not included in audit records. AI client initiates requests and can poll for completion; the Deck needs no callback URL.

## MCP tools

The same controls exist on the deck MCP server: `list_models` (optional `profile`), `get_chat_config` (`id`), `configure_chat` (`id` plus `model`, `mode`, `effort`, `autoCompact`), and `send_to_chat` with an optional `config` object applied before the message. Parameters and semantics match the REST API above.
