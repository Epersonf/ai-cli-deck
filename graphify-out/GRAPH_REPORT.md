# Graph Report - ai-cli-deck-3  (2026-12-22)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8140 nodes · 23218 edges · 276 communities (205 shown, 71 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1230 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `55a036b2`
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
- Community 247
- Community 248
- Community 249
- Community 250
- Community 251
- Community 252
- Community 253
- Community 254
- Community 255
- Community 256
- Community 257
- Community 258
- Community 274

## God Nodes (most connected - your core abstractions)
1. `vitest` - 377 edges
2. `useT()` - 280 edges
3. `react` - 178 edges
4. `invalid()` - 135 edges
5. `Session` - 127 edges
6. `Container` - 124 edges
7. `notFound()` - 113 edges
8. `createHarness()` - 96 edges
9. `Json` - 93 edges
10. `parseWith()` - 91 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `Session`  [EXTRACTED]
  apps/web/src/features/side/SidePane.tsx → packages/shared/src/session.ts
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts
- `ChatBook` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/ChatBook.ts → packages/shared/src/chatEvent.ts

## Import Cycles
- None detected.

## Communities (276 total, 71 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (26): AgentCapabilities, AgentConfig, AgentRun, AgentSink, AgentSpec, PermissionAnswer, RewindResult, UserInput (+18 more)

