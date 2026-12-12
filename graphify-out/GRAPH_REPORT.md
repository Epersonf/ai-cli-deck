# Graph Report - ai-cli-deck  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6549 nodes · 18979 edges · 214 communities (170 shown, 44 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 919 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e45126c8`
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
- Community 209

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
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (214 total, 44 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (79): SessionDirectory, Tool(), ToolProps, TreeTools(), useAndroidBack(), ImportDialog(), branch(), flip() (+71 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (85): fakePython(), ON, ReplyLinks, MachinePort, ProfileBundles, ProviderStatusInfo, TEMPLATE_SKELETON, Container (+77 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (65): App(), Dialog, ApprovalsPanel(), useApprovals, MemoryApproval(), AppBridge, DeckWindow, useChatNotifications() (+57 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (43): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+35 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (27): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+19 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (53): AndroidBridge, downloadImage(), ImageCard(), Props, ConfirmDelete(), Props, ExplorerOptions(), Props (+45 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (37): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+29 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (58): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+50 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (35): PortAllocator, PortRange, GitPort, createAgentPort(), engine(), createOtp(), chatServices(), defaultShell() (+27 more)

### Community 9 - "Community 9"
Cohesion: 0.08
Nodes (28): AgentSink, antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityPermissions, Permission, AntigravityRpc (+20 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (54): ChatHeader(), Props, ChatPane(), Props, useReportViewing(), ChatState, EMPTY, useChat() (+46 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (29): PermissionAnswer, IdleTimer, InputChannel, withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+21 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (49): copy(), dispatchMessage(), Markdown, openLink(), Props, Props, SendChoice, SteerDialog() (+41 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (47): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+39 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (38): local, remote, MIN_AUDIO_BYTES, Entry, isFolder(), listDirs(), resolveInput(), roots() (+30 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (50): ComposerRow(), MicButton(), recordable(), OptionsToggle(), RISKY, mainAction(), Props, SendButton() (+42 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (32): filterEntries(), Ask, PairingFlow, IGNORED, MAX_FILE_BYTES, TreeOptions, WorkspaceDeps, conflict() (+24 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (22): existingDir(), resolveCwd(), newSession(), recoverDirectory(), removeProfile(), put(), RuntimeFactory, SessionEdits (+14 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (44): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (19): SecureLink, dial(), Head, LinkPool, LinkPoolDeps, Mux, StreamHandler, FakeLink (+11 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (29): GitReviewDeps, GitReviewService, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun (+21 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (26): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+18 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (29): terminalIo, dirs, read(), readLegacyKey(), readSecret(), writeSecret(), createProfileService(), Deps (+21 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (40): ApprovalsBadge(), LoginScreen(), submit(), Mode, Attachments(), Props, ModelFooter(), ToolGlyph() (+32 more)

### Community 24 - "Community 24"
Cohesion: 0.10
Nodes (38): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+30 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (17): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, TaskService, PhonePort (+9 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (9): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, planRewind(), ChatRuntime, RuntimeDeps (+1 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (20): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, runInstallCommand(), env (+12 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (19): killTree(), locate(), antigravityCommand(), Pending, claudeCommand(), CodexAppServerProcess, Pending, codexArgs() (+11 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (8): LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext, FileBriefingStore

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (34): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerNotification() (+26 more)

### Community 32 - "Community 32"
Cohesion: 0.10
Nodes (34): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+26 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (28): draftOf(), DraftState, useDraft, activeToken(), applyToken(), mentionText(), Token, Props (+20 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (20): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, HISTORY (+12 more)

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (15): UserInput, AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput() (+7 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (16): RewindRequest, AgentCapabilities, AgentRun, AgentSpec, RewindResult, fakeQuery(), claudeProjectDir(), spec (+8 more)

### Community 38 - "Community 38"
Cohesion: 0.10
Nodes (29): MemoryExplorer(), treeKey(), briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+21 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (19): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, BUILTIN_PLUGIN_ROOT, bundledManifests() (+11 more)

### Community 40 - "Community 40"
Cohesion: 0.10
Nodes (22): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text(), tunnel() (+14 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (29): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 45 - "Community 45"
Cohesion: 0.14
Nodes (26): AgentMemoryTools, Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom() (+18 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (25): entry(), setup(), WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery (+17 more)

### Community 47 - "Community 47"
Cohesion: 0.10
Nodes (26): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+18 more)

### Community 48 - "Community 48"
Cohesion: 0.15
Nodes (7): RunState, ChatSnapshot, Queued, withSharedCwd(), ChatPage, FileSchema, config

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (14): AgentConfig, Context, compactOpenCode(), OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending (+6 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (17): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, SignInDeps, Props, message(), useLoginFlow(), AuthInfoSchema, FsDirs (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 53 - "Community 53"
Cohesion: 0.14
Nodes (27): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), EMPTY, PreviewState (+19 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (5): root, host(), trackViewport(), Viewport, ViewportHost

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 58 - "Community 58"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 59 - "Community 59"
Cohesion: 0.14
Nodes (8): ChatRetry, RetryDeps, RetryPersistence, RetryTask, RetryTimer, state, runtimeControls(), ChatRetry

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (7): NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NearbyDeck, NetworkStatus, parsePeerAddress()

### Community 61 - "Community 61"
Cohesion: 0.15
Nodes (10): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), ProfileStorePort, BUILTIN_IDS, BUILTIN_TEMPLATES (+2 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (17): checkWav(), WavCheck, wavHeader(), VoicePort, VoiceStatus, audio(), engine(), settled() (+9 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (19): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+11 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (13): MemoryBranch(), Props, View, DRAG_TYPE, FolderProps, FolderRow(), NoteProps, FolderNode (+5 more)

### Community 66 - "Community 66"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (14): ChatActionsDeps, SETTINGS, eventsToTurns(), turnsToEvents(), Origin, RewindPlan, handoverPrompt(), clip() (+6 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (25): addProfile(), ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues(), usage() (+17 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (21): socketUrl(), getToken(), initToken(), ChatSocket, sessionSocketUrl(), SocketHandlers, EventsHandlers, memoryPush() (+13 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (8): agentMemory(), folderAt(), own(), memoryListing(), defined(), MemoryNoteActions, MemoryDeps, MemoryService

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (10): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, JsonAgentToolsStore (+2 more)

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (6): create(), binary(), create(), command(), create(), binary()

### Community 75 - "Community 75"
Cohesion: 0.18
Nodes (25): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+17 more)

### Community 76 - "Community 76"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (17): ChatService, shorten(), toInfo(), IdParams, ListQuery, CHAT_ID, CHAT_META, ChatFormatSchema (+9 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (8): Active, opencode, SignInFlows, AuthCli, LoginChild, LoginKind, setup(), FakeChild

### Community 80 - "Community 80"
Cohesion: 0.10
Nodes (4): SignInService, Provider, PluginAuthentication, LoginSupport

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (23): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf() (+15 more)

### Community 82 - "Community 82"
Cohesion: 0.12
Nodes (21): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+13 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FoundDeck, JsonNetworkStore

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 86 - "Community 86"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 87 - "Community 87"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (16): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+8 more)

### Community 91 - "Community 91"
Cohesion: 0.11
Nodes (18): ProfileDialog(), Props, fieldTexts(), templateName(), AuthBanner(), Props, button(), calls (+10 more)

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 93 - "Community 93"
Cohesion: 0.09
Nodes (8): ChatSettings, Host, autoCompactId(), autoCompactOptions(), STEPS, Props, AgentFeatures, ChatConfig

### Community 94 - "Community 94"
Cohesion: 0.12
Nodes (11): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+3 more)

### Community 95 - "Community 95"
Cohesion: 0.11
Nodes (12): AgentSetup, chatSupport(), defaultChatHome(), AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex (+4 more)

### Community 96 - "Community 96"
Cohesion: 0.11
Nodes (14): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+6 more)

### Community 97 - "Community 97"
Cohesion: 0.20
Nodes (20): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+12 more)

### Community 98 - "Community 98"
Cohesion: 0.16
Nodes (16): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+8 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (3): ChatCompaction, Deps, AgentPort

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (4): AppTurn, CodexAppServerRun, CodexAppServerRunControl, rollout

### Community 101 - "Community 101"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 102 - "Community 102"
Cohesion: 0.15
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 103 - "Community 103"
Cohesion: 0.10
Nodes (17): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, ApiError (+9 more)

### Community 106 - "Community 106"
Cohesion: 0.14
Nodes (10): PluginRuntime, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand() (+2 more)

### Community 107 - "Community 107"
Cohesion: 0.09
Nodes (8): createDeviceTools(), terminal(), IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 108 - "Community 108"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (4): RunnerDeps, TurnRunner, ImageInput, McpReloadResult

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, deviceRouter(), DeviceRouter (+8 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (15): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+7 more)

### Community 113 - "Community 113"
Cohesion: 0.17
Nodes (5): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (11): sink(), dirs, input(), runs, setup(), spec(), dirs, input() (+3 more)

### Community 115 - "Community 115"
Cohesion: 0.12
Nodes (10): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 116 - "Community 116"
Cohesion: 0.19
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), TurnNotice

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (17): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, ChatPartial, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+9 more)

### Community 119 - "Community 119"
Cohesion: 0.10
Nodes (17): Origin, AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBody, CreateSessionBodySchema, ProviderInfoSchema (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.18
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 121 - "Community 121"
Cohesion: 0.22
Nodes (15): call(), Env, readEnv(), HELP, option(), phoneCommand(), phoneHelp(), show() (+7 more)

### Community 122 - "Community 122"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 123 - "Community 123"
Cohesion: 0.29
Nodes (6): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf()

### Community 125 - "Community 125"
Cohesion: 0.15
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 127 - "Community 127"
Cohesion: 0.14
Nodes (16): clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessage (+8 more)

### Community 128 - "Community 128"
Cohesion: 0.13
Nodes (11): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PAIR_CODE_LENGTH, PairingRequestSchema, PairResultSchema (+3 more)

### Community 129 - "Community 129"
Cohesion: 0.22
Nodes (7): FileSchema, McpSdkConfig, McpServers, toSdk(), view(), McpServer, McpServerView

### Community 130 - "Community 130"
Cohesion: 0.13
Nodes (10): MemorySource, CreateMemoryBody, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, MemoryRequestSchema, MemoryTreeSchema (+2 more)

### Community 131 - "Community 131"
Cohesion: 0.24
Nodes (6): BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), VIEWPORT, BROWSER_VIEWPORT

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (6): MemoryFolderActions, dropFolder(), folderOf(), Props, MemoryState, MemoryScope

### Community 133 - "Community 133"
Cohesion: 0.15
Nodes (14): script, isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT, BLOCKS (+6 more)

### Community 135 - "Community 135"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 136 - "Community 136"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (6): BrowserView(), typeLive(), isLead(), textChange(), usePageGestures(), scroll()

### Community 138 - "Community 138"
Cohesion: 0.17
Nodes (13): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput (+5 more)

### Community 139 - "Community 139"
Cohesion: 0.16
Nodes (9): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ScreenText, ScreenTextSchema (+1 more)

### Community 140 - "Community 140"
Cohesion: 0.21
Nodes (6): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 141 - "Community 141"
Cohesion: 0.22
Nodes (5): deepseekCredits(), create(), sdkQuery(), create(), binary()

### Community 143 - "Community 143"
Cohesion: 0.24
Nodes (9): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+1 more)

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (11): label(), exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save() (+3 more)

### Community 145 - "Community 145"
Cohesion: 0.23
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 147 - "Community 147"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 148 - "Community 148"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 150 - "Community 150"
Cohesion: 0.22
Nodes (8): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, request(), ChatUsage

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (3): SessionStorePort, JsonSessionStore, FakeStore

### Community 153 - "Community 153"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 154 - "Community 154"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 155 - "Community 155"
Cohesion: 0.32
Nodes (4): ChatActions, newBody(), chatRoutes(), idOf()

### Community 156 - "Community 156"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 157 - "Community 157"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 158 - "Community 158"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 159 - "Community 159"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.29
Nodes (5): PageDiagnosis, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 168 - "Community 168"
Cohesion: 0.31
Nodes (5): ChatServiceDeps, ChatEntry, ChatReader, ChatTurn, FakeChatReader

### Community 171 - "Community 171"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 174 - "Community 174"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 178 - "Community 178"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 179 - "Community 179"
Cohesion: 0.25
Nodes (7): ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryScopeSchema, EVENTS_WS_PATH, PushMessageSchema

### Community 180 - "Community 180"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 182 - "Community 182"
Cohesion: 0.32
Nodes (6): chatReplay(), Origin, events, origin, replayPrompt(), replay()

### Community 183 - "Community 183"
Cohesion: 0.43
Nodes (5): command(), exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 184 - "Community 184"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 187 - "Community 187"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 189 - "Community 189"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 190 - "Community 190"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 196 - "Community 196"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (3): chatApi, ForkSessionBody, SessionSchema

### Community 202 - "Community 202"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 205 - "Community 205"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1674 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 52`, `Community 53`, `Community 54`, `Community 56`, `Community 59`, `Community 61`, `Community 62`, `Community 63`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 75`, `Community 79`, `Community 81`, `Community 82`, `Community 90`, `Community 91`, `Community 93`, `Community 94`, `Community 95`, `Community 97`, `Community 98`, `Community 100`, `Community 102`, `Community 103`, `Community 113`, `Community 114`, `Community 115`, `Community 116`, `Community 118`, `Community 122`, `Community 125`, `Community 127`, `Community 131`, `Community 133`, `Community 135`, `Community 136`, `Community 137`, `Community 138`, `Community 140`, `Community 143`, `Community 144`, `Community 145`, `Community 147`, `Community 148`, `Community 150`, `Community 153`, `Community 154`, `Community 156`, `Community 157`, `Community 158`, `Community 161`, `Community 162`, `Community 163`, `Community 170`, `Community 178`, `Community 181`, `Community 182`, `Community 183`, `Community 184`, `Community 187`, `Community 189`, `Community 196`, `Community 200`, `Community 208`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03059910626372794 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 18` to `Community 0`, `Community 2`, `Community 5`, `Community 135`, `Community 7`, `Community 137`, `Community 10`, `Community 12`, `Community 15`, `Community 23`, `Community 34`, `Community 38`, `Community 41`, `Community 53`, `Community 188`, `Community 65`, `Community 66`, `Community 197`, `Community 87`, `Community 90`, `Community 91`, `Community 97`, `Community 98`, `Community 111`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04143409188492916 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 2` to `Community 0`, `Community 5`, `Community 135`, `Community 7`, `Community 10`, `Community 12`, `Community 15`, `Community 18`, `Community 23`, `Community 154`, `Community 157`, `Community 34`, `Community 38`, `Community 41`, `Community 50`, `Community 178`, `Community 51`, `Community 53`, `Community 56`, `Community 187`, `Community 65`, `Community 66`, `Community 197`, `Community 82`, `Community 87`, `Community 90`, `Community 91`, `Community 97`, `Community 111`, `Community 122`, `Community 127`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03296321998612075 - nodes in this community are weakly interconnected._