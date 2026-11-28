# Codex turn steering: findings and design

## What was inspected

The local Codex executable supplied for inspection is
`C:\Users\epers\AppData\Local\OpenAI\Codex\bin\0ab0e7a8f3779036\codex.exe`.
It reports `codex-cli 0.165.0-alpha.1.2`, is 357,330,736 bytes, and has SHA-256
`0C09E45BC76433756EB2D492F6DB0CE6F269967E6618F4A6AE73E2FA239694B8`.
This is distinct from the `codex` on PATH (`0.167.2`).

Static string inspection found app-server names including `thread/resume`, `turn/start`,
`turn/steer`, `expectedTurnId`, `clientUserMessageId`, `turn/completed`, and
`item/agentMessage/delta`. Strings alone show that the protocol is present in the binary;
they do not prove which private GUI code path calls it.

The executable's own `app-server generate-json-schema` output is stronger local evidence.
Its `TurnSteerParams` requires `threadId`, `expectedTurnId`, and `input`; the active-turn id
is a precondition, and a mismatch fails. `clientUserMessageId` is optional. `input` uses the
normal user-input types, which include text and image forms. This confirms a supported way to
send more input to a specific active app-server turn. It does not establish that a message is
free, starts a second independent answer, or costs fewer model tokens.

The same generated schema describes an error when an active turn cannot accept same-turn
steering, with review and manual compaction as examples. `TurnSteerResponse` returns the turn
id. The generated initialize contract has an `experimentalApi` capability (default false),
but this binary's generated request schema does not label `turn/steer` itself experimental.
Current upstream source marks `TurnSteerParams` experimental, so an implementation must
check the exact installed version and handle method-unavailable errors.

The schema was generated locally from the executable above. Ghidra did not analyze it: this
machine has Ghidra 12.2, which REA 6.5.0 rejects because its verified Windows P0 lane accepts
12.1.x. The binary-specific schema and version/hash are recorded in the REA inspection note.

## Why Deck used to wait

`CodexRun` starts `codex exec --json` for each message, writes the prompt to stdin, then waits
for that process to finish. Later messages resume the stored thread in a new `exec resume`
process. While a child exists, `CodexRun.send` retains only one `next` input. Independently,
`MessageQueue` exposes a visible waiting list, and `TurnRunner.enqueue` queues work whenever
the session is busy. Therefore the current path cannot route a new message into the active
Codex turn.

The earlier `acceptsInputWhileBusy` experiment was reverted because it only changed queue
presentation. Steering is now an optional `AgentRun` capability, so providers without a live
input contract keep their existing queue behavior. Claude's SDK input channel remains separate
and is not changed here.

## Deck implementation

Deck keeps a Codex app-server process for the run, initializes it with experimental API
capabilities, and starts, resumes or forks the thread once using that profile's environment,
cwd, model, briefing, sandbox and approval settings. It maps app-server events into Deck's
existing `ChatEvent` model and tracks the active `turnId` and thread id. The connection closes
after 15 idle minutes; later messages resume the saved thread.

When a user submits while a steerable turn is active, Deck sends `turn/steer` with that exact
`expectedTurnId`, the thread id, a stable `clientUserMessageId`, and the submitted inputs.
Handle the RPC response and subsequent turn notifications separately; an acknowledgement
alone is not completion. Correlate each submitted input with exactly one transcript step.
Retain an ordinary queue as the fallback when the turn has completed, is not steerable, or
the RPC reports a stale turn id. On that race, refresh turn state before retrying or queueing;
never blindly resend an ambiguous request.

Steering adds user input to the active turn; it does not start a second turn or apply new
thread settings. The model may need to finish current work before acting on the new
direction. Keep the normal queue for review, compaction and other non-steerable turn kinds.

Do not start a second independent assistant just to acknowledge a message. `turn/steer`
allows the active Codex turn to receive new direction; it does not by itself promise an
immediate separate answer. If Deck wants a separate background responder, that is a different
multi-agent feature with its own context, cost, cancellation and transcript rules.

Keep server requests, approvals, cancellation, process cleanup, reconnect and idle expiry
owned by the app-server session. Preserve fork behavior and profile isolation. The existing
manual-compaction connection is short-lived and is not an appropriate transport for steering.
The event mapper, lifecycle owner and protocol state machine should be separate modules so
the `exec --json` mapper remains available for compatibility or fallback.

Image attachments are sent as inline `data:image/...;base64,...` inputs, without creating
temporary files. Unsupported file types fall back to the regular queue and fail visibly when
the turn is sent; they are not silently omitted. The Codex profile's `OPENAI_API_KEY` remains
in its existing profile environment and is inherited by the app-server.

## Token cost and evidence

Steering reuses the active model turn instead of sending the message after an `exec resume`,
but it does not make the new message free. The model still needs the conversation context and the added
instruction. Do not claim token savings based only on fewer processes, fewer bytes, or a
shorter UI queue. Preserve usage events and compare equivalent completed workflows, including
input, cached input, output, retries, elapsed time and failures. The current Deck reads the
Codex rollout's `token_count` after a turn; keep that measurement path or replace it with
equivalent app-server usage evidence before comparing costs.

Deck records the app-server's per-turn input, cached input, output and context window, then
supplements it with rollout cache and rate-limit readings. TypeScript checking passed. No
model request was made with the API key during implementation, so billed-token and Desktop
parity measurements remain unverified.

Official protocol sources: [app-server README](https://github.com/openai/codex/blob/main/codex-rs/app-server/README.md)
and [turn protocol types](https://github.com/openai/codex/blob/main/codex-rs/app-server-protocol/src/protocol/v2/turn.rs).
The inspected executable and its generated schema are the version-specific evidence for the
details above; the upstream `main` branch may change independently.
