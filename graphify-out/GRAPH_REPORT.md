# Graph Report - ai-cli-deck  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 7811 nodes · 22452 edges · 263 communities (192 shown, 71 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1163 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e77c5854`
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
- Community 236
- Community 237
- Community 238
- Community 239
- Community 240
- Community 241
- Community 242
- Community 243
- Community 244
- Community 245
- Community 246
- Community 261

## God Nodes (most connected - your core abstractions)
1. `vitest` - 356 edges
2. `useT()` - 276 edges
3. `react` - 173 edges
4. `invalid()` - 135 edges
5. `Session` - 131 edges
6. `Container` - 122 edges
7. `notFound()` - 113 edges
8. `Json` - 93 edges
9. `createHarness()` - 93 edges
10. `ChatEvent` - 91 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (263 total, 71 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (81): ChatLimitsDialog(), Limits, { global, chat }, AndroidBridge, downloadImage(), ImageCard(), Props, Props (+73 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (94): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+86 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (80): ChatHeader, OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, onActivity(), working (+72 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (78): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+70 more)

### Community 4 - "Community 4"
Cohesion: 0.03
Nodes (59): AgentToolsDeps, fakePython(), ON, service(), dirs, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS (+51 more)

### Community 5 - "Community 5"
Cohesion: 0.03
Nodes (60): resolveCwd(), filterEntries(), PortAllocator, PortRange, IGNORED, MAX_FILE_BYTES, entry(), setup() (+52 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (64): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), DevicesDialog(), NearbyList(), useNetwork (+56 more)

### Community 7 - "Community 7"
Cohesion: 0.03
Nodes (66): LoginScreen(), Mode, focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, MessageList() (+58 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (49): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), exportTemplate(), indent(), NOTES, TemplateService (+41 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (54): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+46 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (46): runSetup(), terminalIo, PluginContext, PluginInstallResult, PluginRuntime, script, stringEnv(), centralRecord() (+38 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (34): Launch, ExternalExecAuditEntry, ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), startWakeSignal(), createAgentPort(), engine() (+26 more)

### Community 12 - "Community 12"
Cohesion: 0.06
Nodes (46): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+38 more)

### Community 13 - "Community 13"
Cohesion: 0.06
Nodes (57): fakePython(), ON, notFound(), machinePath(), readPath(), writePath(), createApp(), LEVELS (+49 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (29): setup(), launcherWith(), state, talked(), later, talked(), theChat, Queue (+21 more)

### Community 15 - "Community 15"
Cohesion: 0.07
Nodes (23): AgentConfig, AgentSpec, UserInput, AppServer, CodexAppServerConnection, config, connect(), spec() (+15 more)

### Community 16 - "Community 16"
Cohesion: 0.06
Nodes (34): checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post (+26 more)

### Community 17 - "Community 17"
Cohesion: 0.07
Nodes (4): PhoneAccessCard, Cap, SettingsActivity, Ui

### Community 18 - "Community 18"
Cohesion: 0.06
Nodes (44): ClientRateLimiter, SecurityOptions, aiClientAuthorized(), hash, token, isClientRequest(), markClientRequest(), requests (+36 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (45): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), AccessView, ModePlates(), OtpActive() (+37 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (37): copy(), draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props (+29 more)

### Community 21 - "Community 21"
Cohesion: 0.05
Nodes (46): ChatParams, ChatParamsSchema, TEMPLATE_SKELETON, Message, Providers, Sessions, SETTINGS, CreateBody (+38 more)

### Community 22 - "Community 22"
Cohesion: 0.07
Nodes (24): cutText(), ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatPage, messagesOf() (+16 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (25): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), applyMemoryRequest() (+17 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (30): isLoopback(), NetworkService, NetworkServiceDeps, Ask, PairingFlow, FoundDeck, NetworkNode, PendingAsk (+22 more)

### Community 25 - "Community 25"
Cohesion: 0.08
Nodes (18): existingDir(), newSession(), Origin, recoverDirectory(), removeProfile(), put(), SessionEdits, SessionManager (+10 more)

### Community 26 - "Community 26"
Cohesion: 0.07
Nodes (42): ComposerRow(), MicButton(), recordable(), OptionsToggle(), mainAction(), Props, SendButton(), show() (+34 more)

### Community 27 - "Community 27"
Cohesion: 0.07
Nodes (19): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+11 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (9): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, battery(), device(), PhoneConfirm (+1 more)

### Community 29 - "Community 29"
Cohesion: 0.07
Nodes (35): jsonCall(), jsonOf(), parse(), text(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget() (+27 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 31 - "Community 31"
Cohesion: 0.08
Nodes (7): guardedSink(), AntigravityMap, AntigravityRun, GrokRun, compactOpenCode(), OpenCodeRun, OpenCodeSession

### Community 32 - "Community 32"
Cohesion: 0.06
Nodes (21): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+13 more)

### Community 33 - "Community 33"
Cohesion: 0.06
Nodes (12): ModelBook, ModelState, ModelStore, ModelCatalog, setup(), modelSource(), FactoryDeps, RuntimeFactory (+4 more)

### Community 34 - "Community 34"
Cohesion: 0.13
Nodes (28): UsageReading, killTree(), locate(), antigravityAuth(), antigravityDriver, jsonList(), AntigravityPermissions, antigravityCommand() (+20 more)

### Community 35 - "Community 35"
Cohesion: 0.06
Nodes (10): bookWith(), turn(), SessionManagerDeps, ChatLogPort, FileChatLog, FakeChatLog, HarnessOptions, ChatsState (+2 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (18): IdleTimer, InputChannel, QueryLike, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact() (+10 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (24): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+16 more)

### Community 38 - "Community 38"
Cohesion: 0.07
Nodes (30): Entry, AccountLimit, ChatSupport, ModelListing, ProviderUsageSnapshot, PluginHooks, endpointModels(), Fetcher (+22 more)

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (34): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), ClaudeFailure (+26 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (12): AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AntigravitySession, FakeServer, Json (+4 more)

### Community 41 - "Community 41"
Cohesion: 0.08
Nodes (6): DeckDiagnostics, appendLog(), DeckService, Env, Installer, PersistentDeckConfig

### Community 42 - "Community 42"
Cohesion: 0.05
Nodes (13): SessionDirectory, ChatSessions, OrchestrationSessions, SessionStorePort, JsonSessionStore, FakeStore, TreeRow, ForkState (+5 more)

### Community 43 - "Community 43"
Cohesion: 0.07
Nodes (12): LuaPlugins, PluginInfo, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari (+4 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (13): AgentCapabilities, AgentRun, AgentSink, PermissionAnswer, RewindResult, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS (+5 more)

### Community 45 - "Community 45"
Cohesion: 0.10
Nodes (35): AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents(), Block (+27 more)

### Community 46 - "Community 46"
Cohesion: 0.06
Nodes (28): DEVICE_ACTIONS, DeviceAction, DeviceActionSchema, DeviceActionShape, need(), parseSpot(), runDeviceAction(), terminal() (+20 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (31): FlowStepper(), KeyForm(), button(), calls, click(), host, info(), manifest (+23 more)

### Community 48 - "Community 48"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 49 - "Community 49"
Cohesion: 0.06
Nodes (27): ChatActions, ChatActionsDeps, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), handoverPrompt(), clip() (+19 more)

### Community 50 - "Community 50"
Cohesion: 0.09
Nodes (12): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+4 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (15): RtkHooks, RtkHooksDeps, Target, TARGETS, service(), TokenSavingService, runInstallCommand(), tail() (+7 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (15): seeded(), setup(), setup(), ChatSettle, State, setup(), setup(), WAKE_MARKER (+7 more)

### Community 53 - "Community 53"
Cohesion: 0.06
Nodes (22): defaultShell(), Env, pathKey(), prependToPath(), killTree(), runShell(), ShellOptions, createProfileService() (+14 more)

### Community 54 - "Community 54"
Cohesion: 0.08
Nodes (22): VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions, downloadVerified() (+14 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (30): reason(), open(), STATUS, WebhookDialog(), test(), install(), API_BASE, socketUrl() (+22 more)

### Community 56 - "Community 56"
Cohesion: 0.07
Nodes (5): ChatRuntime, ChatSender, Deps, MemoryPrompt, McpReloadResult

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (22): customProfile(), ProviderContext, loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig (+14 more)

### Community 58 - "Community 58"
Cohesion: 0.07
Nodes (20): ReplyLinks, MachinePort, DeviceRequest, ProfileBundles, ProviderStatusInfo, SecretDestination, AgentDeps, agentSkillTools() (+12 more)

### Community 59 - "Community 59"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 60 - "Community 60"
Cohesion: 0.09
Nodes (17): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+9 more)

### Community 61 - "Community 61"
Cohesion: 0.14
Nodes (12): ChatBook, ChatEdits, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, withoutImageData() (+4 more)

### Community 62 - "Community 62"
Cohesion: 0.07
Nodes (20): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), newFileDiff(), parseBranch(), ParsedStatus, parsePorcelainZ() (+12 more)

### Community 63 - "Community 63"
Cohesion: 0.09
Nodes (24): ImportDialog(), branch(), flip(), MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations(), DRAG_TYPE (+16 more)

### Community 64 - "Community 64"
Cohesion: 0.08
Nodes (22): WorkspaceService, ByteRange, parseRange(), aiClientApiRoutes(), aiClientWorkspaceRoutes(), FileQuery, IdParams, TreeQuery (+14 more)

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (13): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+5 more)

### Community 66 - "Community 66"
Cohesion: 0.11
Nodes (11): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+3 more)

### Community 67 - "Community 67"
Cohesion: 0.14
Nodes (30): ChatServiceDeps, ChatEntry, ChatFilesPort, ChatReader, ChatTurn, HANDOVER_START, chatTitle(), isInjected() (+22 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (6): agentSecretTools(), createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+9 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 71 - "Community 71"
Cohesion: 0.18
Nodes (24): AgentTools, DeviceTools, registerBrowserTools(), registerChatTools(), registerDeviceTool(), registerGraphifyTool(), registerLuaPluginTools(), failure() (+16 more)

### Community 72 - "Community 72"
Cohesion: 0.05
Nodes (35): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+27 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (23): MemoryBranch(), Props, briefingUsed(), build(), byName(), byTitle(), canMoveFolder(), countNotes() (+15 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (21): fold(), searchTools(), ToolEntry, ToolGroup, ToolProgress, ToolRow(), OFF, open() (+13 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (9): MessageQueue, Queued, QueueStore, FileQueueStore, MemoryQueueStore, ImageInput, QueuedMessage, ChatOrigin (+1 more)

### Community 77 - "Community 77"
Cohesion: 0.11
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 78 - "Community 78"
Cohesion: 0.09
Nodes (21): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, ExternalShellOptions, killTree(), retain(), runExternalShell(), options (+13 more)

### Community 79 - "Community 79"
Cohesion: 0.10
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 81 - "Community 81"
Cohesion: 0.11
Nodes (19): LoginThrottle, Window, clientKey(), isLocalClient(), authRoutes(), otpRefusal(), tooMany(), authOtpRoutes() (+11 more)

### Community 82 - "Community 82"
Cohesion: 0.08
Nodes (33): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+25 more)

### Community 83 - "Community 83"
Cohesion: 0.11
Nodes (3): AgentLauncher, LauncherDeps, BriefingBook

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 86 - "Community 86"
Cohesion: 0.08
Nodes (3): BundledBinaryIntegrity, start(), BundledBinaryIntegrityTest

### Community 87 - "Community 87"
Cohesion: 0.14
Nodes (5): turn(), ThermalExecutionGate, Waiter, thermalRoutes(), registerOverloadTools()

### Community 88 - "Community 88"
Cohesion: 0.12
Nodes (8): create(), binary(), claudeCommand(), sdkQuery(), create(), binary(), create(), command()

### Community 89 - "Community 89"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 90 - "Community 90"
Cohesion: 0.09
Nodes (12): AndroidUpdateManifest, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START (+4 more)

### Community 91 - "Community 91"
Cohesion: 0.14
Nodes (17): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, MemoryStore, AuthSource (+9 more)

### Community 92 - "Community 92"
Cohesion: 0.10
Nodes (20): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+12 more)

### Community 93 - "Community 93"
Cohesion: 0.14
Nodes (8): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, JsonNetworkStore

### Community 94 - "Community 94"
Cohesion: 0.17
Nodes (21): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+13 more)

### Community 95 - "Community 95"
Cohesion: 0.13
Nodes (17): ChatFinder, ChatFinderDeps, ChatList, ChatSummary, DeepFound, DeepList, ListOptions, fold() (+9 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (20): DecisionBody, IdParams, ListQuery, IdParams, memoryRoutes(), RelatedQuery, app(), TreeQuery (+12 more)

### Community 97 - "Community 97"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 98 - "Community 98"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 99 - "Community 99"
Cohesion: 0.13
Nodes (7): grokAuth(), GrokConfig, grokDriver, GrokRpc, Pending, GrokSession, grokModels()

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.14
Nodes (6): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, TestEmbedder, MemoryTextChunks, MemoryVectorStorePort

### Community 105 - "Community 105"
Cohesion: 0.16
Nodes (11): notify(), audit(), basic(), fail(), handle(), installApk(), label(), ok() (+3 more)

### Community 106 - "Community 106"
Cohesion: 0.22
Nodes (19): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+11 more)

### Community 107 - "Community 107"
Cohesion: 0.13
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (8): PhoneCaps, Risk, HIGH, LOW, MEDIUM, RollbackPolicy, PhoneCapsTest, RollbackPolicyTest

### Community 109 - "Community 109"
Cohesion: 0.18
Nodes (19): guard(), TestForgetAccountRemovesIdentityButNotPeerData(), main(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener() (+11 more)

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 111 - "Community 111"
Cohesion: 0.12
Nodes (4): TurnNotice, RunnerDeps, TurnRunner, begin()

### Community 112 - "Community 112"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 113 - "Community 113"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (13): ChatService, shorten(), toInfo(), aiClientChatRoutes(), app(), apps, apps, setup() (+5 more)

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (12): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+4 more)

### Community 119 - "Community 119"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 121 - "Community 121"
Cohesion: 0.18
Nodes (7): DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingSnapshot, BriefingStore, utf8Locale(), FileBriefingStore, dirs

### Community 122 - "Community 122"
Cohesion: 0.19
Nodes (9): toConfigPatch(), invalid(), agentChatTools(), profile(), relay(), sourceName(), target(), view() (+1 more)

### Community 123 - "Community 123"
Cohesion: 0.18
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 126 - "Community 126"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 127 - "Community 127"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 128 - "Community 128"
Cohesion: 0.17
Nodes (8): Activity, ActivityTracker, clip(), summaryOf(), setup(), chatLabel(), ChatViewers, liveServices()

### Community 129 - "Community 129"
Cohesion: 0.16
Nodes (9): agentMemory(), folderAt(), own(), AgentMemoryDeps, AgentMemoryTools, memoryListing(), MemoryPage, titles() (+1 more)

### Community 131 - "Community 131"
Cohesion: 0.19
Nodes (8): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AgentSetup, AuthCli, LoginKind, AgentKind

### Community 132 - "Community 132"
Cohesion: 0.15
Nodes (14): checkWav(), MIN_AUDIO_BYTES, WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app() (+6 more)

### Community 133 - "Community 133"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 134 - "Community 134"
Cohesion: 0.14
Nodes (15): clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO, parseLayout() (+7 more)

### Community 135 - "Community 135"
Cohesion: 0.21
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 136 - "Community 136"
Cohesion: 0.18
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 137 - "Community 137"
Cohesion: 0.24
Nodes (4): TailnetLinkStatus, TailscaleStatus, aiClientTokenRoutes(), app()

### Community 138 - "Community 138"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 139 - "Community 139"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 140 - "Community 140"
Cohesion: 0.18
Nodes (3): BrowserPages, BrowserService, BrowserStatus

### Community 142 - "Community 142"
Cohesion: 0.16
Nodes (5): Open, PairingRequests, setup(), ShownCode, PairingRequest

### Community 143 - "Community 143"
Cohesion: 0.13
Nodes (4): ProcessHandle, ProcessSpec, killTree(), FakeProcess

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 147 - "Community 147"
Cohesion: 0.15
Nodes (3): AuthService, make(), WrongPasswordError

### Community 148 - "Community 148"
Cohesion: 0.23
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 149 - "Community 149"
Cohesion: 0.20
Nodes (10): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), RemoteBadge(), useActiveSession(), Bell(), Props (+2 more)

### Community 150 - "Community 150"
Cohesion: 0.25
Nodes (9): en, Messages, es, fr, it, ja, pt, ru (+1 more)

### Community 151 - "Community 151"
Cohesion: 0.18
Nodes (3): AgentToolsService, service(), SkillCatalog

### Community 152 - "Community 152"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 153 - "Community 153"
Cohesion: 0.19
Nodes (4): memoryBriefing(), MemoryStorePort, JsonMemoryStore, MemoryTree

### Community 154 - "Community 154"
Cohesion: 0.23
Nodes (6): CodexAppServerProcess, codexArgs(), codexConfigArgs(), isProot(), SANDBOX, toml()

### Community 155 - "Community 155"
Cohesion: 0.24
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 156 - "Community 156"
Cohesion: 0.24
Nodes (10): activeToken(), applyToken(), mentionText(), Token, Props, useCompletion(), onKey(), pick() (+2 more)

### Community 157 - "Community 157"
Cohesion: 0.24
Nodes (5): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl(), FakeBrowserEngine

### Community 158 - "Community 158"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 159 - "Community 159"
Cohesion: 0.23
Nodes (8): firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver, create(), binary(), env()

### Community 160 - "Community 160"
Cohesion: 0.21
Nodes (11): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog (+3 more)

### Community 161 - "Community 161"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 164 - "Community 164"
Cohesion: 0.21
Nodes (4): skillBody(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 165 - "Community 165"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 166 - "Community 166"
Cohesion: 0.17
Nodes (6): OtpRefused, active(), StoredAuth, hasher, MemoryAuthStore, otpKit()

### Community 167 - "Community 167"
Cohesion: 0.23
Nodes (11): ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), NetworkWiringOptions, selfUrl(), viaLink() (+3 more)

### Community 168 - "Community 168"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 169 - "Community 169"
Cohesion: 0.16
Nodes (13): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, escapeHtml() (+5 more)

### Community 170 - "Community 170"
Cohesion: 0.12
Nodes (10): Props, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 176 - "Community 176"
Cohesion: 0.16
Nodes (11): IdParams, PackQuery, ArchiveBody, ForceQuery, IdParams, CreateProfileBodySchema, ProfileBundleSchema, ProfileSchema (+3 more)

### Community 177 - "Community 177"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 179 - "Community 179"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 180 - "Community 180"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 182 - "Community 182"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 183 - "Community 183"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 184 - "Community 184"
Cohesion: 0.21
Nodes (11): DEFAULT_SCHEDULING_ALGORITHM, LaneCandidate, orderCandidates(), rotateAfter(), SCHEDULING_ALGORITHMS, SCHEDULING_PRESETS, SchedulingAlgorithm, ChatOverloadSettings (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.19
Nodes (9): Command, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), MessageKey (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.23
Nodes (3): Client, OtpThrottle, setup()

### Community 188 - "Community 188"
Cohesion: 0.18
Nodes (3): CommandContext, View, Props

### Community 189 - "Community 189"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 191 - "Community 191"
Cohesion: 0.27
Nodes (3): DesktopUpdateService, Props, DesktopUpdate

### Community 192 - "Community 192"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 193 - "Community 193"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 194 - "Community 194"
Cohesion: 0.29
Nodes (7): commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 195 - "Community 195"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 197 - "Community 197"
Cohesion: 0.22
Nodes (8): NoteHeader, NoteHeaderSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema, MemoryFolderSchema, UpdateMemoryBodySchema, UpdateMemoryFolderBodySchema

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 199 - "Community 199"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 200 - "Community 200"
Cohesion: 0.20
Nodes (9): AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBody, SetAuthModeBodySchema (+1 more)

### Community 202 - "Community 202"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 204 - "Community 204"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 207 - "Community 207"
Cohesion: 0.31
Nodes (5): Skill, SkillFiles, skillList(), caveman, grill

### Community 209 - "Community 209"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 210 - "Community 210"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 211 - "Community 211"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 212 - "Community 212"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 214 - "Community 214"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 216 - "Community 216"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 217 - "Community 217"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 230 - "Community 230"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 233 - "Community 233"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 234 - "Community 234"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 235 - "Community 235"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 237 - "Community 237"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 241 - "Community 241"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `RFC-6238`, `RFC-4648` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1947 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 23` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 26`, `Community 27`, `Community 29`, `Community 30`, `Community 32`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 49`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 61`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 69`, `Community 71`, `Community 73`, `Community 74`, `Community 76`, `Community 77`, `Community 78`, `Community 81`, `Community 87`, `Community 91`, `Community 92`, `Community 93`, `Community 94`, `Community 95`, `Community 96`, `Community 104`, `Community 106`, `Community 110`, `Community 112`, `Community 115`, `Community 116`, `Community 121`, `Community 128`, `Community 131`, `Community 132`, `Community 133`, `Community 134`, `Community 135`, `Community 139`, `Community 142`, `Community 145`, `Community 148`, `Community 152`, `Community 153`, `Community 154`, `Community 155`, `Community 156`, `Community 157`, `Community 158`, `Community 159`, `Community 160`, `Community 166`, `Community 169`, `Community 177`, `Community 185`, `Community 186`, `Community 192`, `Community 194`, `Community 207`, `Community 209`, `Community 210`, `Community 211`, `Community 214`, `Community 216`, `Community 217`, `Community 228`, `Community 233`, `Community 244`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.026525840522454245 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 19` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 6`, `Community 7`, `Community 9`, `Community 20`, `Community 149`, `Community 26`, `Community 156`, `Community 160`, `Community 47`, `Community 55`, `Community 63`, `Community 198`, `Community 73`, `Community 74`, `Community 77`, `Community 215`, `Community 94`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.02717578259373925 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 0` to `Community 1`, `Community 2`, `Community 3`, `Community 133`, `Community 6`, `Community 7`, `Community 134`, `Community 9`, `Community 19`, `Community 20`, `Community 149`, `Community 26`, `Community 155`, `Community 156`, `Community 169`, `Community 47`, `Community 55`, `Community 59`, `Community 63`, `Community 74`, `Community 77`, `Community 209`, `Community 94`, `Community 127`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.035055187637969096 - nodes in this community are weakly interconnected._