# Graph Report - ai-cli-deck  (2026-12-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6654 nodes · 19185 edges · 219 communities (177 shown, 42 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 942 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26c17fe1`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 269 edges
2. `useT()` - 260 edges
3. `react` - 144 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `Session` - 92 edges
7. `invalid()` - 92 edges
8. `Container` - 91 edges
9. `createHarness()` - 82 edges
10. `parseWith()` - 77 edges

## Surprising Connections (you probably didn't know these)
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/agent.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `UsageMeter` --references--> `UsageHistory`  [EXTRACTED]
  apps/server/src/application/UsageMeter.ts → packages/shared/src/usage.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (219 total, 42 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (38): ChatBook, walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText() (+30 more)

### Community 1 - "Community 1"
Cohesion: 0.05
Nodes (63): Cache, AgentSink, PermissionAnswer, UsageReading, killTree(), locate(), antigravityAuth(), AntigravityConfig (+55 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (63): SendProfileState, useSendProfile, working, ArchivedChats(), Props, TitlesState, useChatTitles, forkChoices() (+55 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (60): ChatTasks(), DevicesDialog(), PairDialog(), ConfirmDelete(), Props, ExplorerOptions(), FileActionDialog(), Props (+52 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (29): RewindRequest, AgentCapabilities, AgentSpec, RewindResult, UserInput, IdleTimer, AppServer, CodexAppServerConnection (+21 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (43): AgentMemoryTools, Line, linesOf(), memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder() (+35 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (42): AgentToolsDeps, fakePython(), ON, service(), fakePython(), service(), GraphifyDeps, PIP_TIMEOUT_MS (+34 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (57): ChatPane(), Props, useReportViewing(), stop(), coarse(), Composer(), heard(), interrupt() (+49 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (28): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+20 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (49): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+41 more)

### Community 10 - "Community 10"
Cohesion: 0.06
Nodes (60): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+52 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (41): MemoryBranch(), Props, View, MemoryExplorer(), NoteProps, briefingUsed(), buildTree(), build() (+33 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (42): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), b64() (+34 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (25): PluginContext, AGENT_GUIDE, agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityDriver, create(), binary() (+17 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (48): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+40 more)

### Community 15 - "Community 15"
Cohesion: 0.08
Nodes (26): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+18 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (50): toInfo(), TEMPLATE_SKELETON, createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes() (+42 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (28): fakeQuery(), sink(), claudeCommand(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS (+20 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (44): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock(), at() (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (31): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), bridge(), PeerSocket, tunnel() (+23 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (43): AccessSection(), BackToStatic(), AccessView, ModePlates(), Message, PasswordSection(), apply(), load() (+35 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (30): ActivityTracker, setup(), ON, BrowserTabs, Listener, ChatViewers, liveServices(), label() (+22 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (39): ChangeRow(), Props, ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), Attachment (+31 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (11): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+3 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (33): BrowserInstall(), frameUrl(), FrameView(), Props, NewTabMenu(), Props, PreviewPanel(), Props (+25 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (11): ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), ProviderRegistry, Deps (+3 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (44): approvalRoutes(), DecisionBody, IdParams, ListQuery, Params, AgentFeaturesSchema, AgentKindSchema, AutoCompactSchema (+36 more)

### Community 28 - "Community 28"
Cohesion: 0.05
Nodes (5): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start(), ShareReceiverActivity

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (19): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+11 more)

### Community 30 - "Community 30"
Cohesion: 0.07
Nodes (33): draftOf(), DraftState, useDraft, Markdown, openLink(), Props, ModelFooter(), Props (+25 more)

### Community 31 - "Community 31"
Cohesion: 0.09
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (35): runSetup(), script, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+27 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (30): NearbyList(), useNetwork, Props, PeerList(), PeerRow(), PeerShortcuts(), SharingSection(), apply() (+22 more)

### Community 34 - "Community 34"
Cohesion: 0.09
Nodes (14): existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory, SessionEdits, SessionManager, CreateOptions (+6 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (31): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), activeProvider() (+23 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (17): AgentRun, InputChannel, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions() (+9 more)

### Community 38 - "Community 38"
Cohesion: 0.06
Nodes (15): SessionDirectory, ChatSessions, Runtime, withSharedCwd(), WorkspaceDeps, SessionStorePort, FileSchema, JsonSessionStore (+7 more)

### Community 39 - "Community 39"
Cohesion: 0.06
Nodes (24): NetworkService, PairingFlow, NetworkNode, NetworkStore, DeckNameSchema, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody (+16 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (30): UsageHistoryStore, FileUsageHistoryStore, HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft() (+22 more)

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (23): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), MemoryStore (+15 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (31): AndroidBridge, downloadImage(), ImageCard(), Props, Explorer, FilesPanel(), Props, FileViewer() (+23 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (20): resolveCwd(), startWakeSignal(), SystemPort, createAuth(), ChatFiles, chatServices(), Deps, defaultShell() (+12 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (18): Activity, clip(), summaryOf(), bookWith(), turn(), QueueStore, FactoryDeps, SessionManagerDeps (+10 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (8): SecureLink, Head, LinkPoolDeps, Mux, StreamHandler, FakeLink, text(), tunnelRequest()

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 47 - "Community 47"
Cohesion: 0.10
Nodes (22): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+14 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (21): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DeviceDeps, deviceRouter(), DeviceRouter (+13 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (28): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+20 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (26): autoCompactId(), autoCompactOptions(), STEPS, useChat(), ModelDropdown(), choose(), ModeModelBar(), OptionsToggle() (+18 more)

### Community 52 - "Community 52"
Cohesion: 0.08
Nodes (10): ModelSource, compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, modelListing() (+2 more)

### Community 53 - "Community 53"
Cohesion: 0.13
Nodes (28): AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot() (+20 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (21): Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs(), EntryIcon(), FileList() (+13 more)

### Community 55 - "Community 55"
Cohesion: 0.10
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+14 more)

### Community 56 - "Community 56"
Cohesion: 0.12
Nodes (14): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), ProfileStorePort, HISTORY, profileBundles() (+6 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (9): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageMeter (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.10
Nodes (16): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit() (+8 more)

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (15): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, BUILTIN_IDS (+7 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (15): Ask, PortAllocator, PortRange, Target, TARGETS, conflict(), DeckError, ErrorKind (+7 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (24): terminalIo, chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths() (+16 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 66 - "Community 66"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 67 - "Community 67"
Cohesion: 0.11
Nodes (11): agentMemory(), folderAt(), own(), AgentMemoryDeps, ApprovalDeps, ApprovalService, worktreePathFor(), notFound() (+3 more)

### Community 68 - "Community 68"
Cohesion: 0.10
Nodes (12): BrowserEngine, BrowserInput, toHttpUrl(), applyMemoryRequest(), PreviewService, PreviewTarget, connect(), FakeBrowserEngine (+4 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (12): ShownCode, NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+4 more)

### Community 70 - "Community 70"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 71 - "Community 71"
Cohesion: 0.15
Nodes (7): ChatRetry, RetryDeps, retryPlan(), RetryTask, RetryTimer, state, ChatRetry

### Community 74 - "Community 74"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 75 - "Community 75"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 76 - "Community 76"
Cohesion: 0.12
Nodes (22): CodeForm(), Props, OtpActive(), OtpPending(), SecretView(), copy(), useOtpSetup(), OtpPolicy() (+14 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (16): runRtkCommand(), read(), readLegacyKey(), readSecret(), writeSecret(), createProfileService(), Deps, ensureHome() (+8 more)

### Community 78 - "Community 78"
Cohesion: 0.11
Nodes (17): ChatHeader(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, sessionRange(), useSessionRowSelection(), addRange() (+9 more)

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 80 - "Community 80"
Cohesion: 0.11
Nodes (18): removeProfile(), put(), machinePath(), Outgoing, readPath(), writePath(), registerErrorHandler(), fileRoutes() (+10 more)

### Community 81 - "Community 81"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 82 - "Community 82"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 83 - "Community 83"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.11
Nodes (18): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl() (+10 more)

### Community 85 - "Community 85"
Cohesion: 0.13
Nodes (13): filterEntries(), IGNORED, MAX_FILE_BYTES, TreeOptions, forbidden(), FilesPort, RawFileEntry, FileReader (+5 more)

### Community 86 - "Community 86"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (22): digest(), safeEqual(), assertSecureBind(), isLoopbackHost(), LOOPBACK, SecurityOptions, FORWARDED, hostnameOf() (+14 more)

### Community 88 - "Community 88"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 89 - "Community 89"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 90 - "Community 90"
Cohesion: 0.16
Nodes (22): MessageRow, Props, seconds(), Permission, PermissionCard(), answer(), EditView(), Tool (+14 more)

### Community 91 - "Community 91"
Cohesion: 0.09
Nodes (27): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+19 more)

### Community 92 - "Community 92"
Cohesion: 0.15
Nodes (14): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), RotateBody (+6 more)

### Community 93 - "Community 93"
Cohesion: 0.13
Nodes (4): AgentToolsService, GraphifyInstaller, tokenSavingWiring(), JsonAgentToolsStore

### Community 94 - "Community 94"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 95 - "Community 95"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 96 - "Community 96"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (8): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), OpenChatBody

### Community 98 - "Community 98"
Cohesion: 0.10
Nodes (10): Entry, AccountLimit, ChatSupport, ModelListing, ProviderUsageSnapshot, PluginHooks, PluginInstallResult, PluginRuntime (+2 more)

### Community 99 - "Community 99"
Cohesion: 0.17
Nodes (5): asBadRequest(), BrowserPages, BrowserService, BrowserStatus, browserRoutes()

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (15): GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), FileContentSchema (+7 more)

### Community 101 - "Community 101"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (15): EMPTY, save(), Props, mcpBody(), McpForm, parseArgs(), parsePairs(), mcpApi (+7 more)

### Community 103 - "Community 103"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (22): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+14 more)

### Community 105 - "Community 105"
Cohesion: 0.13
Nodes (18): install(), StatusSchema, voiceApi, LoginFailure, API_BASE, ApiError, errorBody(), extensionOf() (+10 more)

### Community 107 - "Community 107"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.13
Nodes (16): chatReplay(), Origin, events, origin, Origin, planRewind(), replayPrompt(), RewindPlan (+8 more)

### Community 109 - "Community 109"
Cohesion: 0.17
Nodes (10): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), McpServer (+2 more)

### Community 111 - "Community 111"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 112 - "Community 112"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 114 - "Community 114"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (15): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+7 more)

### Community 116 - "Community 116"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 119 - "Community 119"
Cohesion: 0.18
Nodes (11): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage() (+3 more)

### Community 120 - "Community 120"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (11): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), treeKey(), useMemory (+3 more)

### Community 122 - "Community 122"
Cohesion: 0.18
Nodes (14): now, usage, Block, Props, ChatState, EMPTY, olderBlocks(), ChatTask (+6 more)

### Community 123 - "Community 123"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (9): Env, findExecutable(), READY, StatusDeps, deps(), resolver(), CLAUDE_INSTALL, SETUP_SPECS (+1 more)

### Community 125 - "Community 125"
Cohesion: 0.26
Nodes (13): LiveCode(), CodeBar(), submit(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+5 more)

### Community 126 - "Community 126"
Cohesion: 0.23
Nodes (10): en, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (8): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDecision

### Community 128 - "Community 128"
Cohesion: 0.15
Nodes (5): NetworkServiceDeps, Open, PairingRequests, setup(), PairingRequest

### Community 131 - "Community 131"
Cohesion: 0.21
Nodes (11): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+3 more)

### Community 132 - "Community 132"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.21
Nodes (5): firstLine(), setup(), setup(), TurnNotifier, TurnNotifierDeps

### Community 134 - "Community 134"
Cohesion: 0.16
Nodes (13): MachinePort, IdParams, machineRoutes(), idOf(), ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema (+5 more)

### Community 135 - "Community 135"
Cohesion: 0.24
Nodes (5): CodexAppServerProcess, codexArgs(), codexConfigArgs(), SANDBOX, toml()

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (10): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (6): ChatService, ChatServiceDeps, shorten(), ChatReader, ChatInfo, SessionChat

### Community 138 - "Community 138"
Cohesion: 0.23
Nodes (5): service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 139 - "Community 139"
Cohesion: 0.28
Nodes (4): entry(), setup(), WorkspaceService, workspaceRoutes()

### Community 144 - "Community 144"
Cohesion: 0.20
Nodes (6): PageDiagnosis, VIEWPORT, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 145 - "Community 145"
Cohesion: 0.22
Nodes (11): browserSocket(), messageOf(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord (+3 more)

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 147 - "Community 147"
Cohesion: 0.31
Nodes (8): openProfile(), installDomStubs(), fakeApi(), $, click(), mount(), setWide(), useSmokeApp()

### Community 148 - "Community 148"
Cohesion: 0.31
Nodes (10): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.21
Nodes (6): MessageList(), Props, OlderButton(), Props, show(), useStickToBottom()

### Community 150 - "Community 150"
Cohesion: 0.14
Nodes (11): chatApi, CHAT_ID, ChatFormatSchema, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema, OpenChatBodySchema, RestartSessionBody (+3 more)

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 153 - "Community 153"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (9): IdParams, GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema (+1 more)

### Community 155 - "Community 155"
Cohesion: 0.23
Nodes (7): message(), useReview(), act(), filesMayHaveChanged(), TickState, timers, useFilesTick

### Community 157 - "Community 157"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 158 - "Community 158"
Cohesion: 0.21
Nodes (8): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, MessageKey

### Community 159 - "Community 159"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 162 - "Community 162"
Cohesion: 0.23
Nodes (6): seeded(), setup(), setup(), DeckEvent, fakeMemory(), FakeMemoryStore

### Community 163 - "Community 163"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 164 - "Community 164"
Cohesion: 0.26
Nodes (4): FileQueueStore, FileSchema, QueuedMessage, QueuedMessageSchema

### Community 165 - "Community 165"
Cohesion: 0.30
Nodes (5): ChatEntry, ChatFilesPort, ChatTurn, FakeChatFiles, FakeChatReader

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (10): ArchiveBody, ForceQuery, IdParams, PreviewBody, CreateProfileBodySchema, ProfileBundle, ProfileBundleSchema, RenameProfileBodySchema (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.22
Nodes (8): IdParams, memoryRoutes(), app(), TreeQuery, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 169 - "Community 169"
Cohesion: 0.27
Nodes (9): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+1 more)

### Community 170 - "Community 170"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 171 - "Community 171"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 172 - "Community 172"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 174 - "Community 174"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 175 - "Community 175"
Cohesion: 0.24
Nodes (4): Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 176 - "Community 176"
Cohesion: 0.24
Nodes (7): Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod

### Community 177 - "Community 177"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 178 - "Community 178"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 182 - "Community 182"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 183 - "Community 183"
Cohesion: 0.22
Nodes (8): AgentToolsSettings, AgentToolsSettingsSchema, AgentToolsStatus, AgentToolsStatusSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 185 - "Community 185"
Cohesion: 0.36
Nodes (6): Entry, isFolder(), listDirs(), resolveInput(), roots(), SEP

### Community 186 - "Community 186"
Cohesion: 0.43
Nodes (3): newCodexState(), fixture(), run()

### Community 187 - "Community 187"
Cohesion: 0.46
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 189 - "Community 189"
Cohesion: 0.32
Nodes (5): AUTH_PREFIX, authFailed(), isAuthText(), fold(), user

### Community 190 - "Community 190"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 191 - "Community 191"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 192 - "Community 192"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 196 - "Community 196"
Cohesion: 0.38
Nodes (4): CacheWarning, cacheWarning(), now, request()

### Community 202 - "Community 202"
Cohesion: 0.60
Nodes (3): runInstallCommand(), env, node()

### Community 206 - "Community 206"
Cohesion: 0.60
Nodes (3): typeLive(), isLead(), textChange()

### Community 208 - "Community 208"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 209 - "Community 209"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 212 - "Community 212"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `DECK_HOST`, `DECK_STATIC_DIR` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1682 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 15` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 30`, `Community 32`, `Community 33`, `Community 36`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`, `Community 50`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 64`, `Community 66`, `Community 68`, `Community 69`, `Community 71`, `Community 72`, `Community 74`, `Community 80`, `Community 85`, `Community 87`, `Community 90`, `Community 92`, `Community 100`, `Community 101`, `Community 102`, `Community 103`, `Community 105`, `Community 108`, `Community 109`, `Community 115`, `Community 116`, `Community 117`, `Community 119`, `Community 120`, `Community 122`, `Community 124`, `Community 125`, `Community 127`, `Community 128`, `Community 131`, `Community 132`, `Community 133`, `Community 135`, `Community 136`, `Community 139`, `Community 140`, `Community 145`, `Community 147`, `Community 148`, `Community 149`, `Community 151`, `Community 155`, `Community 157`, `Community 162`, `Community 163`, `Community 168`, `Community 169`, `Community 170`, `Community 171`, `Community 174`, `Community 176`, `Community 182`, `Community 186`, `Community 187`, `Community 189`, `Community 190`, `Community 191`, `Community 196`, `Community 199`, `Community 202`, `Community 204`, `Community 206`, `Community 211`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.029341886433832263 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 2`, `Community 131`, `Community 132`, `Community 7`, `Community 9`, `Community 11`, `Community 14`, `Community 20`, `Community 149`, `Community 22`, `Community 25`, `Community 30`, `Community 158`, `Community 33`, `Community 36`, `Community 40`, `Community 42`, `Community 171`, `Community 50`, `Community 54`, `Community 76`, `Community 78`, `Community 90`, `Community 102`, `Community 121`, `Community 125`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.048177628822790114 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 33` to `Community 2`, `Community 3`, `Community 131`, `Community 132`, `Community 7`, `Community 9`, `Community 11`, `Community 14`, `Community 147`, `Community 20`, `Community 149`, `Community 22`, `Community 25`, `Community 157`, `Community 30`, `Community 158`, `Community 36`, `Community 40`, `Community 42`, `Community 171`, `Community 175`, `Community 50`, `Community 54`, `Community 182`, `Community 187`, `Community 61`, `Community 66`, `Community 197`, `Community 76`, `Community 78`, `Community 84`, `Community 90`, `Community 102`, `Community 116`, `Community 120`, `Community 121`, `Community 125`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04045542635658915 - nodes in this community are weakly interconnected._