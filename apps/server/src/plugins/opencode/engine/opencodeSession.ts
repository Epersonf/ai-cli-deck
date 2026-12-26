import type { AgentSink, AgentSpec, UserInput } from '../../../domain/agent.js';
import { obj, str, type Json } from '../../codex/engine/codexJson.js';
import { OpenCodeConfig } from './opencodeConfig.js';
import { OpenCodeRpc } from './opencodeRpc.js';
import { McpAgentServers } from '../../mcpAgentServers.js';

/** One OpenCode ACP process hosts a resumable, provider-configured conversation. */
export class OpenCodeSession {
  rpc: OpenCodeRpc | null = null;
  id: string | null;
  readonly config: OpenCodeConfig;
  private capabilities: Json = {};
  private ready: Promise<void> | null = null;
  private briefingPending: boolean;

  constructor(
    private readonly spec: AgentSpec,
    private readonly sink: AgentSink,
  ) {
    this.id = spec.resumeId;
    this.briefingPending = !spec.resumeId;
    this.config = new OpenCodeConfig(sink);
  }

  open(receive: (message: Json) => void, ended: (error: Error) => void): Promise<void> {
    return (this.ready ??= this.initialize(receive, ended));
  }

  private async initialize(
    receive: (message: Json) => void,
    ended: (error: Error) => void,
  ): Promise<void> {
    const rpc = new OpenCodeRpc(this.spec.cwd, this.spec.env, receive, ended);
    this.rpc = rpc;
    const initialized = await rpc.request('initialize', {
      protocolVersion: 1,
      clientCapabilities: {
        fs: { readTextFile: false, writeTextFile: false },
        terminal: false,
        auth: { terminal: true },
        elicitation: { form: true },
        session: { compaction: true },
      },
      clientInfo: { name: 'ai-cli-deck', version: '0.1.0' },
    });
    if (initialized['protocolVersion'] !== 1)
      throw new Error('OpenCode must support ACP protocol version 1');
    this.capabilities = obj(initialized['agentCapabilities']) ?? {};
    const sessions = obj(this.capabilities['sessionCapabilities']);
    const params: Json = {
      cwd: this.spec.cwd,
      mcpServers:
        obj(this.capabilities['mcpCapabilities'])?.['http'] === true
          ? [...new McpAgentServers(this.spec).http(), { type: 'http', name: 'deck', url: this.spec.mcpUrl, headers: [] }]
          : [],
    };
    let response: Json;
    if (this.id && this.spec.fork) {
      if (!sessions?.['fork'])
        throw new Error('This OpenCode version does not support session forks');
      response = await rpc.request('session/fork', { ...params, sessionId: this.id });
      this.id = str(response['sessionId']) || null;
    } else if (this.id) {
      params['sessionId'] = this.id;
      if (this.capabilities['loadSession'] === true)
        response = await rpc.request('session/load', params);
      else if (sessions?.['resume']) response = await rpc.request('session/resume', params);
      else throw new Error('This OpenCode version cannot resume saved sessions');
    } else {
      response = await rpc.request('session/new', params);
      this.id = str(response['sessionId']) || null;
    }
    if (!this.id) throw new Error('OpenCode returned no session id');
    this.config.read(response);
    this.sink.chatId(this.id);
  }

  close(): void {
    const rpc = this.rpc;
    const id = this.id;
    const sessions = obj(this.capabilities['sessionCapabilities']);
    this.rpc = null;
    if (rpc && id && sessions?.['close'])
      void rpc
        .request('session/close', { sessionId: id }, 5000)
        .finally(() => rpc.close())
        .catch(() => rpc.close());
    else rpc?.close();
  }

  async prompt(input: UserInput): Promise<Json> {
    const rpc = this.rpc;
    if (!rpc || !this.id) throw new Error('OpenCode is not connected');
    const capabilities = obj(this.capabilities['promptCapabilities']);
    if (input.images.length && capabilities?.['image'] !== true)
      throw new Error('This OpenCode version does not support image attachments');
    if (input.images.some((image) => !image.mediaType.startsWith('image/')))
      throw new Error('OpenCode supports image attachments only');
    const prompt: Json[] = [];
    if (this.briefingPending)
      prompt.push({
        type: 'text',
        text: `[ai-cli-deck instructions]\n${this.spec.guide}\n[/ai-cli-deck instructions]`,
      });
    prompt.push({ type: 'text', text: input.text });
    for (const image of input.images)
      prompt.push({ type: 'image', data: image.data, mimeType: image.mediaType });
    const response = await rpc.request('session/prompt', { sessionId: this.id, prompt }, 0);
    this.briefingPending = false;
    return response;
  }
}
