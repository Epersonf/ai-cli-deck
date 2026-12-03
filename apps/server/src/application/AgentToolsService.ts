import { mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { AgentToolsSettings, AgentToolsStatus } from '@deck/shared';
import { JsonAgentToolsStore } from '../infrastructure/store/JsonAgentToolsStore.js';

export interface AgentToolsDeps {
  stateDir: string;
  graphifySource: string;
  cavemanSkill: string;
  run(command: string, args: string[], env: Record<string, string>, cwd?: string): Promise<string>;
  platform?: NodeJS.Platform;
}

/** Installs optional prompt skills into every chat through the shared agent briefing. */
export class AgentToolsService {
  private settings: AgentToolsSettings = { caveman: false, graphify: false };
  private cavemanInstructions = '';
  private message: string | null = null;
  private readonly store: JsonAgentToolsStore;
  private readonly graphifyHome: string;

  constructor(private readonly deps: AgentToolsDeps) {
    this.store = new JsonAgentToolsStore(join(deps.stateDir, 'agent-tools.json'));
    this.graphifyHome = join(deps.stateDir, 'agent-tools', 'graphify');
  }

  async restore(): Promise<void> {
    this.settings = await this.store.load();
    if (this.settings.caveman) await this.loadCaveman();
    if (this.settings.graphify) {
      try { await this.installGraphify(); }
      catch (error) { this.message = error instanceof Error ? error.message : String(error); }
    }
  }

  status(): AgentToolsStatus {
    return { ...this.settings, graphifyReady: this.graphifyReady, message: this.message };
  }

  async update(settings: AgentToolsSettings): Promise<AgentToolsStatus> {
    if (settings.caveman) await this.loadCaveman();
    if (settings.graphify) await this.installGraphify();
    await this.store.save(settings);
    this.settings = settings;
    this.message = null;
    return this.status();
  }

  briefing(): string {
    const sections = [this.settings.caveman ? this.cavemanInstructions : '', this.settings.graphify && this.graphifyReady ? this.graphifyInstructions() : ''];
    return sections.filter(Boolean).join('\n\n');
  }

  graphifyBin(): string | null {
    return this.settings.graphify && this.graphifyReady ? this.binDir : null;
  }

  private get binDir(): string {
    return join(this.graphifyHome, (this.deps.platform ?? process.platform) === 'win32' ? 'Scripts' : 'bin');
  }

  private get python(): string {
    const windows = (this.deps.platform ?? process.platform) === 'win32';
    return join(this.binDir, windows ? 'python.exe' : 'python');
  }

  private get graphifyReady(): boolean {
    return this.executableExists;
  }

  private get executableExists(): boolean {
    try {
      return existsSync(join(this.binDir, (this.deps.platform ?? process.platform) === 'win32' ? 'graphify.exe' : 'graphify'));
    } catch { return false; }
  }

  private async loadCaveman(): Promise<void> {
    const source = await readFile(this.deps.cavemanSkill, 'utf8');
    this.cavemanInstructions = source.replace(/^---\r?\n[\s\S]*?---\r?\n/, '').trim();
  }

  private async installGraphify(): Promise<void> {
    if (this.graphifyReady) return;
    const windows = (this.deps.platform ?? process.platform) === 'win32';
    const systemPython = windows ? 'python' : 'python3';
    await mkdir(join(this.deps.stateDir, 'agent-tools'), { recursive: true });
    const environment = Object.fromEntries(
      Object.entries(process.env).filter((entry): entry is [string, string] => entry[1] !== undefined),
    );
    await this.deps.run(systemPython, ['-m', 'venv', this.graphifyHome], environment);
    await this.deps.run(this.python, ['-m', 'pip', 'install', '--disable-pip-version-check', '--no-input', this.deps.graphifySource], environment);
  }

  private graphifyInstructions(): string {
    return [
      'Graphify is enabled through its local CLI in PATH.',
      'For a project with graphify-out/graph.json, use `graphify query "<question>"`, `graphify path "A" "B"`, or `graphify explain "Name"` before broad searches.',
      'Build a graph with `graphify . --no-viz` only when the task benefits from relationships across a large or unfamiliar codebase; indexing may consume time and model tokens for documents.',
    ].join('\n');
  }
}
