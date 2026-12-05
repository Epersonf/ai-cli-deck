# Graph Report - ai-cli-deck  (2026-12-05)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6381 nodes · 18646 edges · 212 communities (175 shown, 37 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 905 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d30d3175`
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
- Community 208

## God Nodes (most connected - your core abstractions)
1. `vitest` - 251 edges
2. `useT()` - 246 edges
3. `react` - 135 edges
4. `Session` - 104 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 88 edges
9. `createHarness()` - 79 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (212 total, 37 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (68): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), SendProfileState, useSendProfile, NoteRow() (+60 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (61): ChatTasks(), ConfirmRequest, ConfirmState, useConfirm, DevicesDialog(), NearbyList(), useNetwork, PairDialog() (+53 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (32): SessionDirectory, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory (+24 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (40): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+32 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (23): AgentLauncher, setup(), LauncherDeps, launcherWith(), state, parseAutoCompact(), BriefingBook, BriefingSnapshot (+15 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (23): asLimits(), LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook, ModelState (+15 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (60): ACCEPT, Attachments(), Props, ChatPane(), Props, useReportViewing(), stop(), coarse() (+52 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (56): Client, AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates() (+48 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (45): fakePython(), ON, ChatViewers, DeviceRequest, ProfileBundles, ProviderStatusInfo, Container, registerErrorHandler() (+37 more)

### Community 9 - "Community 9"
Cohesion: 0.06
Nodes (30): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+22 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (26): AgentToolsService, service(), GraphifyInstaller, RtkHooks, RtkHooksDeps, Target, TARGETS, service() (+18 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (12): AgentRun, AgentSink, AgentSpec, PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun (+4 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (29): SecureLink, viaLink(), viaSelf(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler (+21 more)

### Community 13 - "Community 13"
Cohesion: 0.07
Nodes (43): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+35 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (47): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+39 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (32): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), ChatService, ChatServiceDeps, shorten() (+24 more)

### Community 16 - "Community 16"
Cohesion: 0.10
Nodes (20): antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession (+12 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (31): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), runSetup(), TemplateStorePort (+23 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (51): AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, seconds(), Permission, PermissionCard() (+43 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (32): ConfirmDelete(), Props, ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs() (+24 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (39): resolveCwd(), OtpRefused, removeProfile(), conflict(), DeckError, ErrorKind, forbidden(), invalid() (+31 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (39): App(), Dialog, openProfile(), LoginScreen(), AppBridge, DeckWindow, useChatNotifications(), ConfirmHost() (+31 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (24): AgentToolsDeps, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, Limit, local, remote, script (+16 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (43): ModelFooter(), Explorer, FilesPanel(), Props, FileViewer(), Props, TextBody(), Props (+35 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (29): UsageReading, fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS (+21 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (19): PluginContext, create(), binary(), deepseekCredits(), create(), sdkQuery(), create(), binary() (+11 more)

### Community 26 - "Community 26"
Cohesion: 0.05
Nodes (22): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, FilesPort (+14 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (41): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+33 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (26): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), chatReplay() (+18 more)

### Community 29 - "Community 29"
Cohesion: 0.06
Nodes (29): npmHelp(), SetupIo, setupProvider(), claude, findExecutable(), ProviderStatusResolver, StatusDeps, deps() (+21 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (24): startWakeSignal(), PortAllocator, PortRange, createAgentPort(), engine(), createOtp(), chatServices(), defaultShell() (+16 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (21): NetworkService, NetworkServiceDeps, Ask, FoundDeck, NetworkNode, PendingAsk, NetworkStore, DeckNameSchema (+13 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (23): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), put(), ProfileStorePort, BUILTIN_IDS (+15 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (18): IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+10 more)

### Community 35 - "Community 35"
Cohesion: 0.10
Nodes (35): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+27 more)

### Community 36 - "Community 36"
Cohesion: 0.10
Nodes (40): notFound(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools() (+32 more)

### Community 37 - "Community 37"
Cohesion: 0.11
Nodes (10): ChatBook, ChatEdits, ChatSettings, RunState, Queued, RuntimeDeps, config, Props (+2 more)

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (31): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (24): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+16 more)

### Community 40 - "Community 40"
Cohesion: 0.10
Nodes (22): killTree(), locate(), claudeCommand(), Pending, codexArgs(), codexConfigArgs(), SANDBOX, toml() (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (29): copy(), ChatHeader(), dispatchMessage(), Markdown, openLink(), Props, transcript(), useRunCommand() (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.11
Nodes (29): MicButton(), recordable(), CATALOG, en, MessageKey, Messages, es, fr (+21 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (23): jsonCall(), jsonOf(), parse(), text(), deviceRouter(), DeviceRouter, request(), target() (+15 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (14): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+6 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (23): MemoryExplorer(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+15 more)

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (30): clamp(), PageState, streamUrl(), useBrowserStream(), match, socketUrl(), getToken(), ChatSocket (+22 more)

### Community 47 - "Community 47"
Cohesion: 0.11
Nodes (27): AgentMemoryTools, Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom() (+19 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (12): agentMemory(), folderAt(), own(), MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService (+4 more)

### Community 49 - "Community 49"
Cohesion: 0.13
Nodes (29): BrowserInstall(), FrameView(), Props, NewTabMenu(), Props, PreviewPanel(), Props, currentUrl() (+21 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 53 - "Community 53"
Cohesion: 0.10
Nodes (15): AgentConfig, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+7 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (4): ChatRuntime, TurnRunner, ImageInput, McpReloadResult

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (20): PairingFlow, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl() (+12 more)

### Community 57 - "Community 57"
Cohesion: 0.11
Nodes (14): UserInput, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+6 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (22): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+14 more)

### Community 59 - "Community 59"
Cohesion: 0.12
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (13): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+5 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (11): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), connect(), setupAgents(), FakeBrowserEngine, memoryAccess() (+3 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (18): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginHooks, PluginInstallResult, PluginRuntime, isCode(), packageGraph() (+10 more)

### Community 66 - "Community 66"
Cohesion: 0.17
Nodes (27): ChatTurn, HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf() (+19 more)

### Community 67 - "Community 67"
Cohesion: 0.13
Nodes (18): str(), clip(), itemEvents(), mapCodexLine(), resultOf(), TOOL_TYPES, toolOf(), CodexState (+10 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (13): MemoryBranch(), Props, View, DRAG_TYPE, FolderProps, FolderRow(), NoteProps, FolderNode (+5 more)

### Community 70 - "Community 70"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.13
Nodes (16): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), treeKey(), useMemory (+8 more)

### Community 76 - "Community 76"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 77 - "Community 77"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (6): ChatTuning, TuningDeps, runtimeWiring(), replay(), TurnNotice, RunnerDeps

### Community 81 - "Community 81"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 82 - "Community 82"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (15): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), McpNameSchema, McpReloadResultSchema, McpServer (+7 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (5): PluginAuthentication, LoginChild, context(), setup(), FakeChild

### Community 86 - "Community 86"
Cohesion: 0.11
Nodes (19): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+11 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (16): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+8 more)

### Community 88 - "Community 88"
Cohesion: 0.15
Nodes (6): Active, SignInFlows, SignInService, signInRoutes(), idOf(), SignInFlow

### Community 89 - "Community 89"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 90 - "Community 90"
Cohesion: 0.16
Nodes (9): grokAuth(), grokDriver, grokCommand(), GrokRpc, Pending, cliModels(), grokModels(), grokSessionModels() (+1 more)

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, AgentSetup, AuthCli, LoginKind, message(), useLoginFlow() (+1 more)

### Community 93 - "Community 93"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 94 - "Community 94"
Cohesion: 0.16
Nodes (6): OpenCodeConfig, values(), OpenCodeRpc, Pending, modelListing(), opencodeModels()

### Community 95 - "Community 95"
Cohesion: 0.16
Nodes (16): canSpeak(), speak(), speakable(), stopSpeaking(), useReadAloud(), VoiceToggles(), StatusSchema, voiceApi (+8 more)

### Community 98 - "Community 98"
Cohesion: 0.16
Nodes (5): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (13): MachinePort, killTree(), runShell(), ShellOptions, IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody (+5 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (14): FlowStepper(), KeyForm(), LoginStartButton(), SignInDialog(), refresh(), succeeded(), DialogActions(), Disclosure() (+6 more)

### Community 102 - "Community 102"
Cohesion: 0.11
Nodes (22): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0, playwright-core@^1.64.1 (+14 more)

### Community 103 - "Community 103"
Cohesion: 0.17
Nodes (6): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT

### Community 104 - "Community 104"
Cohesion: 0.16
Nodes (13): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+5 more)

### Community 105 - "Community 105"
Cohesion: 0.26
Nodes (17): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+9 more)

### Community 106 - "Community 106"
Cohesion: 0.17
Nodes (9): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+1 more)

### Community 107 - "Community 107"
Cohesion: 0.14
Nodes (15): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+7 more)

### Community 108 - "Community 108"
Cohesion: 0.12
Nodes (20): devDependencies, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1, name, private (+12 more)

### Community 109 - "Community 109"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 111 - "Community 111"
Cohesion: 0.13
Nodes (9): BrowserView(), typeLive(), Props, isLead(), textChange(), Box, usePageGestures(), scroll() (+1 more)

### Community 113 - "Community 113"
Cohesion: 0.15
Nodes (6): Open, PairingRequests, setup(), unavailable(), ShownCode, PairingRequest

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 115 - "Community 115"
Cohesion: 0.18
Nodes (12): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), createTemplateProvider(), envFor(), ownHome() (+4 more)

### Community 116 - "Community 116"
Cohesion: 0.19
Nodes (12): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.17
Nodes (14): mainAction(), Props, SendButton(), show(), base, CloseIcon(), CopyIcon(), DownIcon() (+6 more)

### Community 118 - "Community 118"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (17): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.30
Nodes (4): asBadRequest(), BrowserService, PageInfo, browserRoutes()

### Community 121 - "Community 121"
Cohesion: 0.12
Nodes (3): Controls, runtimeControls(), ChatPartial

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (5): MemoryStorePort, JsonMemoryStore, FakeMemoryStore, MemoryTree, MemoryTreeSchema

### Community 124 - "Community 124"
Cohesion: 0.17
Nodes (8): PasswordHash, PasswordHasherPort, createAuth(), JsonAuthStore, ScryptHasher, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 125 - "Community 125"
Cohesion: 0.14
Nodes (10): signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (13): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+5 more)

### Community 128 - "Community 128"
Cohesion: 0.25
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.19
Nodes (8): proxyCookie(), rewriteText(), site, textEncoding(), isDeck(), NO_BODY, PROXY_HOST, relay()

### Community 131 - "Community 131"
Cohesion: 0.15
Nodes (14): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, zustand@^5.0.16, styles, token (+6 more)

### Community 132 - "Community 132"
Cohesion: 0.17
Nodes (10): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.19
Nodes (12): button(), calls, click(), host, info(), manifest, mount(), ready() (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.24
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 135 - "Community 135"
Cohesion: 0.15
Nodes (9): Props, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.15
Nodes (13): ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema (+5 more)

### Community 137 - "Community 137"
Cohesion: 0.18
Nodes (5): GitReviewDeps, GitReviewPort, Props, GitChange, GitReview

### Community 138 - "Community 138"
Cohesion: 0.23
Nodes (7): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer()

### Community 140 - "Community 140"
Cohesion: 0.20
Nodes (4): PlaywrightEngine, GitOutput, runGit(), workspaceServices()

### Community 141 - "Community 141"
Cohesion: 0.20
Nodes (5): pluginContext(), agentEnv(), loginEnv(), statusEnv(), startPluginLogin()

### Community 142 - "Community 142"
Cohesion: 0.19
Nodes (5): acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 143 - "Community 143"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 144 - "Community 144"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 145 - "Community 145"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 146 - "Community 146"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 148 - "Community 148"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 149 - "Community 149"
Cohesion: 0.24
Nodes (9): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.32
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 152 - "Community 152"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 153 - "Community 153"
Cohesion: 0.24
Nodes (3): GitReviewCli, pathsOf(), GitDiff

### Community 154 - "Community 154"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 155 - "Community 155"
Cohesion: 0.24
Nodes (4): active(), hasher, MemoryAuthStore, otpKit()

### Community 156 - "Community 156"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 157 - "Community 157"
Cohesion: 0.35
Nodes (7): attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 159 - "Community 159"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 160 - "Community 160"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 161 - "Community 161"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 163 - "Community 163"
Cohesion: 0.24
Nodes (8): @fastify/websocket@^11.3.6, previewProxyRoutes(), cleanup, port(), proxy(), site(), proxySocket(), @fastify/websocket

### Community 167 - "Community 167"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 168 - "Community 168"
Cohesion: 0.31
Nodes (8): varsFor(), template, fieldVars(), fillText(), hostOf(), strings(), TEMPLATE_VARS, templateProblems()

### Community 169 - "Community 169"
Cohesion: 0.27
Nodes (6): FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy()

### Community 171 - "Community 171"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 172 - "Community 172"
Cohesion: 0.27
Nodes (6): RetryBanner(), action(), host, show(), state, useNow()

### Community 173 - "Community 173"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 175 - "Community 175"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 177 - "Community 177"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 178 - "Community 178"
Cohesion: 0.44
Nodes (5): RESTORE, newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ()

### Community 180 - "Community 180"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 181 - "Community 181"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 182 - "Community 182"
Cohesion: 0.46
Nodes (6): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi()

### Community 183 - "Community 183"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 184 - "Community 184"
Cohesion: 0.43
Nodes (5): codexModels(), configModel(), parseCatalog(), Row, RunCodex

### Community 187 - "Community 187"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 188 - "Community 188"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 189 - "Community 189"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 191 - "Community 191"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 193 - "Community 193"
Cohesion: 0.47
Nodes (3): AgentCapabilities, RewindResult, FakeAgentPort

### Community 195 - "Community 195"
Cohesion: 0.33
Nodes (4): react-dom@^19.3.1, host, show(), react-dom

### Community 196 - "Community 196"
Cohesion: 0.47
Nodes (3): autoCompactId(), autoCompactOptions(), STEPS

### Community 197 - "Community 197"
Cohesion: 0.67
Nodes (4): mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 198 - "Community 198"
Cohesion: 0.47
Nodes (4): Choice, ChoiceSheet(), Props, ChevronIcon()

### Community 199 - "Community 199"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 200 - "Community 200"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 201 - "Community 201"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 205 - "Community 205"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `host`, `RFC-6238`, `RFC-4226`, `RFC-4648`, `RFC-6238` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 9` to `Community 0`, `Community 1`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 13`, `Community 14`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 33`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 53`, `Community 55`, `Community 56`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 70`, `Community 72`, `Community 85`, `Community 86`, `Community 87`, `Community 90`, `Community 95`, `Community 98`, `Community 103`, `Community 105`, `Community 106`, `Community 107`, `Community 110`, `Community 111`, `Community 113`, `Community 114`, `Community 117`, `Community 118`, `Community 126`, `Community 128`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 134`, `Community 135`, `Community 142`, `Community 144`, `Community 145`, `Community 146`, `Community 152`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 159`, `Community 163`, `Community 164`, `Community 166`, `Community 167`, `Community 168`, `Community 169`, `Community 171`, `Community 172`, `Community 178`, `Community 180`, `Community 182`, `Community 183`, `Community 184`, `Community 187`, `Community 191`, `Community 195`, `Community 196`, `Community 197`, `Community 208`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `host`, `RFC-6238`, `RFC-4226` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.039978213507625274 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 1` to `Community 0`, `Community 6`, `Community 7`, `Community 14`, `Community 145`, `Community 18`, `Community 19`, `Community 21`, `Community 23`, `Community 29`, `Community 41`, `Community 42`, `Community 172`, `Community 45`, `Community 49`, `Community 58`, `Community 186`, `Community 69`, `Community 70`, `Community 199`, `Community 198`, `Community 75`, `Community 95`, `Community 100`, `Community 104`, `Community 105`, `Community 111`, `Community 116`, `Community 117`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.040903225806451615 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 1` to `Community 0`, `Community 131`, `Community 133`, `Community 6`, `Community 7`, `Community 14`, `Community 145`, `Community 18`, `Community 19`, `Community 21`, `Community 23`, `Community 157`, `Community 29`, `Community 159`, `Community 41`, `Community 42`, `Community 172`, `Community 45`, `Community 46`, `Community 49`, `Community 180`, `Community 58`, `Community 195`, `Community 69`, `Community 70`, `Community 198`, `Community 75`, `Community 92`, `Community 95`, `Community 96`, `Community 100`, `Community 104`, `Community 105`, `Community 108`, `Community 110`, `Community 111`, `Community 116`, `Community 117`, `Community 118`, `Community 125`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04214424263798272 - nodes in this community are weakly interconnected._