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
- `POST /api/chats/:id/stop` (also `POST /api/sessions/:id/interrupt`): interrupts the chat's running turn at the provider, like the Stop button. Chats do the same with the `stop_chat` MCP tool.
- `GET /api/resources/performance`, `PUT /api/resources/performance`, `GET /api/resources/performance/schedulers`: read CPU, memory, temperature, active work and the visible queue; set `maxConcurrentChats` (default 10, never lowered automatically; `effectiveConcurrentChats` and `limitReason` explain any temporary reduction) and `schedulingAlgorithm` (`round-robin` default, `fifo`, `fewest-active`). MCP: `resource_status`, `set_resource_limits`, `resource_schedulers`.
- `PATCH /api/chats/:id/archive` and `DELETE /api/chats/:id`: archive, restore, or delete a chat when the person requests it.

The API also exposes direct terminal execution to the authenticated client. This endpoint runs commands without per-command approval and grants the caller the same access as a local terminal. Keep the MagicDNS host allowlist and token private.

`POST /api/external/exec` requires the current Deck access token in the `x-deck-token` header. It accepts JSON `{ "command": "...", "cwd": "/path", "timeoutSec": 120 }`. `command` is required; `cwd` is optional and defaults to the Deck default directory. `timeoutSec` is an integer from 1 through 280 and defaults to 120. The response contains `stdout`, `stderr`, `truncated`, `exitCode`, `durationMs`, `timedOut`, and `cwd`. Each output stream is capped at 200,000 characters; `truncated` reports discarded output. Timeout kills the command process tree and returns a null `exitCode`.

`GET /api/external/exec/audit` uses the same `x-deck-token` header and returns persistent audit entries with time, command, working directory, exit code, duration, and timeout state. The token is never stored in audit records. This endpoint runs arbitrary shell commands with the server process privileges and has no per-command approval. Treat its token as equivalent to local terminal access: keep it only in a trusted credential vault, restrict MagicDNS host allowlisting, and never expose either endpoint through a public proxy or Funnel. Chat approval decisions remain manual and unchanged.

Calls are rate limited and audited with route, chat ID, and result. Authorization headers and request bodies are not included in audit records. AI client initiates requests and can poll for completion; the Deck needs no callback URL.

## MCP tools

The same controls exist on the deck MCP server: `list_models` (optional `profile`), `get_chat_config` (`id`), `configure_chat` (`id` plus `model`, `mode`, `effort`, `autoCompact`), and `send_to_chat` with an optional `config` object applied before the message. Parameters and semantics match the REST API above.

## Phone access for clients and chats

With phone access enabled in the Android app, clients use `GET /api/phone/{battery,device,memory,storage,sensors,network}` (battery includes the temperature), `POST /api/phone/torch` with `{ "on": true }` (the reply includes `confirmed`, true when Android itself reported the flash unit in that state), and `POST /api/phone/install-apk` with `{ "path": "/sdcard/Download/app.apk" }`. Chats use the same through `clideck phone memory|storage|sensors|network|torch --on true` and the MCP `phone` tool (`memory`, `storage`, `sensors`, `network`, `install_apk`, and `call` with `/torch`). With the Clock switch on, chats can set alarms and timers (`clideck phone call clock alarm --hour 7 --minute 30`, or `timer --minutes 10`). Android does not let apps list alarms or switch an existing one back on. The Android app audits every call (`GET /api/phone/audit`) and enforces its own permission switches.

`install-apk` accepts only a CLI Deck APK under `/sdcard` or `/root`. The phone first asks for confirmation in a notification, stages the file, starts Android's installer (which asks again on screen) and, if Android blocks the installer screen, leaves a notification that reopens it. Closing the installer and tapping **Download and install** again reopens it with the already verified APK. The app checks for a newer signed release when it opens and downloads it automatically; the install itself always needs the person's confirmation.

## Automatic rollback

Each new release keeps the previous deck source. If a freshly installed release exits within 30 seconds three times in a row, the app restores the previous source, marks the bad version as blocked until a newer one ships, and records the event. Android does not allow downgrading the APK itself, so the rollback restores the deck server code that the APK installs.

## Tailscale

The private link starts in the background when the Deck opens, as long as it was turned on before. A failed or slow status read keeps the last confirmed link and shows it as delayed instead of Failed. The Android service holds its wake and Wi-Fi locks while the link is on, so switching apps does not drop it. To use another Tailscale account call `POST /api/integrations/ai-client/switch-account` (or press **Switch Tailscale account** in Settings > Integrations): the node forgets the old account and returns a new login URL. The link URL changes with the account, so update the client's base URL afterwards.

