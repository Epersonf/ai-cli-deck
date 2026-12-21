# Graph Report - ai-cli-deck  (2026-12-21)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7501 nodes · 21559 edges · 262 communities (194 shown, 68 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1098 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a024092f`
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
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 258
- Community 260
- Community 261

## God Nodes (most connected - your core abstractions)
1. `vitest` - 341 edges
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
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `TreeRow` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/sessions/chatTree.ts → packages/shared/src/session.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts

## Import Cycles
- None detected.

## Communities (262 total, 68 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (42): fakePython(), ON, removeProfile(), ReplyLinks, put(), MachinePort, ProfileBundles, ProviderStatusInfo (+34 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (27): reason(), open(), STATUS, WebhookDialog(), test(), fold(), searchTools(), ToolEntry (+19 more)

### Community 2 - "Community 2"
Cohesion: 0.07
Nodes (6): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt, ChatMessageOrigin

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (78): Mode, autoCompactId(), autoCompactOptions(), STEPS, MessageOrigin, CacheWarning, cacheWarning(), now (+70 more)

### Community 4 - "Community 4"
Cohesion: 0.07
Nodes (31): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), ModelDropdown(), choose(), RISKY (+23 more)

### Community 5 - "Community 5"
Cohesion: 0.06
Nodes (30): setup(), exportTemplate(), indent(), NOTES, TemplateServiceDeps, setup(), ALIASES, parseProfileArgs() (+22 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (31): SessionDirectory, ChatActionsDeps, ChatSessions, existingDir(), newSession(), Origin, recoverDirectory(), RuntimeFactory (+23 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (88): show(), OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, ImportDialog(), branch() (+80 more)

### Community 8 - "Community 8"
Cohesion: 0.03
Nodes (41): ModelSource, asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+33 more)

### Community 9 - "Community 9"
Cohesion: 0.03
Nodes (78): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+70 more)

### Community 10 - "Community 10"
Cohesion: 0.10
Nodes (12): MessageList(), Props, { rowRender }, OlderButton(), Props, show(), Options, Box() (+4 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (39): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, ApprovalNotifier, ApprovalNotifierDeps (+31 more)

### Community 12 - "Community 12"
Cohesion: 0.09
Nodes (11): AgentToolsDeps, BrowserHarnessDeps, GraphifyDeps, GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, InstallProgressTracker, PlannedStep (+3 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (27): AgentCapabilities, AgentConfig, AgentRun, AgentSpec, RewindResult, UserInput, IdleTimer, AppServer (+19 more)

### Community 14 - "Community 14"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (36): AgentMemoryTools, importRequest(), PortRange, conflict(), DeckError, ErrorKind, forbidden(), invalid() (+28 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (14): LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale(), ProviderContext (+6 more)

### Community 17 - "Community 17"
Cohesion: 0.08
Nodes (18): fakePython(), ON, service(), FolderSizer, python, directories, tree, times (+10 more)

### Community 18 - "Community 18"
Cohesion: 0.07
Nodes (40): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+32 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 20 - "Community 20"
Cohesion: 0.15
Nodes (15): ModelFooter(), isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute(), toRelative() (+7 more)

### Community 21 - "Community 21"
Cohesion: 0.15
Nodes (5): ChatActions, newBody(), SETTINGS, turnsToEvents(), OpenChatBody

### Community 22 - "Community 22"
Cohesion: 0.04
Nodes (46): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, Open, PairingRequests, setup() (+38 more)

### Community 23 - "Community 23"
Cohesion: 0.12
Nodes (13): GitReviewCli, pathsOf(), RESTORE, GitOutput, GitRun, runGit(), newFileDiff(), parseBranch() (+5 more)

### Community 24 - "Community 24"
Cohesion: 0.07
Nodes (23): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, FilesPort, GitPort (+15 more)

### Community 25 - "Community 25"
Cohesion: 0.07
Nodes (18): PermissionAnswer, InputChannel, applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode(), claudeOptions(), claudeUserMessage() (+10 more)

### Community 26 - "Community 26"
Cohesion: 0.04
Nodes (49): AgentLauncher, setup(), launcherWith(), state, setup(), talked(), later, talked() (+41 more)

### Community 27 - "Community 27"
Cohesion: 0.05
Nodes (52): App(), Dialog, ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), LoginScreen(), AppBridge (+44 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (26): MIN_AUDIO_BYTES, wavHeader(), VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+18 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (39): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents(), Block (+31 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (31): viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), bridge() (+23 more)

### Community 31 - "Community 31"
Cohesion: 0.10
Nodes (5): agentSecretTools(), createAgentTools(), phone(), self(), shown()

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (38): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+30 more)

### Community 33 - "Community 33"
Cohesion: 0.09
Nodes (33): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), codexAppServerNotification() (+25 more)

