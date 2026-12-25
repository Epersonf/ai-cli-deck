# Graph Report - ai-cli-deck-port-work  (2026-12-25)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 8634 nodes · 25050 edges · 297 communities (226 shown, 71 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 1290 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75e21cbe`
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
- Community 259
- Community 260
- Community 261
- Community 262
- Community 263
- Community 264
- Community 265
- Community 266
- Community 267
- Community 268
- Community 269
- Community 270
- Community 271
- Community 272
- Community 273
- Community 274
- Community 275
- Community 276
- Community 277
- Community 278
- Community 279
- Community 295

## God Nodes (most connected - your core abstractions)
1. `vitest` - 428 edges
2. `useT()` - 296 edges
3. `react` - 187 edges
4. `Container` - 147 edges
5. `invalid()` - 141 edges
6. `Session` - 134 edges
7. `notFound()` - 129 edges
8. `fastify` - 102 edges
9. `parseWith()` - 100 edges
10. `createHarness()` - 96 edges

## Surprising Connections (you probably didn't know these)
- `RelatedMemory` --references--> `MemoryEntry`  [EXTRACTED]
  apps/server/src/application/MemoryRagService.ts → packages/shared/src/memory.ts
- `Props` --references--> `ChatUsage`  [EXTRACTED]
  apps/web/src/features/chat/UsageGauge.tsx → packages/shared/src/usage.ts
- `RewindPlan` --references--> `ChatEvent`  [EXTRACTED]
  apps/server/src/application/chatRewind.ts → packages/shared/src/chatEvent.ts
- `merge()` --indirect_call--> `isTailnetAddress()`  [INFERRED]
  apps/server/src/application/PeerBook.ts → packages/shared/src/network.ts
- `RetryTask` --references--> `ImageInput`  [EXTRACTED]
  apps/server/src/application/RetryTask.ts → packages/shared/src/agent.ts

## Import Cycles
- None detected.

