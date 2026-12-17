# Graph Report - ai-cli-deck-orchestration  (2026-12-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6865 nodes · 19883 edges · 214 communities (172 shown, 42 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 981 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dcb7f5d3`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 281 edges
2. `useT()` - 264 edges
3. `react` - 145 edges
4. `Session` - 125 edges
5. `invalid()` - 100 edges
6. `notFound()` - 98 edges
7. `Container` - 96 edges
8. `Json` - 93 edges
9. `ChatEvent` - 83 edges
10. `createHarness()` - 82 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `TemplateService` --references--> `ProfileTemplate`  [EXTRACTED]
  apps/server/src/application/TemplateService.ts → packages/shared/src/template.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (214 total, 42 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (119): ON, LoginThrottle, Window, ReplyLinks, checkWav(), WavCheck, VoicePort, MachinePort (+111 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (44): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, ChatRetry, planRewind(), ChatRuntime (+36 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (86): App(), Dialog, LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog() (+78 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (47): AgentSink, UserInput, antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, AntigravityPermissions (+39 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (49): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+41 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (68): ApprovalsBadge(), ApprovalsPanel(), useApprovals, ChatHeader(), ChatPane(), Props, useReportViewing(), useChat() (+60 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (38): AgentLauncher, setup(), launcherWith(), state, talked(), later, talked(), theChat (+30 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (50): MemoryApproval(), onActivity(), working, ArchivedChats(), Props, TitlesState, useChatTitles, groupSessions() (+42 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (31): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), removeProfile() (+23 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (25): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), ModelBook (+17 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (26): AgentCapabilities, AgentConfig, AgentPort, AgentRun, AgentSpec, RewindResult, AgentSetup, fakeQuery() (+18 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (46): resolveCwd(), startWakeSignal(), PortAllocator, PortRange, PreviewService, PreviewTarget, GitPort, createOtp() (+38 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (40): AgentMemoryTools, Line, linesOf(), memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder() (+32 more)

### Community 13 - "Community 13"
Cohesion: 0.04
Nodes (29): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume() (+21 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (48): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+40 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (33): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), TemplateService, setup(), ProfileStorePort (+25 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (50): ComposerRow(), MicButton(), recordable(), OptionsToggle(), RISKY, mainAction(), Props, SendButton() (+42 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (42): ImportDialog(), branch(), flip(), Props, View, MemoryHost(), MemoryPage(), MemoryExplorer() (+34 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (26): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), RtkHooks (+18 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (51): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, proxyCookie(), FORWARDED, Incoming (+43 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (38): BrowserInstall(), BrowserView(), typeLive(), frameUrl(), FrameView(), isLead(), textChange(), NewTabMenu() (+30 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (45): ModePlates(), Attachments(), Props, OriginTag(), TodoPanel(), ToolGlyph(), ToolKind, previewUrl() (+37 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (29): chatLabel(), checkTarget(), Resolve, resolveHost(), createWebhook(), internalV4(), inV4(), isInternalAddress() (+21 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (9): guardedSink(), PermissionAnswer, InputChannel, AskOptions, ClaudePermissions, Waiting, ClaudeRun, GrokRun (+1 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (39): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+31 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (24): IdleTimer, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+16 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (34): ExplorerOptions(), Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute() (+26 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (34): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceService, forbidden() (+26 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (24): createAuth(), JsonAuthStore, StoredAuthSchema, python, tree, FileSchema, FileSchema, FileSchema (+16 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (39): runSetup(), PluginRuntime, script, centralRecord(), collectEntries(), walk(), Done, dosTime() (+31 more)

### Community 30 - "Community 30"
Cohesion: 0.06
Nodes (36): BackWindow, handlers, ProfileDialog(), Props, fieldTexts(), templateName(), AuthBanner(), Props (+28 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (25): killTree(), locate(), claudeCommand(), CodexAppServerError, CodexAppServerProcess, Pending, codexArgs(), codexConfigArgs() (+17 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (29): cutText(), ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions (+21 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (37): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), ModelFooter(), runShell(), shellWaiting() (+29 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (23): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+15 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (9): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity (+1 more)

### Community 36 - "Community 36"
Cohesion: 0.06
Nodes (23): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), fakePython(), service(), GraphifyDeps (+15 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (33): Markdown, openLink(), Props, ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, copy() (+25 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (19): viaLink(), viaSelf(), Mux, bridge(), PeerSocket, Headers, TunnelRequest, tunnelRequest() (+11 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (9): LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+1 more)

### Community 41 - "Community 41"
Cohesion: 0.06
Nodes (29): QueueStore, FileQueueStore, FileSchema, MemoryQueueStore, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, Effort (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (30): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, AgentFeaturesSchema, AgentKindSchema (+22 more)

### Community 43 - "Community 43"
Cohesion: 0.06
Nodes (4): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start()

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (23): ChatActions, newBody(), SETTINGS, turnsToEvents(), ChatService, ChatServiceDeps, shorten(), toInfo() (+15 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (27): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+19 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (29): draftOf(), DraftState, useDraft, useDraftText(), FileViewer(), Props, TextBody(), mentionInChat() (+21 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (15): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, dial(), answerQueries(), Beacon (+7 more)

### Community 48 - "Community 48"
Cohesion: 0.09
Nodes (19): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, ipv4(), KEPT_LOCAL, keptLocal() (+11 more)

### Community 49 - "Community 49"
Cohesion: 0.12
Nodes (34): clip(), header(), sections(), origin, transcript(), TranscriptOrigin, ChatEntry, ChatReader (+26 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (19): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, dirs, AGENT_GUIDE, Env (+11 more)

### Community 51 - "Community 51"
Cohesion: 0.08
Nodes (17): withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels(), endpointModels(), Fetcher, idsOf() (+9 more)

### Community 52 - "Community 52"
Cohesion: 0.07
Nodes (9): BootReceiver, DeckDiagnostics, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm (+1 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (12): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AuthCli, LoginChild (+4 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (15): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, runGit(), newFileDiff() (+7 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 58 - "Community 58"
Cohesion: 0.11
Nodes (11): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (21): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+13 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (26): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+18 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (15): agentMemory(), folderAt(), own(), conflict(), notFound(), Entry, isFolder(), listDirs() (+7 more)

### Community 62 - "Community 62"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (3): ChatCompaction, Deps, MessageQueue

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (5): root, host(), trackViewport(), Viewport, ViewportHost

### Community 66 - "Community 66"
Cohesion: 0.08
Nodes (9): ListenerHandlers, listenForPeers(), tunnel(), memoryWires(), make(), Wire, wsWire(), cleanup (+1 more)

### Community 67 - "Community 67"
Cohesion: 0.10
Nodes (13): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+5 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (10): ChatOrchestration, ChatOrchestrationDeps, many(), setup(), ChatWatch, setup(), setup(), fakeSessions() (+2 more)

### Community 69 - "Community 69"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 70 - "Community 70"
Cohesion: 0.15
Nodes (23): autoCompactId(), autoCompactOptions(), STEPS, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band() (+15 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (5): SinkHost, UsageHistoryStore, Cache, UsageMeter, UsageHistory

### Community 74 - "Community 74"
Cohesion: 0.12
Nodes (7): PluginContext, create(), binary(), create(), command(), create(), binary()

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (16): OlderButton(), Props, show(), Props, SendChoice, SteerDialog(), show(), EMPTY (+8 more)

### Community 76 - "Community 76"
Cohesion: 0.16
Nodes (6): asBadRequest(), BrowserPages, BrowserService, BrowserStatus, PageInfo, browserRoutes()

### Community 77 - "Community 77"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (27): submit(), submit(), PasswordSection(), apply(), load(), remove(), submit(), LoginBody (+19 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 82 - "Community 82"
Cohesion: 0.13
Nodes (18): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+10 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 86 - "Community 86"
Cohesion: 0.13
Nodes (11): BrowserEngine, BrowserInput, PageDiagnosis, toHttpUrl(), VIEWPORT, collectProblems(), inspectGraphics(), ScreencastFrame (+3 more)

### Community 87 - "Community 87"
Cohesion: 0.15
Nodes (11): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+3 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (14): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+6 more)

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (19): AndroidBridge, downloadImage(), ImageCard(), Props, MessageRow, Props, seconds(), Permission (+11 more)

### Community 90 - "Community 90"
Cohesion: 0.11
Nodes (9): MemoryBranch(), Props, FolderProps, NoteProps, FolderNode, RootNode, Props, MemoryEntry (+1 more)

### Community 91 - "Community 91"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 92 - "Community 92"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 93 - "Community 93"
Cohesion: 0.11
Nodes (10): PairingFlow, Open, DeckError, unavailable(), WrongPasswordError, HttpPhoneBridge, phoneFromEnv(), PairingRequest (+2 more)

### Community 94 - "Community 94"
Cohesion: 0.16
Nodes (14): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+6 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (7): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult, UsageCredit

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 98 - "Community 98"
Cohesion: 0.11
Nodes (23): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.16
Nodes (16): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+8 more)

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (13): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+5 more)

### Community 102 - "Community 102"
Cohesion: 0.24
Nodes (14): AgentTools, registerBrowserTools(), connect(), registerDeviceTool(), registerGraphifyTool(), runAsync(), buildMcpServer(), need() (+6 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 105 - "Community 105"
Cohesion: 0.14
Nodes (4): NetworkService, NetworkNode, NetworkStore, NetworkStatus

### Community 106 - "Community 106"
Cohesion: 0.15
Nodes (3): SignInService, Provider, LoginSupport

### Community 107 - "Community 107"
Cohesion: 0.15
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin(), withPlugin()

### Community 108 - "Community 108"
Cohesion: 0.16
Nodes (14): ModelDropdown(), choose(), Dropdown(), choose(), close(), onListKey(), Props, NARROW (+6 more)

### Community 109 - "Community 109"
Cohesion: 0.13
Nodes (16): jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter, request() (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (18): IdParams, TreeQuery, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, CreateMemoryBodySchema, CreateMemoryFolderBodySchema (+10 more)

### Community 111 - "Community 111"
Cohesion: 0.21
Nodes (17): Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), asRecord(), EditPart (+9 more)

### Community 112 - "Community 112"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 113 - "Community 113"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 114 - "Community 114"
Cohesion: 0.14
Nodes (9): ChatViewers, chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), parseClientMessage() (+1 more)

### Community 115 - "Community 115"
Cohesion: 0.11
Nodes (19): IdParams, SendProfileBody, DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkSettingsBodySchema (+11 more)

### Community 116 - "Community 116"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 118 - "Community 118"
Cohesion: 0.16
Nodes (7): agentGuide(), claude, createBuiltin(), codex, PROVIDERS, codexGuide(), grokDriver

### Community 119 - "Community 119"
Cohesion: 0.25
Nodes (10): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), useOtpSetup() (+2 more)

### Community 120 - "Community 120"
Cohesion: 0.20
Nodes (13): readEnv(), addProfile(), ALIASES, configDir(), knownTemplates(), parseProfileArgs(), ProfileRequest, readValues() (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 122 - "Community 122"
Cohesion: 0.21
Nodes (9): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env() (+1 more)

### Community 123 - "Community 123"
Cohesion: 0.17
Nodes (14): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+6 more)

### Community 124 - "Community 124"
Cohesion: 0.20
Nodes (13): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+5 more)

### Community 125 - "Community 125"
Cohesion: 0.22
Nodes (11): matchCommands(), activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey() (+3 more)

### Community 126 - "Community 126"
Cohesion: 0.13
Nodes (10): message(), useLoginFlow(), AuthInfoSchema, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 128 - "Community 128"
Cohesion: 0.27
Nodes (8): Messages, es, fr, it, ja, pt, ru, zh

### Community 129 - "Community 129"
Cohesion: 0.20
Nodes (12): CATALOG, en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow() (+4 more)

### Community 130 - "Community 130"
Cohesion: 0.17
Nodes (3): NetworkServiceDeps, PairingRequests, setup()

### Community 131 - "Community 131"
Cohesion: 0.23
Nodes (12): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+4 more)

### Community 132 - "Community 132"
Cohesion: 0.34
Nodes (10): LiveCode(), formatCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.24
Nodes (10): fromReplay(), EMPTY, config, useChats, olderBlocks(), runningCount(), TaskEvent, tasksFrom() (+2 more)

### Community 134 - "Community 134"
Cohesion: 0.23
Nodes (10): sessionRange(), useSessionSelection, SessionSelectionToolbar(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown() (+2 more)

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (5): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (10): Command, commandOf(), COMMANDS, parseCommand(), config, context(), run(), MessageKey (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.22
Nodes (11): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl() (+3 more)

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (12): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput (+4 more)

### Community 143 - "Community 143"
Cohesion: 0.22
Nodes (11): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+3 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 145 - "Community 145"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 147 - "Community 147"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 148 - "Community 148"
Cohesion: 0.32
Nodes (10): call(), Env, option(), phoneCommand(), phoneHelp(), show(), option(), percent() (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 151 - "Community 151"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 153 - "Community 153"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 154 - "Community 154"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 155 - "Community 155"
Cohesion: 0.27
Nodes (4): deepseekCredits(), create(), create(), binary()

### Community 156 - "Community 156"
Cohesion: 0.30
Nodes (10): applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage(), isRoot(), resumePoint() (+2 more)

### Community 157 - "Community 157"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 160 - "Community 160"
Cohesion: 0.33
Nodes (7): Command, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 161 - "Community 161"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 162 - "Community 162"
Cohesion: 0.25
Nodes (7): EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), PushMessage

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 165 - "Community 165"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 166 - "Community 166"
Cohesion: 0.36
Nodes (9): BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand(), number(), ran(), show(), split() (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 168 - "Community 168"
Cohesion: 0.42
Nodes (6): formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 169 - "Community 169"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 176 - "Community 176"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 177 - "Community 177"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 179 - "Community 179"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 181 - "Community 181"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 182 - "Community 182"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 183 - "Community 183"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 186 - "Community 186"
Cohesion: 0.33
Nodes (5): Block, Props, ChatState, Props, ChatTask

### Community 187 - "Community 187"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 189 - "Community 189"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 196 - "Community 196"
Cohesion: 0.70
Nodes (4): failure(), run(), text(), TextResult

### Community 200 - "Community 200"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 202 - "Community 202"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 204 - "Community 204"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 207 - "Community 207"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1717 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 6` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 36`, `Community 37`, `Community 40`, `Community 42`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 54`, `Community 55`, `Community 56`, `Community 59`, `Community 60`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 70`, `Community 72`, `Community 73`, `Community 75`, `Community 78`, `Community 86`, `Community 87`, `Community 88`, `Community 89`, `Community 93`, `Community 94`, `Community 97`, `Community 100`, `Community 102`, `Community 111`, `Community 114`, `Community 116`, `Community 118`, `Community 122`, `Community 123`, `Community 124`, `Community 125`, `Community 127`, `Community 129`, `Community 130`, `Community 131`, `Community 132`, `Community 133`, `Community 135`, `Community 136`, `Community 138`, `Community 143`, `Community 145`, `Community 150`, `Community 153`, `Community 154`, `Community 157`, `Community 160`, `Community 161`, `Community 165`, `Community 167`, `Community 168`, `Community 169`, `Community 176`, `Community 177`, `Community 179`, `Community 181`, `Community 182`, `Community 186`, `Community 188`, `Community 189`, `Community 194`, `Community 197`, `Community 198`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03145977926954147 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 30` to `Community 2`, `Community 132`, `Community 5`, `Community 134`, `Community 7`, `Community 137`, `Community 16`, `Community 17`, `Community 20`, `Community 21`, `Community 150`, `Community 26`, `Community 157`, `Community 33`, `Community 37`, `Community 168`, `Community 46`, `Community 177`, `Community 56`, `Community 60`, `Community 64`, `Community 70`, `Community 198`, `Community 75`, `Community 82`, `Community 88`, `Community 89`, `Community 108`, `Community 111`, `Community 116`, `Community 119`, `Community 125`, `Community 126`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03283674736188703 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 2` to `Community 129`, `Community 132`, `Community 5`, `Community 134`, `Community 7`, `Community 16`, `Community 17`, `Community 20`, `Community 21`, `Community 26`, `Community 30`, `Community 33`, `Community 37`, `Community 168`, `Community 46`, `Community 70`, `Community 75`, `Community 78`, `Community 82`, `Community 88`, `Community 89`, `Community 108`, `Community 111`, `Community 119`, `Community 125`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.032492138998629363 - nodes in this community are weakly interconnected._