### Community 34 - "Community 34"
Cohesion: 0.08
Nodes (10): MemoryRagService, RelatedMemory, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort, HitSchema (+2 more)

### Community 35 - "Community 35"
Cohesion: 0.05
Nodes (24): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+16 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (5): DeckDiagnostics, DeckService, Env, Installer, PersistentDeckConfig

### Community 37 - "Community 37"
Cohesion: 0.12
Nodes (7): RtkHooks, service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStateSchema, TokenSavingStatus

### Community 38 - "Community 38"
Cohesion: 0.08
Nodes (33): FlowStepper(), KeyForm(), button(), calls, click(), host, info(), manifest (+25 more)

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 40 - "Community 40"
Cohesion: 0.06
Nodes (45): MemoryBranch(), Props, View, MemoryExplorer(), MemoryRelations(), DRAG_TYPE, treeKey(), useMemory (+37 more)

### Community 41 - "Community 41"
Cohesion: 0.19
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 42 - "Community 42"
Cohesion: 0.09
Nodes (5): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, OpenCodeRun

### Community 43 - "Community 43"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 44 - "Community 44"
Cohesion: 0.08
Nodes (19): killTree(), locate(), antigravityCommand(), Pending, claudeCommand(), CodexAppServerError, CodexAppServerProcess, Pending (+11 more)

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (31): memoryBriefing(), MemoryFolderActions, addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree() (+23 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (27): transcript(), useRunCommand(), copy(), ProfileDialog(), Props, fieldTexts(), templateName(), ImportPluginDialog() (+19 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (34): Permission, Question, QuestionCard(), answerOf(), skip(), submit(), questionsOf(), ConfirmDelete() (+26 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (4): PhoneLow, PhoneReply, PhoneRouter, PhoneWifi

### Community 50 - "Community 50"
Cohesion: 0.06
Nodes (18): PortAllocator, SystemPort, createAgentPort(), engine(), createAuth(), ChatFiles, chatServices(), Deps (+10 more)

### Community 51 - "Community 51"
Cohesion: 0.12
Nodes (18): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+10 more)

### Community 52 - "Community 52"
Cohesion: 0.12
Nodes (5): Active, SignInFlows, SignInService, Provider, SignInFlow

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (34): MuseRateLimiter, digest(), safeEqual(), SecurityOptions, FORWARDED, hostnameOf(), isAllowedHost(), isAllowedOrigin() (+26 more)

### Community 54 - "Community 54"
Cohesion: 0.10
Nodes (27): runSetup(), centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader() (+19 more)

### Community 56 - "Community 56"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 57 - "Community 57"
Cohesion: 0.05
Nodes (31): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+23 more)

### Community 58 - "Community 58"
Cohesion: 0.24
Nodes (23): chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json, jsonLines() (+15 more)

### Community 59 - "Community 59"
Cohesion: 0.06
Nodes (20): NetworkHooks, SocksAgent, dial(), TailnetRoute, answerQueries(), Beacon, broadcastTargets(), discover() (+12 more)

### Community 60 - "Community 60"
Cohesion: 0.08
Nodes (4): HomeWidgets, Lang, ContextWrapper, MainActivity

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 63 - "Community 63"
Cohesion: 0.08
Nodes (16): reader(), REPLIES, socks5Connect(), SocksProxy, servers, TailnetLinkStatus, TailscaleStatus, NetworkWiringOptions (+8 more)

### Community 64 - "Community 64"
Cohesion: 0.11
Nodes (20): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+12 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (4): DeckBridge, NotifyActionReceiver, NotifyReplyReceiver, ShareReceiverActivity

### Community 66 - "Community 66"
Cohesion: 0.09
Nodes (11): MemoryStorePort, JsonMemoryStore, MarkdownMemoryStore, MemoryMarkdownCodec, NoteHeader, NoteHeaderSchema, CreateMemoryBodySchema, MemoryEntrySchema (+3 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (14): chatLabel(), createWebhook(), setup(), WebhookService, WebhookServiceDeps, JsonWebhookStore, WebhookPayloadSchema, WebhookSettings (+6 more)

### Community 69 - "Community 69"
Cohesion: 0.21
Nodes (20): AgentTools, registerBrowserTools(), registerChatTools(), registerGraphifyTool(), registerLuaPluginTools(), failure(), run(), runAsync() (+12 more)

### Community 70 - "Community 70"
Cohesion: 0.15
Nodes (8): OpenCodeConfig, values(), opencodeCommand(), OpenCodeRpc, Pending, modelListing(), opencodeBinary(), opencodeModels()

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (28): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+20 more)

### Community 72 - "Community 72"
Cohesion: 0.26
Nodes (4): agentMemory(), folderAt(), own(), MemoryRequest

### Community 73 - "Community 73"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 74 - "Community 74"
Cohesion: 0.05
Nodes (35): npmHelp(), SetupIo, setupProvider(), claude, FolderPicker(), Props, useDirs(), loadProviders() (+27 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (7): BootReceiver, DeckNotification, battery(), device(), notify(), PhoneConfirm, BroadcastReceiver

### Community 76 - "Community 76"
Cohesion: 0.14
Nodes (13): LoginThrottle, Window, clientKey(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes(), status() (+5 more)

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (20): terminalIo, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema (+12 more)

### Community 78 - "Community 78"
Cohesion: 0.17
Nodes (9): grokAuth(), grokDriver, grokCommand(), GrokRpc, Pending, cliModels(), grokModels(), grokSessionModels() (+1 more)

### Community 79 - "Community 79"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 80 - "Community 80"
Cohesion: 0.07
Nodes (26): resolveCwd(), ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalExecAuditEntry, ExternalShellOptions, killTree(), retain() (+18 more)

### Community 81 - "Community 81"
Cohesion: 0.08
Nodes (45): toInfo(), createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes() (+37 more)

### Community 82 - "Community 82"
Cohesion: 0.04
Nodes (42): cutText(), ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions (+34 more)

### Community 83 - "Community 83"
Cohesion: 0.14
Nodes (20): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+12 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 85 - "Community 85"
Cohesion: 0.12
Nodes (13): chatApi, CHAT_ID, ChatFormat, ChatFormatSchema, ChatInfo, ChatInfoSchema, ForkSessionBody, ForkSessionBodySchema (+5 more)

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (7): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM

### Community 87 - "Community 87"
Cohesion: 0.07
Nodes (29): coarse(), Composer, Props, host, Parent(), { rowRender }, textareaSizer, draftOf() (+21 more)

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (13): Params, ImportBody, ListQuery, NoteParams, Params, WriteBody, AGENT_PATH, API_PREFIX (+5 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (13): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+5 more)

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
Cohesion: 0.23
Nodes (10): CATALOG, Messages, es, fr, it, ja, pt, ru (+2 more)

### Community 97 - "Community 97"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (8): AccountLimit, ChatSupport, ProviderUsageSnapshot, PluginContext, PluginHooks, PluginInstallResult, antigravityDriver, UsageCredit

### Community 99 - "Community 99"
Cohesion: 0.10
Nodes (17): registerNewProfile(), ProfileService, ProfileServiceDeps, customProfile(), addProfile(), configDir(), ProfileStorePort, FileSchema (+9 more)

### Community 100 - "Community 100"
Cohesion: 0.14
Nodes (8): ChatBook, ChatSettings, RunState, TurnNotice, RunnerDeps, withoutImageData(), Props, ChatConfig

### Community 101 - "Community 101"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 102 - "Community 102"
Cohesion: 0.14
Nodes (6): deepseekCredits(), create(), create(), binary(), create(), command()

### Community 103 - "Community 103"
Cohesion: 0.09
Nodes (14): TemplateService, PluginRuntime, dirs, withPlugin(), profileBundles(), device(), walk(), createProfileService() (+6 more)

### Community 105 - "Community 105"
Cohesion: 0.09
Nodes (24): AgentSink, UsageReading, antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, AntigravityPermissions, Permission (+16 more)

### Community 106 - "Community 106"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 107 - "Community 107"
Cohesion: 0.03
Nodes (90): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+82 more)

### Community 108 - "Community 108"
Cohesion: 0.13
Nodes (26): OpenChatButton(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard(), ToolGlyph() (+18 more)

### Community 109 - "Community 109"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 110 - "Community 110"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 111 - "Community 111"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 112 - "Community 112"
Cohesion: 0.11
Nodes (20): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+12 more)

### Community 114 - "Community 114"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 116 - "Community 116"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 119 - "Community 119"
Cohesion: 0.23
Nodes (8): AGENT_GUIDE, agentGuide(), codexGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 120 - "Community 120"
Cohesion: 0.15
Nodes (6): AgentToolsService, service(), SkillCatalog, JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 121 - "Community 121"
Cohesion: 0.17
Nodes (9): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, service() (+1 more)

### Community 122 - "Community 122"
Cohesion: 0.16
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 123 - "Community 123"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 125 - "Community 125"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 126 - "Community 126"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 127 - "Community 127"
Cohesion: 0.17
Nodes (7): stringEnv(), pluginContext(), agentEnv(), loginEnv(), statusEnv(), runPluginCommand(), startPluginLogin()

### Community 128 - "Community 128"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 129 - "Community 129"
Cohesion: 0.15
Nodes (14): machinePath(), Outgoing, readPath(), writePath(), fileRoutes(), ReadQuery, WriteQuery, IdParams (+6 more)

### Community 130 - "Community 130"
Cohesion: 0.22
Nodes (9): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.29
Nodes (4): eventsSocket(), toPush(), EventsHandlers, PushMessage

### Community 133 - "Community 133"
Cohesion: 0.22
Nodes (12): guard(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHealthCauseTracksListenerAndProxy(), TestHelperFailureIsVisibleAndClearsReadiness(), TestPipeCarriesBytesBothWays() (+4 more)

### Community 134 - "Community 134"
Cohesion: 0.23
Nodes (15): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+7 more)

### Community 135 - "Community 135"
Cohesion: 0.17
Nodes (14): eventsToTurns(), Origin, planRewind(), replayPrompt(), RewindPlan, RewindRequest, handoverPrompt(), clip() (+6 more)

### Community 136 - "Community 136"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 137 - "Community 137"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.18
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 139 - "Community 139"
Cohesion: 0.15
Nodes (3): MuseTokenService, MuseTokenStore, FileMuseTokenStore

### Community 140 - "Community 140"
Cohesion: 0.22
Nodes (11): activeToken(), applyToken(), mentionText(), Token, Props, SuggestList(), useCompletion(), onKey() (+3 more)

### Community 141 - "Community 141"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 142 - "Community 142"
Cohesion: 0.04
Nodes (53): DecisionBody, IdParams, ListQuery, IdParams, RelatedQuery, TreeQuery, AutoCompactSchema, ChatConfigSchema (+45 more)

### Community 144 - "Community 144"
Cohesion: 0.11
Nodes (10): ChatRetry, RetryDeps, RetryPersistence, retryPlan(), now, usage, RetryTask, RetryTimer (+2 more)

### Community 145 - "Community 145"
Cohesion: 0.08
Nodes (23): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+15 more)

### Community 146 - "Community 146"
Cohesion: 0.11
Nodes (12): GitReviewDeps, GitReviewPort, GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiff, GitDiffSchema, GitPathBodySchema (+4 more)

### Community 149 - "Community 149"
Cohesion: 0.18
Nodes (9): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+1 more)

