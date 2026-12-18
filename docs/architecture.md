# Architecture notes

## Decisions

- **Lazy chat images.** Chat text, replay and paginated history keep image metadata only. `FileChatLog` stores image bytes in separate per-session binary files; the client fetches them from `/api/sessions/:id/images/:imageId` when their card approaches the viewport. Older JSONL image payloads move to sidecar files on first read. This keeps chat replay small and avoids loading image bytes into memory after restart.
- **Profiles after idle.** The new-session dialog retries empty or failed provider lists, refreshes on focus/visibility resume and offers a manual retry. This covers local Deck startup races without blocking the rest of the workspace.

- **npm 10 instead of apt npm 9.2.** On this device (PRoot, Node 22) `npm@9.2` fails with
  `ENOENT ... rename` / "Invalid response body" while filling its cache. npm 10.9.9 installs
  cleanly. Install it from the registry tarball (it bundles its dependencies) and call it through
  a tiny wrapper: see the README setup section.
- **No build step for the server.** The server runs with `tsx`; `@deck/shared` is consumed as
  TypeScript source (`exports` points at `src/index.ts`). Fewer moving parts on a phone.
- **Type-checked ESLint is off.** `typescript-eslint` strict (syntactic) only, to keep lint fast and
  light on RAM. `tsc --strict` already covers type errors.
- **Providers are complete plugins.** Each bundled provider lives in `src/plugins/<id>` with a versioned
  manifest, installation/authentication hooks, execution driver, model discovery and internal tests.
  Native profile bases are read from these manifests; old JSON templates remain compatible as engine
  configurations. The generic loader registers each plugin's driver and lifecycle on its provider.
  Permission/effort choices, compaction strategy and cache-idle estimates come from plugin metadata.
  Import/export uses `.deck-plugin.zip` with modules, tests and fixtures; metadata inspection precedes
  explicit code import. See [Provider plugins](provider-plugins.md).
- **No terminal: every session is a chat driven by a headless agent.** The server runs the agent itself and
  shows its conversation in the browser, so there is no pty, no tmux and no terminal emulation (their latency
  made typing into an agent unpleasant). The Claude and Codex engines are behind `AgentPort`: `claudeDriver` uses the Claude Agent
  SDK (`query()` with a streaming input channel, `canUseTool` for permissions, `resume`/`forkSession`), which
  also covers any Anthropic-compatible endpoint (custom provider, DeepSeek) through environment variables;
  `codexDriver` owns a profile-scoped `codex app-server` connection, starts/resumes/forks the thread once,
  uses `turn/start` for new turns and `turn/steer` for input accepted by the active turn. It keeps the
  connection for 15 idle minutes, maps app-server events into `ChatEvent`s, and reads turn/cache usage
  from app-server notifications plus the rollout. Claude still uses its SDK streaming input channel.
- **Antigravity is a complete provider plugin.** Profiles run the official `agy acp --process-per-session` (CLI 1.5+) over ACP v1 JSON-RPC stdio. Initialization negotiates HTTP MCP,
  images and session restoration; `session/resume` avoids replay, with `session/load` and suppressed
  history updates as fallback. Each session receives the Deck MCP endpoint without changing global
  configuration. The briefing uses ACP system-prompt append when advertised, otherwise a text block
  in the first prompt. Model/thinking choices use session configuration options; the picker catalog
  comes from `agy models`. Requests for permission retain the CLI's option ids; cancellation returns
  cancelled permission outcomes and kills an unresponsive process after three seconds. This template
  stores only an optional `GEMINI_API_KEY`, uses the machine's official CLI sign-in/settings, and
  advertises no config-folder override or account credential export. The common sign-in dialog invokes the official installer and `agy acp --login`, displays the
  Google authorization link and forwards the pasted code. Status is verified through ACP without a
  model prompt; a saved key uses the private-key flow. There is no external-history reader, native fork, file rollback, custom auto-compaction
  threshold or manual compaction; transcript handover covers edits and side chats.
- **The conversation is ours to show, the agent's to continue.** `ChatRuntime` keeps a session's steps
  (`ChatBook`: memory + `<state>/chats/<id>.jsonl`, repaired after a restart), the answer being written
  (`partials`), a queue of messages sent while it answers, and the settings (model, mode, effort) which are
  also saved in `session.meta`. The agent's own conversation id is kept in `meta.chat`: after the agent
  process ends (idle for 15 minutes, a crash, a restart of the deck) the next message resumes it. Saved
  chats of Claude and Codex (`claudeChats`, `codexChats`) are still read to list and open old conversations,
  and a conversation moves to another AI as a Markdown transcript in `<cwd>/.deck/chats/` plus a first message
  asking to read it (`ChatActions`).
