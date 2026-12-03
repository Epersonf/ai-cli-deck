import type { AgentPort } from '../../../domain/agent.js';
import { OpenCodeRun } from './opencodeRun.js';
import { compactOpenCode } from './opencodeCompact.js';

export const opencodeDriver: AgentPort = {
  capabilities: () => Promise.resolve({ fork: true, compact: true }),
  compact: compactOpenCode,
  start: (spec, sink) => new OpenCodeRun(spec, sink),
  rewind: () => Promise.resolve({ resumeAt: null }),
};