## Communities (297 total, 71 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.03
Nodes (128): AgentMemoryDeps, fakePython(), ON, ListingTimer, ListingWatch, SLOW_LISTING_MS, SecretBroker, MachinePort (+120 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (91): ChatHeader, OriginTag(), ConfirmHost(), ConfirmRequest, ConfirmState, useConfirm, working, ArchivedChats() (+83 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (78): ChatLimitsDialog(), Limits, { global, chat }, MicButton(), recordable(), Props, ChatTarget, Permission (+70 more)

### Community 3 - "Community 3"
Cohesion: 0.03
Nodes (62): AgentPairing, AskOutcome, Deps, node, other, setup(), Deps, TagPairing (+54 more)

### Community 4 - "Community 4"
Cohesion: 0.05
Nodes (77): ChatParams, ChatParamsSchema, PortRange, agentChatMode(), isSecretPath(), DeckError, ErrorKind, forbidden() (+69 more)

### Community 5 - "Community 5"
Cohesion: 0.04
Nodes (33): fakePython(), ON, service(), dirs, processCount(), ExternalRuntimeEvent, ExternalRuntimeEvents, readRecent() (+25 more)

### Community 6 - "Community 6"
Cohesion: 0.04
Nodes (50): registerNewProfile(), ProfileService, ProfileServiceDeps, setup(), customProfile(), exportTemplate(), indent(), NOTES (+42 more)

### Community 7 - "Community 7"
Cohesion: 0.07
Nodes (36): locate(), antigravityAuth(), AntigravityConfig, jsonList(), AcpResponder, Permission, antigravityCommand(), AntigravityRpc (+28 more)

### Community 8 - "Community 8"
Cohesion: 0.04
Nodes (57): ClientRateLimiter, LoginThrottle, Window, ServerErrorLog, WrongPasswordError, SecurityOptions, AgentGate, aiClientAuthorized() (+49 more)

### Community 9 - "Community 9"
Cohesion: 0.04
Nodes (61): CacheWarning, cacheWarning(), now, ChatPane(), Props, useReportViewing(), coarse(), Composer (+53 more)

### Community 10 - "Community 10"
Cohesion: 0.05
Nodes (51): App(), Dialog, MessageOrigin, AppBridge, DeckWindow, useChatNotifications(), Props, DevicesDialog() (+43 more)

### Community 11 - "Community 11"
Cohesion: 0.05
Nodes (55): ApprovalsBadge(), ApprovalsPanel(), useApprovals, MemoryApproval(), AGENT_SCOPES, AgentPairing, AgentPairingSchema, AgentScope (+47 more)

### Community 12 - "Community 12"
Cohesion: 0.04
Nodes (48): AgentMemoryTools, AgentToolsDeps, toConfigPatch(), GraphifyDeps, PluginInfo, importRequest(), Ask, invalid() (+40 more)

### Community 13 - "Community 13"
Cohesion: 0.05
Nodes (27): resolveCwd(), asLimits(), Limit, LimitBook, LimitStore, LimitProbe, limit, setup() (+19 more)

### Community 14 - "Community 14"
Cohesion: 0.06
Nodes (46): addrOf(), b64(), bytesOf(), hangUp(), inbox(), Msg, ephemeralKey(), publicOf() (+38 more)

### Community 15 - "Community 15"
Cohesion: 0.06
Nodes (50): AccessSection(), BackToStatic(), CodeForm(), Props, LiveCode(), OtpActive(), formatCode(), formatSecret() (+42 more)

### Community 16 - "Community 16"
Cohesion: 0.05
Nodes (46): ChangeRow(), ChangesPanel(), Props, DiffView(), lineKind(), codeLetter(), message(), useReview() (+38 more)

### Community 17 - "Community 17"
Cohesion: 0.04
Nodes (40): isLoopback(), NetworkService, NetworkServiceDeps, PairingFlow, NetworkNode, digest(), safeEqual(), ipv4() (+32 more)

### Community 18 - "Community 18"
Cohesion: 0.05
Nodes (45): AccessView, ModePlates(), Props, FlowStepper(), copy(), KeyForm(), Props, CLAUDE (+37 more)

### Community 19 - "Community 19"
Cohesion: 0.06
Nodes (34): checkTarget(), createWebhook(), internalV4(), inV4(), isInternalAddress(), pinnedLookup(), PinnedPost, Post (+26 more)

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (28): setup(), launcherWith(), state, setup(), talked(), later, talked(), theChat (+20 more)

### Community 21 - "Community 21"
Cohesion: 0.04
Nodes (19): SessionDirectory, ChatSessions, ChatFinder, ChatFinderDeps, ChatWatchDeps, OrchestrationSessions, withSharedCwd(), WorkspaceDeps (+11 more)

### Community 22 - "Community 22"
Cohesion: 0.05
Nodes (24): Target, TARGETS, AccountLimit, ChatSupport, Provider, ProviderContext, ProviderUsageSnapshot, PluginAuthentication (+16 more)

### Community 23 - "Community 23"
Cohesion: 0.07
Nodes (47): UsageReading, AUTH_MARKER, isAuthFailure(), isAuthLine(), markAuth(), providerRetry(), now, retryClock() (+39 more)

### Community 24 - "Community 24"
Cohesion: 0.05
Nodes (28): batteryName(), BatteryRule, checkBattery(), stripAnsi(), BoardDeps, Entry, TaskBoard, decoder (+20 more)

### Community 25 - "Community 25"
Cohesion: 0.05
Nodes (15): LuaPlugins, LuaPluginRecord, LuaPluginStorePort, LuaScriptPort, SecretEnvWriter, FileLuaPluginStore, fengari, FengariApi (+7 more)

### Community 26 - "Community 26"
Cohesion: 0.06
Nodes (30): fakeQuery(), sink(), claude(), BLOCKED, dirs, input(), runs, setup() (+22 more)

### Community 27 - "Community 27"
Cohesion: 0.08
Nodes (15): existingDir(), newSession(), Origin, recoverDirectory(), removeProfile(), put(), RuntimeFactory, SessionEdits (+7 more)

### Community 28 - "Community 28"
Cohesion: 0.06
Nodes (19): CrashEntry, CrashJournal, CrashJournalDeps, helperLine(), RunState, Sample, SupervisorEvent, dirs (+11 more)

### Community 29 - "Community 29"
Cohesion: 0.09
Nodes (4): ChildProcessCard, PhoneAccessCard, SettingsActivity, Ui

### Community 30 - "Community 30"
Cohesion: 0.08
Nodes (15): ChatBook, ChatSettings, RunState, RetryPersistence, runtimeControls(), RuntimeDeps, TurnNotice, RunnerDeps (+7 more)

### Community 31 - "Community 31"
Cohesion: 0.06
Nodes (22): IdleTimer, InputChannel, QueryLike, reloadClaudeMcp(), applyAutoCompact(), cacheSafeEnv(), claudeAutoCompact(), claudeMode() (+14 more)

### Community 32 - "Community 32"
Cohesion: 0.07
Nodes (21): Activity, ActivityTracker, clip(), summaryOf(), setup(), bookWith(), turn(), seeded() (+13 more)

### Community 33 - "Community 33"
Cohesion: 0.08
Nodes (40): ChatServiceDeps, handoverPrompt(), clip(), header(), sections(), origin, transcript(), TranscriptOrigin (+32 more)

### Community 34 - "Community 34"
Cohesion: 0.07
Nodes (19): AppServer, CodexAppServerConnection, config, connect(), FakeServer, spec(), codexAppServerInput(), CodexAppServerError (+11 more)

### Community 35 - "Community 35"
Cohesion: 0.07
Nodes (20): filterEntries(), IGNORED, MAX_FILE_BYTES, entry(), setup(), TreeOptions, WorkspaceService, FilesPort (+12 more)

### Community 36 - "Community 36"
Cohesion: 0.08
Nodes (43): command(), call(), Env, readEnv(), BOOLEAN_FLAGS, DEVICE_USAGE, deviceAction(), deviceCommand() (+35 more)

### Community 37 - "Community 37"
Cohesion: 0.07
Nodes (34): autoCompactId(), autoCompactOptions(), STEPS, ModelDropdown(), choose(), ModeModelBar(), canSpeak(), speak() (+26 more)

### Community 38 - "Community 38"
Cohesion: 0.09
Nodes (3): stringValue(), manager, nodeIdentity

### Community 39 - "Community 39"
Cohesion: 0.07
Nodes (12): ModelBook, ModelState, ModelStore, Entry, ModelCatalog, setup(), modelSource(), ModelListing (+4 more)

### Community 40 - "Community 40"
Cohesion: 0.08
Nodes (10): AgentLauncher, LauncherDeps, DEFAULT_AUTO_COMPACT, parseAutoCompact(), BriefingBook, BriefingSnapshot, BriefingStore, utf8Locale() (+2 more)

### Community 41 - "Community 41"
Cohesion: 0.09
Nodes (6): guardedSink(), AntigravityMap, AntigravityPermissions, AntigravityRun, GrokRun, OpenCodeRun

### Community 42 - "Community 42"
Cohesion: 0.08
Nodes (17): ChatList, ListOptions, ChatOrchestration, ChatOrchestrationDeps, setup(), many(), setup(), ChatPage (+9 more)

### Community 43 - "Community 43"
Cohesion: 0.08
Nodes (29): forwardHeaders(), HOP, responseHeaders(), loopbackTarget(), inside(), refused(), networks, text() (+21 more)

### Community 44 - "Community 44"
Cohesion: 0.06
Nodes (32): ChatTasks(), stop(), HeaderPopover(), Props, mainAction(), Props, SendButton(), show() (+24 more)

### Community 45 - "Community 45"
Cohesion: 0.08
Nodes (4): DeckService, Env, Installer, PersistentDeckConfig

### Community 46 - "Community 46"
Cohesion: 0.07
Nodes (22): TailnetSelfCheck, jsonCall(), jsonOf(), parse(), text(), TunnelResponse, DeviceDeps, deviceRouter() (+14 more)

### Community 47 - "Community 47"
Cohesion: 0.07
Nodes (5): DeckActivity, WebChromeClient, WebViewClient, WebViewClient, DeckBack

### Community 48 - "Community 48"
Cohesion: 0.08
Nodes (13): key, setup(), Open, PairingRequests, setup(), merge(), PeerBook, NetworkState (+5 more)

### Community 49 - "Community 49"
Cohesion: 0.09
Nodes (13): established(), NOT_PAIRED, SecureLink, decodeFrame(), encodeFrame(), Head, nonce(), opener() (+5 more)

### Community 50 - "Community 50"
Cohesion: 0.07
Nodes (5): withoutImageData(), ChatLogPort, FileChatLog, ChatsState, ChatEvent

### Community 51 - "Community 51"
Cohesion: 0.09
Nodes (25): ImportDialog(), branch(), flip(), Props, MemoryHost(), MemoryPage(), MemoryExplorer(), MemoryRelations() (+17 more)

### Community 52 - "Community 52"
Cohesion: 0.06
Nodes (14): ExternalExecAuditEntry, startWakeSignal(), RemoteControlService, ProcUsageReader, createAgentPort(), engine(), createAuth(), assertSecureBind() (+6 more)

### Community 53 - "Community 53"
Cohesion: 0.08
Nodes (18): ApprovalNotifier, ApprovalNotifierDeps, Pending, buttons(), request, setup(), tokenOf(), ApprovalDeps (+10 more)

### Community 54 - "Community 54"
Cohesion: 0.07
Nodes (8): ChatEdits, ChatRuntime, ChatSender, Deps, MemoryPrompt, Runtime, ChatMessageOrigin, McpReloadResult

### Community 55 - "Community 55"
Cohesion: 0.07
Nodes (30): ACCEPT, attachable(), isAttachable(), MAX_BYTES, MAX_FILES, readAttachment(), ReadResult, Attachments() (+22 more)

### Community 56 - "Community 56"
Cohesion: 0.08
Nodes (17): AgentCapabilities, AgentPort, AgentRun, AgentSpec, CommandGate, RewindResult, killTree(), codexArgs() (+9 more)

### Community 57 - "Community 57"
Cohesion: 0.08
Nodes (24): ExplorerOptions(), Props, parentOf(), DEFAULT_PREFS, displayName(), ExplorerPrefs, loadPrefs(), savePrefs() (+16 more)

### Community 58 - "Community 58"
Cohesion: 0.08
Nodes (27): ChatService, shorten(), toInfo(), grant, setup(), grant, setup(), rememberAgent() (+19 more)

### Community 59 - "Community 59"
Cohesion: 0.07
Nodes (26): ExternalCommandRunner, ExternalExecResult, ExternalExecAudit, PendingSecret, agentSecretTools(), SecretDestination, DEVICE_ACTIONS, DeviceAction (+18 more)

### Community 60 - "Community 60"
Cohesion: 0.07
Nodes (21): terminalIo, defaultShell(), Env, pathKey(), prependToPath(), createMachine(), killTree(), runShell() (+13 more)

### Community 61 - "Community 61"
Cohesion: 0.07
Nodes (28): onActivity(), SecretRequestDialog(), answer(), cancel(), submit(), SecretRequest, SecretRequestState, useSecretRequest (+20 more)

### Community 62 - "Community 62"
Cohesion: 0.05
Nodes (9): root, initToken(), AppErrorBoundary, Props, State, host(), trackViewport(), Viewport (+1 more)

### Community 63 - "Community 63"
Cohesion: 0.10
Nodes (10): ChatRetry, RetryDeps, retryPlan(), now, usage, RetryTask, RetryTimer, state (+2 more)

### Community 64 - "Community 64"
Cohesion: 0.10
Nodes (15): UserInput, AppTurn, codexAppServerNotification(), codexAppServerTurnEvent(), codexAppServerTurnUsage(), codexAppServerUsage(), eventForTurn(), execItem() (+7 more)

### Community 65 - "Community 65"
Cohesion: 0.08
Nodes (29): centralRecord(), collectEntries(), walk(), Done, dosTime(), fileBody(), localHeader(), MAX_ENTRY_BYTES (+21 more)

### Community 66 - "Community 66"
Cohesion: 0.07
Nodes (11): AgentSink, PermissionAnswer, AskOptions, ClaudePermissions, COLLABORATOR_TOOLS, READ_ONLY_TOOLS, setup(), Waiting (+3 more)

### Community 67 - "Community 67"
Cohesion: 0.09
Nodes (13): NetworkHooks, answerQueries(), Beacon, broadcastTargets(), discover(), DiscoverOptions, Found, parse() (+5 more)

### Community 68 - "Community 68"
Cohesion: 0.11
Nodes (24): MemoryBranch(), Props, View, briefingUsed(), build(), byName(), byTitle(), canMoveFolder() (+16 more)

### Community 69 - "Community 69"
Cohesion: 0.08
Nodes (7): AndroidAppInstallReceiver, BootReceiver, DeckNotification, NotifyActionReceiver, NotifyReplyReceiver, PhoneConfirm, BroadcastReceiver

### Community 70 - "Community 70"
Cohesion: 0.11
Nodes (13): confirmLink(), starting, UNSETTLED, TailnetControl, TailnetLinkStatus, DOWN, TailnetWatchdog, link() (+5 more)

### Community 71 - "Community 71"
Cohesion: 0.08
Nodes (17): reader(), REPLIES, socks5Connect(), SocksAgent, SocksProxy, servers, dial(), TailnetRoute (+9 more)

### Community 72 - "Community 72"
Cohesion: 0.09
Nodes (25): ProfileDialog(), Props, FIELD_KEYS, fieldTexts(), KNOWN, templateName(), Translate, ImportPluginDialog() (+17 more)

### Community 73 - "Community 73"
Cohesion: 0.05
Nodes (34): compilerOptions, noEmit, types, exclude, extends, include, extends, include (+26 more)

### Community 74 - "Community 74"
Cohesion: 0.10
Nodes (24): eventsToTurns(), closeDangling(), KEEP_EVENTS, lastAnswer(), PAGE_EVENTS, recentText(), RESUME_TASKS_LEAD, RESUME_TEXT (+16 more)

### Community 75 - "Community 75"
Cohesion: 0.10
Nodes (26): codexModels(), configModel(), parseCatalog(), Row, RunCodex, CodexBin, resolveCodex(), codexDriver (+18 more)

### Community 76 - "Community 76"
Cohesion: 0.10
Nodes (4): createAgentTools(), phone(), self(), shown()

### Community 77 - "Community 77"
Cohesion: 0.08
Nodes (19): ChatActions, ChatActionsDeps, newBody(), SETTINGS, turnsToEvents(), CreateOptions, CHAT_ID, ChatFormat (+11 more)

### Community 79 - "Community 79"
Cohesion: 0.10
Nodes (23): openProfile(), clampRatio(), DEFAULT_LAYOUT, LayoutPref, LayoutSchema, loadLayout(), MAX_RATIO, MIN_RATIO (+15 more)

### Community 80 - "Community 80"
Cohesion: 0.09
Nodes (22): AndroidBridge, downloadImage(), ImageCard(), Props, Markdown, MarkdownContent(), openLink(), Props (+14 more)

### Community 81 - "Community 81"
Cohesion: 0.09
Nodes (22): newestFirst(), ChatUsageCharts(), Usage, Audit, resourceCache, Status, { status, entries }, Audit (+14 more)

### Community 82 - "Community 82"
Cohesion: 0.10
Nodes (7): AndroidAppUpdate, AndroidAppUpdater, AndroidUpdateCheck, Available, Current, Failed, PhoneInstall

### Community 83 - "Community 83"
Cohesion: 0.13
Nodes (29): guard(), newTestProxy(), TestProxyDropsForgedTagsWhenTheNodeHasNone(), TestProxyRefusesFunnelRequests(), TestProxySendsNoIdentityWhenWhoisFails(), TestProxySignsTheRealNodeAndDropsForgedHeaders(), TestProxySignsTheTagsTailscaleReports(), TestForgetAccountRemovesIdentityButNotPeerData() (+21 more)

### Community 84 - "Community 84"
Cohesion: 0.13
Nodes (8): asBadRequest(), BrowserService, BrowserEngine, BrowserInput, BrowserStatus, PageInfo, toHttpUrl(), FakeBrowserEngine

### Community 85 - "Community 85"
Cohesion: 0.11
Nodes (8): RtkHooks, RtkHooksDeps, service(), TokenSavingService, runRtkCommand(), JsonTokenSavingStore, TokenSavingState, TokenSavingStatus

### Community 86 - "Community 86"
Cohesion: 0.09
Nodes (21): ModelFooter(), open(), STATUS, ProviderInstall(), install(), chatApi, errorBody(), extensionOf() (+13 more)

### Community 87 - "Community 87"
Cohesion: 0.11
Nodes (10): MemoryFolderActions, defined(), MemoryNoteActions, MemorySource, MemoryDeps, MemoryService, Props, MemoryState (+2 more)

### Community 88 - "Community 88"
Cohesion: 0.11
Nodes (12): make(), dirs, AGENT_GUIDE, agentGuide(), claude, createBuiltin(), codex, createProviderRegistry() (+4 more)

### Community 89 - "Community 89"
Cohesion: 0.09
Nodes (16): fromReplay(), Props, ChatState, EMPTY, config, config, useChats, olderBlocks() (+8 more)

### Community 90 - "Community 90"
Cohesion: 0.12
Nodes (19): FolderPicker(), Props, useDirs(), loadProviders(), NewSessionDialog(), submit(), Props, BUILTIN (+11 more)

### Community 91 - "Community 91"
Cohesion: 0.07
Nodes (4): BundledBinaryIntegrity, DeckDiagnostics, PastExits, start()

### Community 92 - "Community 92"
Cohesion: 0.12
Nodes (9): AgentToolsService, service(), skillBody(), SkillCatalog, SkillFiles, tokenSavingWiring(), JsonAgentToolsStore, AgentToolsSettings (+1 more)

### Community 93 - "Community 93"
Cohesion: 0.12
Nodes (12): GitReviewDeps, GitReviewPort, GitReviewCli, pathsOf(), RESTORE, newFileDiff(), parseBranch(), ParsedStatus (+4 more)

### Community 94 - "Community 94"
Cohesion: 0.09
Nodes (13): memoryBriefing(), MemoryStorePort, JsonMemoryStore, NoteHeader, NoteHeaderSchema, CreateMemoryFolderBodySchema, ImportMemoryBodySchema, MemoryEntrySchema (+5 more)

### Community 95 - "Community 95"
Cohesion: 0.06
Nodes (33): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_DEFAULT_HAIKU_MODEL, ANTHROPIC_MODEL (+25 more)

### Community 96 - "Community 96"
Cohesion: 0.08
Nodes (32): dependencies, @anthropic-ai/claude-agent-sdk@^0.3.358, fastify@^5.12.8, @fastify/static@^10.1.8, @fastify/websocket@^11.3.6, fengari@^0.1.5, @lancedb/lancedb@^0.42.1, @modelcontextprotocol/sdk@^1.32.2 (+24 more)

### Community 97 - "Community 97"
Cohesion: 0.11
Nodes (22): MIN_AUDIO_BYTES, WavCheck, wavHeader(), Asset, MODEL, MODEL_FILE, WINDOWS_ENGINE, attempt() (+14 more)

### Community 98 - "Community 98"
Cohesion: 0.12
Nodes (22): chatSupport(), defaultChatHome(), read(), readLegacyKey(), readSecret(), writeSecret(), createTemplateProvider(), envFor() (+14 more)

### Community 99 - "Community 99"
Cohesion: 0.06
Nodes (31): env, label, required, authMethods, entry, ANTHROPIC_BASE_URL, ANTHROPIC_MODEL, features (+23 more)

### Community 100 - "Community 100"
Cohesion: 0.13
Nodes (22): cutText(), ChatSummary, DeepFound, DeepList, messagesOf(), pageChat(), PagedMessage, events (+14 more)

### Community 101 - "Community 101"
Cohesion: 0.10
Nodes (14): chatSocket(), openLongChat(), turn(), setup(), acceptInput(), lastSeen, histogram, loopLagMs() (+6 more)

### Community 102 - "Community 102"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 103 - "Community 103"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 104 - "Community 104"
Cohesion: 0.07
Nodes (29): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+21 more)

### Community 106 - "Community 106"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 107 - "Community 107"
Cohesion: 0.07
Nodes (28): env, label, required, authMethods, entry, features, autoCompactThreshold, cacheIdleRiskMs (+20 more)

### Community 108 - "Community 108"
Cohesion: 0.15
Nodes (20): OpenChatButton(), show(), Permission, PermissionCard(), answer(), EditView(), Tool, ToolCard() (+12 more)

### Community 109 - "Community 109"
Cohesion: 0.11
Nodes (8): GraphifyInstaller, PIP_TIMEOUT_MS, VENV_TIMEOUT_MS, InstallProgressTracker, PlannedStep, Step, plan, InstallProgress

### Community 110 - "Community 110"
Cohesion: 0.13
Nodes (7): deepseekCredits(), create(), sdkQuery(), create(), binary(), create(), command()

### Community 111 - "Community 111"
Cohesion: 0.11
Nodes (3): DeckBridge, Lang, ContextWrapper

### Community 113 - "Community 113"
Cohesion: 0.16
Nodes (15): applyModes(), AuthChange, SavedModes, secretOf(), AuthDeps, hasher, AuthSource, chooseAuthSource() (+7 more)

### Community 114 - "Community 114"
Cohesion: 0.10
Nodes (5): AndroidUpdateManifest, appendLog(), ExitReport, AndroidUpdateManifestTest, ExitReportTest

### Community 115 - "Community 115"
Cohesion: 0.14
Nodes (11): FileSchema, McpSdkConfig, McpServers, local, remote, toSdk(), view(), Props (+3 more)

### Community 116 - "Community 116"
Cohesion: 0.14
Nodes (6): MemoryEmbeddingPort, MemoryRagService, RelatedMemory, MemoryTextChunks, MemoryVectorStorePort, RESPONSE

### Community 117 - "Community 117"
Cohesion: 0.11
Nodes (10): MemoryStore, OtpRefused, active(), AuthStorePort, StoredAuth, JsonAuthStore, StoredAuthSchema, hasher (+2 more)

### Community 118 - "Community 118"
Cohesion: 0.13
Nodes (6): walkBack(), ChatSnapshot, ChatPage, ChatWindow, chat, ChatPartial

### Community 119 - "Community 119"
Cohesion: 0.15
Nodes (14): clip(), itemEvents(), mapCodexLine(), resultOf(), TOOL_TYPES, toolOf(), CodexState, newCodexState() (+6 more)

### Community 120 - "Community 120"
Cohesion: 0.16
Nodes (4): Active, SignInFlows, SignInService, SignInFlow

### Community 121 - "Community 121"
Cohesion: 0.15
Nodes (7): AgentConfig, compactOpenCode(), OpenCodeConfig, values(), Pending, OpenCodeSession, AutoCompact

### Community 122 - "Community 122"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^10.14.0, eslint-config-prettier@^10.1.8, @eslint/js@^10.0.1, jsdom@^29.1.1, prettier@^3.9.10, tsx@^4.23.15, @types/node@^26.6.6 (+15 more)

### Community 124 - "Community 124"
Cohesion: 0.13
Nodes (4): RollbackPolicy, BundledBinaryIntegrityTest, PhoneCapsTest, RollbackPolicyTest

### Community 125 - "Community 125"
Cohesion: 0.11
Nodes (7): Cap, PhoneCaps, Risk, HIGH, LOW, MEDIUM, PhoneWifi

### Community 126 - "Community 126"
Cohesion: 0.10
Nodes (23): dependencies, @deck/server@*, devDependencies, electron@45.7.0, electron-builder@26.18.0, esbuild@0.28.2, typescript@^6.0.3, main (+15 more)

### Community 127 - "Community 127"
Cohesion: 0.12
Nodes (6): electron-updater@^6.7.3, ActivityMonitor, ReleaseUpdater, WindowController, electron, electron-updater

### Community 129 - "Community 129"
Cohesion: 0.16
Nodes (10): LEGACY_LOGIN_KINDS, NO_LEGACY_AUTH, opencode, SignInDeps, ModeSource, AgentSetup, AuthCli, LoginKind (+2 more)

### Community 130 - "Community 130"
Cohesion: 0.22
Nodes (18): addFolder(), chain(), changeFolder(), checkRoom(), dropFolder(), emptyTree(), findPath(), folderOf() (+10 more)

### Community 131 - "Community 131"
Cohesion: 0.15
Nodes (6): TestVectorStore, MemoryVectorHit, MemoryVectorRow, HitSchema, LanceMemoryVectorStore, StateSchema

### Community 132 - "Community 132"
Cohesion: 0.16
Nodes (16): applyDelta(), applyEvent(), indexOf(), itemId(), replaceAt(), rowId(), fold(), Attachment (+8 more)

### Community 133 - "Community 133"
Cohesion: 0.09
Nodes (21): AgentFeaturesSchema, AgentKindSchema, PluginAuthMethodSchema, PluginPackageBodySchema, CreateSessionBodySchema, META_LIMITS, ProviderInfoSchema, ProviderStatus (+13 more)

### Community 135 - "Community 135"
Cohesion: 0.09
Nodes (23): build, appId, asar, directories, extraResources, files, icon, npmRebuild (+15 more)

### Community 136 - "Community 136"
Cohesion: 0.19
Nodes (16): Actor, OVERLOAD_LIMITS, ceiling(), restoreSettings(), within(), inRange(), validateChatPatch(), integerIn() (+8 more)

### Community 139 - "Community 139"
Cohesion: 0.17
Nodes (8): buildSnapshot(), SnapshotInput, HostLoad, OverloadSettings, readTemperature(), ThermalSnapshot, SchedulingAlgorithm, SchedulingGranularity

### Community 140 - "Community 140"
Cohesion: 0.09
Nodes (4): LoginChild, context(), setup(), FakeChild

### Community 142 - "Community 142"
Cohesion: 0.21
Nodes (12): battery(), device(), notify(), audit(), basic(), fail(), handle(), installApk() (+4 more)

### Community 145 - "Community 145"
Cohesion: 0.13
Nodes (19): playwright-core@^1.64.1, devDependencies, playwright-core@^1.66.1, @types/qrcode@^1.5.6, @types/react@^19.3.0, @types/react-dom@^19.3.0, vite@^8.3.5, @vitejs/plugin-react@^6.2.1 (+11 more)

### Community 146 - "Community 146"
Cohesion: 0.13
Nodes (6): PlaywrightEngine, ChatFiles, GitOutput, GitRun, runGit(), workspaceServices()

### Community 147 - "Community 147"
Cohesion: 0.24
Nodes (16): backspace(), BoxEdit, DIGITS, digitsOf(), emptyBoxes(), isComplete(), joinBoxes(), moveFocus() (+8 more)

### Community 148 - "Community 148"
Cohesion: 0.31
Nodes (16): CacheDetails(), HistoryDetails(), band(), cacheLeft(), cacheShare(), contextFill(), cost(), percent() (+8 more)

### Community 149 - "Community 149"
Cohesion: 0.16
Nodes (14): AutoCompactSchema, ChatConfigSchema, EffortSchema, ImageInputSchema, ModelChoiceSchema, PartialSchema, QueuedMessageSchema, AssistantImageEventSchema (+6 more)

### Community 150 - "Community 150"
Cohesion: 0.16
Nodes (10): UpdateInstallClickAction, DOWNLOAD, LAUNCH_INSTALLER, OPEN_PERMISSION, UpdateInstallRecovery, UpdateInstallRecoveryAction, AUTO_START, NONE (+2 more)

### Community 151 - "Community 151"
Cohesion: 0.21
Nodes (12): readAuthStatus(), ANSI, cleanOutput(), ESC, LoginProgress, readLoginOutput(), antigravityModels(), parseAntigravityModels() (+4 more)

### Community 152 - "Community 152"
Cohesion: 0.16
Nodes (6): DesktopUpdateService, Launch, Runner, runDesktopUpdateCommand(), Props, DesktopUpdate

### Community 153 - "Community 153"
Cohesion: 0.14
Nodes (8): RemoteControlDeps, RemoteControlLauncher, RemoteControlProcess, RemoteControlStore, RemoteControlTarget, ClaudeRemoteLauncher, JsonRemoteControlStore, trustFolder()

### Community 154 - "Community 154"
Cohesion: 0.12
Nodes (5): ProcessHandle, ProcessSpec, killTree(), FakeProcess, FakeProcessPort

### Community 155 - "Community 155"
Cohesion: 0.11
Nodes (9): configOptions, send(), update(), configOptions, send(), update(), server, viteEntry (+1 more)

### Community 157 - "Community 157"
Cohesion: 0.19
Nodes (5): MessageQueue, Queued, ImageInput, ChatOrigin, ChatOriginSchema

### Community 158 - "Community 158"
Cohesion: 0.21
Nodes (3): OverloadConfig, OverloadFile, ResourceAuditEntry

### Community 159 - "Community 159"
Cohesion: 0.16
Nodes (15): loadConfig(), mergeConfig(), Paths, readJson(), resolvePaths(), AppConfig, AppConfigSchema, Env (+7 more)

### Community 161 - "Community 161"
Cohesion: 0.13
Nodes (16): save(), mcpBody(), McpForm, parseArgs(), parsePairs(), ActiveIntegration, ActiveIntegrationListSchema, ActiveIntegrationSchema (+8 more)

### Community 162 - "Community 162"
Cohesion: 0.19
Nodes (5): ChatUsage, ChatUsageSampler, UsagePoint, UsageReader, ChatUsageSource

### Community 163 - "Community 163"
Cohesion: 0.20
Nodes (4): create(), binary(), create(), binary()

### Community 164 - "Community 164"
Cohesion: 0.12
Nodes (16): PHONE_READINGS, PhoneReading, ChatMessageBody, FolderBody, MetaBody, MetaQuery, NotifyBody, Params (+8 more)

### Community 165 - "Community 165"
Cohesion: 0.25
Nodes (9): en, Messages, es, fr, it, ja, pt, ru (+1 more)

### Community 166 - "Community 166"
Cohesion: 0.17
Nodes (5): ChildProcessRestriction, ACTIVE, LIFTED, UNKNOWN, ChildProcessRestrictionTest

### Community 167 - "Community 167"
Cohesion: 0.17
Nodes (6): steady(), TestClosedListenerStillEndsServe(), TestProotAcceptFailureIsRetriedInsteadOfEndingTheControlServer(), flakyListener, steadyListener, transientError

### Community 168 - "Community 168"
Cohesion: 0.19
Nodes (6): agentMemory(), folderAt(), own(), memoryListing(), MemoryPage, titles()

### Community 169 - "Community 169"
Cohesion: 0.15
Nodes (3): AuthService, make(), status()

### Community 171 - "Community 171"
Cohesion: 0.15
Nodes (3): ExternalClientTokenService, ExternalClientTokenStore, FileExternalClientTokenStore

### Community 172 - "Community 172"
Cohesion: 0.25
Nodes (14): base32Decode(), base32Encode(), checkTotp(), hotp(), newSecret(), otpauthUri(), secondsLeft(), stepOf() (+6 more)

### Community 173 - "Community 173"
Cohesion: 0.17
Nodes (6): ActiveBook, decrement(), GateWaiter, nextLane(), orderCandidates(), rotateAfter()

### Community 174 - "Community 174"
Cohesion: 0.12
Nodes (17): scripts, build, ci, desktop:build, desktop:dist:win, dev:server, dev:web, format (+9 more)

### Community 175 - "Community 175"
Cohesion: 0.16
Nodes (4): BrowserHarnessDeps, BrowserHarnessInstaller, dirs, fixture()

### Community 176 - "Community 176"
Cohesion: 0.20
Nodes (7): ChatSignal, chatSignalNotification(), oneLine(), STATUS, base, firstLine(), TurnNotifierDeps

### Community 177 - "Community 177"
Cohesion: 0.21
Nodes (8): GitPort, WorktreePort, exitCodeOf(), GitCli, parseGitStatus(), parseIgnored(), relativeTo(), GitStatus

### Community 178 - "Community 178"
Cohesion: 0.23
Nodes (7): firstText(), opencodeAccounts(), opencodeAuth(), v2, create(), binary(), env()

### Community 179 - "Community 179"
Cohesion: 0.21
Nodes (8): Block, focusedBlock(), UserBlock, FocusState, MessageFocus, useMessageFocus, Older, useFocusMessage()

### Community 180 - "Community 180"
Cohesion: 0.18
Nodes (7): MessageList(), Props, { rowRender }, OlderButton(), Props, show(), useStickToBottom()

### Community 181 - "Community 181"
Cohesion: 0.21
Nodes (11): CATALOG, DEFAULT_LOCALE, detectLocale(), isLocale(), LocaleCode, LocaleState, translateNow(), Catalog (+3 more)

### Community 185 - "Community 185"
Cohesion: 0.22
Nodes (3): ChatTuning, TuningDeps, runtimeWiring()

### Community 186 - "Community 186"
Cohesion: 0.23
Nodes (4): applyMemoryRequest(), setup(), setupAgents(), memoryAccess()

### Community 187 - "Community 187"
Cohesion: 0.20
Nodes (9): checkWav(), VoicePort, MAX_VOICE_BYTES, app(), status, wavHeaders, TranscribeQuery, voiceRoutes() (+1 more)

### Community 188 - "Community 188"
Cohesion: 0.12
Nodes (10): Props, AuthInfoSchema, FsDirs, FsDirSchema, FsDirsSchema, SetDefaultModelBodySchema, SignInFlowSchema, SignInInputBodySchema (+2 more)

### Community 189 - "Community 189"
Cohesion: 0.14
Nodes (10): EventsHandlers, ApprovalDecisionSchema, ApprovalRequestSchema, ApprovalStatus, ApprovalStatusSchema, MemoryRequestSchema, EVENTS_WS_PATH, PushMessage (+2 more)

### Community 192 - "Community 192"
Cohesion: 0.22
Nodes (5): BrowserPages, engine(), go(), make(), shot()

### Community 193 - "Community 193"
Cohesion: 0.23
Nodes (3): VoiceStatus, settled(), WhisperEngine

### Community 196 - "Community 196"
Cohesion: 0.30
Nodes (8): activeToken(), applyToken(), mentionText(), Token, useCompletion(), onKey(), pick(), useSuggestions()

### Community 197 - "Community 197"
Cohesion: 0.21
Nodes (8): openChatSocket(), connect(), raw(), send(), wake(), watch(), createOutbox(), PendingInput

### Community 198 - "Community 198"
Cohesion: 0.33
Nodes (3): GitReviewService, gitRoutes(), id()

### Community 199 - "Community 199"
Cohesion: 0.29
Nodes (3): OtpAccess, OtpAccessDeps, OtpSetup

### Community 200 - "Community 200"
Cohesion: 0.21
Nodes (4): Client, OtpThrottle, setup(), createOtp()

### Community 201 - "Community 201"
Cohesion: 0.26
Nodes (6): ChatOverloadSettings, EligibilityInput, isEligible(), isWithin(), stricter(), Limit

### Community 202 - "Community 202"
Cohesion: 0.23
Nodes (8): Command, commandOf(), COMMANDS, matchCommands(), parseCommand(), config, context(), run()

### Community 203 - "Community 203"
Cohesion: 0.22
Nodes (5): Options, Box(), mount(), Props, useLoadOlder()

### Community 204 - "Community 204"
Cohesion: 0.27
Nodes (7): depth(), FileFinder, listProjectFiles(), MAX_FILES, rankFiles(), SKIP, subsequence()

### Community 205 - "Community 205"
Cohesion: 0.27
Nodes (6): runCommand(), Interfaces, lanUrls(), acquireWakeLock(), listen(), Options

### Community 206 - "Community 206"
Cohesion: 0.36
Nodes (7): EmbeddedRelease, embeddedRelease(), readReleaseInfo(), ReleaseInfo, EMPTY, VersionDeps, versionRoutes()

### Community 207 - "Community 207"
Cohesion: 0.20
Nodes (10): DECK_HOST, DECK_STATIC_DIR, diag(), JEST_WORKER_LIMIT, LD_PRELOAD, run.sh script, SHELL, VITEST_MAX_FORKS (+2 more)

### Community 209 - "Community 209"
Cohesion: 0.33
Nodes (4): npmHelp(), SetupIo, setupProvider(), claude

### Community 210 - "Community 210"
Cohesion: 0.18
Nodes (9): GitChangeSchema, GitCommitBody, GitCommitBodySchema, GitDiffSchema, GitPathBodySchema, GitResult, GitResultSchema, GitReview (+1 more)

### Community 211 - "Community 211"
Cohesion: 0.33
Nodes (7): TodoPanel(), doneCount(), record(), stateOf(), Todo, todosOf(), TodoState

### Community 212 - "Community 212"
Cohesion: 0.20
Nodes (10): dependencies, zod@^4.6.7, exports, zod, name, private, scripts, typecheck (+2 more)

### Community 213 - "Community 213"
Cohesion: 0.18
Nodes (10): AuthStatusSchema, ChangePasswordBody, ChangePasswordBodySchema, LoginBodySchema, LoginResponse, LoginResponseSchema, OtpSetupSchema, SetAuthModeBody (+2 more)

### Community 214 - "Community 214"
Cohesion: 0.31
Nodes (7): ByteRange, parseRange(), attachment(), IdParams, RawQuery, rawRoutes(), sniffType()

### Community 215 - "Community 215"
Cohesion: 0.20
Nodes (10): dependencies, dompurify@^3.4.17, marked@^18.2.0, qrcode@^1.5.4, react@^19.3.1, react-dom@^19.3.1, zustand@^5.0.16, dompurify (+2 more)

### Community 216 - "Community 216"
Cohesion: 0.36
Nodes (8): ToolGlyph(), ToolKind, SearchIcon(), TerminalIcon(), MessageIcon(), GlobeIcon(), ListIcon(), WrenchIcon()

### Community 217 - "Community 217"
Cohesion: 0.33
Nodes (8): sessionRange(), useSessionRowSelection(), addRange(), longPress(), onClick(), onPointerDown(), onPointerMove(), stopPress()

### Community 218 - "Community 218"
Cohesion: 0.20
Nodes (9): CLAUDE_CONFIG_DIR, CODEX_HOME, DECK_CONFIG_DIR, DECK_HOST, DECK_PASSWORD, DECK_PORT, DECK_STATE_DIR, DECK_STATIC_DIR (+1 more)

### Community 220 - "Community 220"
Cohesion: 0.25
Nodes (7): DeckState, INSTALLING, RESTARTING, RUNNING, STARTING, STOPPED, label()

### Community 222 - "Community 222"
Cohesion: 0.25
Nodes (5): build-apk.sh script, fetch_deb(), prepare.sh script, upload-update-release.sh script, build-rtk-bundle.sh script

### Community 224 - "Community 224"
Cohesion: 0.33
Nodes (3): HelperOutput, HelperTerminal, aiClientLogRoute()

### Community 225 - "Community 225"
Cohesion: 0.33
Nodes (4): celsius(), fs, hostTemperatureC(), SensorFs

### Community 227 - "Community 227"
Cohesion: 0.42
Nodes (5): KeyLike, ShortcutAction, shortcutFor(), targetSession(), useShortcuts()

### Community 228 - "Community 228"
Cohesion: 0.39
Nodes (5): IdsSchema, loadCollapsed(), saveCollapsed(), CollapsedState, useCollapsed

### Community 229 - "Community 229"
Cohesion: 0.25
Nodes (7): AgentToolsSettingsSchema, AgentToolsStatusSchema, InstallProgressSchema, SetTokenSavingBody, SetTokenSavingBodySchema, TokenSavingStateSchema, TokenSavingStatusSchema

### Community 230 - "Community 230"
Cohesion: 0.22
Nodes (8): ChatUsageSchema, TurnUsageSchema, UsageCache, UsageCacheSchema, UsageCreditSchema, UsageHistorySchema, UsageLimit, UsageLimitSchema

### Community 231 - "Community 231"
Cohesion: 0.32
Nodes (4): @huggingface/transformers@^4.3.2, EmbeddingWorker, REQUEST, @huggingface/transformers

### Community 233 - "Community 233"
Cohesion: 0.39
Nodes (3): unavailable(), HttpPhoneBridge, phoneFromEnv()

### Community 234 - "Community 234"
Cohesion: 0.36
Nodes (5): styles, token, escapeHtml(), marked, renderMarkdown()

### Community 235 - "Community 235"
Cohesion: 0.32
Nodes (3): load(), PinState, usePins

### Community 237 - "Community 237"
Cohesion: 0.46
Nodes (5): encodeWav(), mixToMono(), recordingToWav(), resample(), WAV_RATE

### Community 238 - "Community 238"
Cohesion: 0.32
Nodes (7): BLOCKS, EMOJI, found(), inBlocks(), isPictograph(), root, walk()

### Community 240 - "Community 240"
Cohesion: 0.38
Nodes (4): Skill, skillList(), caveman, grill

### Community 241 - "Community 241"
Cohesion: 0.43
Nodes (5): ExternalShellOptions, killTree(), retain(), runExternalShell(), options

### Community 244 - "Community 244"
Cohesion: 0.38
Nodes (5): ChatInput, json(), Made, orchestrationTarget(), Sent

### Community 245 - "Community 245"
Cohesion: 0.43
Nodes (3): copy(), integrationPrompt(), tailnetSetup

### Community 246 - "Community 246"
Cohesion: 0.52
Nodes (5): extensionOf(), MediaKind, mediaKindOf(), MIME, mimeOf()

### Community 249 - "Community 249"
Cohesion: 0.53
Nodes (4): runInstallCommand(), tail(), env, node()

### Community 252 - "Community 252"
Cohesion: 0.67
Nodes (4): endpointModels(), Fetcher, idsOf(), modelsUrl()

### Community 256 - "Community 256"
Cohesion: 0.40
Nodes (5): scripts, build, dev, test:overflow, typecheck

### Community 257 - "Community 257"
Cohesion: 0.70
Nodes (3): Props, SuggestList(), Suggestion

### Community 261 - "Community 261"
Cohesion: 0.70
Nodes (3): parseJsonc(), removeTrailingCommas(), stripJsonc()

### Community 262 - "Community 262"
Cohesion: 0.70
Nodes (3): isLocalUrl(), LOCAL_HOSTS, parseLocalUrl()

### Community 263 - "Community 263"
Cohesion: 0.60
Nodes (3): Start-DeckServer(), Stop-DeckSupervisor(), Write-UpdateLog()

### Community 264 - "Community 264"
Cohesion: 0.50
Nodes (3): DEBIAN_FRONTEND, PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD, bootstrap.sh script

### Community 266 - "Community 266"
Cohesion: 0.50
Nodes (4): scripts, dev, start, typecheck

### Community 273 - "Community 273"
Cohesion: 0.50
Nodes (3): printWidth, singleQuote, trailingComma

## Knowledge Gaps
- **44 isolated node(s):** `HIGH`, `LOW`, `MEDIUM`, `DOWNLOAD`, `LAUNCH_INSTALLER` (+39 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2126 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **71 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `Community 20` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 6`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 18`, `Community 19`, `Community 22`, `Community 23`, `Community 25`, `Community 26`, `Community 28`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 46`, `Community 48`, `Community 49`, `Community 50`, `Community 51`, `Community 53`, `Community 54`, `Community 55`, `Community 56`, `Community 57`, `Community 58`, `Community 60`, `Community 61`, `Community 62`, `Community 63`, `Community 64`, `Community 65`, `Community 66`, `Community 67`, `Community 68`, `Community 70`, `Community 71`, `Community 72`, `Community 74`, `Community 75`, `Community 78`, `Community 79`, `Community 80`, `Community 81`, `Community 84`, `Community 86`, `Community 88`, `Community 89`, `Community 90`, `Community 93`, `Community 94`, `Community 97`, `Community 98`, `Community 100`, `Community 101`, `Community 108`, `Community 109`, `Community 113`, `Community 115`, `Community 116`, `Community 117`, `Community 118`, `Community 119`, `Community 122`, `Community 129`, `Community 130`, `Community 131`, `Community 132`, `Community 139`, `Community 147`, `Community 148`, `Community 149`, `Community 151`, `Community 152`, `Community 159`, `Community 161`, `Community 162`, `Community 170`, `Community 171`, `Community 172`, `Community 175`, `Community 176`, `Community 177`, `Community 178`, `Community 179`, `Community 180`, `Community 181`, `Community 186`, `Community 187`, `Community 192`, `Community 196`, `Community 197`, `Community 200`, `Community 201`, `Community 202`, `Community 203`, `Community 204`, `Community 205`, `Community 206`, `Community 209`, `Community 211`, `Community 214`, `Community 224`, `Community 225`, `Community 227`, `Community 228`, `Community 229`, `Community 232`, `Community 233`, `Community 234`, `Community 235`, `Community 237`, `Community 238`, `Community 240`, `Community 241`, `Community 244`, `Community 245`, `Community 246`, `Community 249`, `Community 252`, `Community 258`, `Community 261`, `Community 262`, `Community 268`, `Community 269`, `Community 271`, `Community 275`, `Community 276`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **What connects `HIGH`, `LOW`, `MEDIUM` to the rest of the system?**
  _44 weakly-connected nodes found - possible missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.029746532759445242 - nodes in this community are weakly interconnected._
- **Why does `useT()` connect `Community 2` to `Community 1`, `Community 257`, `Community 9`, `Community 10`, `Community 11`, `Community 15`, `Community 16`, `Community 18`, `Community 148`, `Community 37`, `Community 44`, `Community 51`, `Community 180`, `Community 181`, `Community 55`, `Community 57`, `Community 61`, `Community 196`, `Community 68`, `Community 72`, `Community 80`, `Community 81`, `Community 211`, `Community 86`, `Community 217`, `Community 90`, `Community 108`, `Community 236`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.03259846753595914 - nodes in this community are weakly interconnected._
- **Why does `Session` connect `Community 21` to `Community 0`, `Community 1`, `Community 4`, `Community 5`, `Community 133`, `Community 13`, `Community 146`, `Community 19`, `Community 20`, `Community 24`, `Community 27`, `Community 32`, `Community 33`, `Community 35`, `Community 40`, `Community 42`, `Community 44`, `Community 46`, `Community 53`, `Community 54`, `Community 58`, `Community 77`, `Community 89`, `Community 93`, `Community 100`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.03514407179971658 - nodes in this community are weakly interconnected._