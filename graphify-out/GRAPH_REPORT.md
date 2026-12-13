# Graph Report - ai-cli-deck  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6550 nodes · 18981 edges · 218 communities (178 shown, 40 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 919 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cdd3e343`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52
- Community 53
- Community 54
- Community 55
- Community 56
- Community 57
- Community 58
- Community 59
- Community 60
- Community 61
- Community 62
- Community 63
- Community 64
- Community 65
- Community 66
- Community 67
- Community 68
- Community 69
- Community 70
- Community 71
- Community 72
- Community 73
- Community 74
- Community 75
- Community 76
- Community 77
- Community 78
- Community 79
- Community 80
- Community 81
- Community 82
- Community 83
- Community 84
- Community 85
- Community 86
- Community 87
- Community 88
- Community 89
- Community 90
- Community 91
- Community 92
- Community 93
- Community 94
- Community 95
- Community 96
- Community 97
- Community 98
- Community 99
- Community 100
- Community 101
- Community 102
- Community 103
- Community 104
- Community 105
- Community 106
- Community 107
- Community 108
- Community 109
- Community 110
- Community 111
- Community 112
- Community 113
- Community 114
- Community 115
- Community 116
- Community 117
- Community 118
- Community 119
- Community 120
- Community 121
- Community 122
- Community 123
- Community 124
- Community 125
- Community 126
- Community 127
- Community 128
- Community 129
- Community 130
- Community 131
- Community 132
- Community 133
- Community 134
- Community 135
- Community 136
- Community 137
- Community 138
- Community 139
- Community 140
- Community 141
- Community 142
- Community 143
- Community 144
- Community 145
- Community 146
- Community 147
- Community 148
- Community 149
- Community 150
- Community 151
- Community 152
- Community 153
- Community 154
- Community 155
- Community 156
- Community 157
- Community 158
- Community 159
- Community 160
- Community 161
- Community 162
- Community 163
- Community 164
- Community 165
- Community 166
- Community 167
- Community 168
- Community 169
- Community 170
- Community 171
- Community 172
- Community 173
- Community 174
- Community 175
- Community 176
- Community 177
- Community 178
- Community 179
- Community 180
- Community 181
- Community 182
- Community 183
- Community 184
- Community 185
- Community 186
- Community 187
- Community 188
- Community 189
- Community 190
- Community 191
- Community 192
- Community 193
- Community 194
- Community 195
- Community 196
- Community 197
- Community 198
- Community 199
- Community 200
- Community 201
- Community 202
- Community 203
- Community 204
- Community 205
- Community 206
- Community 207
- Community 208
- Community 209
- Community 210
- Community 213

## God Nodes (most connected - your core abstractions)
1. `vitest` - 267 edges
2. `useT()` - 252 edges
3. `react` - 141 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 88 edges
8. `createHarness()` - 82 edges
9. `Session` - 81 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `TemplateService` --references--> `ProfileTemplate`  [EXTRACTED]
  apps/server/src/application/TemplateService.ts → packages/shared/src/template.ts
- `Deps` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/application/ChatCompaction.ts → packages/shared/src/agent.ts
- `ImportJob` --references--> `MemoryTree`  [EXTRACTED]
  apps/server/src/application/memoryImport.ts → packages/shared/src/memory.ts

## Import Cycles
- None detected.

## Communities (218 total, 40 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (65): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+57 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (78): fakePython(), ON, Container, createApp(), LEVELS, logLevel(), serveStatic(), parseWith() (+70 more)