### Community 150 - "Community 150"
Cohesion: 0.15
Nodes (8): ChatService, ChatServiceDeps, shorten(), ChatEntry, ChatReader, ChatTurn, FakeChatReader, SessionChat

### Community 151 - "Community 151"
Cohesion: 0.04
Nodes (23): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, applyMemoryRequest(), folder() (+15 more)

### Community 152 - "Community 152"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (14): script, isCode(), packageGraph(), destination(), visit(), pluginFiles(), SOURCE_ROOT, BLOCKS (+6 more)

### Community 154 - "Community 154"
Cohesion: 0.18
Nodes (10): checkWav(), WavCheck, VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery (+2 more)

### Community 155 - "Community 155"
Cohesion: 0.15
Nodes (5): MemoryEmbeddingPort, TestEmbedder, MemoryEmbedder, reject(), RESPONSE

### Community 157 - "Community 157"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 158 - "Community 158"
Cohesion: 0.09
Nodes (19): openProfile(), Props, SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState (+11 more)

### Community 160 - "Community 160"
Cohesion: 0.26
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 161 - "Community 161"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 164 - "Community 164"
Cohesion: 0.28
Nodes (10): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+2 more)

### Community 165 - "Community 165"
Cohesion: 0.21
Nodes (8): Block, focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 166 - "Community 166"
Cohesion: 0.15
Nodes (9): Props, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), PluginAuthMethod (+1 more)

