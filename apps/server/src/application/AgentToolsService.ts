import { join } from 'node:path';
import type { AgentToolsSettings, AgentToolsStatus } from '@deck/shared';
import { GraphifyInstaller, type GraphifyDeps } from './GraphifyInstaller.js';
import { skillBody } from './skillBody.js';
import { JsonAgentToolsStore } from '../infrastructure/store/JsonAgentToolsStore.js';

export interface AgentToolsDeps {
  stateDir: string;
  graphifySource: string;
  cavemanSkill: string;
  grillMeSkill: string;
  run: GraphifyDeps['run'];
  platform?: NodeJS.Platform;
}

/** Installs optional prompt skills into every chat through the shared agent briefing. */
export class AgentToolsService {
  private settings: AgentToolsSettings = {
    caveman: false,
    grillMe: false,
    graphify: false,
    toolDiet: false,
  };
  private cavemanInstructions = '';
  private grillMeInstructions = '';
  private message: string | null = null;
  private readonly store: JsonAgentToolsStore;
  private readonly graphify: GraphifyInstaller;

  constructor(private readonly deps: AgentToolsDeps) {
    this.store = new JsonAgentToolsStore(join(deps.stateDir, 'agent-tools.json'));
    this.graphify = new GraphifyInstaller({
      home: join(deps.stateDir, 'agent-tools', 'graphify'),
      source: deps.graphifySource,
      run: deps.run,
      ...(deps.platform ? { platform: deps.platform } : {}),
    });
  }

  async restore(): Promise<void> {
    this.settings = await this.store.load();
    await this.loadSkills(this.settings);
    // Not awaited: a slow or offline reinstall must not keep the whole server from starting.
    if (this.settings.graphify) {
      void this.graphify.install().catch((error: unknown) => {
        this.message = error instanceof Error ? error.message : String(error);
      });
    }
  }

  status(): AgentToolsStatus {
    return { ...this.settings, graphifyReady: this.graphify.ready, message: this.message };
  }

  async update(settings: AgentToolsSettings): Promise<AgentToolsStatus> {
    await this.loadSkills(settings);
    // Only when it is being switched on, so a broken install never blocks the other switches.
    if (settings.graphify && !this.settings.graphify) await this.graphify.install();
    await this.store.save(settings);
    this.settings = settings;
    this.message = null;
    return this.status();
  }

  /** `offerGraphify`: the agent can switch Graphify on through the deck's `enable_graphify` tool. */
  briefing(offerGraphify = false): string {
    const { caveman, grillMe, graphify } = this.settings;
    const sections = [
      caveman ? this.cavemanInstructions : '',
      grillMe ? this.grillMeBriefing() : '',
      graphify && this.graphify.ready ? this.graphifyInstructions() : '',
      !graphify && offerGraphify ? this.graphifyOffer() : '',
    ];
    return sections.filter(Boolean).join('\n\n');
  }

  /** Switches Graphify on at the agent's request; the tool call itself is approved by the user. */
  async enableGraphify(): Promise<{ enabled: true; note: string }> {
    if (!this.settings.graphify) await this.update({ ...this.settings, graphify: true });
    return {
      enabled: true,
      note: 'Graphify is on. It applies from the next message. Do not offer it again.',
    };
  }

  /** Whether Claude agents should load MCP tools on demand (the tool diet). */
  toolDiet(): boolean {
    return this.settings.toolDiet;
  }

  graphifyBin(): string | null {
    return this.settings.graphify && this.graphify.ready ? this.graphify.binDir : null;
  }

  private async loadSkills(settings: AgentToolsSettings): Promise<void> {
    if (settings.caveman) this.cavemanInstructions = await skillBody(this.deps.cavemanSkill);
    if (settings.grillMe) this.grillMeInstructions = await skillBody(this.deps.grillMeSkill);
  }

  /** On only when asked: otherwise the agent would interview the user in every chat. */
  private grillMeBriefing(): string {
    return [
      'Grill-me skill: use it ONLY when the user asks for it (for example "grill me", "me questione", "me interrogue sobre o plano").',
      'Never start it on your own. When asked, follow these instructions:',
      this.grillMeInstructions,
    ].join('\n');
  }

  private graphifyOffer(): string {
    return [
      'Graphify (a code relationship graph) is off.',
      'If the project is large, or you need to understand how its parts connect, offer Graphify to the user in one sentence.',
      'Only if the user accepts, call the `enable_graphify` tool of the deck MCP server; the user approves each call. Never call it without their yes.',
    ].join('\n');
  }

  private graphifyInstructions(): string {
    return [
      'Graphify is enabled through its local CLI in PATH.',
      'For a project with graphify-out/graph.json, use `graphify query "<question>"`, `graphify path "A" "B"`, or `graphify explain "Name"` before broad searches.',
      'Build a graph with `graphify . --no-viz` only when the task benefits from relationships across a large or unfamiliar codebase; indexing may consume time and model tokens for documents.',
    ].join('\n');
  }
}
