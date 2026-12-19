# Graph Report - ai-cli-deck  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7334 nodes · 20909 edges · 259 communities (195 shown, 64 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1007 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f8037d5`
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
- Community 211
- Community 212
- Community 213
- Community 214
- Community 215
- Community 216
- Community 217
- Community 218
- Community 219
- Community 220
- Community 221
- Community 222
- Community 223
- Community 224
- Community 225
- Community 226
- Community 227
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 234
- Community 235
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 247
- Community 248
- Community 251
- Community 252
- Community 253
- Community 254

## God Nodes (most connected - your core abstractions)
1. `vitest` - 319 edges
2. `useT()` - 264 edges
3. `react` - 160 edges
4. `invalid()` - 120 edges
5. `notFound()` - 109 edges
6. `Container` - 103 edges
7. `Session` - 101 edges
8. `Json` - 93 edges
9. `createHarness()` - 88 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `UsageMeter` --references--> `UsageHistory`  [EXTRACTED]
  apps/server/src/application/UsageMeter.ts → packages/shared/src/usage.ts
- `ChatRetry` --references--> `ChatRetry`  [EXTRACTED]
  apps/server/src/application/ChatRetry.ts → packages/shared/src/retry.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (259 total, 64 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (91): fakePython(), ON, ReplyLinks, put(), MachinePort, ProfileBundles, ProviderStatusInfo, Container (+83 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (70): OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, Explorer, FilesPanel(), Props (+62 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (81): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+73 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (56): PortRange, removeProfile(), TemplateService, conflict(), DeckError, ErrorKind, forbidden(), invalid() (+48 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (52): App(), Dialog, LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog() (+44 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (27): AgentCapabilities, AgentConfig, AgentRun, AgentSpec, RewindResult, UserInput, AppServer, CodexAppServerConnection (+19 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (49): ImportDialog(), branch(), flip(), Props, MemoryBranch(), Props, View, MemoryHost() (+41 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (49): runSetup(), PluginInstallResult, PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk() (+41 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (35): playwright-core@^1.64.1, fakePython(), ON, service(), folders, RawFileEntry, JsonAuthStore, StoredAuthSchema (+27 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (53): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events, origin (+45 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (47): ConfirmDelete(), Props, FileActionDialog(), Props, ProfileDialog(), Props, useProfiles, FIELD_KEYS (+39 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (30): DesktopUpdateService, Launch, startWakeSignal(), createAgentPort(), engine(), createAuth(), createOtp(), assertSecureBind() (+22 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (34): viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), Mux (+26 more)

### Community 13 - "Community 13"
Cohesion: 0.09
Nodes (36): AgentSink, UsageReading, AntigravityConfig, jsonList(), codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage() (+28 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (34): fakeQuery(), sink(), claude(), dirs, input(), runs, setup(), spec() (+26 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (48): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, MessageRow, Props (+40 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (29): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+21 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (24): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+16 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (22): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+14 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (38): ChatHeader, Props, ChatState, EMPTY, useChats, ChatTasks(), HeaderPopover(), Props (+30 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (40): ShownCode, b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (41): AccessSection(), BackToStatic(), AccessView, ModePlates(), LanguageSection(), Message, FlowStepper(), KeyForm() (+33 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (37): ExplorerOptions(), Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute() (+29 more)

### Community 23 - "Community 23"
Cohesion: 0.08
Nodes (37): agentMetaTools(), internal(), agentSecretTools(), SecretDestination, AgentDeps, agentSkillTools(), AgentTools, DeviceTools (+29 more)

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (10): guardedSink(), PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, antigravityPromptUsage(), antigravityUsageUpdate(), num() (+2 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (18): antigravityAuth(), AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer, Json (+10 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (22): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, ipv4() (+14 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (43): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+35 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (20): DEFAULT_AUTO_COMPACT, parseAutoCompact(), Entry, UsageHistoryStore, Cache, utf8Locale(), AccountLimit, AgentPort (+12 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (24): draftOf(), DraftState, useDraft, AndroidBridge, downloadImage(), ImageCard(), Props, useDraftText() (+16 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (29): setup(), exportTemplate(), indent(), NOTES, setup(), ProviderContext, ProviderRegistry, dirs (+21 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (16): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+8 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (10): AgentLauncher, setup(), LauncherDeps, launcherWith(), state, BriefingBook, BriefingSnapshot, BriefingStore (+2 more)

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (10): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+2 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (21): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, unavailable(), runInstallCommand() (+13 more)

### Community 36 - "Community 36"
Cohesion: 0.04
Nodes (16): SessionDirectory, ChatSessions, newSession(), Origin, ChatWatchDeps, OrchestrationSessions, CreateOptions, Deps (+8 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (23): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+15 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (31): LoginThrottle, Window, WrongPasswordError, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (23): Activity, ActivityTracker, clip(), summaryOf(), setup(), seeded(), setup(), setup() (+15 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (29): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DEVICE_ACTIONS, DeviceAction, DeviceActionSchema (+21 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (34): ModelFooter(), ToolGlyph(), RemoteBadge(), EntryIcon(), KINDS, DRAG_TYPE, FolderRow(), NoteProps (+26 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (23): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), CodexAppServerProcess, Pending, codexArgs() (+15 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (17): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, Skill (+9 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (18): AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf() (+10 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (26): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+18 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (12): walkBack(), ChatSender, ChatSnapshot, MemoryPrompt, ChatPage, ChatWindow, chat, config (+4 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 49 - "Community 49"
Cohesion: 0.13
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 50 - "Community 50"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.11
Nodes (11): ChatBook, ChatSettings, RunState, chatSink(), RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice (+3 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (3): ChatEdits, ChatRuntime, Deps

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, base32Decode(), base32Encode(), checkTotp() (+14 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (17): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), addProfile(), ProfileStorePort, FileSchema, JsonProfileStore (+9 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (11): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AuthCli, LoginKind (+3 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (10): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+2 more)

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (9): MessageQueue, Queued, QueueStore, FileQueueStore, MemoryQueueStore, ImageInput, QueuedMessage, ChatOrigin (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (18): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, loadConfig(), mergeConfig(), Paths (+10 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (33): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+25 more)

### Community 62 - "Community 62"
Cohesion: 0.11
Nodes (11): grokAuth(), GrokConfig, grokDriver, grokCommand(), GrokRpc, Pending, GrokSession, cliModels() (+3 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (27): ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema, AGENT_EFFORTS (+19 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 66 - "Community 66"
Cohesion: 0.11
Nodes (13): bookWith(), turn(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT (+5 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (14): existingDir(), resolveCwd(), recoverDirectory(), setup(), size(), Runtime, withSharedCwd(), SystemPort (+6 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (11): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelState (+3 more)

### Community 69 - "Community 69"
Cohesion: 0.16
Nodes (5): SessionEdits, SessionManager, withMeta(), SessionRegistry, tasksTerminal()

### Community 71 - "Community 71"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (6): DeckDiagnostics, DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (14): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), mcpServerRoutes() (+6 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 77 - "Community 77"
Cohesion: 0.13
Nodes (5): ActivityMonitor, DesktopApplication, TrayController, WindowController, electron

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (9): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, FilesPort (+1 more)

### Community 79 - "Community 79"
Cohesion: 0.13
Nodes (18): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+10 more)

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (21): ChatSupport, chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), createTemplateProvider(), envFor() (+13 more)

### Community 81 - "Community 81"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (30): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @huggingface/transformers@^4.3.2, @lancedb/lancedb@^0.42.1 (+22 more)

### Community 83 - "Community 83"
Cohesion: 0.15
Nodes (12): ChatOrchestration, setup(), many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+4 more)

### Community 84 - "Community 84"
Cohesion: 0.14
Nodes (16): checkTarget(), internalV4(), inV4(), isInternalAddress(), Post, signBody(), Resolve, resolveHost() (+8 more)

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (10): applyMemoryRequest(), PendingSecret, SecretBroker, createMachine(), SecretEnvWriter, setup(), connect(), setupAgents() (+2 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+1 more)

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
Nodes (3): ModelBook, ModelStore, modelSource()

### Community 92 - "Community 92"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 93 - "Community 93"
Cohesion: 0.11
Nodes (12): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+4 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 96 - "Community 96"
Cohesion: 0.12
Nodes (16): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+8 more)

### Community 97 - "Community 97"
Cohesion: 0.09
Nodes (19): submit(), submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema (+11 more)

### Community 98 - "Community 98"
Cohesion: 0.15
Nodes (12): GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit(), newFileDiff(), parseBranch() (+4 more)

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (10): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+2 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (16): CodeForm(), Props, LiveCode(), OtpActive(), formatCode(), formatSecret(), qrPath(), QUIET (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.11
Nodes (18): socketUrl(), getToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, memoryPush(), openEventsSocket(), connect() (+10 more)

### Community 102 - "Community 102"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (7): claudeCommand(), deepseekCredits(), create(), create(), binary(), create(), command()

### Community 107 - "Community 107"
Cohesion: 0.10
Nodes (17): none, DeckNameSchema, DEFAULT_PEER_PORT, DISCOVERY_PORT, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema, NetworkStatusSchema (+9 more)

### Community 109 - "Community 109"
Cohesion: 0.14
Nodes (8): ChatActions, newBody(), ChatService, shorten(), toInfo(), chatRoutes(), idOf(), SessionChat

### Community 110 - "Community 110"
Cohesion: 0.15
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 114 - "Community 114"
Cohesion: 0.25
Nodes (17): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 117 - "Community 117"
Cohesion: 0.15
Nodes (3): SignInService, Provider, LoginSupport

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (8): MessageList(), { rowRender }, Options, Box(), mount(), Props, useLoadOlder(), useStickToBottom()

### Community 119 - "Community 119"
Cohesion: 0.14
Nodes (11): TemplateServiceDeps, ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues(), usage() (+3 more)

### Community 120 - "Community 120"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 121 - "Community 121"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.10
Nodes (13): chatApi, EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, ForkSessionBody, MemoryRequestSchema (+5 more)

### Community 124 - "Community 124"
Cohesion: 0.23
Nodes (12): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf(), heightBelow() (+4 more)

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.17
Nodes (14): mainAction(), Props, SendButton(), show(), base, CloseIcon(), CopyIcon(), DownIcon() (+6 more)

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (15): install(), ApiError, errorBody(), extensionOf(), failure(), Method, request(), requestHere() (+7 more)

### Community 128 - "Community 128"
Cohesion: 0.22
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 131 - "Community 131"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 133 - "Community 133"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 134 - "Community 134"
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 135 - "Community 135"
Cohesion: 0.19
Nodes (12): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+4 more)

### Community 136 - "Community 136"
Cohesion: 0.12
Nodes (16): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderStatus, ProviderStatusSchema, RenameSessionBodySchema (+8 more)

### Community 137 - "Community 137"
Cohesion: 0.19
Nodes (4): MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 138 - "Community 138"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 139 - "Community 139"
Cohesion: 0.12
Nodes (5): FactoryDeps, RuntimeFactory, SessionManagerDeps, sessionRetry(), SessionStorePort

### Community 140 - "Community 140"
Cohesion: 0.19
Nodes (5): RelatedMemory, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorStorePort

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (6): pinnedLookup(), PinnedPost, postPinned(), base, HttpPhoneBridge, phoneFromEnv()

### Community 142 - "Community 142"
Cohesion: 0.20
Nodes (8): defaultShell(), Env, pathKey(), prependToPath(), killTree(), runShell(), ShellOptions, ExecResult

### Community 143 - "Community 143"
Cohesion: 0.14
Nodes (6): fengari, FengariApi, LuaLibraries, LuaScriptSandbox, LuaState, OpenLibrary

### Community 144 - "Community 144"
Cohesion: 0.12
Nodes (14): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+6 more)

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (12): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+4 more)

### Community 146 - "Community 146"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 147 - "Community 147"
Cohesion: 0.19
Nodes (4): Open, PairingRequests, setup(), PairingRequest

### Community 148 - "Community 148"
Cohesion: 0.13
Nodes (3): context(), FakeChild, ProviderInfoSchema

### Community 149 - "Community 149"
Cohesion: 0.34
Nodes (8): CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow(), OTP

### Community 150 - "Community 150"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 152 - "Community 152"
Cohesion: 0.26
Nodes (7): agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 154 - "Community 154"
Cohesion: 0.21
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 155 - "Community 155"
Cohesion: 0.24
Nodes (10): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), interpolate() (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.19
Nodes (4): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture()

### Community 159 - "Community 159"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 160 - "Community 160"
Cohesion: 0.25
Nodes (4): PluginContext, create(), binary(), setup()

### Community 163 - "Community 163"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 164 - "Community 164"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (7): SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest

### Community 166 - "Community 166"
Cohesion: 0.23
Nodes (8): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed, Props, ChevronIcon(), Props

### Community 167 - "Community 167"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 169 - "Community 169"
Cohesion: 0.26
Nodes (3): agentMemory(), folderAt(), own()

### Community 170 - "Community 170"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 171 - "Community 171"
Cohesion: 0.28
Nodes (6): findPath(), ensurePath(), importInto(), ImportJob, MemoryDeps, ImportMemoryBody

### Community 173 - "Community 173"
Cohesion: 0.26
Nodes (6): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), Bell(), Props

### Community 174 - "Community 174"
Cohesion: 0.28
Nodes (9): Block, Props, TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf() (+1 more)

### Community 176 - "Community 176"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 177 - "Community 177"
Cohesion: 0.17
Nodes (9): shellWaiting(), waiting, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResultSchema, ScreenText, ScreenTextSchema (+1 more)

### Community 178 - "Community 178"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 180 - "Community 180"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 181 - "Community 181"
Cohesion: 0.29
Nodes (8): AgentMemoryTools, folderPath(), subtree(), importRequest(), memoryListing(), MemoryPage, titles(), CreateMemoryBodySchema

### Community 182 - "Community 182"
Cohesion: 0.18
Nodes (3): ListenerHandlers, listenForPeers(), wsWire()

### Community 183 - "Community 183"
Cohesion: 0.18
Nodes (8): NoteHeader, NoteHeaderSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 184 - "Community 184"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 185 - "Community 185"
Cohesion: 0.20
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 187 - "Community 187"
Cohesion: 0.17
Nodes (11): CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBodySchema, OpenChatBody, OpenChatBodySchema (+3 more)

### Community 188 - "Community 188"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.24
Nodes (3): MemoryEmbeddingPort, TestEmbedder, RESPONSE

### Community 192 - "Community 192"
Cohesion: 0.31
Nodes (6): exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 193 - "Community 193"
Cohesion: 0.29
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 194 - "Community 194"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 195 - "Community 195"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 197 - "Community 197"
Cohesion: 0.33
Nodes (6): codexModels(), configModel(), parseCatalog(), Row, RunCodex, codexDriver

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 199 - "Community 199"
Cohesion: 0.29
Nodes (7): AUTH_PREFIX, authFailed(), isAuthText(), isLoginCommand(), stripAuth(), fold(), user

### Community 200 - "Community 200"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 204 - "Community 204"
Cohesion: 0.31
Nodes (4): PluginInfo, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort

### Community 208 - "Community 208"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 213 - "Community 213"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 214 - "Community 214"
Cohesion: 0.22
Nodes (8): FileContent, FileContentSchema, FileEntry, FileEntrySchema, FindResponseSchema, GitStatusSchema, TreeResponse, TreeResponseSchema

### Community 218 - "Community 218"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 219 - "Community 219"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 220 - "Community 220"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 221 - "Community 221"
Cohesion: 0.29
Nodes (3): electron-updater@^6.7.3, ReleaseUpdater, electron-updater

### Community 224 - "Community 224"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 225 - "Community 225"
Cohesion: 0.38
Nodes (3): OlderButton(), Props, show()

### Community 226 - "Community 226"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 232 - "Community 232"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 234 - "Community 234"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 238 - "Community 238"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 239 - "Community 239"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 240 - "Community 240"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 241 - "Community 241"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 242 - "Community 242"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 248 - "Community 248"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `DECK_HOST`, `DECK_STATIC_DIR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1956 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **64 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 17` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 54`, `Community 56`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 74`, `Community 76`, `Community 78`, `Community 79`, `Community 80`, `Community 83`, `Community 84`, `Community 86`, `Community 93`, `Community 96`, `Community 97`, `Community 98`, `Community 99`, `Community 100`, `Community 110`, `Community 111`, `Community 114`, `Community 118`, `Community 119`, `Community 121`, `Community 124`, `Community 125`, `Community 126`, `Community 128`, `Community 133`, `Community 137`, `Community 140`, `Community 141`, `Community 142`, `Community 143`, `Community 145`, `Community 146`, `Community 147`, `Community 148`, `Community 149`, `Community 151`, `Community 152`, `Community 154`, `Community 155`, `Community 158`, `Community 159`, `Community 160`, `Community 164`, `Community 165`, `Community 166`, `Community 167`, `Community 174`, `Community 176`, `Community 177`, `Community 186`, `Community 192`, `Community 193`, `Community 194`, `Community 196`, `Community 197`, `Community 199`, `Community 210`, `Community 213`, `Community 218`, `Community 219`, `Community 224`, `Community 225`, `Community 226`, `Community 234`, `Community 238`, `Community 239`, `Community 244`, `Community 246`, `Community 251`, `Community 253`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03064935064935065 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 2` to `Community 1`, `Community 4`, `Community 6`, `Community 10`, `Community 15`, `Community 146`, `Community 19`, `Community 21`, `Community 149`, `Community 22`, `Community 155`, `Community 30`, `Community 165`, `Community 166`, `Community 41`, `Community 173`, `Community 174`, `Community 46`, `Community 198`, `Community 76`, `Community 96`, `Community 225`, `Community 100`, `Community 232`, `Community 114`, `Community 118`, `Community 126`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03638232271325797 - nodes in this community are weakly interconnected._
- **Why does `electron` connect `Community 77` to `Community 113`, `Community 11`, `Community 221`, `Community 97`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.035076252723311545 - nodes in this community are weakly interconnected._