### Community 168 - "Community 168"
Cohesion: 0.12
Nodes (8): asBadRequest(), BrowserPages, BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageInfo, toHttpUrl()

### Community 170 - "Community 170"
Cohesion: 0.26
Nodes (4): OtpAccess, OtpAccessDeps, OtpSetup, SetAuthModeBody

### Community 171 - "Community 171"
Cohesion: 0.19
Nodes (10): museApiRoutes(), CreateBody, DecisionBody, IdParams, MessageBody, museChatRoutes(), FileQuery, IdParams (+2 more)

### Community 172 - "Community 172"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 173 - "Community 173"
Cohesion: 0.30
Nodes (8): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, useAttachments()

### Community 174 - "Community 174"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 177 - "Community 177"
Cohesion: 0.19
Nodes (5): OtpRefused, active(), hasher, MemoryAuthStore, otpKit()

### Community 178 - "Community 178"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 180 - "Community 180"
Cohesion: 0.24
Nodes (10): exists(), freeName(), IdParams, MAX_UPLOAD_BYTES, PasteQuery, safeFileName(), save(), UploadQuery (+2 more)

### Community 181 - "Community 181"
Cohesion: 0.21
Nodes (13): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+5 more)

### Community 182 - "Community 182"
Cohesion: 0.15
Nodes (5): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools, chat, registerOrchestrationTools()

