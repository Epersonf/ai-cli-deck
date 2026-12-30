import { chatLabel } from './chatLabel.js';
import { ChatOrchestration } from './orchestration/ChatOrchestration.js';
import { ChatSettle } from './orchestration/ChatSettle.js';
import { ChatWatch } from './orchestration/ChatWatch.js';
import type { EventBus } from '../domain/events.js';
import type { PhonePort, SystemPort, WorktreePort } from '../domain/ports.js';
import { ActivityTracker } from './ActivityTracker.js';
import { ApprovalNotifier } from './ApprovalNotifier.js';
import { ApprovalService } from './ApprovalService.js';
import type { AgentMemoryDeps } from './AgentMemory.js';
import { applyMemoryRequest } from './memoryApply.js';
import type { MemoryService } from './MemoryService.js';
import type { ProviderRegistry } from '../domain/provider.js';
import { ChatViewers } from './ChatViewers.js';
import { ReplyLinks } from './ReplyLinks.js';
import { TurnNotifier } from './TurnNotifier.js';
import { WakeSignal } from './WakeSignal.js';
import { McpAdditions } from './McpAdditions.js';
import type { McpServers } from './McpServers.js';
import type { TaskService } from './TaskService.js';
import type { SessionManager } from './SessionManager.js';

/** What reaches the person without asking: activity of the chats, approvals, finished answers and approvals on every device, and Approve / Reject on the phone notification. */
export function liveServices(deps: {
  worktrees: WorktreePort;
  system: SystemPort;
  sessions: SessionManager;
  bus: EventBus;
  phone: PhonePort | null;
  port: number;
  memory: MemoryService;
  providers: ProviderRegistry;
  mcpServers: McpServers;
}): {
  approvals: ApprovalService;
  approvalNotifier: ApprovalNotifier;
  replyLinks: ReplyLinks;
  activity: ActivityTracker;
  viewers: ChatViewers;
  memoryAccess: AgentMemoryDeps;
  orchestration: ChatOrchestration;
  chatWatch: ChatWatch;
} {
  const approvals = new ApprovalService({
    sessions: deps.sessions,
    worktrees: deps.worktrees,
    system: deps.system,
    bus: deps.bus,
    memory: { apply: (request) => applyMemoryRequest(deps.memory, request) },
    mcp: new McpAdditions(deps.mcpServers, deps.sessions),
  });
  const label = chatLabel(deps.sessions);
  const settle = new ChatSettle(deps.bus);
  settle.start();
  const chatWatch = new ChatWatch({
    sessions: deps.sessions,
    settle,
    label,
    now: () => new Date(),
  });
  chatWatch.start();
  const orchestration = new ChatOrchestration({
    sessions: deps.sessions,
    label,
    now: () => new Date(),
  });
  const viewers = new ChatViewers();
  const replyLinks = new ReplyLinks();
  new TurnNotifier({
    bus: deps.bus,
    phone: deps.phone,
    label,
    isViewed: (id) => viewers.isViewed(id),
    replyUrl: (id) => `http://127.0.0.1:${deps.port}/agent/reply/${replyLinks.issue(id)}`,
  }).start();
  const notifier = new ApprovalNotifier({
    approvals,
    bus: deps.bus,
    phone: deps.phone,
    label,
    baseUrl: `http://127.0.0.1:${deps.port}`,
    now: () => Date.now(),
  });
  notifier.start();
  const activity = new ActivityTracker(deps.bus);
  activity.start();
  const memoryAccess: AgentMemoryDeps = {
    memory: deps.memory,
    approvals,
    providers: deps.providers,
    profileOf: (id) => deps.sessions.get(id)?.provider ?? '',
    notice: (id, text) => deps.sessions.notice(id, text),
  };
  return {
    approvals,
    approvalNotifier: notifier,
    replyLinks,
    activity,
    viewers,
    memoryAccess,
    orchestration,
    chatWatch,
  };
}

/** Tells the Android app when work is running so it can sleep otherwise (see WakeSignal). */
export function startWakeSignal(bus: EventBus, tasks: TaskService, routinesExist: () => boolean = () => false): void {
  new WakeSignal({
    bus,
    tasksRunning: () => tasks.board.list().some((t) => t.status === 'running' && t.kind === 'process'),
    routinesExist,
    emit: (line) => console.log(line),
  }).start();
}