- **Editing, side chats and background tasks.** Each `user` step has a uuid that Claude keeps as its message
  uuid, so an edit (`rewind`) can resume the saved chat at the entry just before it (`resumeSessionAt`,
  found in Claude's own JSONL; the files come back through the SDK's file checkpoints). Codex cannot go back
  in a thread, and neither can a chat saved without those uuids: the edit starts a new thread whose first
  message replays what was kept (`chatRewind`). A side chat is a fork (`forkSession` for Claude, `exec fork` for capable Codex versions,
  a transcript handover for older versions) with `parentId` set to the main session. Background jobs of Claude are `task` steps from the SDK's
  task messages; the run stays open while one runs. `UsageMeter` adds a chat's cost and context, and
  `LimitBook` keeps the account's last usage window per profile (`<state>/limits.json`), shared by its chats.
- **Prompt stability and native compaction.** `AgentLauncher` snapshots the exact deck briefing and a SHA-256
  hash privately under `<state>/briefings/`. The snapshot survives restarts, is inherited by native forks,
  and is replaced for new conversations or profile changes. Pending fork state is persisted in `meta.fork`
  until the agent reports its new thread id. `codexCapabilities` detects executable capabilities locally,
  caching the result for five minutes without a model request. Codex manual compaction uses a short-lived
  app-server connection: initialize, resume with the same profile/config/instructions, `thread/compact/start`,
  then wait for `turn/completed`. RPC acknowledgement alone never counts as completion. Errors/cancellation
  leave prior context measurements intact; successful compaction invalidates them until measured again.
- **Usage and output budgets.** Codex exec completion reports whole-turn tokens, never context occupancy.
  The final rollout `token_count` provides last-request context/cache; stale closed runs cannot overwrite
  newer readings. Cache writes are nullable and separate from uncached input for both Codex and
  Anthropic-compatible profiles. Whole-turn Codex totals and the last twenty samples live privately under
  `<state>/usage/`; they survive restart and reset with the conversation. MCP returns compact JSON and
  continuation offsets for memory titles, sessions and browser outlines. CLI response shapes are retained.
  The memory section's entire UTF-8 representation fits `MEMORY_LIMITS.briefing` bytes, including headers
  and the overflow index; this is a conservative size bound, not a model-specific token estimate.
  Codex's native `tool_output_token_limit` / per-MCP-tool budgets remain profile-controlled; the display-only
  `codexMap` clip does not reduce model input. Cache lifetime, billing and cache breakpoint policy remain
  the CLI/provider's responsibility, rather than being inferred by the deck.
- **Usage-limit continuation.** `providerRetry` classifies only temporary quota/rate/overload failures;
  billing/auth/context/budget failures are excluded. Claude's rejected rate-limit events and synthetic
  assistant errors and Codex's structured error events retain reset timing. `ChatRetry` offers a durable,
  per-task opt-in through `ChatConfig.retry` and the `retry` WebSocket command. `RetryTimer` waits on the
  server, scheduling only after the choice is saved in bounded `session.meta.retry` (references/timing,
  no prompt/attachments). It cancels in-flight scheduling writes by generation, uses provider reset times
  or bounded backoff, and asks again after five attempts. `RetryTask` resumes the existing thread and
  checks restoration safety. `TurnRunner.release` and `guardedSink` invalidate old provider callbacks
  so late completion events cannot end a resumed turn. Queue draining stays blocked during the choice
  and wait; successful completion/cancellation releases it. Restoring a saved offer never authorizes work.
- **Voice** (`WhisperEngine`): whisper.cpp, downloaded on Windows (pinned sha256, resumed after a stall), an
  installed `whisper-cli` elsewhere; the model is `<state>/voice/ggml-small.bin`.
- **Keys are files, not terminals.** A profile's API key is typed in the profile dialog and kept in
  `<profile folder>/.deck-key` (mode 0600); the launcher adds it to the agent's environment. A Claude Code
  token (`sk-ant-oat...`) goes in `CLAUDE_CODE_OAUTH_TOKEN`, other Claude keys in `ANTHROPIC_API_KEY`. A
  profile whose key is optional and empty uses the machine's own sign-in instead of a folder of its own.