### Community 183 - "Community 183"
Cohesion: 0.10
Nodes (10): configOptions, send(), update(), args, configOptions, send(), update(), server (+2 more)

### Community 184 - "Community 184"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 185 - "Community 185"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 186 - "Community 186"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 187 - "Community 187"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 189 - "Community 189"
Cohesion: 0.19
Nodes (10): MessageRow, Props, seconds(), messageTime(), AUTH_PREFIX, authFailed(), isAuthText(), stripAuth() (+2 more)

### Community 190 - "Community 190"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 192 - "Community 192"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 193 - "Community 193"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 194 - "Community 194"
Cohesion: 0.31
Nodes (6): Markdown, MarkdownContent(), openLink(), Props, MarkdownImage(), Props

### Community 195 - "Community 195"
Cohesion: 0.22
Nodes (3): BrowserHarnessInstaller, dirs, fixture()

### Community 197 - "Community 197"
Cohesion: 0.13
Nodes (10): fromReplay(), EMPTY, config, config, useChats, olderBlocks(), runningCount(), TaskEvent (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 200 - "Community 200"
Cohesion: 0.18
Nodes (6): Props, IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 202 - "Community 202"
Cohesion: 0.29
Nodes (7): Props, ChatInput, ChatTarget, json(), Made, orchestrationTarget(), Sent

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 204 - "Community 204"
Cohesion: 0.42
Nodes (3): create(), binary(), env()

### Community 205 - "Community 205"
Cohesion: 0.33
Nodes (4): build-apk.sh script, fetch_deb(), prepare.sh script, build-rtk-bundle.sh script

### Community 206 - "Community 206"
Cohesion: 0.12
Nodes (5): ChatTuning, TuningDeps, Controls, runtimeControls(), runtimeWiring()

### Community 211 - "Community 211"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 212 - "Community 212"
Cohesion: 0.24
Nodes (6): runInstallCommand(), tail(), env, node(), runRtkCommand(), tokenSavingWiring()

### Community 213 - "Community 213"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 215 - "Community 215"
Cohesion: 0.29
Nodes (6): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStatusSchema

### Community 216 - "Community 216"
Cohesion: 0.33
Nodes (5): chatReplay(), Origin, events, origin, replay()

### Community 219 - "Community 219"
Cohesion: 0.47
Nodes (4): Props, TreeToggle(), ChevronIcon(), Props

### Community 220 - "Community 220"
Cohesion: 0.24
Nodes (10): en, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), interpolate() (+2 more)