## Server restart log

The server keeps a persistent crash journal (`<state>/crash/crash-log.jsonl`) and a heartbeat every 5 seconds with memory, temperature, the chats that were working and the latest events (ids only, never message text).

- A stop signal or an uncaught error is written before the process exits (`kind: shutdown` or `crash`, with the signal or error).
- A kill that cannot be caught (for example SIGKILL from the Android memory killer) is detected at the next start: the heartbeat never ended cleanly, so a `crash` entry is created from the last heartbeat plus the exit code and signal the Android supervisor recorded (`rc=137` means signal 9).
- Entries are kept for 7 days (always at least 3): older lines are dropped at the next start. Supervisor lines are matched by parsed time, so a local UTC offset in the supervisor timestamp does not lose the exit code.
- Slow file listings are a warning sign: when `GET /api/sessions/:id/tree`, `/api/chats/:id/tree` or `/api/files` runs for 3 seconds or more, the recent events get `<time> listing-slow <route> pending>3000ms` while it is still loading, then `<time> listing-slow <route> <duration>ms status=<code>` (or `aborted` when the client gave up). Only the route template, duration and result are kept, never paths, chat ids or file contents. Fast listings write nothing.
- Pruning also runs every hour while the server is up, not only at start.
- Exit code and signal come from `runtime-events.jsonl` (`/root/.config/ai-cli-deck/runtime-events.jsonl`), written by `server-supervisor.sh` (`date -Is` timestamps) and by `DeckService.kt` (ISO instants), as `server exited rc=<n> ...`. When the whole app process or proot is killed, the supervisor dies with the server and nothing writes that line, so the entry says `no exit code reported by the supervisor`: the code and signal do not exist anywhere on the device for that restart.
- When the whole app process is killed (for example low memory), neither the supervisor nor the server can write anything. The next start of the Android service (`PastExits.kt`) copies the reasons Android kept (`ApplicationExitInfo`, Android 11+) into the runtime events as `component: app`, `app process exited reason=LOW_MEMORY signal=9 rc=137 ...`, and the journal uses that exit code and signal. Restarts before this change, and Android older than 11, keep `no exit code reported`.
- The heartbeat file is replaced through a temporary file, and a heartbeat cut off by a kill still produces a `crash` entry (`the heartbeat file was unreadable`, with no memory, temperature or chats known), so a restart is never silently lost.
- Warning signs from the Tailscale helper log (`/tmp/deck-tsnet.log`, or `DECK_TSNET_LOG`) are copied into the recent events as `<time> helper-warning <name>`: `accept4-enosys` (`accept4: function not implemented`), `proxy-refused` (`proxy error ... connection refused`) and `fetch-failed` (`fetch failed`). The journal reads the helper log every 15 seconds while running, and at the next start also adds warnings from the 2 minutes before the last heartbeat, so a crash entry shows what the helper saw around it. The helper is only read, never changed.
- Chats that resumed by themselves after a restart are noted as `<time> resumed <chat id>` in the recent events (the `continue` message is also in the chat itself).
- Fields without data are `null` (`exitCode`, `signal`, `temperatureC`, `memory`, `uptimeSeconds`); nothing is estimated.
- An installation or update stops the old deck without a clean shutdown, so it used to look like a crash. Each heartbeat now carries the installed release (`/opt/.deck-installed`, or `DECK_RELEASE_MARKER`); when the release changed between two runs, or Android reports `reason=PACKAGE_UPDATED`, the entry is `kind: update` with a cause naming both releases. A restart on the same release stays `crash`. The first restart after upgrading to a server that records the release is still a `crash`, because the earlier run recorded none.
- `GET /api/external/crashes` returns `{ lastRestart, entries }` (newest first, up to 50), with `at`, `kind`, `cause`, `exitCode`, `signal`, `uptimeSeconds`, `memory`, `temperatureC`, `workingChats`, `recentEvents`.
- Chats that were working when the server died resume by themselves with `continue` after the restart, once, and never twice in a row.

## Paired agents and the token

An agent on the tailnet can also pair by node or by Tailscale tag instead of holding the token (see the README, "Pairing external AI agents"). With `full`, it can do everything available to an authenticated Deck UI user: all authenticated API and WebSocket routes, including profiles, pairing approval, tags, login/password management, settings and terminal access. The warning appears before approval. Narrower scopes remain limited to their explicit route sets. Agent requests remain in the audit log.
