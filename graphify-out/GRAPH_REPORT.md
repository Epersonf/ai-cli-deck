# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7510 nodes · 21589 edges · 248 communities (195 shown, 53 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9eb9b310`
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
- Community 209
- Community 210
- Community 211
- Community 212
- Community 213
- Community 214
- Community 217
- Community 218
- Community 220
- Community 221
- Community 225
- Community 226
- Community 228
- Community 229
- Community 230
- Community 231
- Community 232
- Community 233
- Community 235
- Community 243
- Community 258
- Community 260

## God Nodes (most connected - your core abstractions)
1. `vitest` - 342 edges
2. `useT()` - 268 edges
3. `react` - 167 edges
4. `Session` - 131 edges
5. `invalid()` - 126 edges
6. `Container` - 117 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `ChatEvent` - 91 edges
10. `createHarness()` - 88 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts
- `TurnRunner` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/TurnRunner.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (248 total, 53 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (36): fakePython(), ON, ChatViewers, ReplyLinks, put(), MachinePort, ProfileBundles, ProviderStatusInfo (+28 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (5): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (102): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, CacheWarning (+94 more)

### Community 4 - "Community 4"
Cohesion: 0.21
Nodes (9): Props, NARROW, nextActive(), placePopover(), TypeAhead, DropList(), DropOption, Props (+1 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (44): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), exportTemplate(), indent(), NOTES (+36 more)

### Community 6 - "Community 6"
Cohesion: 0.09
Nodes (18): existingDir(), newSession(), Origin, RuntimeFactory, SessionEdits, SessionManager, CreateOptions, size() (+10 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (59): NoteRow(), ArchivedChats(), Props, TitlesState, useChatTitles, chatTree(), walk(), list (+51 more)

### Community 8 - "Community 8"
Cohesion: 0.07
Nodes (12): ModelBook, ModelState, ModelStore, Entry, ModelCatalog, setup(), modelSource(), ModelListing (+4 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (45): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+37 more)

### Community 10 - "Community 10"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 11 - "Community 11"
Cohesion: 0.08
Nodes (14): Activity, ActivityTracker, clip(), summaryOf(), setup(), ChatSettle, State, setup() (+6 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (26): AgentToolsDeps, AgentToolsService, service(), BrowserHarnessDeps, BrowserHarnessInstaller, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS (+18 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (23): AgentCapabilities, AgentConfig, AgentSpec, RewindResult, UserInput, AppServer, CodexAppServerConnection, config (+15 more)

### Community 14 - "Community 14"
Cohesion: 0.11
Nodes (17): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+9 more)

### Community 15 - "Community 15"
Cohesion: 0.11
Nodes (13): PortRange, DeckError, ErrorKind, forbidden(), STATUS, unavailable(), WrongPasswordError, HttpPhoneBridge (+5 more)

### Community 16 - "Community 16"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (42): fakePython(), ON, service(), dirs, fixture(), depth(), FileFinder, listProjectFiles() (+34 more)

### Community 18 - "Community 18"
Cohesion: 0.11
Nodes (25): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, askPairing(), Me (+17 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 20 - "Community 20"
Cohesion: 0.09
Nodes (24): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parts() (+16 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (24): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), clip() (+16 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (12): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+4 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (27): GitReviewDeps, GitReviewPort, ChatFiles, Deps, GitReviewCli, pathsOf(), RESTORE, GitOutput (+19 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (27): filterEntries(), recoverDirectory(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+19 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (24): PermissionAnswer, IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv() (+16 more)

### Community 26 - "Community 26"
Cohesion: 0.08
Nodes (25): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+17 more)

### Community 27 - "Community 27"
Cohesion: 0.03
Nodes (74): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), OpenChatButton() (+66 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (20): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+12 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (36): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents(), Block (+28 more)

### Community 30 - "Community 30"
Cohesion: 0.13
Nodes (16): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), TunnelRequest, tunnelRequest() (+8 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (6): agentPluginTools(), requireService(), createAgentTools(), phone(), self(), shown()

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (41): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+33 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (39): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), AppTurn (+31 more)

### Community 34 - "Community 34"
Cohesion: 0.15
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (19): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+11 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (18): RtkHooks, service(), TokenSavingService, runInstallCommand(), tail(), env, node(), runRtkCommand() (+10 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (33): FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host, info() (+25 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (29): Attachments(), Props, attachmentImageUrl(), KINDS, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, FolderRow() (+21 more)

### Community 41 - "Community 41"
Cohesion: 0.18
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (5): guardedSink(), AgentRun, AntigravityRun, GrokRun, OpenCodeRun

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (27): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+19 more)

### Community 44 - "Community 44"
Cohesion: 0.12
Nodes (12): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), Pending, CodexAppServerProcess, codexArgs() (+4 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (19): MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), folderOf() (+11 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (34): copy(), Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props, transcript() (+26 more)

### Community 48 - "Community 48"
Cohesion: 0.04
Nodes (58): Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf(), DevicesDialog() (+50 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 50 - "Community 50"
Cohesion: 0.05
Nodes (35): resolveCwd(), startWakeSignal(), PendingSecret, SecretBroker, createAgentPort(), engine(), createAuth(), chatServices() (+27 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (23): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+15 more)

### Community 52 - "Community 52"
Cohesion: 0.14
Nodes (5): Active, SignInFlows, SignInService, createSignIn(), SignInFlow

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (45): LoginThrottle, Window, MuseRateLimiter, digest(), safeEqual(), SecurityOptions, clientKey(), FORWARDED (+37 more)

### Community 54 - "Community 54"
Cohesion: 0.05
Nodes (47): runSetup(), PluginRuntime, script, stringEnv(), centralRecord(), collectEntries(), walk(), Done (+39 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (15): RelatedMemory, NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, NoteProps, FolderNode (+7 more)

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (36): UsageReading, fakeQuery(), sink(), dirs, input(), runs, setup(), spec() (+28 more)

### Community 58 - "Community 58"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (13): NetworkHooks, SocksAgent, dial(), TailnetRoute, peerIdOf(), firstOf(), LinkPool, LinkPoolDeps (+5 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 61 - "Community 61"
Cohesion: 0.06
Nodes (11): ChatBook, bookWith(), turn(), walkBack(), chatSink(), SinkHost, ChatTuning, TuningDeps (+3 more)

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (15): TailnetLinkStatus, TailscaleStatus, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions (+7 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (34): chatLabel(), checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost (+26 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (16): liveServices(), ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup() (+8 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (37): agentSecretTools(), SecretDestination, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need() (+29 more)

### Community 70 - "Community 70"
Cohesion: 0.10
Nodes (13): agentGuide(), antigravityDriver, compactOpenCode(), OpenCodeConfig, values(), opencodeDriver, opencodeCommand(), OpenCodeRpc (+5 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (15): agentMemory(), folderAt(), own(), findPath(), folderPath(), subtree(), ensurePath(), importInto() (+7 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (18): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 76 - "Community 76"
Cohesion: 0.07
Nodes (14): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), FactoryDeps (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.09
Nodes (14): terminalIo, dirs, Env, findExecutable(), ProviderStatusResolver, READY, realStatusDeps(), StatusDeps (+6 more)

### Community 78 - "Community 78"
Cohesion: 0.08
Nodes (22): AgentMemoryDeps, AgentMemoryTools, ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup() (+14 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (22): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain(), runExternalShell() (+14 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (48): notFound(), createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes() (+40 more)

### Community 82 - "Community 82"
Cohesion: 0.06
Nodes (27): cutText(), ChatFinder, ChatFinderDeps, ChatSummary, DeepFound, DeepList, ChatPage, messagesOf() (+19 more)

### Community 83 - "Community 83"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 85 - "Community 85"
Cohesion: 0.10
Nodes (17): chatApi, AgentFeaturesSchema, AgentKindSchema, ForkSessionBody, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderStatus (+9 more)

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (25): runShell(), shellWaiting(), waiting, withShellOutput(), ProviderInstall(), install(), socketUrl(), errorBody() (+17 more)

### Community 89 - "Community 89"
Cohesion: 0.15
Nodes (10): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+2 more)

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 92 - "Community 92"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 93 - "Community 93"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 94 - "Community 94"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (11): SessionDirectory, ChatSessions, SessionStorePort, JsonSessionStore, FakeStore, TreeRow, ForkState, SessionsState (+3 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 98 - "Community 98"
Cohesion: 0.05
Nodes (25): ChatService, ChatServiceDeps, shorten(), AccountLimit, AgentPort, ChatEntry, ChatReader, ChatSupport (+17 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (9): setup(), launcherWith(), state, customProfile(), claude, createBuiltin(), codex, createProviderRegistry() (+1 more)

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (13): Mux, StreamHandler, bridge(), PeerSocket, Headers, headersOf(), ServedResponse, serveHttp() (+5 more)

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 102 - "Community 102"
Cohesion: 0.15
Nodes (5): PluginContext, create(), command(), create(), binary()

### Community 103 - "Community 103"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 105 - "Community 105"
Cohesion: 0.07
Nodes (30): AgentSink, antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions, Permission (+22 more)

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (3): context(), FakeChild, ProviderInfoSchema

### Community 107 - "Community 107"
Cohesion: 0.08
Nodes (36): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+28 more)

### Community 108 - "Community 108"
Cohesion: 0.22
Nodes (10): asRecord(), EditPart, firstText(), iconFor(), KIND, PRIMARY, summarize(), text() (+2 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (13): ChatSocket, openChatSocket(), connect(), raw(), send(), wake(), watch(), sessionSocketUrl() (+5 more)

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.13
Nodes (12): AuthDeps, hasher, MemoryStore, AuthStorePort, PasswordHash, PasswordHasherPort, StoredAuth, JsonAuthStore (+4 more)

### Community 113 - "Community 113"
Cohesion: 0.13
Nodes (6): MemoryEmbeddingPort, MemoryRagService, TestEmbedder, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.08
Nodes (13): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 119 - "Community 119"
Cohesion: 0.60
Nodes (4): firstText(), opencodeAccounts(), opencodeAuth(), v2

### Community 120 - "Community 120"
Cohesion: 0.11
Nodes (14): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+6 more)

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, service()

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 123 - "Community 123"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 125 - "Community 125"
Cohesion: 0.14
Nodes (10): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), setup(), setup() (+2 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (10): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock(), Options (+2 more)

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (7): PortAllocator, QueueStore, SessionManagerDeps, ChatLogPort, FileQueueStore, MemoryQueueStore, QueuedMessage

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (32): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), backspace(), BoxEdit, DIGITS (+24 more)

### Community 129 - "Community 129"
Cohesion: 0.25
Nodes (9): machinePath(), Outgoing, readPath(), writePath(), isMuseRequest(), requests, fileRoutes(), ReadQuery (+1 more)

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (9): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.11
Nodes (20): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP, fsDirRoutes(), Query (+12 more)

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (15): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHealthCauseTracksListenerAndProxy(), TestHelperFailureIsVisibleAndClearsReadiness(), TestPipeCarriesBytesBothWays() (+7 more)

### Community 134 - "Community 134"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 135 - "Community 135"
Cohesion: 0.11
Nodes (20): answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse(), DeckNameSchema (+12 more)

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (5): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree, MemoryTreeSchema

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 138 - "Community 138"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 139 - "Community 139"
Cohesion: 0.14
Nodes (4): MuseTokenService, MuseTokenStore, FileMuseTokenStore, directories

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 142 - "Community 142"
Cohesion: 0.06
Nodes (31): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+23 more)

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (15): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema, QueuedMessageSchema (+7 more)

### Community 144 - "Community 144"
Cohesion: 0.07
Nodes (16): ChatRetry, ModelSource, RunState, RetryDeps, RetryPersistence, retryPlan(), now, usage (+8 more)

### Community 145 - "Community 145"
Cohesion: 0.06
Nodes (31): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+23 more)

### Community 146 - "Community 146"
Cohesion: 0.12
Nodes (5): ProcessHandle, ProcessSpec, killTree(), FakeProcess, FakeProcessPort

### Community 149 - "Community 149"
Cohesion: 0.14
Nodes (10): reader(), REPLIES, socks5Connect(), SocksProxy, servers, closers, listen(), proxyTo() (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.13
Nodes (4): ListenerHandlers, listenForPeers(), Wire, wsWire()

### Community 151 - "Community 151"
Cohesion: 0.10
Nodes (7): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore

### Community 152 - "Community 152"
Cohesion: 0.20
Nodes (14): briefingUsed(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders(), walk() (+6 more)

### Community 153 - "Community 153"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 154 - "Community 154"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 156 - "Community 156"
Cohesion: 0.06
Nodes (15): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+7 more)

### Community 157 - "Community 157"
Cohesion: 0.10
Nodes (24): codexGuide(), CodexBin, resolveCodex(), cache, codexCapabilities(), codexDriver, codexLimits(), codexUsage() (+16 more)

### Community 158 - "Community 158"
Cohesion: 0.06
Nodes (35): AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer(), Props, TextBody(), Props (+27 more)

### Community 160 - "Community 160"
Cohesion: 0.11
Nodes (17): invalid(), RawFileEntry, FileReader, kindOf(), isWithin(), resolveBrowse(), resolveInside(), agentChatTools() (+9 more)

### Community 161 - "Community 161"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 163 - "Community 163"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 164 - "Community 164"
Cohesion: 0.16
Nodes (17): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+9 more)

### Community 165 - "Community 165"
Cohesion: 0.24
Nodes (7): focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 166 - "Community 166"
Cohesion: 0.13
Nodes (13): Command, FIELD_KEYS, KNOWN, Translate, Props, CLAUDE, CODEX, KEY_ONLY (+5 more)

### Community 168 - "Community 168"
Cohesion: 0.08
Nodes (11): applyInput(), asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageDriver (+3 more)

### Community 169 - "Community 169"
Cohesion: 0.07
Nodes (4): ChatSettings, RunnerDeps, TurnRunner, McpReloadResult

### Community 170 - "Community 170"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 171 - "Community 171"
Cohesion: 0.13
Nodes (17): toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, museApiRoutes(), CreateBody, DecisionBody (+9 more)

### Community 172 - "Community 172"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 173 - "Community 173"
Cohesion: 0.29
Nodes (9): applyModes(), AuthChange, SavedModes, secretOf(), AuthSource, chooseAuthSource(), AuthMode, DEFAULT_PASSWORD (+1 more)

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.29
Nodes (3): OtpRefused, active(), otpKit()

### Community 178 - "Community 178"
Cohesion: 0.21
Nodes (6): seeded(), setup(), setup(), DeckEvent, fakeMemory(), FakeMemoryStore

### Community 180 - "Community 180"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 181 - "Community 181"
Cohesion: 0.24
Nodes (5): claudeCommand(), deepseekCredits(), create(), create(), binary()

### Community 182 - "Community 182"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 183 - "Community 183"
Cohesion: 0.29
Nodes (9): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+1 more)

### Community 184 - "Community 184"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 185 - "Community 185"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.17
Nodes (11): AuthStatus, AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, MIN_PASSWORD_LENGTH (+3 more)

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 188 - "Community 188"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 189 - "Community 189"
Cohesion: 0.22
Nodes (14): MessageRow, Props, seconds(), messageTime(), show(), Permission, PermissionCard(), answer() (+6 more)

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 192 - "Community 192"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 193 - "Community 193"
Cohesion: 0.42
Nodes (7): ToolGlyph(), SearchIcon(), TerminalIcon(), MessageIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 194 - "Community 194"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 195 - "Community 195"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 199 - "Community 199"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 200 - "Community 200"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 201 - "Community 201"
Cohesion: 0.32
Nodes (5): AUTH_PREFIX, authFailed(), isAuthText(), fold(), user

### Community 202 - "Community 202"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 203 - "Community 203"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 204 - "Community 204"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 207 - "Community 207"
Cohesion: 0.29
Nodes (6): IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 209 - "Community 209"
Cohesion: 0.39
Nodes (3): create(), binary(), setup()

### Community 213 - "Community 213"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 220 - "Community 220"
Cohesion: 0.15
Nodes (18): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+10 more)

### Community 221 - "Community 221"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 225 - "Community 225"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 228 - "Community 228"
Cohesion: 0.15
Nodes (7): textEncoding(), menu, screen, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl(), normalizeUrl()

### Community 229 - "Community 229"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 230 - "Community 230"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 231 - "Community 231"
Cohesion: 0.13
Nodes (21): ephemeralKey(), publicOf(), rawOf(), SigningKey, signingKey(), SPKI, verifySignature(), pc (+13 more)

### Community 232 - "Community 232"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 235 - "Community 235"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **35 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1891 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 23`, `Community 24`, `Community 25`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 40`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 50`, `Community 51`, `Community 53`, `Community 54`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 61`, `Community 63`, `Community 64`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 74`, `Community 76`, `Community 77`, `Community 78`, `Community 80`, `Community 81`, `Community 82`, `Community 83`, `Community 87`, `Community 88`, `Community 89`, `Community 97`, `Community 99`, `Community 103`, `Community 105`, `Community 106`, `Community 107`, `Community 108`, `Community 109`, `Community 110`, `Community 112`, `Community 113`, `Community 115`, `Community 116`, `Community 119`, `Community 120`, `Community 121`, `Community 122`, `Community 125`, `Community 126`, `Community 128`, `Community 129`, `Community 130`, `Community 131`, `Community 134`, `Community 135`, `Community 136`, `Community 137`, `Community 138`, `Community 139`, `Community 140`, `Community 144`, `Community 149`, `Community 151`, `Community 152`, `Community 153`, `Community 154`, `Community 156`, `Community 157`, `Community 158`, `Community 160`, `Community 163`, `Community 164`, `Community 166`, `Community 168`, `Community 171`, `Community 177`, `Community 178`, `Community 180`, `Community 183`, `Community 184`, `Community 188`, `Community 189`, `Community 195`, `Community 197`, `Community 199`, `Community 200`, `Community 201`, `Community 202`, `Community 203`, `Community 209`, `Community 220`, `Community 221`, `Community 228`, `Community 231`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.06126331811263318 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 48` to `Community 128`, `Community 1`, `Community 3`, `Community 4`, `Community 7`, `Community 137`, `Community 9`, `Community 10`, `Community 140`, `Community 20`, `Community 27`, `Community 158`, `Community 32`, `Community 163`, `Community 164`, `Community 165`, `Community 38`, `Community 40`, `Community 46`, `Community 56`, `Community 189`, `Community 199`, `Community 74`, `Community 88`, `Community 101`, `Community 103`, `Community 107`, `Community 122`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.07372549019607844 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 107` to `Community 128`, `Community 1`, `Community 3`, `Community 7`, `Community 9`, `Community 140`, `Community 20`, `Community 27`, `Community 158`, `Community 32`, `Community 38`, `Community 40`, `Community 46`, `Community 48`, `Community 187`, `Community 189`, `Community 196`, `Community 74`, `Community 88`, `Community 220`, `Community 103`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07446808510638298 - nodes in this community are weakly interconnected._