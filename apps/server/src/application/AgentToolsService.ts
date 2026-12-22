import { join } from 'node:path';
import type { AgentToolsSettings, AgentToolsStatus } from '@deck/shared';
import { invalid, notFound } from '../domain/errors.js';
import { GraphifyInstaller, type GraphifyDeps } from './GraphifyInstaller.js';
import { BrowserHarnessInstaller } from './BrowserHarnessInstaller.js';
import { SkillCatalog } from './SkillCatalog.js';
import { skillList } from './skillList.js';
import { JsonAgentToolsStore } from '../infrastructure/store/JsonAgentToolsStore.js';

export interface AgentToolsDeps {
  stateDir: string;
  graphifySource: string;
  cavemanSkill: string;
  grillMeSkill: string;
  browserHarnessSkill: string;
  run: GraphifyDeps['run'];
  platform?: NodeJS.Platform;
}

/** Installs optional prompt skills into every chat through the shared agent briefing. */
export class AgentToolsService {
  private settings: AgentToolsSettings = {
    caveman: false,
    grillMe: false,
    browserHarness: false,
    graphify: false,
    toolDiet: false,
    skillDiet: false,
  };
  private readonly catalog: SkillCatalog;
  private message: string | null = null;
  private readonly store: JsonAgentToolsStore;
  private readonly graphify: GraphifyInstaller;
  private readonly browserHarness: BrowserHarnessInstaller;

  constructor(deps: AgentToolsDeps) {
    this.catalog = new SkillCatalog(deps);
    this.store = new JsonAgentToolsStore(join(deps.stateDir, 'agent-tools.json'));
    this.graphify = new GraphifyInstaller({
      home: join(deps.stateDir, 'agent-tools', 'graphify'),
      source: deps.graphifySource,
      run: deps.run,
      ...(deps.platform ? { platform: deps.platform } : {}),
    });
    this.browserHarness = new BrowserHarnessInstaller({
      home: join(deps.stateDir, 'agent-tools', 'browser-harness'),
      run: deps.run,
      ...(deps.platform ? { platform: deps.platform } : {}),
    });
  }

  async restore(): Promise<void> {
    this.settings = await this.store.load();
    await this.catalog.load(this.settings);
    // Not awaited: a slow or offline reinstall must not keep the whole server from starting.
    if (this.settings.graphify) {
      void this.graphify.install().catch((error: unknown) => {
        this.message = error instanceof Error ? error.message : String(error);
      });
    }
    if (this.settings.browserHarness) {
      void this.browserHarness.install().catch((error: unknown) => {
        this.message = error instanceof Error ? error.message : String(error);
      });
    }
  }

  status(): AgentToolsStatus {
    const graphify = this.graphify.progress.snapshot();
    const browserHarness = this.browserHarness.progress.snapshot();
    return {
      ...this.settings,
      graphifyReady: this.graphify.ready,
      browserHarnessReady: this.browserHarness.ready,
      message: this.message,
      installs: {
        ...(graphify ? { graphify } : {}),
        ...(browserHarness ? { browserHarness } : {}),
      },
    };
  }

  async update(settings: AgentToolsSettings): Promise<AgentToolsStatus> {
    await this.catalog.load(settings);
    // Only when it is being switched on, so a broken install never blocks the other switches.
    if (settings.graphify && !this.settings.graphify) await this.graphify.install();
    if (settings.browserHarness) await this.browserHarness.install();
    await this.store.save(settings);
    this.settings = settings;
    this.message = null;
    return this.status();
  }

  /** `offerGraphify`: the agent can switch Graphify on through the deck's `enable_graphify` tool. */
  briefing(offerGraphify = false): string {
    const { graphify, skillDiet } = this.settings;
    const skills = this.catalog.enabled(this.settings);
    const sections = [
      skillDiet ? skillList(skills) : skills.map((skill) => skill.body).join('\n\n'),
      graphify && this.graphify.ready ? this.graphifyInstructions() : '',
      !graphify && offerGraphify ? this.graphifyOffer() : '',
    ];
    return sections.filter(Boolean).join('\n\n');
  }

  /** Whether agents get a short skill list and load each skill on demand. */
  skillDiet(): boolean {
    return this.settings.skillDiet;
  }

  /** The full instructions of an enabled skill, for the `load_skill` tool. */
  loadSkill(name: string): { name: string; instructions: string } {
    const enabled = this.catalog.enabled(this.settings);
    const skill = enabled.find((item) => item.name === name);
    if (!skill) {
      const names = enabled.map((item) => item.name).join(', ') || 'none';
      throw invalid(`Unknown skill "${name}". Enabled skills: ${names}.`);
    }
    return { name: skill.name, instructions: skill.body };
  }

  skills(): { name: string; description: string }[] {
    const skills = this.catalog.enabled(this.settings).map(({ name, summary }) => ({
      name,
      description: summary,
    }));
    if (this.settings.graphify && this.graphify.ready) {
      skills.push({ name: 'graphify', description: 'Explore code relationships in large repositories.' });
    }
    return skills;
  }

  browse(url: string, action: 'read' | 'title', timeoutSec: number) {
    return this.browserHarness.browse(url, action, timeoutSec);
  }

  async readSkill(name: string): Promise<string> {
    if (name === 'graphify' && this.settings.graphify && this.graphify.ready) {
      return this.graphifyInstructions();
    }
    const skill = this.catalog.enabled(this.settings).find((item) => item.name === name);
    if (!skill) throw notFound(`Skill ${name} is not enabled`);
    return skill.body;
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

  browserHarnessBin(): string | null {
    return this.settings.browserHarness && this.browserHarness.ready ? this.browserHarness.binDir : null;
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
