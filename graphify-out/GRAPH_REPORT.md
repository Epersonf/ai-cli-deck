# Graph Report - ai-cli-deck  (2026-12-12)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 6571 nodes · 19205 edges · 216 communities (173 shown, 43 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 924 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06a130ea`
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
- Community 210
- Community 211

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
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `Props` --references--> `MemoryScope`  [EXTRACTED]
  apps/web/src/features/memory/MemoryExplorer.tsx → packages/shared/src/memory.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatRetry` --references--> `ChatRetry`  [EXTRACTED]
  apps/server/src/application/ChatRetry.ts → packages/shared/src/retry.ts
- `RtkHooks` --references--> `Profile`  [EXTRACTED]
  apps/server/src/application/RtkHooks.ts → packages/shared/src/profile.ts

## Import Cycles
- None detected.

## Communities (216 total, 43 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (41): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+33 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (44): ChatBook, bookWith(), turn(), walkBack(), ChatEdits, closeDangling(), KEEP_EVENTS, lastAnswer() (+36 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (70): Props, SteerDialog(), show(), StopQueueDialog(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm (+62 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (67): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), Mode (+59 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (50): agentMemory(), folderAt(), own(), AgentMemoryTools, FileSchema, McpSdkConfig, Line, linesOf() (+42 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (38): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+30 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (44): resolveCwd(), filterEntries(), liveServices(), PortAllocator, PortRange, IGNORED, MAX_FILE_BYTES, entry() (+36 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (51): ConfirmDelete(), Props, Props, isTop(), norm(), parentOf(), parts(), sepOf() (+43 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (56): autoCompactId(), autoCompactOptions(), STEPS, ChatPane(), Props, useReportViewing(), connectChat(), dispatchMessage() (+48 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (61): Block, MessageList(), Props, MessageRow, Props, seconds(), OlderButton(), Props (+53 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (55): useChat(), ComposerRow(), MicButton(), recordable(), ModelFooter(), Props, OptionsToggle(), mainAction() (+47 more)

### Community 11 - "Community 11"
Cohesion: 0.06
Nodes (25): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), GitReviewDeps, newSession(), Origin, recoverDirectory() (+17 more)

### Community 12 - "Community 12"
Cohesion: 0.07
Nodes (19): AgentRun, PermissionAnswer, UserInput, markAuth(), AntigravityMap, jsonList(), AntigravityPermissions, AntigravityRun (+11 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (40): established(), dial(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey() (+32 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (22): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+14 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (38): SendProfileState, ArchivedChats(), Props, TitlesState, useChatTitles, groupSessions(), SessionGroup, ProfileList() (+30 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (29): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifierDeps, Pending (+21 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (36): PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, RtkHooksDeps, Target, TARGETS, chatSupport(), defaultChatHome(), Entry (+28 more)

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (38): ChatViewers, ReplyLinks, MachinePort, ProfileBundles, Container, Params, IdParams, InputBody (+30 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (38): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+30 more)

### Community 20 - "Community 20"
Cohesion: 0.07
Nodes (33): killTree(), locate(), antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand(), claudeCommand(), codexModels() (+25 more)

### Community 21 - "Community 21"
Cohesion: 0.08
Nodes (31): isAuthFailure(), AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+23 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (42): AUTH_MARKER, isAuthLine(), providerRetry(), now, retryClock(), at(), Json, record() (+34 more)

### Community 23 - "Community 23"
Cohesion: 0.06
Nodes (28): fakeQuery(), sink(), dirs, input(), runs, setup(), spec(), claudeProjectDir() (+20 more)

### Community 24 - "Community 24"
Cohesion: 0.08
Nodes (49): label(), createApp(), LEVELS, logLevel(), serveStatic(), parseWith(), registerErrorHandler(), agentRoutes() (+41 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (16): NetworkService, NetworkServiceDeps, Ask, Open, PairingRequests, setup(), ShownCode, FoundDeck (+8 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (23): AgentCapabilities, AgentConfig, AgentSpec, RewindResult, UsageReading, AppServer, CodexAppServerConnection, config (+15 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (29): Command, CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context() (+21 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (30): viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), text() (+22 more)

### Community 30 - "Community 30"
Cohesion: 0.05
Nodes (37): ImportBody, ListQuery, NoteParams, Params, WriteBody, DecisionBody, IdParams, ListQuery (+29 more)

### Community 31 - "Community 31"
Cohesion: 0.07
Nodes (16): RtkHooks, put(), service(), TokenSavingService, ProviderStatusInfo, JsonTokenSavingStore, times, sessionRoutes() (+8 more)

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (18): batteryName(), BatteryRule, checkBattery(), stripAnsi(), decoder, TaskDeps, PhonePort, ProcessHandle (+10 more)

### Community 33 - "Community 33"
Cohesion: 0.07
Nodes (19): SETTINGS, eventsToTurns(), turnsToEvents(), ChatService, ChatServiceDeps, handoverPrompt(), clip(), header() (+11 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (13): guardedSink(), AgentSink, grokAuth(), GrokConfig, grokDriver, grokCommand(), GrokRpc, Pending (+5 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (31): AndroidBridge, downloadImage(), ImageCard(), Props, FileViewer(), Props, TextBody(), Props (+23 more)

### Community 36 - "Community 36"
Cohesion: 0.09
Nodes (8): AgentLauncher, LauncherDeps, BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext, FileBriefingStore

### Community 37 - "Community 37"
Cohesion: 0.08
Nodes (29): LoginThrottle, Window, SecurityOptions, clientKey(), FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+21 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (31): Attachments(), Props, coarse(), Composer(), heard(), interrupt(), onKey(), send() (+23 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (29): draftOf(), DraftState, useDraft, Markdown, openLink(), Props, useDraftText(), mentionInChat() (+21 more)

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (35): parseAutoCompact(), AgentFeaturesSchema, AutoCompactSchema, ChatConfigSchema, ChatEventSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema (+27 more)

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (30): proxyCookie(), FORWARDED, Incoming, proxyRequestHeaders(), proxyResponseHeaders(), REMOVED, viaProxy(), rewriteText() (+22 more)

### Community 42 - "Community 42"
Cohesion: 0.10
Nodes (21): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+13 more)

### Community 43 - "Community 43"
Cohesion: 0.10
Nodes (13): NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener(), sealer() (+5 more)

### Community 44 - "Community 44"
Cohesion: 0.13
Nodes (30): BrowserInstall(), FrameView(), Props, NewTabMenu(), Props, PreviewPanel(), Props, currentUrl() (+22 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 46 - "Community 46"
Cohesion: 0.09
Nodes (4): DeckActivity, WebChromeClient, WebViewClient, WebViewClient

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (16): AgentToolsDeps, AgentToolsService, fakePython(), ON, service(), GraphifyDeps, GraphifyInstaller, runInstallCommand() (+8 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (17): DesktopUpdateService, Launch, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), runCommand() (+9 more)

### Community 50 - "Community 50"
Cohesion: 0.10
Nodes (10): antigravityAuth(), AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer (+2 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (12): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, Active, opencode, SignInFlows, SignInDeps, AuthCli, LoginChild (+4 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (21): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+13 more)

### Community 53 - "Community 53"
Cohesion: 0.07
Nodes (29): submit(), submit(), Message, PasswordSection(), apply(), load(), remove(), submit() (+21 more)

### Community 54 - "Community 54"
Cohesion: 0.09
Nodes (27): KeyForm(), button(), calls, click(), host, info(), manifest, mount() (+19 more)

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (35): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, devDependencies (+27 more)

### Community 56 - "Community 56"
Cohesion: 0.10
Nodes (21): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), activeProvider() (+13 more)

### Community 57 - "Community 57"
Cohesion: 0.09
Nodes (21): McpServers, local, remote, toSdk(), view(), save(), Props, mcpBody() (+13 more)

### Community 58 - "Community 58"
Cohesion: 0.15
Nodes (11): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), removeProfile(), customProfile(), ProfileStorePort, BUILTIN_IDS (+3 more)

### Community 59 - "Community 59"
Cohesion: 0.11
Nodes (8): PluginContext, create(), command(), create(), binary(), create(), binary(), env()

### Community 60 - "Community 60"
Cohesion: 0.11
Nodes (25): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+17 more)

### Community 61 - "Community 61"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (20): ChatActions, newBody(), shorten(), toInfo(), chatRoutes(), idOf(), IdParams, ListQuery (+12 more)

### Community 63 - "Community 63"
Cohesion: 0.11
Nodes (19): OtpAccess, OtpAccessDeps, OtpRefused, active(), base32Decode(), base32Encode(), checkTotp(), hotp() (+11 more)

### Community 64 - "Community 64"
Cohesion: 0.06
Nodes (5): root, host(), trackViewport(), Viewport, ViewportHost

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (5): DeckNotification, battery(), device(), notify(), PhoneConfirm

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (5): BootReceiver, DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, BroadcastReceiver

### Community 67 - "Community 67"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 68 - "Community 68"
Cohesion: 0.12
Nodes (18): fold(), searchTools(), ToolEntry, ToolRow(), OFF, open(), RTK, ToolsDialog() (+10 more)

### Community 70 - "Community 70"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 71 - "Community 71"
Cohesion: 0.12
Nodes (3): DeckDiagnostics, DeckService, Installer

### Community 72 - "Community 72"
Cohesion: 0.11
Nodes (4): NetworkHooks, LinkPool, LinkPoolDeps, PeerNode

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 74 - "Community 74"
Cohesion: 0.06
Nodes (28): extends, include, compilerOptions, jsx, lib, types, extends, include (+20 more)

### Community 75 - "Community 75"
Cohesion: 0.09
Nodes (12): TemplateService, setup(), HISTORY, profileBundles(), device(), work, walk(), createProfileService() (+4 more)

### Community 76 - "Community 76"
Cohesion: 0.13
Nodes (11): GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff(), parseBranch(), ParsedStatus (+3 more)

### Community 77 - "Community 77"
Cohesion: 0.13
Nodes (8): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending, OpenCodeSession, modelListing(), opencodeModels()

### Community 78 - "Community 78"
Cohesion: 0.14
Nodes (4): ChatRetry, RetryDeps, RetryTask, RetryTimer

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
Cohesion: 0.13
Nodes (14): openProfile(), frameUrl(), at(), installDomStubs(), fakeApi(), makeSession(), ROUTES, SESSIONS (+6 more)

### Community 87 - "Community 87"
Cohesion: 0.13
Nodes (15): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+7 more)

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (11): runSetup(), terminalIo, PluginRuntime, script, BUILTIN_PLUGIN_ROOT, bundledManifests(), ProviderPlugins, ProfilesState (+3 more)

### Community 89 - "Community 89"
Cohesion: 0.12
Nodes (12): AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, PROVIDERS, codexGuide(), firstText() (+4 more)

### Community 90 - "Community 90"
Cohesion: 0.18
Nodes (3): PhoneReply, PhoneRouter, PhoneWifi

### Community 91 - "Community 91"
Cohesion: 0.13
Nodes (3): Queued, TurnRunner, ImageInput

### Community 92 - "Community 92"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 93 - "Community 93"
Cohesion: 0.10
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 94 - "Community 94"
Cohesion: 0.11
Nodes (14): socketUrl(), getToken(), ChatSocket, openChatSocket(), connect(), raw(), send(), wake() (+6 more)

### Community 96 - "Community 96"
Cohesion: 0.13
Nodes (3): SignInService, Provider, LoginSupport

### Community 97 - "Community 97"
Cohesion: 0.13
Nodes (11): exportTemplate(), indent(), NOTES, TemplateServiceDeps, TemplateStorePort, FileTemplateStore, parseJsonc(), removeTrailingCommas() (+3 more)

### Community 98 - "Community 98"
Cohesion: 0.08
Nodes (23): FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody, RequestParams (+15 more)

### Community 99 - "Community 99"
Cohesion: 0.11
Nodes (23): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, @modelcontextprotocol/sdk@^1.32.2, @noble/curves@^2.4.0, pino@^10.4.0 (+15 more)

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (14): PairingFlow, digest(), safeEqual(), ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices() (+6 more)

### Community 101 - "Community 101"
Cohesion: 0.14
Nodes (16): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, deviceRouter(), DeviceRouter (+8 more)

### Community 102 - "Community 102"
Cohesion: 0.26
Nodes (16): AgentTools, registerBrowserTools(), registerDeviceTool(), failure(), run(), runAsync(), text(), TextResult (+8 more)

### Community 105 - "Community 105"
Cohesion: 0.15
Nodes (5): BoardDeps, Entry, TaskBoard, TasksState, Task

### Community 106 - "Community 106"
Cohesion: 0.23
Nodes (11): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, ModePlates(), OtpActive(), OtpPending() (+3 more)

### Community 107 - "Community 107"
Cohesion: 0.15
Nodes (10): Props, NoteEditor(), Draft, Moving, Naming, EMPTY, memoryApi, MemoryEntrySchema (+2 more)

### Community 108 - "Community 108"
Cohesion: 0.23
Nodes (16): call(), Env, readEnv(), Command, option(), phoneCommand(), phoneHelp(), show() (+8 more)

### Community 109 - "Community 109"
Cohesion: 0.10
Nodes (12): AgentSetup, PluginAuthentication, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor() (+4 more)

### Community 110 - "Community 110"
Cohesion: 0.17
Nodes (8): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), testPlugin(), runPluginCommand(), startPluginLogin()

### Community 111 - "Community 111"
Cohesion: 0.14
Nodes (16): messageOf(), clamp(), PageState, streamUrl(), useBrowserStream(), Box, BROWSER_SIZE, BROWSER_WS_PATH (+8 more)

### Community 112 - "Community 112"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 114 - "Community 114"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 115 - "Community 115"
Cohesion: 0.15
Nodes (14): addProfile(), ALIASES, configDir(), parseProfileArgs(), ProfileRequest, readValues(), usage(), JsonProfileStore (+6 more)

### Community 117 - "Community 117"
Cohesion: 0.14
Nodes (16): varsFor(), FIELD_KEYS, KNOWN, Translate, AgentKindSchema, isHttpUrl(), template, ImportTemplateBodySchema (+8 more)

### Community 118 - "Community 118"
Cohesion: 0.17
Nodes (9): deepseekCredits(), create(), endpointModels(), Fetcher, idsOf(), modelsUrl(), sdkQuery(), create() (+1 more)

### Community 119 - "Community 119"
Cohesion: 0.12
Nodes (12): runShell(), shellWaiting(), waiting, runBang(), install(), chatApi, request(), modelApi (+4 more)

### Community 120 - "Community 120"
Cohesion: 0.15
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 121 - "Community 121"
Cohesion: 0.13
Nodes (11): none, DeckNameSchema, NearbyDeckSchema, NetworkSettingsBody, NetworkStatusSchema, PairingRequestSchema, PairResultSchema, PairStartSchema (+3 more)

### Community 122 - "Community 122"
Cohesion: 0.13
Nodes (19): devDependencies, eslint@^10.14.0, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6, typescript@^6.0.3, vitest@^5.0.5 (+11 more)

### Community 123 - "Community 123"
Cohesion: 0.15
Nodes (3): AuthService, make(), status()

### Community 124 - "Community 124"
Cohesion: 0.22
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 125 - "Community 125"
Cohesion: 0.20
Nodes (6): BrowserEngine, BrowserInput, toHttpUrl(), VIEWPORT, FakeBrowserEngine, BROWSER_VIEWPORT

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (13): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+5 more)

### Community 127 - "Community 127"
Cohesion: 0.21
Nodes (11): briefingUsed(), canMoveFolder(), countNotes(), flatFolders(), heightOf(), MoveVerdict, pathOf(), subtreeIds() (+3 more)

### Community 128 - "Community 128"
Cohesion: 0.19
Nodes (10): chatSocket(), setup(), acceptInput(), lastSeen, histogram, loopLagMs(), eventToMessage(), parseClientMessage() (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.29
Nodes (10): Client, LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin() (+2 more)

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (7): OtpThrottle, setup(), createAuth(), createOtp(), assertSecureBind(), isLoopbackHost(), LOOPBACK

### Community 134 - "Community 134"
Cohesion: 0.20
Nodes (4): ChatTuning, TuningDeps, runtimeWiring(), replay()

### Community 135 - "Community 135"
Cohesion: 0.18
Nodes (4): create(), binary(), setup(), FakeChild

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (5): DRAG_TYPE, FolderProps, FolderRow(), NoteProps, FolderIcon()

### Community 137 - "Community 137"
Cohesion: 0.16
Nodes (6): BrowserView(), typeLive(), isLead(), textChange(), usePageGestures(), scroll()

### Community 138 - "Community 138"
Cohesion: 0.21
Nodes (11): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+3 more)

### Community 139 - "Community 139"
Cohesion: 0.30
Nodes (7): MemoryBranch(), Props, View, FolderNode, RootNode, MemoryEntry, MemoryFolder

### Community 141 - "Community 141"
Cohesion: 0.20
Nodes (5): ApprovalNotifier, buttons(), request, setup(), tokenOf()

### Community 142 - "Community 142"
Cohesion: 0.18
Nodes (9): IdParams, ScreenQuery, EXEC_MAX_SECONDS, ExecBody, ExecBodySchema, ExecResult, ScreenText, ScreenTextSchema (+1 more)

### Community 144 - "Community 144"
Cohesion: 0.16
Nodes (7): configOptions, send(), update(), args, configOptions, send(), update()

### Community 145 - "Community 145"
Cohesion: 0.23
Nodes (11): ApiError, errorBody(), extensionOf(), failure(), Method, requestHere(), send(), sendRaw() (+3 more)

### Community 147 - "Community 147"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 148 - "Community 148"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 149 - "Community 149"
Cohesion: 0.24
Nodes (7): DST, PakeAttempt, pakeAttempt(), proof(), sameProof(), scalar(), transcript

### Community 150 - "Community 150"
Cohesion: 0.28
Nodes (10): codexHome(), codexTokenCount(), codexUsage(), Json, lastReadings(), newestFirst(), num(), obj() (+2 more)

### Community 151 - "Community 151"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 152 - "Community 152"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 153 - "Community 153"
Cohesion: 0.27
Nodes (8): answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse(), DISCOVERY_PORT

### Community 154 - "Community 154"
Cohesion: 0.33
Nodes (7): formatCode(), formatSecret(), qrPath(), QUIET, QrCode(), SecretView(), copy()

### Community 155 - "Community 155"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 156 - "Community 156"
Cohesion: 0.23
Nodes (7): StatusSchema, voiceApi, VoiceStatus, load(), Prefs, VoiceState, API_BASE

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.33
Nodes (7): DEVICE_USAGE, fail(), ok(), parseArgs(), Parsed, parseWifi(), normalizeUrl()

### Community 160 - "Community 160"
Cohesion: 0.33
Nodes (7): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery

### Community 161 - "Community 161"
Cohesion: 0.18
Nodes (6): IdParams, SendProfileBody, NetworkSettingsBodySchema, PairCodeBodySchema, PairStartBodySchema, PeerAddressBodySchema

### Community 164 - "Community 164"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 165 - "Community 165"
Cohesion: 0.18
Nodes (11): scripts, build, ci, dev:server, dev:web, format, lint, serve (+3 more)

### Community 166 - "Community 166"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 168 - "Community 168"
Cohesion: 0.29
Nodes (5): PageDiagnosis, collectProblems(), inspectGraphics(), ScreencastFrame, playwright-core

### Community 169 - "Community 169"
Cohesion: 0.33
Nodes (6): command(), HELP, exists(), installSlashCommands(), SLASH_FILES, SlashFile

### Community 170 - "Community 170"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 172 - "Community 172"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 174 - "Community 174"
Cohesion: 0.42
Nodes (8): BOOLEAN_FLAGS, deviceAction(), deviceCommand(), number(), ran(), show(), split(), spot()

### Community 175 - "Community 175"
Cohesion: 0.36
Nodes (5): createTemplateProvider(), envFor(), ownHome(), secret(), keyEnv()

### Community 177 - "Community 177"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 178 - "Community 178"
Cohesion: 0.31
Nodes (7): MemoryExplorer(), NamePrompt(), useMemoryView(), message(), moveFolder(), moveNote(), run()

### Community 182 - "Community 182"
Cohesion: 0.39
Nodes (6): csv(), flagsOf(), MEMORY_USAGE, memoryCommand(), show(), deck

### Community 185 - "Community 185"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 186 - "Community 186"
Cohesion: 0.29
Nodes (5): Anchor, placeMenu(), Size, menu, screen

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 189 - "Community 189"
Cohesion: 0.48
Nodes (6): isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT

### Community 190 - "Community 190"
Cohesion: 0.38
Nodes (3): asset(), sha(), cleanup

### Community 191 - "Community 191"
Cohesion: 0.29
Nodes (6): eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, typescript-eslint@^8.72.1, eslint-config-prettier, @eslint/js, typescript-eslint

### Community 192 - "Community 192"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 197 - "Community 197"
Cohesion: 0.50
Nodes (3): retryPlan(), now, usage

### Community 199 - "Community 199"
Cohesion: 0.50
Nodes (5): buildTree(), build(), byName(), byTitle(), walk()

### Community 200 - "Community 200"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 201 - "Community 201"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 202 - "Community 202"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 203 - "Community 203"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 205 - "Community 205"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **32 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+27 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1661 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 86` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 48`, `Community 49`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 63`, `Community 64`, `Community 68`, `Community 69`, `Community 70`, `Community 75`, `Community 76`, `Community 87`, `Community 88`, `Community 89`, `Community 92`, `Community 94`, `Community 97`, `Community 102`, `Community 109`, `Community 111`, `Community 112`, `Community 114`, `Community 115`, `Community 117`, `Community 118`, `Community 119`, `Community 120`, `Community 122`, `Community 124`, `Community 125`, `Community 126`, `Community 127`, `Community 128`, `Community 130`, `Community 133`, `Community 135`, `Community 137`, `Community 138`, `Community 141`, `Community 149`, `Community 150`, `Community 151`, `Community 152`, `Community 153`, `Community 154`, `Community 155`, `Community 158`, `Community 160`, `Community 164`, `Community 169`, `Community 177`, `Community 180`, `Community 182`, `Community 185`, `Community 186`, `Community 190`, `Community 192`, `Community 197`, `Community 200`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _32 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.02770480057320277 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 2` to `Community 130`, `Community 3`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 136`, `Community 15`, `Community 19`, `Community 151`, `Community 154`, `Community 27`, `Community 155`, `Community 35`, `Community 164`, `Community 38`, `Community 39`, `Community 44`, `Community 177`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 64`, `Community 68`, `Community 86`, `Community 87`, `Community 93`, `Community 106`, `Community 107`, `Community 111`, `Community 112`, `Community 120`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.04176105584556289 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 2` to `Community 130`, `Community 3`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 136`, `Community 137`, `Community 15`, `Community 19`, `Community 154`, `Community 27`, `Community 35`, `Community 38`, `Community 39`, `Community 44`, `Community 178`, `Community 53`, `Community 54`, `Community 56`, `Community 184`, `Community 68`, `Community 87`, `Community 106`, `Community 107`, `Community 127`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.039760348583877995 - nodes in this community are weakly interconnected._