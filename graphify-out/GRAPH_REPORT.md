# Graph Report - ai-cli-deck  (2026-12-13)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6633 nodes · 19147 edges · 232 communities (185 shown, 47 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 941 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9154bc5d`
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
- Community 226
- Community 227

## God Nodes (most connected - your core abstractions)
1. `vitest` - 268 edges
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
- `Queued` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/MessageQueue.ts → packages/shared/src/agent.ts
- `get()` --calls--> `proxyHost()`  [EXTRACTED]
  apps/server/src/interface/http/routes/previewProxy.test.ts → packages/shared/src/proxyHost.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (232 total, 47 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (84): ChatHeader(), ConfirmRequest, ConfirmState, useConfirm, RemoteBadge(), ImportDialog(), branch(), flip() (+76 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (82): ChatPane(), Props, useReportViewing(), useChat(), stop(), coarse(), Composer(), heard() (+74 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (63): draftOf(), DraftState, useDraft, useDraftText(), ConfirmDelete(), Props, ExplorerOptions(), Props (+55 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (44): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+36 more)

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (39): killTree(), locate(), antigravityAuth(), AntigravityConfig, AntigravityMap, jsonList(), AcpResponder, Permission (+31 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (32): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), Queued (+24 more)

### Community 6 - "Community 6"
Cohesion: 0.05
Nodes (32): SessionDirectory, ChatActionsDeps, ChatService, ChatServiceDeps, ChatSessions, existingDir(), newSession(), Origin (+24 more)

### Community 7 - "Community 7"
Cohesion: 0.05
Nodes (66): Attachments(), Props, Attachment, Block, AndroidBridge, downloadImage(), ImageCard(), Props (+58 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (38): startWakeSignal(), PortAllocator, PreviewService, PreviewTarget, GitPort, createAgentPort(), engine(), createAuth() (+30 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (51): ChatTasks(), Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf() (+43 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (52): fakePython(), ON, LoginThrottle, Window, checkWav(), WavCheck, wavHeader(), VoicePort (+44 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (33): AgentLauncher, setup(), launcherWith(), state, talked(), later, talked(), theChat (+25 more)

### Community 12 - "Community 12"
Cohesion: 0.05
Nodes (45): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), NearbyList(), useNetwork (+37 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (53): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+45 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (36): script, BUILTIN_PLUGIN_ROOT, bundledManifests(), FileChatLog, tree, FileSchema, codexModels(), configModel() (+28 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (28): guardedSink(), fakeQuery(), sink(), dirs, input(), runs, setup(), spec() (+20 more)

### Community 16 - "Community 16"
Cohesion: 0.08
Nodes (38): b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf(), rawOf() (+30 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (28): NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk, NetworkStore (+20 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (36): Props, FlowStepper(), KeyForm(), button(), calls, click(), host, info() (+28 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (9): AgentRun, PermissionAnswer, UserInput, AntigravityPermissions, AntigravityRun, CodexAppServerSteering, GrokRun, OpenCodeRun (+1 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (18): NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found (+10 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (5): DeckBridge, NotifyReplyReceiver, PersistentDeckConfig, start(), ShareReceiverActivity

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (18): InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+10 more)

### Community 24 - "Community 24"
Cohesion: 0.09
Nodes (3): PhoneAccessCard, SettingsActivity, Ui

### Community 25 - "Community 25"
Cohesion: 0.09
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (15): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+7 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (9): LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+1 more)

### Community 28 - "Community 28"
Cohesion: 0.09
Nodes (38): RewindRequest, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+30 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (23): jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), Mux, text() (+15 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (37): MicButton(), recordable(), mainAction(), SendButton(), show(), canSpeak(), speak(), speakable() (+29 more)

### Community 31 - "Community 31"
Cohesion: 0.10
Nodes (20): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), addProfile(), ALIASES, configDir() (+12 more)

### Community 32 - "Community 32"
Cohesion: 0.09
Nodes (42): createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), agentRoutes(), tools(), agentDeviceRoutes() (+34 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (33): UsageReading, providerRetry(), now, retryClock(), at(), Json, record(), retryTime() (+25 more)

### Community 34 - "Community 34"
Cohesion: 0.11
Nodes (33): ErrorKind, STATUS, AgentDeps, AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape (+25 more)

### Community 35 - "Community 35"
Cohesion: 0.08
Nodes (31): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+23 more)

### Community 36 - "Community 36"
Cohesion: 0.05
Nodes (36): ImportBody, ListQuery, NoteParams, Params, WriteBody, TargetBody, IdParams, IdParams (+28 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (29): DeckError, forbidden(), invalid(), WrongPasswordError, RawFileEntry, FileReader, kindOf(), Entry (+21 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (13): RtkHooks, RtkHooksDeps, Target, TARGETS, put(), service(), TokenSavingService, unavailable() (+5 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (21): runInstallCommand(), env, node(), runRtkCommand(), dirs, createProfileService(), Deps, ensureHome() (+13 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (16): planRewind(), TemplateService, setup(), conflict(), notFound(), HISTORY, profileBundles(), device() (+8 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (19): filterEntries(), PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceDeps (+11 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (23): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+15 more)

### Community 43 - "Community 43"
Cohesion: 0.09
Nodes (13): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+5 more)

### Community 44 - "Community 44"
Cohesion: 0.09
Nodes (14): AgentCapabilities, AgentPort, AgentSink, AgentSpec, RewindResult, AskOptions, codexArgs(), codexConfigArgs() (+6 more)

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (29): ModelFooter(), isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+21 more)

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (23): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), save() (+15 more)

### Community 48 - "Community 48"
Cohesion: 0.12
Nodes (24): Line, linesOf(), memoryBriefing(), addFolder(), chain(), changeFolder(), checkRoom(), dropFolder() (+16 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (3): ChatRuntime, MessageQueue, ImageInput

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 51 - "Community 51"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 53 - "Community 53"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (8): BootReceiver, DeckNotification, NotifyActionReceiver, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 55 - "Community 55"
Cohesion: 0.09
Nodes (16): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, JsonAgentToolsStore (+8 more)

### Community 56 - "Community 56"
Cohesion: 0.16
Nodes (9): ChatBook, ChatSettings, RunState, RetryPersistence, RuntimeDeps, TurnNotice, Props, AgentFeatures (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.12
Nodes (9): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+1 more)

### Community 58 - "Community 58"
Cohesion: 0.06
Nodes (6): root, initToken(), host(), trackViewport(), Viewport, ViewportHost

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (17): DeviceDeps, deviceRouter(), DeviceRouter, request(), target(), HERE, plain(), Target (+9 more)

### Community 60 - "Community 60"
Cohesion: 0.10
Nodes (13): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInDeps, AgentSetup, AuthCli, LoginChild (+5 more)

### Community 61 - "Community 61"
Cohesion: 0.11
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 62 - "Community 62"
Cohesion: 0.09
Nodes (17): SETTINGS, eventsToTurns(), chatReplay(), Origin, events, origin, Origin, replayPrompt() (+9 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, newFileDiff(), parseBranch() (+5 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (9): AccountLimit, ChatSupport, Provider, ProviderUsageSnapshot, PluginAuthentication, PluginHooks, PluginInstallResult, LoginSupport (+1 more)

### Community 65 - "Community 65"
Cohesion: 0.11
Nodes (5): IdleTimer, AppTurn, CodexAppServerRun, CodexAppServerRunControl, rollout

### Community 66 - "Community 66"
Cohesion: 0.10
Nodes (13): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+5 more)

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 69 - "Community 69"
Cohesion: 0.09
Nodes (20): ChatActions, newBody(), turnsToEvents(), shorten(), toInfo(), chatRoutes(), idOf(), IdParams (+12 more)

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (9): AgentConfig, Context, OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, opencodeModels() (+1 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 75 - "Community 75"
Cohesion: 0.11
Nodes (16): bookWith(), turn(), chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen (+8 more)

### Community 76 - "Community 76"
Cohesion: 0.14
Nodes (20): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+12 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (3): Lang, ContextWrapper, MainActivity

### Community 78 - "Community 78"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 79 - "Community 79"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+20 more)

### Community 82 - "Community 82"
Cohesion: 0.17
Nodes (6): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes(), browserSocket()

### Community 83 - "Community 83"
Cohesion: 0.15
Nodes (7): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema, JsonNetworkStore

### Community 84 - "Community 84"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 85 - "Community 85"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 86 - "Community 86"
Cohesion: 0.14
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 87 - "Community 87"
Cohesion: 0.23
Nodes (24): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+16 more)

### Community 88 - "Community 88"
Cohesion: 0.13
Nodes (7): MemoryFolderActions, defined(), MemoryNoteActions, MemoryService, Props, MemoryState, MemoryScope

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (15): npmHelp(), SetupIo, setupProvider(), claude, terminalIo, loadConfig(), mergeConfig(), Paths (+7 more)

### Community 90 - "Community 90"
Cohesion: 0.14
Nodes (5): PluginContext, create(), command(), create(), binary()

### Community 91 - "Community 91"
Cohesion: 0.14
Nodes (11): claudeCommand(), claudeLimits(), deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl() (+3 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (14): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), useLayout, View (+6 more)

### Community 93 - "Community 93"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (25): dependencies, @deck/server@*, electron-updater@^6.7.3, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3 (+17 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 96 - "Community 96"
Cohesion: 0.14
Nodes (10): PluginRuntime, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand() (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.15
Nodes (14): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), wsPeerSocket(), escape() (+6 more)

### Community 98 - "Community 98"
Cohesion: 0.17
Nodes (13): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+5 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.18
Nodes (13): applyModes(), AuthChange, SavedModes, secretOf(), hasher, AuthSource, chooseAuthSource(), AuthMode (+5 more)

### Community 101 - "Community 101"
Cohesion: 0.12
Nodes (5): ChatTuning, TuningDeps, Controls, runtimeControls(), runtimeWiring()

### Community 102 - "Community 102"
Cohesion: 0.12
Nodes (10): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, parseJsonc(), removeTrailingCommas() (+2 more)

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (14): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+6 more)

### Community 104 - "Community 104"
Cohesion: 0.09
Nodes (22): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+14 more)

### Community 105 - "Community 105"
Cohesion: 0.25
Nodes (17): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+9 more)

### Community 107 - "Community 107"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (8): ChatEntry, ChatFilesPort, ChatReader, ChatTurn, ChatFiles, GitRun, FakeChatFiles, FakeChatReader

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (12): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), loadIdentity() (+4 more)

### Community 111 - "Community 111"
Cohesion: 0.16
Nodes (9): AGENT_GUIDE, agentGuide(), antigravityModels(), parseAntigravityModels(), antigravityDriver, create(), binary(), setup() (+1 more)

### Community 113 - "Community 113"
Cohesion: 0.14
Nodes (3): RunnerDeps, TurnRunner, McpReloadResult

### Community 114 - "Community 114"
Cohesion: 0.18
Nodes (14): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+6 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (10): BrowserView(), typeLive(), Props, isLead(), textChange(), Box, usePageGestures(), scroll() (+2 more)

### Community 116 - "Community 116"
Cohesion: 0.09
Nodes (21): GH_TOKEN, jobs, release-windows, name, on, push, workflow_dispatch, permissions (+13 more)

### Community 117 - "Community 117"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 119 - "Community 119"
Cohesion: 0.20
Nodes (17): SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin(), isLocalClient(), isLoopbackAddress(), isLoopbackHostname() (+9 more)

### Community 120 - "Community 120"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 121 - "Community 121"
Cohesion: 0.19
Nodes (14): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+6 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (15): socketUrl(), EventsHandlers, memoryPush(), openEventsSocket(), connect(), wake(), url(), ApprovalDecisionSchema (+7 more)

### Community 123 - "Community 123"
Cohesion: 0.22
Nodes (11): en, Messages, es, fr, it, ja, pt, ru (+3 more)

### Community 124 - "Community 124"
Cohesion: 0.17
Nodes (7): agentMemory(), folderAt(), own(), AgentMemoryTools, memoryListing(), MemoryPage, titles()

### Community 126 - "Community 126"
Cohesion: 0.16
Nodes (16): messageOf(), clamp(), PageState, streamUrl(), useBrowserStream(), BROWSER_SIZE, BROWSER_WS_PATH, BrowserClientMessageSchema (+8 more)

### Community 127 - "Community 127"
Cohesion: 0.20
Nodes (6): BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 129 - "Community 129"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (8): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 131 - "Community 131"
Cohesion: 0.17
Nodes (14): AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, PermissionModeSchema (+6 more)

### Community 132 - "Community 132"
Cohesion: 0.18
Nodes (9): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+1 more)

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 134 - "Community 134"
Cohesion: 0.23
Nodes (8): MemoryBranch(), Props, View, FolderNode, RootNode, Props, MemoryEntry, MemoryFolder

### Community 135 - "Community 135"
Cohesion: 0.12
Nodes (11): ChatSocket, sessionSocketUrl(), SocketHandlers, API_PREFIX, DEFAULT_PORT_RANGE, DEFAULT_SERVER_PORT, MCP_PATH, TOKEN_QUERY (+3 more)

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (4): GitReviewService, gitRoutes(), id(), GitReview

### Community 138 - "Community 138"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 139 - "Community 139"
Cohesion: 0.22
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 140 - "Community 140"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 141 - "Community 141"
Cohesion: 0.18
Nodes (14): treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message(), moveFolder() (+6 more)

### Community 142 - "Community 142"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 143 - "Community 143"
Cohesion: 0.21
Nodes (10): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.32
Nodes (12): EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs(), FRAME_TAB_BASE (+4 more)

### Community 145 - "Community 145"
Cohesion: 0.20
Nodes (13): AgentKindSchema, isHttpUrl(), template, ImportTemplateBodySchema, ProfileTemplateSchema, TemplateFieldSchema, fieldProblem(), fieldVars() (+5 more)

### Community 146 - "Community 146"
Cohesion: 0.16
Nodes (3): AuthDeps, AuthService, make()

### Community 151 - "Community 151"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, createOtp(), OtpSetup

### Community 152 - "Community 152"
Cohesion: 0.21
Nodes (10): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+2 more)

### Community 153 - "Community 153"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 154 - "Community 154"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 155 - "Community 155"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), OTP

### Community 156 - "Community 156"
Cohesion: 0.19
Nodes (10): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ExecResultSchema, ScreenText (+2 more)

### Community 157 - "Community 157"
Cohesion: 0.22
Nodes (7): previewProxyRoutes(), cleanup, get(), port(), proxy(), site(), cleanup

### Community 158 - "Community 158"
Cohesion: 0.27
Nodes (8): proxySocket(), fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, deck

### Community 159 - "Community 159"
Cohesion: 0.26
Nodes (6): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), Bell(), Props

### Community 160 - "Community 160"
Cohesion: 0.23
Nodes (7): message(), useReview(), act(), filesMayHaveChanged(), TickState, timers, useFilesTick

### Community 162 - "Community 162"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 163 - "Community 163"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 164 - "Community 164"
Cohesion: 0.21
Nodes (8): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, TemplateField

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (9): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), interpolate() (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.15
Nodes (13): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+5 more)

### Community 167 - "Community 167"
Cohesion: 0.17
Nodes (11): AgentFeaturesSchema, PluginAuthMethodSchema, PluginPackageBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus, ProviderStatusSchema, SessionStatus (+3 more)

### Community 168 - "Community 168"
Cohesion: 0.21
Nodes (6): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 170 - "Community 170"
Cohesion: 0.23
Nodes (5): MemoryStore, AuthStorePort, StoredAuth, JsonAuthStore, StoredAuthSchema

### Community 171 - "Community 171"
Cohesion: 0.29
Nodes (3): MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 172 - "Community 172"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 173 - "Community 173"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 174 - "Community 174"
Cohesion: 0.23
Nodes (9): CacheWarning, cacheWarning(), now, Props, ChatState, ChatTask, Props, request() (+1 more)

### Community 175 - "Community 175"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 178 - "Community 178"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 180 - "Community 180"
Cohesion: 0.29
Nodes (5): PageDiagnosis, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 181 - "Community 181"
Cohesion: 0.31
Nodes (8): IdParams, TreeQuery, CreateMemoryBodySchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryScopeSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 182 - "Community 182"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 183 - "Community 183"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 184 - "Community 184"
Cohesion: 0.20
Nodes (9): ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, MIN_PASSWORD_LENGTH, OtpSetupSchema, SetAuthModeBody, SetAuthModeBodySchema (+1 more)

### Community 185 - "Community 185"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 188 - "Community 188"
Cohesion: 0.33
Nodes (6): doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 189 - "Community 189"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 191 - "Community 191"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 194 - "Community 194"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 196 - "Community 196"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 197 - "Community 197"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (3): digest(), safeEqual(), status()

### Community 200 - "Community 200"
Cohesion: 0.48
Nodes (4): NewTabMenu(), Props, TabKind, Props

### Community 201 - "Community 201"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 203 - "Community 203"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 206 - "Community 206"
Cohesion: 0.47
Nodes (3): autoCompactId(), autoCompactOptions(), STEPS

### Community 207 - "Community 207"
Cohesion: 0.53
Nodes (4): runningCount(), TaskEvent, tasksFrom(), upsertTask()

### Community 216 - "Community 216"
Cohesion: 0.40
Nodes (3): chatApi, ForkSessionBody, SessionSchema

### Community 218 - "Community 218"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 219 - "Community 219"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 220 - "Community 220"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 223 - "Community 223"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226`, `HIGH` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1674 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 11` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 21`, `Community 23`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 44`, `Community 45`, `Community 47`, `Community 48`, `Community 50`, `Community 51`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 65`, `Community 66`, `Community 68`, `Community 70`, `Community 72`, `Community 75`, `Community 76`, `Community 89`, `Community 91`, `Community 95`, `Community 98`, `Community 99`, `Community 100`, `Community 102`, `Community 103`, `Community 105`, `Community 111`, `Community 114`, `Community 115`, `Community 119`, `Community 120`, `Community 121`, `Community 126`, `Community 127`, `Community 130`, `Community 132`, `Community 133`, `Community 138`, `Community 139`, `Community 140`, `Community 142`, `Community 143`, `Community 144`, `Community 145`, `Community 147`, `Community 152`, `Community 154`, `Community 155`, `Community 157`, `Community 158`, `Community 160`, `Community 162`, `Community 163`, `Community 165`, `Community 172`, `Community 173`, `Community 174`, `Community 177`, `Community 188`, `Community 189`, `Community 194`, `Community 196`, `Community 202`, `Community 203`, `Community 206`, `Community 207`, `Community 211`, `Community 212`, `Community 213`, `Community 218`, `Community 227`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `RFC-6238`, `RFC-4648`, `RFC-6238` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03295493636050911 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 7`, `Community 140`, `Community 13`, `Community 12`, `Community 141`, `Community 18`, `Community 30`, `Community 159`, `Community 164`, `Community 165`, `Community 45`, `Community 182`, `Community 195`, `Community 68`, `Community 200`, `Community 76`, `Community 86`, `Community 92`, `Community 105`, `Community 115`, `Community 121`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03382266588373459 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 12` to `Community 0`, `Community 1`, `Community 2`, `Community 7`, `Community 9`, `Community 140`, `Community 13`, `Community 141`, `Community 18`, `Community 30`, `Community 159`, `Community 163`, `Community 164`, `Community 45`, `Community 173`, `Community 177`, `Community 51`, `Community 58`, `Community 189`, `Community 61`, `Community 68`, `Community 200`, `Community 76`, `Community 213`, `Community 86`, `Community 92`, `Community 105`, `Community 115`, `Community 120`, `Community 121`, `Community 126`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03595638078396699 - nodes in this community are weakly interconnected._