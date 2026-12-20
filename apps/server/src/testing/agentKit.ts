import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { McpServers } from '../application/McpServers.js';
import { ApprovalService } from '../application/ApprovalService.js';
import { BrowserService } from '../application/BrowserService.js';
import { SecretBroker } from '../application/SecretBroker.js';
import { FakeBrowserEngine } from './fakeBrowser.js';
import { createHarness, agentBody } from './harness.js';
import { applyMemoryRequest } from '../application/memoryApply.js';
import { memoryAccess } from './memoryKit.js';
import { createAgentTools } from '../interface/agent/agentTools.js';
import { createMachine } from '../infrastructure/machine/machineWiring.js';
import { SecretEnvWriter } from '../infrastructure/machine/SecretEnvWriter.js';

/** Agent tools wired to fakes: three sessions (two share a folder) and the real services around them. */
export async function setupAgents() {
  const h = createHarness();
  const approvals = new ApprovalService({
    sessions: h.sessions,
    worktrees: { add: () => Promise.reject(new Error('git must not run')) },
    system: h.system,
    bus: h.bus,
    memory: { apply: (r) => applyMemoryRequest(h.memory, r) },
  });
  const a = await h.sessions.create(agentBody('/work', true));
  const b = await h.sessions.create(agentBody('/work', false));
  const c = await h.sessions.create(agentBody('/other', false));
  const deps = {
    sessions: h.sessions,
    providers: h.providers,
    phone: null,
    tasks: h.tasks,
    approvals,
    memoryAccess: memoryAccess(h.memory, {
      approvals,
      providers: h.providers,
      sessions: h.sessions,
    }),
    browser: new BrowserService(new FakeBrowserEngine()),
    secretBroker: new SecretBroker(h.bus),
    secretEnv: new SecretEnvWriter(),
    machine: createMachine({ defaultCwd: '/work' }),
    mcpServers: new McpServers(mkdtempSync(join(tmpdir(), 'agent-mcp-'))),
  };
  return { h, a, b, c, deps, tools: createAgentTools(deps, a.id) };
}
