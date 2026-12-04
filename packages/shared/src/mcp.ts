import { z } from 'zod';

/** The name Claude sees the server under (`mcp__<name>__tool`); `deck` is the deck's own. */
export const McpNameSchema = z
  .string()
  .regex(/^[a-z][a-z0-9_]{0,39}$/, 'Use lowercase letters, digits and _')
  .refine((name) => name !== 'deck', 'deck is reserved');

const Text = z.string().max(2000);
const Pairs = z.record(z.string().min(1).max(200), Text);

/** A custom MCP server of a profile: remote (http / sse) or a local command (stdio). */
export const McpServerSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.enum(['http', 'sse']),
    name: McpNameSchema,
    url: z.string().max(2000).refine((value) => /^https?:\/\//.test(value), 'Use an http(s) URL'),
    headers: Pairs.default({}),
  }),
  z.object({
    type: z.literal('stdio'),
    name: McpNameSchema,
    command: z.string().trim().min(1).max(500),
    args: z.array(Text).max(50).default([]),
    env: Pairs.default({}),
  }),
]);
export type McpServer = z.output<typeof McpServerSchema>;
/** What a client sends: lists and maps may be left out. */
export type McpServerInput = z.input<typeof McpServerSchema>;

/** What the browser gets back: secrets (header and env values) are never sent out again. */
export const McpServerViewSchema = z.object({
  name: z.string(),
  type: z.enum(['http', 'sse', 'stdio']),
  /** The URL, or the command with its arguments. */
  target: z.string(),
  /** Names of the headers or environment variables set (their values stay on the server). */
  secrets: z.array(z.string()),
});
export type McpServerView = z.infer<typeof McpServerViewSchema>;

export const McpServerListSchema = z.array(McpServerViewSchema);

/** The result of loading a profile's servers into a chat that is already running. */
export const McpReloadResultSchema = z.object({
  added: z.array(z.string()),
  removed: z.array(z.string()),
  errors: z.record(z.string(), z.string()),
});
export type McpReloadResult = z.infer<typeof McpReloadResultSchema>;
