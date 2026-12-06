# Graph Report - ai-cli-deck  (2026-12-06)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6443 nodes · 18719 edges · 203 communities (163 shown, 40 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 906 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `606519cb`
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

## God Nodes (most connected - your core abstractions)
1. `vitest` - 255 edges
2. `useT()` - 248 edges
3. `react` - 137 edges
4. `Json` - 93 edges
5. `notFound()` - 93 edges
6. `invalid()` - 92 edges
7. `Container` - 87 edges
8. `Session` - 82 edges
9. `createHarness()` - 80 edges
10. `parseWith()` - 75 edges

## Surprising Connections (you probably didn't know these)
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/agent.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts
- `Provider` --references--> `AgentFeatures`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Provider` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/domain/provider.ts → packages/shared/src/agent.ts
- `Deps` --references--> `AgentKind`  [EXTRACTED]
  apps/server/src/application/ChatCompaction.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (203 total, 40 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (25): ChatBook, ChatEdits, ChatRetry, ChatRuntime, ChatSettings, RunState, chatSink(), ChatTuning (+17 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (80): ChangeRow(), Props, ChangesPanel(), Props, codeLetter(), ChatHeader(), Props, ChatPane() (+72 more)

### Community 2 - "Community 2"
Cohesion: 0.03
Nodes (33): ChatServiceDeps, ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit (+25 more)

### Community 3 - "Community 3"
Cohesion: 0.05
Nodes (56): Tool(), ToolProps, TreeTools(), FolderRow(), NoteRow(), NamePrompt(), Props, Props (+48 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (73): Attachments(), Props, applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt() (+65 more)

### Community 5 - "Community 5"
Cohesion: 0.05
Nodes (67): fakePython(), ON, label(), Container, createApp(), LEVELS, logLevel(), serveStatic() (+59 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (47): filterEntries(), FileSchema, McpSdkConfig, IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions (+39 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (51): App(), Dialog, LoginScreen(), Mode, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost() (+43 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (47): ConfirmDelete(), Props, ExplorerOptions(), Props, DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs() (+39 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (33): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+25 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (32): AgentToolsDeps, AgentToolsService, service(), GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooks (+24 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (19): antigravityAuth(), AntigravityConfig, antigravityDriver, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession (+11 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (38): local, remote, script, Entry, isFolder(), listDirs(), resolveInput(), roots() (+30 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (32): fakeQuery(), sink(), claude(), dirs, input(), runs, setup(), spec() (+24 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (17): AgentLauncher, LauncherDeps, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, ChatSessions, utf8Locale() (+9 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (21): UserInput, IdleTimer, AppServer, CodexAppServerConnection, config, connect(), spec(), codexAppServerInput() (+13 more)

### Community 16 - "Community 16"
Cohesion: 0.07
Nodes (18): existingDir(), newSession(), Origin, recoverDirectory(), FactoryDeps, RuntimeFactory, SessionEdits, SessionManager (+10 more)

### Community 17 - "Community 17"
Cohesion: 0.06
Nodes (34): exportTemplate(), indent(), NOTES, TemplateService, TemplateServiceDeps, setup(), TemplateStorePort, PluginContext (+26 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (29): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, liveServices(), startWakeSignal() (+21 more)

### Community 19 - "Community 19"
Cohesion: 0.07
Nodes (26): startPluginLogin(), killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityCommand(), claudeCommand(), CodexAppServerProcess (+18 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (43): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, ComposerRow() (+35 more)

### Community 21 - "Community 21"
Cohesion: 0.07
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), addProfile(), ALIASES (+24 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (32): defaultShell(), Env, pathKey(), prependToPath(), dirs, withPlugin(), read(), readLegacyKey() (+24 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (25): SecureLink, jsonCall(), jsonOf(), parse(), text(), viaLink(), viaSelf(), Head (+17 more)

### Community 24 - "Community 24"
Cohesion: 0.06
Nodes (38): Markdown, openLink(), Props, previewable(), ProfileDialog(), Props, ProfilesState, useProfiles (+30 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (7): guardedSink(), PermissionAnswer, AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (35): draftOf(), DraftState, useDraft, ModelFooter(), useDraftText(), isTop(), norm(), parentOf() (+27 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (39): AuthBanner(), Props, FlowStepper(), KeyForm(), LoginStartButton(), button(), calls, click() (+31 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (15): ShownCode, NetworkHooks, dial(), answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions (+7 more)

### Community 30 - "Community 30"
Cohesion: 0.09
Nodes (41): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+33 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (28): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer(), ephemeralKey() (+20 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (19): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), ChatService, handoverPrompt(), CreateOptions (+11 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (24): merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, digest(), safeEqual(), assertSecureBind() (+16 more)

### Community 34 - "Community 34"
Cohesion: 0.15
Nodes (24): AgentConfig, AgentSink, jsonList(), antigravityPromptUsage(), antigravityUsageUpdate(), num(), obj(), str() (+16 more)

### Community 35 - "Community 35"
Cohesion: 0.09
Nodes (36): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), feed(), assistantEvents(), Block, outputText() (+28 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (24): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, make(), MemoryStore (+16 more)

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (22): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), recentText(), end, trimLog(), chatReplay() (+14 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (32): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), ClaudeFailure (+24 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (34): runSetup(), PluginRuntime, centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody() (+26 more)

### Community 40 - "Community 40"
Cohesion: 0.09
Nodes (28): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+20 more)

### Community 41 - "Community 41"
Cohesion: 0.12
Nodes (29): AgentTools, DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction() (+21 more)

### Community 42 - "Community 42"
Cohesion: 0.06
Nodes (20): BrowserTabs, Listener, ChatViewers, ReplyLinks, checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader() (+12 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (15): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, PhonePort, ProcessHandle (+7 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 45 - "Community 45"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 47 - "Community 47"
Cohesion: 0.08
Nodes (14): InputChannel, applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage(), isRoot() (+6 more)

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (7): SinkHost, UsageHistoryStore, Cache, UsageMeter, UsageReading, FileUsageHistoryStore, UsageHistory

### Community 49 - "Community 49"
Cohesion: 0.10
Nodes (22): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+14 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (20): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+12 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (5): createAgentTools(), phone(), self(), shown(), normalizeUrl()

### Community 52 - "Community 52"
Cohesion: 0.05
Nodes (28): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+20 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (21): resolveCwd(), machinePath(), Outgoing, readPath(), writePath(), MachinePort, killTree(), runShell() (+13 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (12): AgentSetup, LoginKind, chatSupport(), defaultChatHome(), claude, createBuiltin(), codex, PROVIDERS (+4 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (36): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+28 more)

### Community 57 - "Community 57"
Cohesion: 0.10
Nodes (22): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), ImportDialog(), branch(), flip() (+14 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 59 - "Community 59"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (13): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, newFileDiff() (+5 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (13): Line, linesOf(), memoryBriefing(), ImportJob, MemoryDeps, MemoryStorePort, JsonMemoryStore, CreateMemoryBodySchema (+5 more)

### Community 62 - "Community 62"
Cohesion: 0.12
Nodes (22): b64(), bytesOf(), hangUp(), inbox(), Msg, askPairing(), Me, nameOf() (+14 more)

### Community 63 - "Community 63"
Cohesion: 0.14
Nodes (19): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+11 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (19): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+11 more)

### Community 65 - "Community 65"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 66 - "Community 66"
Cohesion: 0.14
Nodes (21): MemoryExplorer(), DRAG_TYPE, briefingUsed(), buildTree(), build(), byName(), byTitle(), canMoveFolder() (+13 more)

### Community 67 - "Community 67"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 68 - "Community 68"
Cohesion: 0.13
Nodes (20): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+12 more)

### Community 69 - "Community 69"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 70 - "Community 70"
Cohesion: 0.08
Nodes (27): AgentFeaturesSchema, AgentKindSchema, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema (+19 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 72 - "Community 72"
Cohesion: 0.08
Nodes (12): createDeviceTools(), terminal(), peer(), setup(), text(), createDeviceTransfer(), IdParams, SendProfileBody (+4 more)

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.13
Nodes (14): readAuthStatus(), LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput() (+6 more)

### Community 77 - "Community 77"
Cohesion: 0.12
Nodes (5): Active, SignInFlows, SignInService, Provider, SignInFlow

### Community 78 - "Community 78"
Cohesion: 0.18
Nodes (20): AgentMemoryTools, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath() (+12 more)

### Community 79 - "Community 79"
Cohesion: 0.14
Nodes (11): Pending, ApprovalDeps, ApprovalService, setup(), worktreePathFor(), conflict(), WorktreePort, ApprovalsState (+3 more)

### Community 80 - "Community 80"
Cohesion: 0.08
Nodes (6): PageDiagnosis, collectProblems(), inspectGraphics(), PlaywrightPage, ScreencastFrame, playwright-core

### Community 81 - "Community 81"
Cohesion: 0.12
Nodes (9): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryService, Props, MemoryState, CreateMemoryBody (+1 more)

### Community 82 - "Community 82"
Cohesion: 0.11
Nodes (5): MessageQueue, QueueStore, FileQueueStore, FileSchema, MemoryQueueStore

### Community 83 - "Community 83"
Cohesion: 0.09
Nodes (17): PairingFlow, none, DeckNameSchema, DISCOVERY_PORT, NearbyDeck, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema (+9 more)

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
Cohesion: 0.09
Nodes (13): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+5 more)

### Community 88 - "Community 88"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+20 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (6): AgentRun, AgentSpec, RewindResult, FakeAgentPort, FakeRun, McpReloadResult

### Community 90 - "Community 90"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 92 - "Community 92"
Cohesion: 0.13
Nodes (17): FolderPicker(), Props, useDirs(), activeProvider(), NewSessionDialog(), submit(), Props, BUILTIN (+9 more)

### Community 93 - "Community 93"
Cohesion: 0.17
Nodes (5): asBadRequest(), BrowserPages, BrowserService, PageInfo, browserRoutes()

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (18): shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery, CHAT_ID, ChatFormat (+10 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (6): BoardDeps, Entry, TaskBoard, options(), TasksState, Task

### Community 96 - "Community 96"
Cohesion: 0.21
Nodes (19): HeaderPopover(), Props, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill() (+11 more)

### Community 97 - "Community 97"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 98 - "Community 98"
Cohesion: 0.14
Nodes (8): applyMemoryRequest(), PreviewService, PreviewTarget, setup(), AgentDeps, connect(), setupAgents(), memoryAccess()

### Community 99 - "Community 99"
Cohesion: 0.12
Nodes (5): NetworkService, NetworkNode, NetworkStore, NetworkStatus, parsePeerAddress()

### Community 100 - "Community 100"
Cohesion: 0.10
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 102 - "Community 102"
Cohesion: 0.10
Nodes (18): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, request() (+10 more)

### Community 103 - "Community 103"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (12): exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand(), Runner, Interfaces (+4 more)

### Community 105 - "Community 105"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 106 - "Community 106"
Cohesion: 0.12
Nodes (14): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), BarState, initial() (+6 more)

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (13): forwardHeaders(), HOP, responseHeaders(), inside(), refused(), tunnelSocket(), wsPeerSocket(), escape() (+5 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (16): submit(), LoginBody, LoginFailure, loginFailure(), ModeChangedSchema, TriesSchema, WaitSchema, AuthStatusSchema (+8 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (12): Props, treeKey(), Draft, Moving, Naming, EMPTY, useMemoryView(), message() (+4 more)

### Community 111 - "Community 111"
Cohesion: 0.13
Nodes (17): install(), chatApi, ApiError, errorBody(), extensionOf(), failure(), Method, request() (+9 more)

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (9): MemoryBranch(), Props, View, NoteProps, FolderNode, RootNode, Props, MemoryEntry (+1 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (17): clamp(), PageState, streamUrl(), useBrowserStream(), socketUrl(), getToken(), ChatSocket, sessionSocketUrl() (+9 more)

### Community 116 - "Community 116"
Cohesion: 0.11
Nodes (14): FIELD_KEYS, KNOWN, Translate, Props, Props, CLAUDE, CODEX, KEY_ONLY (+6 more)

### Community 117 - "Community 117"
Cohesion: 0.16
Nodes (3): ChatCompaction, Deps, AgentCapabilities

### Community 118 - "Community 118"
Cohesion: 0.17
Nodes (9): AGENT_GUIDE, agentGuide(), codexGuide(), opencodeAccounts(), opencodeAuth(), opencodeDriver, create(), binary() (+1 more)

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (15): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType(), FileQuery (+7 more)

### Community 120 - "Community 120"
Cohesion: 0.18
Nodes (13): openProfile(), at(), newestFirst(), installDomStubs(), fakeApi(), makeSession(), ROUTES, SESSIONS (+5 more)

### Community 121 - "Community 121"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 122 - "Community 122"
Cohesion: 0.19
Nodes (13): BrowserInstall(), FrameView(), Props, PreviewPanel(), Props, currentUrl(), tabsOf(), usePreview (+5 more)

### Community 123 - "Community 123"
Cohesion: 0.19
Nodes (12): Dropdown(), choose(), close(), onListKey(), Props, NARROW, nextActive(), placePopover() (+4 more)

### Community 124 - "Community 124"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 125 - "Community 125"
Cohesion: 0.20
Nodes (6): BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 126 - "Community 126"
Cohesion: 0.19
Nodes (4): create(), binary(), create(), binary()

### Community 127 - "Community 127"
Cohesion: 0.18
Nodes (10): DiffView(), lineKind(), message(), useReview(), act(), filesMayHaveChanged(), TickState, timers (+2 more)

### Community 128 - "Community 128"
Cohesion: 0.25
Nodes (13): frameUrl(), EMPTY, PreviewState, activeTab(), addTab(), browserNumbers(), closeTab(), firstTabs() (+5 more)

### Community 130 - "Community 130"
Cohesion: 0.15
Nodes (5): Ask, Open, FoundDeck, PendingAsk, PairingRequest

### Community 131 - "Community 131"
Cohesion: 0.30
Nodes (9): Client, CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), useNow() (+1 more)

### Community 132 - "Community 132"
Cohesion: 0.19
Nodes (8): terminalIo, stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), realStatusDeps()

### Community 133 - "Community 133"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 134 - "Community 134"
Cohesion: 0.25
Nodes (5): McpServers, toSdk(), view(), McpServer, McpServerView

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (3): NetworkServiceDeps, PairingRequests, setup()

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (6): chatSocket(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage()

### Community 137 - "Community 137"
Cohesion: 0.23
Nodes (3): agentMemory(), folderAt(), own()

### Community 138 - "Community 138"
Cohesion: 0.19
Nodes (6): ApprovalNotifier, ApprovalNotifierDeps, buttons(), request, setup(), tokenOf()

### Community 139 - "Community 139"
Cohesion: 0.18
Nodes (12): mcpBody(), McpForm, parseArgs(), parsePairs(), McpNameSchema, McpReloadResultSchema, McpServerInput, McpServerListSchema (+4 more)

### Community 141 - "Community 141"
Cohesion: 0.19
Nodes (4): AuthService, authRoutes(), tooMany(), status()

### Community 142 - "Community 142"
Cohesion: 0.23
Nodes (10): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+2 more)

### Community 143 - "Community 143"
Cohesion: 0.20
Nodes (10): DeviceDeps, deviceRouter(), DeviceRouter, request(), target(), HERE, plain(), Target (+2 more)

### Community 144 - "Community 144"
Cohesion: 0.26
Nodes (11): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+3 more)

### Community 145 - "Community 145"
Cohesion: 0.22
Nodes (9): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), RISKY, useShortcuts(), onKey() (+1 more)

### Community 147 - "Community 147"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 148 - "Community 148"
Cohesion: 0.24
Nodes (10): browserSocket(), messageOf(), BROWSER_WS_PATH, BrowserClientMessageSchema, BrowserServerMessage, BrowserServerMessageSchema, coord, delta (+2 more)

### Community 149 - "Community 149"
Cohesion: 0.22
Nodes (10): submit(), Message, PasswordSection(), apply(), load(), remove(), submit(), clearToken() (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 151 - "Community 151"
Cohesion: 0.20
Nodes (4): host(), trackViewport(), Viewport, ViewportHost

### Community 152 - "Community 152"
Cohesion: 0.32
Nodes (8): fromBase32(), proxyHost(), proxyTarget(), toBase32(), DeckLocation, LOOPBACK, proxyUrl(), deck

### Community 153 - "Community 153"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 155 - "Community 155"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 156 - "Community 156"
Cohesion: 0.22
Nodes (8): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReviewSchema

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 161 - "Community 161"
Cohesion: 0.27
Nodes (4): Props, SendChoice, SteerDialog(), show()

### Community 163 - "Community 163"
Cohesion: 0.24
Nodes (4): Box, usePageGestures(), scroll(), BrowserClientMessage

### Community 164 - "Community 164"
Cohesion: 0.33
Nodes (5): forkChoices(), list, ForkDialog(), ForkHost(), useFork

### Community 165 - "Community 165"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 167 - "Community 167"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 169 - "Community 169"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 170 - "Community 170"
Cohesion: 0.28
Nodes (4): BrowserView(), typeLive(), isLead(), textChange()

### Community 171 - "Community 171"
Cohesion: 0.36
Nodes (5): NewTabMenu(), Props, PreviewTabs, TabKind, Props

### Community 173 - "Community 173"
Cohesion: 0.32
Nodes (5): runShell(), shellWaiting(), waiting, runBang(), ExecResultSchema

### Community 176 - "Community 176"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 177 - "Community 177"
Cohesion: 0.33
Nodes (6): DECK_HOST, DECK_STATIC_DIR, diag(), LD_PRELOAD, run.sh script, SHELL

### Community 178 - "Community 178"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 181 - "Community 181"
Cohesion: 0.52
Nodes (6): openChatSocket(), connect(), raw(), send(), wake(), watch()

### Community 191 - "Community 191"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 192 - "Community 192"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 197 - "Community 197"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **28 isolated node(s):** `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `DECK_CONFIG_DIR`, `DECK_HOST` (+23 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1627 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 9` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 70`, `Community 72`, `Community 75`, `Community 78`, `Community 79`, `Community 87`, `Community 96`, `Community 98`, `Community 102`, `Community 104`, `Community 106`, `Community 109`, `Community 116`, `Community 118`, `Community 119`, `Community 120`, `Community 121`, `Community 122`, `Community 124`, `Community 125`, `Community 127`, `Community 128`, `Community 131`, `Community 133`, `Community 135`, `Community 136`, `Community 138`, `Community 139`, `Community 142`, `Community 144`, `Community 145`, `Community 148`, `Community 150`, `Community 151`, `Community 152`, `Community 153`, `Community 155`, `Community 159`, `Community 161`, `Community 164`, `Community 169`, `Community 170`, `Community 173`, `Community 176`, `Community 182`, `Community 191`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `CLAUDE_CONFIG_DIR`, `CODEX_HOME` to the rest of the system?**
  _28 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.03642384105960265 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 3` to `Community 1`, `Community 131`, `Community 4`, `Community 133`, `Community 7`, `Community 8`, `Community 20`, `Community 149`, `Community 24`, `Community 26`, `Community 27`, `Community 161`, `Community 164`, `Community 170`, `Community 171`, `Community 174`, `Community 57`, `Community 63`, `Community 66`, `Community 67`, `Community 68`, `Community 92`, `Community 96`, `Community 106`, `Community 110`, `Community 122`, `Community 123`, `Community 127`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03371647509578544 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 7` to `Community 1`, `Community 131`, `Community 4`, `Community 133`, `Community 3`, `Community 8`, `Community 20`, `Community 149`, `Community 24`, `Community 26`, `Community 27`, `Community 155`, `Community 161`, `Community 163`, `Community 164`, `Community 169`, `Community 171`, `Community 53`, `Community 57`, `Community 63`, `Community 66`, `Community 67`, `Community 92`, `Community 96`, `Community 100`, `Community 107`, `Community 110`, `Community 114`, `Community 120`, `Community 121`, `Community 122`, `Community 123`, `Community 124`, `Community 127`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03186515748031496 - nodes in this community are weakly interconnected._