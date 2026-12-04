import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { AgentToolsSettings, AgentToolsStatus } from '@deck/shared';
import { GraphifyInstaller, type GraphifyDeps } from './GraphifyInstaller.js';
import { JsonAgentToolsStore } from '../infrastructure/store/JsonAgentToolsStore.js';

export interface AgentToolsDeps {
  stateDir: string;
  graphifySource: string;
  cavemanSkill: string;
  run: GraphifyDeps['run'];
  platform?: NodeJS.Platform;
}

/** Installs optional prompt skills into every chat through the shared agent briefing. */
export class AgentToolsService {
  private settings: AgentToolsSettings = { caveman: false, graphify: false, toolDiet: false };
  private cavemanInstructions = '';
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
    if (this.settings.caveman) await this.loadCaveman();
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
    if (settings.caveman) await this.loadCaveman();
    // Only when it is being switched on, so a broken install never blocks the other switches.
    if (settings.graphify && !this.settings.graphify) await this.graphify.install();
    await this.store.save(settings);
    this.settings = settings;
    this.message = null;
    return this.status();
  }

  briefing(): string {
    const sections = [this.settings.caveman ? this.cavemanInstructions : '', this.settings.graphify && this.graphify.ready ? this.graphifyInstructions() : ''];
    return sections.filter(Boolean).join('\n\n');
  }

  /** Whether Claude agents should load MCP tools on demand (the tool diet). */
  toolDiet(): boolean {
    return this.settings.toolDiet;
  }

  graphifyBin(): string | null {
    return this.settings.graphify && this.graphify.ready ? this.graphify.binDir : null;
  }

  private async loadCaveman(): Promise<void> {
    const source = await readFile(this.deps.cavemanSkill, 'utf8');
    this.cavemanInstructions = source.replace(/^---\r?\n[\s\S]*?---\r?\n/, '').trim();
  }

  private graphifyInstructions(): string {
    return [
      'Graphify is enabled through its local CLI in PATH.',
      'For a project with graphify-out/graph.json, use `graphify query "<question>"`, `graphify path "A" "B"`, or `graphify explain "Name"` before broad searches.',
      'Build a graph with `graphify . --no-viz` only when the task benefits from relationships across a large or unfamiliar codebase; indexing may consume time and model tokens for documents.',
    ].join('\n');
  }
}
