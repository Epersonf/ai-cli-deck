# Graph Report - ai-cli-deck  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6590 nodes · 19091 edges · 226 communities (179 shown, 47 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 947 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f2cba10e`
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
- Community 220
- Community 221

## God Nodes (most connected - your core abstractions)
1. `vitest` - 268 edges
2. `useT()` - 256 edges
3. `react` - 142 edges
4. `Session` - 107 edges
5. `Json` - 93 edges
6. `notFound()` - 93 edges
7. `invalid()` - 92 edges
8. `Container` - 91 edges
9. `createHarness()` - 82 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `AgentSetup` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `Queued` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/MessageQueue.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (226 total, 47 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (104): ChatSessions, FileSchema, App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval() (+96 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (53): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer() (+45 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (88): fakePython(), ON, ReplyLinks, ProfileBundles, ProviderStatusInfo, Container, createApp(), LEVELS (+80 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (59): ChatTasks(), Permission, Question, Props, SteerDialog(), show(), useCacheSend(), PairDialog() (+51 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (76): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+68 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (55): AgentSink, UsageReading, killTree(), locate(), jsonList(), AntigravityPermissions, antigravityCommand(), antigravityPromptUsage() (+47 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (43): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, AgentMemoryTools, ApprovalNotifier (+35 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (34): AgentConfig, AgentSpec, UserInput, AcpResponder, Permission, AppServer, CodexAppServerConnection, config (+26 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (25): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+17 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (37): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+29 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (34): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+26 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (23): existingDir(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory, SessionEdits, SessionManager (+15 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (47): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, TEMPLATE_SKELETON (+39 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (47): copy(), ChatHeader(), dispatchMessage(), Markdown, openLink(), Props, transcript(), useRunCommand() (+39 more)

### Community 14 - "Community 14"
Cohesion: 0.07
Nodes (45): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+37 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (28): DesktopUpdateService, Launch, startWakeSignal(), PortAllocator, createAgentPort(), engine(), createOtp(), chatServices() (+20 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (49): Block, AndroidBridge, downloadImage(), ImageCard(), Props, MessageList(), Props, MessageRow (+41 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (45): ModelFooter(), ToolGlyph(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, EntryIcon(), KINDS (+37 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (36): BrowserInstall(), BrowserView(), typeLive(), frameUrl(), FrameView(), isLead(), textChange(), NewTabMenu() (+28 more)

### Community 19 - "Community 19"
Cohesion: 0.05
Nodes (37): NetworkService, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, ipv4(), KEPT_LOCAL (+29 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (28): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+20 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (42): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+34 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (30): runSetup(), PluginRuntime, Env, pathKey(), prependToPath(), inspectPluginArchive(), installPlugin(), removePlugin() (+22 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (15): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AuthCli, LoginChild (+7 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (34): FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click(), host, info() (+26 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (9): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity (+1 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (18): PermissionAnswer, IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+10 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (28): DevicesDialog(), NearbyList(), useNetwork, PairingRequestHost(), PeerList(), PeerRow(), PeerShortcuts(), SendProfileHost() (+20 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (31): PortRange, DeckError, ErrorKind, forbidden(), invalid(), notFound(), STATUS, WrongPasswordError (+23 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (9): LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext, FileBriefingStore (+1 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (16): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+8 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (4): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start()

### Community 33 - "Community 33"
Cohesion: 0.10
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (26): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+18 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (31): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+23 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (21): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+13 more)

### Community 37 - "Community 37"
Cohesion: 0.09
Nodes (13): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, unavailable() (+5 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (9): BootReceiver, DeckDiagnostics, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm (+1 more)

### Community 39 - "Community 39"
Cohesion: 0.09
Nodes (11): PluginContext, create(), binary(), setup(), create(), command(), create(), binary() (+3 more)

### Community 40 - "Community 40"
Cohesion: 0.12
Nodes (29): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (16): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+8 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (22): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+14 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (28): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl() (+20 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (17): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, tokenSavingWiring() (+9 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (7): ShownCode, NetworkHooks, LinkPool, LinkPoolDeps, PairedWith, PairingAsk, PeerNode

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (28): Explorer, FilesPanel(), Props, FileViewer(), Props, TextBody(), Props, BrowserInput (+20 more)

### Community 49 - "Community 49"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (20): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence(), configOptions (+12 more)

### Community 51 - "Community 51"
Cohesion: 0.10
Nodes (17): claudeCommand(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), deepseekCredits(), create() (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.11
Nodes (18): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), MemoryStore (+10 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (17): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps, FilesPort (+9 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 55 - "Community 55"
Cohesion: 0.11
Nodes (25): MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak(), speak() (+17 more)

### Community 56 - "Community 56"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (8): PageDiagnosis, VIEWPORT, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, BROWSER_VIEWPORT, playwright-core

### Community 59 - "Community 59"
Cohesion: 0.10
Nodes (18): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+10 more)

### Community 60 - "Community 60"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 61 - "Community 61"
Cohesion: 0.12
Nodes (23): MemoryExplorer(), Props, DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle() (+15 more)

### Community 63 - "Community 63"
Cohesion: 0.13
Nodes (19): OtpAccess, OtpAccessDeps, OtpRefused, base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret() (+11 more)

### Community 65 - "Community 65"
Cohesion: 0.10
Nodes (13): terminalIo, script, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), BUILTIN_PLUGIN_ROOT (+5 more)

### Community 66 - "Community 66"
Cohesion: 0.13
Nodes (18): draftOf(), DraftState, useDraft, useDraftText(), isTop(), norm(), parentOf(), parts() (+10 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (12): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult, firstText(), opencodeAccounts() (+4 more)

### Community 68 - "Community 68"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 69 - "Community 69"
Cohesion: 0.10
Nodes (19): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), MachinePort, killTree(), runShell() (+11 more)

### Community 70 - "Community 70"
Cohesion: 0.09
Nodes (6): AgentCapabilities, AgentRun, RewindResult, FakeAgentPort, FakeRun, McpReloadResult

### Community 71 - "Community 71"
Cohesion: 0.13
Nodes (8): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, MemoryState, CreateMemoryBody, MemoryScope

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (20): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+12 more)

### Community 73 - "Community 73"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 74 - "Community 74"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 75 - "Community 75"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (21): install(), StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE (+13 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (16): fold(), searchTools(), ToolEntry, OFF, open(), RTK, Key, load() (+8 more)

### Community 78 - "Community 78"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 79 - "Community 79"
Cohesion: 0.12
Nodes (13): dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+5 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 82 - "Community 82"
Cohesion: 0.15
Nodes (16): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+8 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 84 - "Community 84"
Cohesion: 0.16
Nodes (17): CATALOG, en, MessageKey, Messages, es, fr, it, ja (+9 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (6): BrowserPages, BrowserEngine, BrowserInput, BrowserStatus, toHttpUrl(), FakeBrowserEngine

### Community 88 - "Community 88"
Cohesion: 0.19
Nodes (18): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+10 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (5): SignInService, Provider, LoginSupport, signInRoutes(), idOf()

### Community 90 - "Community 90"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 91 - "Community 91"
Cohesion: 0.12
Nodes (8): AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, createProviderRegistry(), PROVIDERS, codexGuide()

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (14): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+6 more)

### Community 93 - "Community 93"
Cohesion: 0.21
Nodes (19): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+11 more)

### Community 94 - "Community 94"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 95 - "Community 95"
Cohesion: 0.22
Nodes (9): asBadRequest(), BrowserService, PageInfo, browserRoutes(), browserSocket(), messageOf(), BrowserServerMessage, parseBrowserClientMessage() (+1 more)

### Community 96 - "Community 96"
Cohesion: 0.15
Nodes (19): digest(), safeEqual(), SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLoopbackAddress() (+11 more)

### Community 97 - "Community 97"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 101 - "Community 101"
Cohesion: 0.17
Nodes (12): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+4 more)

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (10): FileChatLog, AgentKind, AutoCompact, ChatEventSchema, Effort, EffortSchema, ModelChoiceSchema, AssistantImageEventSchema (+2 more)

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (15): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), ImageInputSchema (+7 more)

### Community 105 - "Community 105"
Cohesion: 0.17
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 106 - "Community 106"
Cohesion: 0.17
Nodes (13): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+5 more)

### Community 107 - "Community 107"
Cohesion: 0.15
Nodes (4): GrokConfig, GrokRpc, Pending, GrokSession

### Community 108 - "Community 108"
Cohesion: 0.12
Nodes (7): active(), Client, OtpThrottle, setup(), hasher, MemoryAuthStore, otpKit()

### Community 109 - "Community 109"
Cohesion: 0.17
Nodes (5): UsageHistoryStore, Cache, UsageMeter, FileUsageHistoryStore, UsageHistory

### Community 110 - "Community 110"
Cohesion: 0.16
Nodes (5): compactOpenCode(), OpenCodeConfig, values(), Pending, OpenCodeSession

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (22): build, appId, asar, directories, extraResources, files, npmRebuild, nsis (+14 more)

### Community 112 - "Community 112"
Cohesion: 0.16
Nodes (7): Queued, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, QueuedMessage, QueuedMessageSchema

### Community 113 - "Community 113"
Cohesion: 0.17
Nodes (9): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+1 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (5): antigravityAuth(), AntigravityConfig, AntigravityRpc, Pending, AntigravitySession

### Community 115 - "Community 115"
Cohesion: 0.18
Nodes (14): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+6 more)

### Community 116 - "Community 116"
Cohesion: 0.23
Nodes (11): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+3 more)

### Community 118 - "Community 118"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 119 - "Community 119"
Cohesion: 0.23
Nodes (14): LiveCode(), CodeBar(), submit(), Mode, formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft() (+6 more)

### Community 120 - "Community 120"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 122 - "Community 122"
Cohesion: 0.15
Nodes (5): ChatActions, newBody(), SETTINGS, turnsToEvents(), OpenChatBody

### Community 123 - "Community 123"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (16): LoginBody, LoginFailure, ModeChangedSchema, TriesSchema, WaitSchema, ApiError, AuthStatus, AuthStatusSchema (+8 more)

### Community 125 - "Community 125"
Cohesion: 0.13
Nodes (18): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+10 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 127 - "Community 127"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 128 - "Community 128"
Cohesion: 0.20
Nodes (11): ChatActionsDeps, eventsToTurns(), handoverPrompt(), clip(), header(), sections(), origin, transcript() (+3 more)

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (5): NetworkServiceDeps, Open, PairingRequests, setup(), PairingRequest

### Community 131 - "Community 131"
Cohesion: 0.23
Nodes (8): MemoryBranch(), Props, View, FolderNode, RootNode, Props, MemoryEntry, MemoryFolder

### Community 132 - "Community 132"
Cohesion: 0.19
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 133 - "Community 133"
Cohesion: 0.20
Nodes (8): ChatService, shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, SessionChat

### Community 134 - "Community 134"
Cohesion: 0.18
Nodes (10): checkWav(), WavCheck, VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery (+2 more)

### Community 135 - "Community 135"
Cohesion: 0.15
Nodes (3): QueryLike, cutRun(), stopAnswer()

### Community 136 - "Community 136"
Cohesion: 0.16
Nodes (11): now, usage, CacheWarning, cacheWarning(), now, Props, ChatState, ChatTask (+3 more)

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (5): SecureLink, Head, FakeLink, show(), Demo()

### Community 138 - "Community 138"
Cohesion: 0.22
Nodes (3): ReleaseUpdater, electron, electron-updater

### Community 139 - "Community 139"
Cohesion: 0.24
Nodes (4): MemoryStorePort, JsonMemoryStore, tree, MemoryTree

### Community 140 - "Community 140"
Cohesion: 0.19
Nodes (10): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.23
Nodes (7): StoredAuth, createAuth(), JsonAuthStore, StoredAuthSchema, assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 145 - "Community 145"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 146 - "Community 146"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 147 - "Community 147"
Cohesion: 0.14
Nodes (11): chatApi, CHAT_ID, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema, OpenChatBodySchema (+3 more)

### Community 148 - "Community 148"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 149 - "Community 149"
Cohesion: 0.15
Nodes (12): ApprovalDecisionSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema (+4 more)

### Community 152 - "Community 152"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 153 - "Community 153"
Cohesion: 0.22
Nodes (5): PreviewService, PreviewTarget, isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 156 - "Community 156"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 159 - "Community 159"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 160 - "Community 160"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (5): CodexBin, resolveCodex(), cache, codexCapabilities(), codexDriver

### Community 162 - "Community 162"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (8): AuthInfoSchema, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema, SignInMethodSchema, StartSignInBodySchema

### Community 164 - "Community 164"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 166 - "Community 166"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 167 - "Community 167"
Cohesion: 0.44
Nodes (6): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView()

### Community 169 - "Community 169"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 173 - "Community 173"
Cohesion: 0.31
Nodes (4): Line, linesOf(), memoryBriefing(), MEMORY_LIMITS

### Community 174 - "Community 174"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 176 - "Community 176"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 178 - "Community 178"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 180 - "Community 180"
Cohesion: 0.32
Nodes (4): ChatServiceDeps, ChatEntry, ChatReader, FakeChatReader

### Community 181 - "Community 181"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 183 - "Community 183"
Cohesion: 0.39
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 185 - "Community 185"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 187 - "Community 187"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 188 - "Community 188"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 191 - "Community 191"
Cohesion: 0.52
Nodes (5): save(), mcpBody(), McpForm, parseArgs(), parsePairs()

### Community 192 - "Community 192"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 193 - "Community 193"
Cohesion: 0.33
Nodes (6): scripts, build, build:main, build:server, dist:win, typecheck

### Community 197 - "Community 197"
Cohesion: 0.47
Nodes (3): autoCompactId(), autoCompactOptions(), STEPS

### Community 198 - "Community 198"
Cohesion: 0.53
Nodes (4): runningCount(), TaskEvent, tasksFrom(), upsertTask()

### Community 201 - "Community 201"
Cohesion: 0.53
Nodes (6): PasswordSection(), apply(), load(), remove(), submit(), clearToken()

### Community 203 - "Community 203"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 205 - "Community 205"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 207 - "Community 207"
Cohesion: 0.50
Nodes (3): ImportDialog(), branch(), flip()

### Community 209 - "Community 209"
Cohesion: 0.70
Nodes (5): useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 211 - "Community 211"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 212 - "Community 212"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 217 - "Community 217"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1653 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 27`, `Community 28`, `Community 29`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 42`, `Community 43`, `Community 47`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 55`, `Community 56`, `Community 59`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 69`, `Community 72`, `Community 77`, `Community 79`, `Community 82`, `Community 84`, `Community 87`, `Community 88`, `Community 91`, `Community 92`, `Community 93`, `Community 96`, `Community 97`, `Community 99`, `Community 101`, `Community 102`, `Community 103`, `Community 106`, `Community 108`, `Community 109`, `Community 113`, `Community 115`, `Community 119`, `Community 120`, `Community 121`, `Community 123`, `Community 124`, `Community 127`, `Community 128`, `Community 130`, `Community 134`, `Community 135`, `Community 136`, `Community 137`, `Community 139`, `Community 140`, `Community 144`, `Community 145`, `Community 146`, `Community 148`, `Community 153`, `Community 155`, `Community 159`, `Community 160`, `Community 161`, `Community 162`, `Community 166`, `Community 167`, `Community 169`, `Community 173`, `Community 176`, `Community 179`, `Community 181`, `Community 185`, `Community 187`, `Community 190`, `Community 191`, `Community 192`, `Community 197`, `Community 198`, `Community 199`, `Community 202`, `Community 203`, `Community 204`, `Community 215`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `DECK_HOST`, `DECK_STATIC_DIR` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.027220364176885916 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 0`, `Community 4`, `Community 13`, `Community 16`, `Community 17`, `Community 146`, `Community 18`, `Community 24`, `Community 27`, `Community 167`, `Community 48`, `Community 55`, `Community 186`, `Community 61`, `Community 66`, `Community 201`, `Community 205`, `Community 77`, `Community 207`, `Community 209`, `Community 83`, `Community 84`, `Community 92`, `Community 93`, `Community 116`, `Community 119`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.029226272881095215 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 3` to `Community 0`, `Community 4`, `Community 13`, `Community 16`, `Community 145`, `Community 17`, `Community 146`, `Community 18`, `Community 24`, `Community 27`, `Community 155`, `Community 162`, `Community 167`, `Community 44`, `Community 47`, `Community 48`, `Community 176`, `Community 55`, `Community 56`, `Community 61`, `Community 66`, `Community 199`, `Community 77`, `Community 83`, `Community 92`, `Community 93`, `Community 116`, `Community 119`, `Community 120`, `Community 121`, `Community 123`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04477611940298507 - nodes in this community are weakly interconnected._