### Community 2 - "Community 2"
Cohesion: 0.05
Nodes (29): ChatActionsDeps, existingDir(), resolveCwd(), ModelCatalog, newSession(), QueueStore, recoverDirectory(), FactoryDeps (+21 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (43): Props, SteerDialog(), show(), ConfirmDelete(), Props, ExplorerOptions(), FileActionDialog(), Props (+35 more)

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (19): parseAutoCompact(), ChatBook, walkBack(), ChatSettings, RunState, ChatSnapshot, Queued, utf8Locale() (+11 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (32): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooks (+24 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (46): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+38 more)

### Community 7 - "Community 7"
Cohesion: 0.06
Nodes (30): AgentLauncher, setup(), launcherWith(), state, talked(), later, talked(), theChat (+22 more)

### Community 8 - "Community 8"
Cohesion: 0.06
Nodes (30): Limit, local, remote, StoredAuthSchema, python, killTree(), JsonLimitStore, tree (+22 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (43): BrowserInstall(), BrowserView(), typeLive(), frameUrl(), FrameView(), Props, isLead(), textChange() (+35 more)

### Community 10 - "Community 10"
Cohesion: 0.07
Nodes (31): viaSelf(), dial(), forwardHeaders(), HOP, responseHeaders(), Mux, StreamHandler, bridge() (+23 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (30): GitReviewDeps, GitReviewService, GitReviewPort, ChatFiles, chatServices(), GitReviewCli, pathsOf(), RESTORE (+22 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (36): filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, conflict(), DeckError, ErrorKind (+28 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (36): exportTemplate(), indent(), NOTES, terminalIo, chatSupport(), defaultChatHome(), dirs, BUILTIN_IDS (+28 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (50): ModePlates(), Attachments(), Props, ToolGlyph(), ToolKind, previewUrl(), EntryIcon(), KINDS (+42 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (15): AgentRun, AgentSink, AgentSpec, RewindResult, UserInput, AppTurn, codexAppServerTurnUsage(), codexAppServerUsage() (+7 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (19): IdleTimer, InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+11 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (33): ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, DevicesDialog(), NearbyList(), useNetwork, PairDialog() (+25 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (39): Tool(), ToolProps, TreeTools(), FolderRow(), NoteRow(), Props, TitlesState, useChatTitles (+31 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (31): SETTINGS, eventsToTurns(), turnsToEvents(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (41): ChatPane(), Props, useReportViewing(), coarse(), Composer(), heard(), interrupt(), onKey() (+33 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (21): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+13 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (39): runSetup(), PluginRuntime, script, centralRecord(), collectEntries(), walk(), Done, dosTime() (+31 more)

### Community 23 - "Community 23"
Cohesion: 0.11
Nodes (18): antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions, Permission, AntigravityRpc (+10 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (34): ModelFooter(), Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute() (+26 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (38): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+30 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+16 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (6): bookWith(), turn(), ChatEdits, ChatRuntime, MessageQueue, RuntimeDeps

### Community 28 - "Community 28"
Cohesion: 0.07
Nodes (11): ChatRetry, RetryDeps, RetryPersistence, RetryTask, RetryTimer, state, RunnerDeps, TurnRunner (+3 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (39): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), sink(), claude(), feed(), assistantEvents() (+31 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (17): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+9 more)

### Community 32 - "Community 32"
Cohesion: 0.10
Nodes (33): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+25 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (33): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+25 more)

### Community 34 - "Community 34"
Cohesion: 0.10
Nodes (18): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, ForceQuery (+10 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (36): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+28 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (16): Entry, AccountLimit, AgentPort, ChatSupport, AgentSetup, ModelListing, Provider, ProviderUsageSnapshot (+8 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (15): PortAllocator, PortRange, createAgentPort(), engine(), runCommand(), Interfaces, lanUrls(), SystemAdapter (+7 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (31): TemplateServiceDeps, addProfile(), ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (13): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+5 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (14): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+6 more)

### Community 41 - "Community 41"
Cohesion: 0.11
Nodes (29): MemoryBranch(), Props, View, DRAG_TYPE, briefingUsed(), buildTree(), build(), byName() (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.10
Nodes (31): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerNotification() (+23 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (35): AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props, seconds(), Permission (+27 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (37): Origin, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, ChatPartial, EffortSchema, ImageInputSchema, ModelChoiceSchema (+29 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (26): Explorer, FilesPanel(), Props, FileViewer(), Props, TextBody(), Props, TransferDialog() (+18 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 47 - "Community 47"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 49 - "Community 49"
Cohesion: 0.13
Nodes (31): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks() (+23 more)

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (20): Ask, PairingFlow, FoundDeck, PendingAsk, Props, none, DeckNameSchema, DISCOVERY_PORT (+12 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (20): ChatActions, newBody(), ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+12 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (22): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+14 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+14 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 56 - "Community 56"
Cohesion: 0.09
Nodes (27): dispatchMessage(), HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), Markdown, openLink() (+19 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (16): Activity, ActivityTracker, clip(), summaryOf(), setup(), startWakeSignal(), seeded(), setup() (+8 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (4): PermissionAnswer, AntigravityRun, GrokRun, OpenCodeRun

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 60 - "Community 60"
Cohesion: 0.15
Nodes (22): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+14 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (21): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+13 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (16): fakeQuery(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher (+8 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (8): NetworkService, NetworkServiceDeps, NetworkNode, deck(), NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (13): Host, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+5 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, Props, message() (+3 more)

### Community 71 - "Community 71"
Cohesion: 0.10
Nodes (20): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), save(), mcpBody(), McpForm (+12 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (11): grokAuth(), GrokConfig, grokDriver, grokCommand(), GrokRpc, Pending, GrokSession, cliModels() (+3 more)

### Community 73 - "Community 73"
Cohesion: 0.12
Nodes (10): compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (19): ModelDropdown(), choose(), RISKY, BarState, initial(), useBar, useBarOpen(), Dropdown() (+11 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (15): TemplateService, setup(), HISTORY, profileBundles(), ProfileBundles, device(), work, walk() (+7 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (6): ChatTuning, TuningDeps, Controls, runtimeControls(), runtimeWiring(), TurnNotice

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (10): asLimits(), LimitBook, LimitStore, LimitProbe, limit, setup(), Cache, UsageMeter (+2 more)

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (17): draftOf(), DraftState, useDraft, activeToken(), applyToken(), mentionText(), Token, Props (+9 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 83 - "Community 83"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 85 - "Community 85"
Cohesion: 0.17
Nodes (22): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+14 more)

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (10): SessionDirectory, ChatSessions, JsonSessionStore, Deps, FakeStore, ForkState, Props, Props (+2 more)

### Community 87 - "Community 87"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (16): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+8 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 95 - "Community 95"
Cohesion: 0.19
Nodes (6): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes(), browserSocket()

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (10): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 98 - "Community 98"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (11): forkChoices(), list, groupSessions(), SessionGroup, RowProps, ProfilesState, Props, filterGroups() (+3 more)

### Community 100 - "Community 100"
Cohesion: 0.11
Nodes (12): MemoryStorePort, JsonMemoryStore, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryRequestSchema (+4 more)

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (6): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 102 - "Community 102"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 103 - "Community 103"
Cohesion: 0.15
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 107 - "Community 107"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 108 - "Community 108"
Cohesion: 0.14
Nodes (19): install(), StatusSchema, VoiceStatus, API_BASE, match, ApiError, errorBody(), extensionOf() (+11 more)

### Community 109 - "Community 109"
Cohesion: 0.12
Nodes (13): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+5 more)

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (7): ProcessHandle, ProcessPort, ProcessSpec, ChildProcessAdapter, killTree(), FakeProcess, FakeProcessPort

### Community 112 - "Community 112"
Cohesion: 0.09
Nodes (22): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+14 more)

### Community 114 - "Community 114"
Cohesion: 0.15
Nodes (4): BriefingBook, BriefingSnapshot, BriefingStore, FileBriefingStore

### Community 115 - "Community 115"
Cohesion: 0.17
Nodes (7): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 116 - "Community 116"
Cohesion: 0.17
Nodes (3): SignInFlows, SignInService, createSignIn()

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (15): LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema, ChangePasswordBody (+7 more)

### Community 119 - "Community 119"
Cohesion: 0.16
Nodes (10): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+2 more)

### Community 120 - "Community 120"
Cohesion: 0.22
Nodes (15): call(), Env, readEnv(), HELP, option(), phoneCommand(), phoneHelp(), show() (+7 more)

### Community 121 - "Community 121"
Cohesion: 0.14
Nodes (16): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.17
Nodes (11): proxyCookie(), rewriteText(), site, textEncoding(), isLocalClient(), isDeck(), NO_BODY, previewProxyRoutes() (+3 more)

### Community 123 - "Community 123"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 126 - "Community 126"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 128 - "Community 128"
Cohesion: 0.16
Nodes (5): claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS

### Community 129 - "Community 129"
Cohesion: 0.25
Nodes (10): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), useOtpSetup() (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (9): defaultShell(), Env, pathKey(), prependToPath(), options(), createMachine(), killTree(), runShell() (+1 more)

### Community 133 - "Community 133"
Cohesion: 0.29
Nodes (10): Client, LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (9): GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), Runner (+1 more)

### Community 135 - "Community 135"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.14
Nodes (11): MachinePort, IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ExecResultSchema (+3 more)

### Community 139 - "Community 139"
Cohesion: 0.21
Nodes (7): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand(), create(), binary(), setup()

### Community 140 - "Community 140"
Cohesion: 0.18
Nodes (12): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), EventsHandlers, memoryPush(), openEventsSocket() (+4 more)

### Community 141 - "Community 141"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 142 - "Community 142"
Cohesion: 0.22
Nodes (13): assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, hostnameOf(), isAllowedHost(), isLoopbackHostname(), LOCAL_ONLY_PREFIXES (+5 more)

### Community 143 - "Community 143"
Cohesion: 0.22
Nodes (8): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 144 - "Community 144"
Cohesion: 0.19
Nodes (9): digest(), safeEqual(), FORWARDED, isAllowedOrigin(), isLoopbackAddress(), LOOPBACK_ADDRESSES, LOOPBACK_HOSTNAMES, tokensMatch() (+1 more)

### Community 145 - "Community 145"
Cohesion: 0.18
Nodes (5): applyMemoryRequest(), PreviewService, PreviewTarget, connect(), memoryAccess()

### Community 146 - "Community 146"
Cohesion: 0.18
Nodes (4): Active, LoginChild, create(), binary()

### Community 147 - "Community 147"
Cohesion: 0.25
Nodes (4): PluginContext, create(), binary(), env()

### Community 149 - "Community 149"
Cohesion: 0.23
Nodes (4): agentMemory(), folderAt(), own(), AgentMemoryDeps

### Community 151 - "Community 151"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 152 - "Community 152"
Cohesion: 0.20
Nodes (11): submit(), submit(), Message, PasswordSection(), apply(), load(), remove(), submit() (+3 more)

### Community 153 - "Community 153"
Cohesion: 0.15
Nodes (9): chatApi, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ForkSessionBody, EVENTS_WS_PATH, PushMessageSchema (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.22
Nodes (5): Line, linesOf(), memoryBriefing(), Props, MEMORY_LIMITS

### Community 156 - "Community 156"
Cohesion: 0.22
Nodes (8): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, request(), ChatUsage

### Community 157 - "Community 157"
Cohesion: 0.21
Nodes (10): messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord, delta (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 159 - "Community 159"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 160 - "Community 160"
Cohesion: 0.18
Nodes (3): ListenerHandlers, listenForPeers(), wsWire()

### Community 161 - "Community 161"
Cohesion: 0.35
Nodes (6): openProfile(), $, click(), mount(), setWide(), useSmokeApp()

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 163 - "Community 163"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 166 - "Community 166"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 167 - "Community 167"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 170 - "Community 170"
Cohesion: 0.33
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 171 - "Community 171"
Cohesion: 0.18
Nodes (6): IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 172 - "Community 172"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 178 - "Community 178"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 179 - "Community 179"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 180 - "Community 180"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 182 - "Community 182"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 184 - "Community 184"
Cohesion: 0.31
Nodes (6): FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy()

### Community 186 - "Community 186"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (6): at(), installDomStubs(), fakeApi(), makeSession(), ROUTES, SESSIONS

### Community 188 - "Community 188"
Cohesion: 0.43
Nodes (5): command(), exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 189 - "Community 189"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 191 - "Community 191"
Cohesion: 0.43
Nodes (5): claudeProjectDir(), claudeRewind(), entryBefore(), restoreFiles(), spec

### Community 194 - "Community 194"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 195 - "Community 195"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 196 - "Community 196"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 197 - "Community 197"
Cohesion: 0.33
Nodes (4): cleanup, port(), proxy(), site()

### Community 198 - "Community 198"
Cohesion: 0.43
Nodes (4): runShell(), shellWaiting(), waiting, withShellOutput()

### Community 199 - "Community 199"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 204 - "Community 204"
Cohesion: 0.70
Nodes (5): useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 206 - "Community 206"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 210 - "Community 210"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `host`, `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1675 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 7` to `Community 0`, `Community 1`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 49`, `Community 51`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 59`, `Community 60`, `Community 63`, `Community 64`, `Community 69`, `Community 70`, `Community 71`, `Community 72`, `Community 75`, `Community 77`, `Community 79`, `Community 80`, `Community 81`, `Community 85`, `Community 91`, `Community 96`, `Community 97`, `Community 99`, `Community 103`, `Community 107`, `Community 109`, `Community 115`, `Community 117`, `Community 119`, `Community 121`, `Community 122`, `Community 123`, `Community 125`, `Community 126`, `Community 128`, `Community 130`, `Community 132`, `Community 133`, `Community 134`, `Community 137`, `Community 139`, `Community 141`, `Community 143`, `Community 144`, `Community 145`, `Community 155`, `Community 156`, `Community 157`, `Community 158`, `Community 159`, `Community 161`, `Community 162`, `Community 163`, `Community 165`, `Community 166`, `Community 168`, `Community 169`, `Community 170`, `Community 172`, `Community 175`, `Community 176`, `Community 179`, `Community 184`, `Community 186`, `Community 187`, `Community 188`, `Community 189`, `Community 191`, `Community 194`, `Community 195`, `Community 197`, `Community 198`, `Community 199`, `Community 208`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `host`, `DECK_HOST` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03870967741935484 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 17` to `Community 0`, `Community 129`, `Community 130`, `Community 3`, `Community 133`, `Community 6`, `Community 135`, `Community 9`, `Community 140`, `Community 14`, `Community 18`, `Community 20`, `Community 24`, `Community 152`, `Community 155`, `Community 158`, `Community 161`, `Community 162`, `Community 35`, `Community 163`, `Community 41`, `Community 43`, `Community 45`, `Community 50`, `Community 55`, `Community 56`, `Community 186`, `Community 70`, `Community 74`, `Community 77`, `Community 81`, `Community 85`, `Community 97`, `Community 98`, `Community 104`, `Community 123`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04403882369984065 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 129`, `Community 133`, `Community 6`, `Community 9`, `Community 14`, `Community 17`, `Community 18`, `Community 20`, `Community 24`, `Community 152`, `Community 155`, `Community 33`, `Community 162`, `Community 35`, `Community 41`, `Community 43`, `Community 45`, `Community 50`, `Community 56`, `Community 192`, `Community 74`, `Community 204`, `Community 77`, `Community 81`, `Community 85`, `Community 97`, `Community 98`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.054982817869415807 - nodes in this community are weakly interconnected._