### Community 1 - "Community 1"
Cohesion: 0.04
Nodes (42): Activity, ActivityTracker, clip(), summaryOf(), setup(), AgentMemoryDeps, AgentMemoryTools, ApprovalNotifier (+34 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (59): fakePython(), ON, ChatViewers, ReplyLinks, put(), ProfileBundles, ProviderStatusInfo, Container (+51 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (49): ChatActionsDeps, existingDir(), resolveCwd(), filterEntries(), ModelCatalog, setup(), newSession(), Origin (+41 more)

### Community 4 - "Community 4"
Cohesion: 0.04
Nodes (56): AgentToolsDeps, GraphifyDeps, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, PluginInfo, importRequest(), Open, removeProfile() (+48 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (62): ModePlates(), ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), Attachments(), Props, MessageList() (+54 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (44): fakePython(), ON, service(), dirs, Reading, depth(), FileFinder, listProjectFiles() (+36 more)

### Community 7 - "Community 7"
Cohesion: 0.04
Nodes (64): ChatPane(), Props, useReportViewing(), coarse(), Composer, Props, host, Parent() (+56 more)

### Community 8 - "Community 8"
Cohesion: 0.05
Nodes (39): setup(), talked(), later, talked(), theChat, Queue, setup(), failed (+31 more)

### Community 9 - "Community 9"
Cohesion: 0.05
Nodes (58): ChatHeader, ChatTasks(), stop(), HeaderPopover(), Props, OriginTag(), ConfirmRequest, ConfirmState (+50 more)

### Community 10 - "Community 10"
Cohesion: 0.04
Nodes (40): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+32 more)

### Community 11 - "Community 11"
Cohesion: 0.04
Nodes (42): ChatActions, newBody(), SETTINGS, eventsToTurns(), turnsToEvents(), chatReplay(), Origin, events (+34 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (26): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+18 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (45): TitlesState, useChatTitles, chatTree(), walk(), list, of(), show(), IdsSchema (+37 more)

### Community 14 - "Community 14"
Cohesion: 0.05
Nodes (45): runSetup(), terminalIo, PluginContext, PluginInstallResult, PluginRuntime, stringEnv(), centralRecord(), collectEntries() (+37 more)

### Community 15 - "Community 15"
Cohesion: 0.05
Nodes (42): applyDelta(), applyEvent(), fromReplay(), indexOf(), itemId(), replaceAt(), rowId(), fold() (+34 more)

### Community 16 - "Community 16"
Cohesion: 0.04
Nodes (44): App(), Dialog, AppBridge, DeckWindow, useChatNotifications(), ConfirmHost(), Explorer, FilesPanel() (+36 more)

### Community 17 - "Community 17"
Cohesion: 0.05
Nodes (33): fakeQuery(), sink(), claudeProjectDir(), withIdleQuery(), claudeLimits(), Window, WINDOWS, claudeModels() (+25 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (16): SessionDirectory, ChatSessions, SessionEdits, SessionManager, size(), withMeta(), SessionRegistry, withSharedCwd() (+8 more)

### Community 19 - "Community 19"
Cohesion: 0.08
Nodes (29): killTree(), locate(), antigravityAuth(), jsonList(), codexAppServerNotification(), execItem(), Pending, compactCodex() (+21 more)

### Community 20 - "Community 20"
Cohesion: 0.06
Nodes (40): ChatLimitsDialog(), Limits, { global, chat }, copy(), Props, ProfileDialog(), Props, useProfiles (+32 more)

### Community 21 - "Community 21"
Cohesion: 0.06
Nodes (32): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), TemplateServiceDeps, addProfile(), ALIASES (+24 more)

### Community 22 - "Community 22"
Cohesion: 0.06
Nodes (20): AntigravityConfig, AcpResponder, Permission, AntigravityRpc, Pending, AppServer, CodexAppServerConnection, config (+12 more)

### Community 23 - "Community 23"
Cohesion: 0.05
Nodes (28): IdleTimer, InputChannel, isOwnAnswer(), reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+20 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (24): ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent(), liveServices(), startWakeSignal(), ProcUsageReader, createAgentPort(), engine() (+16 more)

### Community 25 - "Community 25"
Cohesion: 0.06
Nodes (40): ClientRateLimiter, LoginThrottle, Window, SecurityOptions, aiClientAuthorized(), hash, token, aiClientScope() (+32 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (35): ExplorerOptions(), Props, isTop(), norm(), parentOf(), parts(), sepOf(), toAbsolute() (+27 more)

### Community 27 - "Community 27"
Cohesion: 0.06
Nodes (39): LanguageSection(), PasswordDialog(), PREFS, SaverSection(), SettingsDialog(), reason(), open(), STATUS (+31 more)

### Community 28 - "Community 28"
Cohesion: 0.08
Nodes (14): ChatBook, ChatEdits, ChatSender, Deps, ChatSettings, RunState, MemoryPrompt, TurnNotice (+6 more)

### Community 29 - "Community 29"
Cohesion: 0.08
Nodes (41): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+33 more)

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (50): createApp(), LEVELS, logLevel(), serveStatic(), apps, parseWith(), agentRoutes(), tools() (+42 more)

### Community 31 - "Community 31"
Cohesion: 0.05
Nodes (38): DeviceRequest, jsonCall(), jsonOf(), parse(), text(), DEVICE_ACTIONS, DeviceAction, DeviceActionSchema (+30 more)

### Community 32 - "Community 32"
Cohesion: 0.08
Nodes (32): viaLink(), viaSelf(), forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused() (+24 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (31): DevicesDialog(), NearbyList(), useNetwork, PairDialog(), Props, PairingRequestHost(), PeerList(), PeerRow() (+23 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (25): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, AuthService, hasher, make() (+17 more)

### Community 36 - "Community 36"
Cohesion: 0.07
Nodes (41): retryPending(), MessageRow, Props, seconds(), messageTime(), OpenChatButton(), Props, show() (+33 more)

### Community 37 - "Community 37"
Cohesion: 0.06
Nodes (30): checkTarget(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post, postPinned() (+22 more)

### Community 38 - "Community 38"
Cohesion: 0.05
Nodes (6): BundledBinaryIntegrity, Env, Installer, PersistentDeckConfig, start(), BundledBinaryIntegrityTest

### Community 39 - "Community 39"
Cohesion: 0.08
Nodes (42): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+34 more)

### Community 40 - "Community 40"
Cohesion: 0.07
Nodes (11): AgentLauncher, setup(), LauncherDeps, launcherWith(), state, BriefingBook, BriefingStore, utf8Locale() (+3 more)

### Community 41 - "Community 41"
Cohesion: 0.07
Nodes (12): LuaPlugins, folders, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, FileLuaPluginStore, fengari, FengariApi (+4 more)

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (25): OtpAccess, OtpAccessDeps, OtpRefused, active(), Client, OtpThrottle, setup(), base32Decode() (+17 more)

### Community 43 - "Community 43"
Cohesion: 0.10
Nodes (35): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), claude(), feed(), assistantEvents() (+27 more)

### Community 44 - "Community 44"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 45 - "Community 45"
Cohesion: 0.07
Nodes (23): defaultShell(), Env, pathKey(), prependToPath(), runRtkCommand(), dirs, withPlugin(), createProfileService() (+15 more)

### Community 46 - "Community 46"
Cohesion: 0.08
Nodes (27): draftOf(), DraftState, useDraft, Markdown, MarkdownContent(), openLink(), Props, MarkdownImage() (+19 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (32): install(), StatusSchema, LoginFailure, API_BASE, match, socketUrl(), ApiError, errorBody() (+24 more)

### Community 48 - "Community 48"
Cohesion: 0.13
Nodes (29): AgentTools, DeviceTools, PHONE_READINGS, PhoneReading, registerBrowserTools(), registerChatTools(), connect(), registerDeviceTool() (+21 more)

### Community 49 - "Community 49"
Cohesion: 0.08
Nodes (37): AccessSection(), BackToStatic(), CodeForm(), Props, AccessView, OtpActive(), OtpPending(), SecretView() (+29 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (16): Ask, ShownCode, FoundDeck, NetworkHooks, PendingAsk, answerQueries(), Beacon, broadcastTargets() (+8 more)

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (30): providerRetry(), now, retryClock(), at(), Json, record(), retryTime(), ClaudeFailure (+22 more)

### Community 52 - "Community 52"
Cohesion: 0.09
Nodes (31): ComposerRow(), MicButton(), recordable(), mainAction(), Props, SendButton(), show(), canSpeak() (+23 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (10): ChatCommandGate, gateOf(), readTemperature(), ResourceAuditEntry, ThermalSnapshot, turn(), ThermalExecutionGate, TurnSlot (+2 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (24): MIN_AUDIO_BYTES, VoiceStatus, Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt(), DownloadOptions (+16 more)

### Community 55 - "Community 55"
Cohesion: 0.08
Nodes (30): FlowStepper(), copy(), KeyForm(), button(), calls, click(), host, info() (+22 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (10): bookWith(), turn(), RewindPlan, RewindRequest, withoutImageData(), ChatWindow, chat, FileChatLog (+2 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (12): MemoryEmbeddingPort, RelatedMemory, TestEmbedder, TestVectorStore, MemoryTextChunks, MemoryVectorHit, MemoryVectorRow, MemoryVectorStorePort (+4 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (21): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, GitRun, newFileDiff(), parseBranch() (+13 more)

### Community 59 - "Community 59"
Cohesion: 0.08
Nodes (26): newestFirst(), ChatUsageCharts(), Usage, Audit, resourceCache, Status, Entry, ResourceHistoryDialog() (+18 more)

### Community 60 - "Community 60"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 62 - "Community 62"
Cohesion: 0.08
Nodes (12): asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup(), UsageHistoryStore (+4 more)

### Community 63 - "Community 63"
Cohesion: 0.07
Nodes (14): Entry, RtkHooksDeps, Target, TARGETS, AccountLimit, AgentPort, ChatSupport, ModelListing (+6 more)

### Community 64 - "Community 64"
Cohesion: 0.07
Nodes (8): PhoneAccessCard, Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, SettingsActivity

### Community 65 - "Community 65"
Cohesion: 0.09
Nodes (13): CrashEntry, CrashJournal, CrashJournalDeps, RunState, Sample, SupervisorEvent, dirs, exitCause() (+5 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (32): PairingFlow, ipv4(), KEPT_LOCAL, keptLocal(), machineName(), networkServices(), selfUrl(), loadIdentity() (+24 more)

### Community 67 - "Community 67"
Cohesion: 0.08
Nodes (22): toInfo(), GitReviewService, aiClientApiRoutes(), aiClientChatRoutes(), CreateBody, DecisionBody, IdParams, MessageBody (+14 more)

### Community 68 - "Community 68"
Cohesion: 0.09
Nodes (6): agentSecretTools(), createAgentTools(), phone(), self(), shown(), isApkPath()

### Community 69 - "Community 69"
Cohesion: 0.07
Nodes (14): AndroidUpdateManifest, ExitReport, UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction (+6 more)

### Community 70 - "Community 70"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 71 - "Community 71"
Cohesion: 0.09
Nodes (7): ModelBook, ModelState, ModelStore, modelSource(), memoryServices(), FileSchema, JsonModelStore

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (21): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, MachinePort, ExternalShellOptions, killTree(), retain(), runExternalShell() (+13 more)

### Community 73 - "Community 73"
Cohesion: 0.11
Nodes (23): NoteHeader, NoteHeaderSchema, MemoryBranch(), Props, View, treeKey(), FolderNode, RootNode (+15 more)

### Community 74 - "Community 74"
Cohesion: 0.09
Nodes (20): useChat(), OptionsToggle(), RISKY, BarState, initial(), useBar, useBarOpen(), ConfirmDelete() (+12 more)

### Community 76 - "Community 76"
Cohesion: 0.11
Nodes (5): SecureLink, Head, Mux, StreamHandler, FakeLink

### Community 78 - "Community 78"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 79 - "Community 79"
Cohesion: 0.11
Nodes (8): AgentToolsService, service(), GraphifyInstaller, SkillCatalog, tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings, AgentToolsStatus

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (6): AndroidAppInstallReceiver, BootReceiver, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 81 - "Community 81"
Cohesion: 0.13
Nodes (6): ChatRetry, RetryDeps, RetryTask, RetryTimer, state, ChatRetry

### Community 82 - "Community 82"
Cohesion: 0.09
Nodes (21): chatSupport(), defaultChatHome(), loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig (+13 more)

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (9): TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link(), setup(), WatchdogTimings, TailscaleStatus (+1 more)

### Community 84 - "Community 84"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 85 - "Community 85"
Cohesion: 0.08
Nodes (21): Command, FIELD_KEYS, KNOWN, Translate, AIClientConnection(), copy(), copyCurrentToken(), delayed() (+13 more)

### Community 86 - "Community 86"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 87 - "Community 87"
Cohesion: 0.13
Nodes (20): CATALOG, en, Messages, es, fr, it, ja, DEFAULT_LOCALE (+12 more)

### Community 88 - "Community 88"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.322, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 89 - "Community 89"
Cohesion: 0.13
Nodes (9): key, setup(), merge(), PeerBook, NetworkState, NetworkStorePort, PeerRecord, FileSchema (+1 more)

### Community 90 - "Community 90"
Cohesion: 0.18
Nodes (26): HANDOVER_START, chatTitle(), isInjected(), textBlocks(), titleOf(), toolLine(), dateOf(), Json (+18 more)

### Community 91 - "Community 91"
Cohesion: 0.10
Nodes (16): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+8 more)

### Community 92 - "Community 92"
Cohesion: 0.11
Nodes (12): DesktopUpdateService, Launch, runCommand(), Runner, runDesktopUpdateCommand(), Interfaces, lanUrls(), acquireWakeLock() (+4 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (6): RtkHooks, service(), TokenSavingService, JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 94 - "Community 94"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 95 - "Community 95"
Cohesion: 0.10
Nodes (6): isLoopback(), NetworkService, NetworkServiceDeps, NetworkNode, NetworkStore, NetworkStatus

### Community 96 - "Community 96"
Cohesion: 0.10
Nodes (18): DEFAULT_AUTO_COMPACT, parseAutoCompact(), host, AutoCompact, AutoCompactSchema, ChatConfigSchema, ImageInputSchema, ModelChoiceSchema (+10 more)

### Community 97 - "Community 97"
Cohesion: 0.16
Nodes (21): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+13 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (13): MessageQueue, Queued, ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment() (+5 more)

### Community 99 - "Community 99"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 100 - "Community 100"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 101 - "Community 101"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 102 - "Community 102"
Cohesion: 0.18
Nodes (20): autoCompactId(), autoCompactOptions(), STEPS, CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare() (+12 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 106 - "Community 106"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 107 - "Community 107"
Cohesion: 0.11
Nodes (5): BriefingSnapshot, ExternalClientTokenService, ExternalClientTokenStore, FileBriefingStore, FileExternalClientTokenStore

### Community 108 - "Community 108"
Cohesion: 0.10
Nodes (7): ModelSource, QueueStore, RetryPersistence, RuntimeDeps, HarnessOptions, MemoryQueueStore, QueuedMessage

### Community 109 - "Community 109"
Cohesion: 0.19
Nodes (17): Actor, OVERLOAD_LIMITS, OverloadSettings, restoreSettings(), within(), integerIn(), validateOverloadSettings(), DEFAULT_SCHEDULING_ALGORITHM (+9 more)

### Community 110 - "Community 110"
Cohesion: 0.14
Nodes (12): WorkspaceService, ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType() (+4 more)

### Community 111 - "Community 111"
Cohesion: 0.15
Nodes (18): read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor(), ownHome(), secret() (+10 more)

### Community 113 - "Community 113"
Cohesion: 0.18
Nodes (20): TestForgetAccountRemovesIdentityButNotPeerData(), newManager(), TestGuardIsOpenWithoutASecret(), TestGuardNeedsTheSecret(), TestHelperFailureIsVisibleAndClearsReadiness(), TestListenerProbeDetectsClosedListener(), TestLongOfflineTailnetRebuildsNodeByItself(), TestNewManagerSetsHealthProbes() (+12 more)

### Community 114 - "Community 114"
Cohesion: 0.12
Nodes (7): walkBack(), ChatSnapshot, Host, ChatPage, Props, ChatConfig, ChatPartial

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 116 - "Community 116"
Cohesion: 0.12
Nodes (7): MemoryFolderActions, defined(), MemoryNoteActions, Props, MemoryState, CreateMemoryBody, MemoryScope

### Community 117 - "Community 117"
Cohesion: 0.13
Nodes (10): ActiveBook, decrement(), buildSnapshot(), SnapshotInput, GateWaiter, HostLoad, nextLane(), orderCandidates() (+2 more)

### Community 118 - "Community 118"
Cohesion: 0.14
Nodes (11): TemplateService, setup(), HISTORY, profileBundles(), device(), work, walk(), TEMPLATE_SKELETON (+3 more)

### Community 119 - "Community 119"
Cohesion: 0.08
Nodes (24): ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params, PhoneCallBody, ReasonBody (+16 more)

### Community 120 - "Community 120"
Cohesion: 0.14
Nodes (5): compactOpenCode(), OpenCodeConfig, values(), OpenCodeRpc, Pending

### Community 121 - "Community 121"
Cohesion: 0.11
Nodes (6): ChatTuning, TuningDeps, Controls, runtimeControls(), runtimeWiring(), replay()

### Community 122 - "Community 122"
Cohesion: 0.18
Nodes (10): setup(), many(), setup(), ChatWatch, setup(), fakeSessions(), sessionOf(), chats (+2 more)

### Community 123 - "Community 123"
Cohesion: 0.14
Nodes (8): ChatOverloadSettings, EligibilityInput, isEligible(), ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 124 - "Community 124"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 125 - "Community 125"
Cohesion: 0.16
Nodes (18): codexLimits(), codexUsage(), Json, num(), obj(), parseRateCredits(), parseRateLimits(), codexHome() (+10 more)

### Community 126 - "Community 126"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 128 - "Community 128"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 130 - "Community 130"
Cohesion: 0.12
Nodes (19): DecisionBody, IdParams, ListQuery, IdParams, RelatedQuery, TreeQuery, ApprovalDecisionSchema, ApprovalRequestSchema (+11 more)

### Community 132 - "Community 132"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 133 - "Community 133"
Cohesion: 0.17
Nodes (5): create(), command(), create(), binary(), env()

### Community 134 - "Community 134"
Cohesion: 0.12
Nodes (10): CommandContext, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run() (+2 more)

### Community 138 - "Community 138"
Cohesion: 0.17
Nodes (7): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, AuthCli, LoginKind, SignInMethod

### Community 139 - "Community 139"
Cohesion: 0.13
Nodes (9): antigravityModels(), parseAntigravityModels(), antigravityDriver, antigravityCommand(), codexArgs(), codexConfigArgs(), isProot(), SANDBOX (+1 more)

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 143 - "Community 143"
Cohesion: 0.18
Nodes (3): ActivityMonitor, DesktopApplication, WindowController

### Community 144 - "Community 144"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 145 - "Community 145"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 146 - "Community 146"
Cohesion: 0.12
Nodes (12): message(), useLoginFlow(), signinApi, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema (+4 more)

### Community 147 - "Community 147"
Cohesion: 0.11
Nodes (18): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+10 more)

### Community 148 - "Community 148"
Cohesion: 0.17
Nodes (3): BrowserPages, BrowserService, BrowserStatus

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (13): checkWav(), WavCheck, wavHeader(), VoicePort, audio(), MAX_VOICE_BYTES, app(), recording() (+5 more)

### Community 150 - "Community 150"
Cohesion: 0.19
Nodes (13): HistoryCursor, nextMode(), shellCommand(), START, stepHistory(), runShell(), shellWaiting(), waiting (+5 more)

### Community 151 - "Community 151"
Cohesion: 0.17
Nodes (5): InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 153 - "Community 153"
Cohesion: 0.20
Nodes (6): agentChatTools(), profile(), relay(), sourceName(), target(), view()

### Community 154 - "Community 154"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 155 - "Community 155"
Cohesion: 0.14
Nodes (3): DeckDiagnostics, appendLog(), PastExits

### Community 156 - "Community 156"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 157 - "Community 157"
Cohesion: 0.20
Nodes (10): chatSocket(), openLongChat(), turn(), acceptInput(), lastSeen, histogram, loopLagMs(), parseClientMessage() (+2 more)

### Community 158 - "Community 158"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 159 - "Community 159"
Cohesion: 0.21
Nodes (3): ChatFinder, ChatOrchestration, ChatOrchestrationDeps

### Community 160 - "Community 160"
Cohesion: 0.16
Nodes (11): retryPlan(), now, usage, CacheWarning, cacheWarning(), now, Props, ChatState (+3 more)

### Community 161 - "Community 161"
Cohesion: 0.24
Nodes (10): openProfile(), installDomStubs(), fakeApi(), ROUTES, SESSIONS, $, click(), mount() (+2 more)

### Community 162 - "Community 162"
Cohesion: 0.31
Nodes (11): LiveCode(), CodeBar(), formatClock(), secondsUntil(), stepFraction(), stepSecondsLeft(), OtpLogin(), submit() (+3 more)

### Community 163 - "Community 163"
Cohesion: 0.21
Nodes (13): briefingUsed(), build(), byName(), byTitle(), canMoveFolder(), countNotes(), flatFolders(), walk() (+5 more)

### Community 164 - "Community 164"
Cohesion: 0.17
Nodes (3): RollbackPolicy, PhoneCapsTest, RollbackPolicyTest

### Community 165 - "Community 165"
Cohesion: 0.26
Nodes (10): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), claudeAuthStatus(), VIA (+2 more)

### Community 167 - "Community 167"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 168 - "Community 168"
Cohesion: 0.25
Nodes (4): OverloadConfig, OverloadFile, inRange(), validateChatPatch()

### Community 169 - "Community 169"
Cohesion: 0.13
Nodes (3): context(), setup(), FakeChild

### Community 171 - "Community 171"
Cohesion: 0.12
Nodes (16): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+8 more)

### Community 173 - "Community 173"
Cohesion: 0.22
Nodes (5): agentMemory(), folderAt(), own(), memoryListing(), titles()

### Community 174 - "Community 174"
Cohesion: 0.21
Nodes (6): ListingTimer, ListingWatch, stamp(), SLOW_LISTING_MS, LISTING_ROUTES, slowListingHook()

### Community 175 - "Community 175"
Cohesion: 0.13
Nodes (3): ChatFinderDeps, ChatWatchDeps, OrchestrationSessions

### Community 176 - "Community 176"
Cohesion: 0.23
Nodes (7): established(), NOT_PAIRED, decodeFrame(), encodeFrame(), nonce(), opener(), sealer()

### Community 181 - "Community 181"
Cohesion: 0.24
Nodes (9): closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TEXT, shouldResume(), end (+1 more)

### Community 182 - "Community 182"
Cohesion: 0.24
Nodes (9): cutText(), ChatPage, messagesOf(), pageChat(), PagedMessage, events, reply(), user() (+1 more)

### Community 183 - "Community 183"
Cohesion: 0.30
Nodes (9): fold(), foldMapped(), matchesQuery(), wordsOf(), DeepLimits, DeepMatch, deepSearch(), excerptOf() (+1 more)

### Community 186 - "Community 186"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 188 - "Community 188"
Cohesion: 0.22
Nodes (4): electron-updater@^6.7.3, ReleaseUpdater, electron, electron-updater

### Community 189 - "Community 189"
Cohesion: 0.17
Nodes (3): BrowserHarnessDeps, BrowserHarnessInstaller, fixture()

### Community 190 - "Community 190"
Cohesion: 0.21
Nodes (10): ChatParams, ChatParamsSchema, toConfigPatch(), Message, Providers, Sessions, SETTINGS, EffortSchema (+2 more)

### Community 191 - "Community 191"
Cohesion: 0.17
Nodes (3): ListenerHandlers, listenForPeers(), wsWire()

### Community 192 - "Community 192"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 194 - "Community 194"
Cohesion: 0.20
Nodes (9): AgentSetup, Props, CLAUDE, CODEX, KEY_ONLY, MethodInfo, methodsFor(), AgentKind (+1 more)

### Community 195 - "Community 195"
Cohesion: 0.29
Nodes (7): AGENT_GUIDE, agentGuide(), firstText(), opencodeAccounts(), opencodeAuth(), v2, opencodeDriver

### Community 196 - "Community 196"
Cohesion: 0.27
Nodes (4): deepseekCredits(), create(), create(), binary()

### Community 197 - "Community 197"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 199 - "Community 199"
Cohesion: 0.33
Nodes (4): chatLabel(), createWebhook(), JsonWebhookStore, WebhookSettings

### Community 202 - "Community 202"
Cohesion: 0.25
Nodes (6): Skill, skillBody(), SkillFiles, skillList(), caveman, grill

### Community 203 - "Community 203"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 205 - "Community 205"
Cohesion: 0.18
Nodes (3): createOrchestrationTools(), OrchestrationDeps, OrchestrationTools

### Community 206 - "Community 206"
Cohesion: 0.31
Nodes (5): dirs, input(), runs, setup(), spec()

### Community 207 - "Community 207"
Cohesion: 0.33
Nodes (7): RecorderState, useRecorder(), encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 208 - "Community 208"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 209 - "Community 209"
Cohesion: 0.47
Nodes (4): asBadRequest(), BrowserEngine, BrowserInput, toHttpUrl()

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (7): ChatList, ChatSummary, DeepFound, DeepList, ListOptions, DeepResult, ORCHESTRATION_LIMITS

### Community 212 - "Community 212"
Cohesion: 0.31
Nodes (6): exportTemplate(), indent(), NOTES, parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 213 - "Community 213"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 215 - "Community 215"
Cohesion: 0.20
Nodes (9): ChatUsageSchema, TurnUsage, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit (+1 more)

### Community 216 - "Community 216"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 218 - "Community 218"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 219 - "Community 219"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 221 - "Community 221"
Cohesion: 0.47
Nodes (5): formatCode(), formatSecret(), qrPath(), QUIET, QrCode()

### Community 223 - "Community 223"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 224 - "Community 224"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 225 - "Community 225"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 228 - "Community 228"
Cohesion: 0.43
Nodes (4): readReleaseInfo(), ReleaseInfo, VersionDeps, versionRoutes()

### Community 229 - "Community 229"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 231 - "Community 231"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 233 - "Community 233"
Cohesion: 0.29
Nodes (3): textEncoding(), menu, screen

### Community 234 - "Community 234"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 239 - "Community 239"
Cohesion: 0.53
Nodes (4): extensionOf(), MediaKind, MIME, mimeOf()

### Community 240 - "Community 240"
Cohesion: 0.67
Nodes (4): fromBase32(), proxyHost(), proxyTarget(), toBase32()

### Community 241 - "Community 241"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 245 - "Community 245"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 246 - "Community 246"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 247 - "Community 247"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 249 - "Community 249"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 253 - "Community 253"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **41 isolated node(s):** `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT`, `LD_PRELOAD`, `SHELL` (+36 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2048 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 23`, `Community 24`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 50`, `Community 51`, `Community 52`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 59`, `Community 60`, `Community 62`, `Community 63`, `Community 65`, `Community 66`, `Community 67`, `Community 72`, `Community 74`, `Community 75`, `Community 76`, `Community 81`, `Community 82`, `Community 83`, `Community 85`, `Community 86`, `Community 87`, `Community 89`, `Community 90`, `Community 91`, `Community 92`, `Community 96`, `Community 97`, `Community 98`, `Community 102`, `Community 107`, `Community 109`, `Community 110`, `Community 111`, `Community 115`, `Community 117`, `Community 118`, `Community 122`, `Community 123`, `Community 125`, `Community 126`, `Community 134`, `Community 138`, `Community 139`, `Community 145`, `Community 149`, `Community 150`, `Community 151`, `Community 154`, `Community 157`, `Community 160`, `Community 161`, `Community 162`, `Community 163`, `Community 165`, `Community 167`, `Community 169`, `Community 174`, `Community 181`, `Community 182`, `Community 183`, `Community 186`, `Community 192`, `Community 193`, `Community 194`, `Community 195`, `Community 200`, `Community 202`, `Community 203`, `Community 206`, `Community 207`, `Community 209`, `Community 212`, `Community 219`, `Community 221`, `Community 223`, `Community 224`, `Community 228`, `Community 229`, `Community 231`, `Community 233`, `Community 234`, `Community 239`, `Community 240`, `Community 245`, `Community 256`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **What connects `DECK_HOST`, `DECK_STATIC_DIR`, `JEST_WORKER_LIMIT` to the rest of the system?**
  _41 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.0470125999187102 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 5` to `Community 7`, `Community 9`, `Community 10`, `Community 13`, `Community 16`, `Community 20`, `Community 26`, `Community 27`, `Community 33`, `Community 162`, `Community 36`, `Community 46`, `Community 49`, `Community 52`, `Community 55`, `Community 59`, `Community 73`, `Community 74`, `Community 85`, `Community 86`, `Community 87`, `Community 221`, `Community 102`, `Community 230`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.037394957983193276 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 33` to `Community 5`, `Community 7`, `Community 9`, `Community 10`, `Community 13`, `Community 15`, `Community 144`, `Community 16`, `Community 145`, `Community 146`, `Community 20`, `Community 150`, `Community 26`, `Community 27`, `Community 161`, `Community 162`, `Community 36`, `Community 46`, `Community 49`, `Community 52`, `Community 55`, `Community 59`, `Community 60`, `Community 192`, `Community 73`, `Community 74`, `Community 207`, `Community 213`, `Community 86`, `Community 85`, `Community 221`, `Community 223`, `Community 96`, `Community 98`, `Community 102`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.04131652661064426 - nodes in this community are weakly interconnected._