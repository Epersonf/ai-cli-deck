import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { describe, expect, it } from 'vitest';
import { z, type ZodTypeAny } from 'zod';
import type { AgentTools } from '../agent/agentTools.js';
import { registerPhoneAndTaskTools } from './phoneTaskTools.js';

const REAL_APK = '/root/repos/ai-cli-deck/android/app/build/outputs/apk/release/app-release.apk';

function phoneSchema(): z.ZodObject<Record<string, ZodTypeAny>> {
  let shape: Record<string, ZodTypeAny> = {};
  const server = { registerTool: (name: string, config: { inputSchema?: Record<string, ZodTypeAny> }) => { if (name === 'phone') shape = config.inputSchema ?? {}; } } as unknown as McpServer;
  registerPhoneAndTaskTools(server, { phoneEnabled: true } as AgentTools, false);
  return z.object(shape);
}

describe('phone tool path', () => {
  it('accepts the real path of a built APK, longer than 40 characters', () => {
    expect(REAL_APK.length).toBeGreaterThan(40);
    expect(phoneSchema().safeParse({ action: 'install_apk', path: REAL_APK }).success).toBe(true);
  });

  it('still refuses an absurdly long path', () => {
    expect(phoneSchema().safeParse({ action: 'install_apk', path: `/${'a'.repeat(600)}` }).success).toBe(false);
  });
});