- **Decks pair and use each other through this deck, not the browser.** `NetworkService` (sharing setting,
  paired decks in `network.json`) drives `PeerNode` (`infrastructure/peers`): UDP discovery, a peer port that
  only speaks `/pair` and `/link` WebSockets, the PAKE pairing, and one encrypted link per paired deck
  (`LinkPool`). A link is a `Mux` of streams: HTTP requests and WebSockets, both ways. `/peer/<id>/*` on a
  deck forwards everything to that deck, whose `loopbackTarget` replays it against its own server with a
  process-only token. So a paired deck's whole app (its own build, served by it) works through the phone's
  deck with no code per feature; the web app only prefixes its API and socket URLs (`shared/api/base.ts`)
  and is built with relative asset paths. Links carry no knowledge of the network path, so they also work
  over a VPN address added by hand; a public relay could carry them too, since they are end-to-end encrypted.
- **`SessionRegistry`** holds the runtimes (session + chat), publishes changes and persists `sessions.json`;
  `SessionManager` creates, restores and removes them and `SessionChats` is everything done with a conversation.
- **Second instance for self-hosting work.** `dev.sh` gives an instance its own port, config and state, so the
  deck can be edited from inside a session.
- **Approvals poll, not push.** The badge polls every 3 s; per-session approval events also arrive
  on that session's socket.
- **Media goes through `/raw`**, not through JSON, so the browser can stream and seek audio/video.
- **One agent surface.** `createAgentTools` backs both the MCP tools and the `clideck` command.
- **`clideck` is on every session's PATH** (`apps/server/bin`) with `DECK_URL` and `DECK_SESSION_ID`
  exported; `clideck install` adds `/clideck` slash commands for Claude Code and Codex.
- **Profiles** (`ProfileService`, `profiles.json`) are clean agents on a template. Each gets its own empty config
  folder and, when the template asks for one, its own API key (`.deck-key`); a deck never stores credentials
  anywhere else. Agent tools only see sessions of the same profile.
- **Models are asked for, never listed in code.** `ModelCatalog` asks each provider's `discoverModels()` (Claude
  through the SDK's `supportedModels()`, Codex through `codex debug models` with `models_cache.json` as backup,
  endpoint profiles through `GET {baseUrl}/v1/models`, else the profile's `ANTHROPIC_MODEL`) and keeps the answer
  for ten minutes. `ModelBook` (`models.json`) keeps each provider's default model, default permission mode and the
  last model that really answered. Chats are told when any of them changes.
- **Finished answers always notify.** `TurnNotifier` turns a `turn-done` (answer ended, not stopped by the person) or
  a permission request into a `notify` push and a phone notification; there is no per-chat opt-in.
- **Memory is Markdown with per-turn local RAG.** `MemoryService` keeps global and per-profile trees in memory and
  writes canonical Markdown notes under `memory/global` and `memory/profiles/<id>`; old JSON memory files are ignored.
  `LanceMemoryVectorStore` indexes note passages locally, and `MemoryEmbedder` runs multilingual E5 in a disposable
  child process. Each message retrieves relevant global and active-profile notes, expands explicit `[[note-id]]`
  links, and adds bounded context without changing the visible user message. The startup guide gives short retrieval
  instructions instead of injecting the whole library. Agents still use `agentMemory` (MCP and `clideck memory`);
  global writes and imports require approval (`kind: 'memory'`). Markdown files are split so each stays under 150 lines.
- **Integration visibility.** Settings includes an inventory of Deck skills and profile MCP configuration. MCP
  connection state is shown as unknown unless the provider reports a reliable live status; secret values are never
  returned to the browser. The current inventory is profile-level and does not yet enumerate project-local skills.
- **Child chats are ordinary sessions.** Side chats keep a `parentId` link and can open in the side pane or be selected
  from the normal profile chat list. Selecting a child shows it in the main chat workspace.
- **Auth is a domain service** (`AuthService`) behind ports, so password rules are unit tested
  without touching disk or crypto.
- **Localization without a library.** `apps/web/src/shared/i18n` holds one typed dictionary per
  language; English is the source of truth and every other file must define the same keys (the
  type checker and a parity test, which also compares `{placeholders}`, enforce it). The language is
  saved in the browser, defaults to the browser language, and server error messages stay English.
- **Layout state is a store** (`layoutStore`) so code outside React (socket handlers, terminal links)
  can open the preview pane with `showSidePane`.
- **Desktop split** is optional: terminal | draggable splitter | files or preview, remembered in
  `localStorage`. On narrow screens the same panes become tabs.

See [Codex turn steering](codex-turn-steering.md) for the local protocol evidence, implementation,
token-cost limits and unverified differences from the private Desktop UI.