### Community 221 - "Community 221"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 225 - "Community 225"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 227 - "Community 227"
Cohesion: 0.40
Nodes (4): FIELD_KEYS, KNOWN, Translate, TemplateField

### Community 228 - "Community 228"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 229 - "Community 229"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 230 - "Community 230"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 232 - "Community 232"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 235 - "Community 235"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **35 isolated node(s):** `RFC-4648`, `RFC-6238`, `RFC-4648`, `RFC-6238`, `RFC-4226` (+30 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1892 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 26` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 38`, `Community 40`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 48`, `Community 53`, `Community 54`, `Community 56`, `Community 57`, `Community 59`, `Community 63`, `Community 64`, `Community 66`, `Community 67`, `Community 68`, `Community 69`, `Community 74`, `Community 76`, `Community 77`, `Community 78`, `Community 80`, `Community 81`, `Community 82`, `Community 83`, `Community 87`, `Community 89`, `Community 97`, `Community 98`, `Community 100`, `Community 103`, `Community 105`, `Community 107`, `Community 108`, `Community 109`, `Community 110`, `Community 112`, `Community 115`, `Community 116`, `Community 119`, `Community 121`, `Community 122`, `Community 125`, `Community 126`, `Community 128`, `Community 129`, `Community 130`, `Community 134`, `Community 135`, `Community 136`, `Community 138`, `Community 139`, `Community 140`, `Community 142`, `Community 144`, `Community 149`, `Community 151`, `Community 152`, `Community 153`, `Community 154`, `Community 157`, `Community 158`, `Community 164`, `Community 165`, `Community 166`, `Community 168`, `Community 173`, `Community 177`, `Community 178`, `Community 180`, `Community 181`, `Community 184`, `Community 186`, `Community 189`, `Community 193`, `Community 194`, `Community 195`, `Community 197`, `Community 199`, `Community 200`, `Community 202`, `Community 203`, `Community 211`, `Community 212`, `Community 215`, `Community 216`, `Community 220`, `Community 221`, `Community 222`, `Community 223`, `Community 228`, `Community 234`, `Community 238`, `Community 242`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `RFC-4648`, `RFC-6238`, `RFC-4648` to the rest of the system?**
  _35 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05789009697325889 - nodes in this community are weakly interconnected._
- **Why does `createAgentTools()` connect `Community 31` to `Community 160`, `Community 69`, `Community 72`, `Community 15`, `Community 207`, `Community 145`, `Community 81`, `Community 151`, `Community 88`, `Community 26`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.07372549019607844 - nodes in this community are weakly interconnected._
- **Why does `invalid()` connect `Community 15` to `Community 0`, `Community 129`, `Community 2`, `Community 6`, `Community 135`, `Community 134`, `Community 16`, `Community 146`, `Community 21`, `Community 22`, `Community 151`, `Community 154`, `Community 31`, `Community 160`, `Community 168`, `Community 170`, `Community 171`, `Community 172`, `Community 45`, `Community 52`, `Community 181`, `Community 54`, `Community 180`, `Community 64`, `Community 69`, `Community 72`, `Community 80`, `Community 81`, `Community 82`, `Community 223`, `Community 99`, `Community 100`, `Community 103`, `Community 112`, `Community 120`, `Community 121`, `Community 124`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.07227891156462585 - nodes in this community are weakly interconnected._