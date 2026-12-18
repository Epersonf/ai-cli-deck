import { invalid, notFound } from '../domain/errors.js';
import type { LuaScriptPort } from './LuaScriptPort.js';
import type { LuaPluginStorePort } from './LuaPluginStorePort.js';

interface PluginInfo { id: string; enabled: boolean }
const PLUGIN_ID = /^[a-z][a-z0-9_-]{0,39}$/;
const MAX_PLUGINS = 64;
const MAX_SOURCE = 64_000;

/** Persists agent-created Lua hooks and runs their lifecycle in a restricted interpreter. */
export class LuaPlugins {
  private readonly scripts = new Map<string, string>();
  private readonly active = new Set<string>();

  constructor(private readonly store: LuaPluginStorePort, private readonly sandbox: LuaScriptPort) {}

  async load(): Promise<void> {
    for (const plugin of await this.store.load()) {
      if (this.scripts.size >= MAX_PLUGINS) break;
      const { id, source } = plugin;
      if (!PLUGIN_ID.test(id)) continue;
      this.scripts.set(id, source);
      if (plugin.enabled) {
        try {
          await this.activate(id, source);
        } catch {
          await this.store.setEnabled(id, false);
        }
      }
    }
  }

  async install(id: string, source: string): Promise<void> {
    this.assertId(id);
    if (source.trim() === '') throw invalid('Lua plugin source is empty');
    if (source.length > MAX_SOURCE) throw invalid('Lua plugin source exceeds 64 KB');
    if (this.scripts.size >= MAX_PLUGINS) throw invalid('Deck supports at most 64 Lua plugins');
    if (this.scripts.has(id)) throw invalid(`Plugin ${id} already exists`);
    this.sandbox.run(source, 'onEnable');
    await this.store.add(id, source);
    this.scripts.set(id, source);
    this.active.add(id);
  }

  async enable(id: string): Promise<void> {
    const source = this.require(id);
    if (this.active.has(id)) return;
    this.sandbox.run(source, 'onEnable');
    await this.store.setEnabled(id, true);
    this.active.add(id);
  }

  async disable(id: string): Promise<void> {
    const source = this.require(id);
    if (!this.active.has(id)) return;
    try { this.sandbox.run(source, 'onDisable'); } catch { /* disabling must remain available */ }
    await this.store.setEnabled(id, false);
    this.active.delete(id);
  }

  async remove(id: string): Promise<void> {
    const source = this.require(id);
    if (this.active.has(id)) {
      try { this.sandbox.run(source, 'onDisable'); } catch { /* removal must remain available */ }
    }
    await this.store.remove(id);
    this.active.delete(id);
    this.scripts.delete(id);
  }

  list(): PluginInfo[] {
    return [...this.scripts.keys()].map((id) => ({ id, enabled: this.active.has(id) }));
  }

  prompt(text: string): string { return this.transform('onPrompt', text); }
  response(text: string): string { return this.transform('onResponse', text); }

  async close(): Promise<void> {
    for (const id of [...this.active].reverse()) {
      const source = this.scripts.get(id);
      if (source) {
        try { this.sandbox.run(source, 'onDisable'); } catch { /* close every remaining plugin */ }
      }
    }
    this.active.clear();
  }

  private transform(hook: 'onPrompt' | 'onResponse', text: string): string {
    let result = text;
    for (const id of this.active) {
      const source = this.scripts.get(id);
      if (!source) continue;
      result = this.sandbox.run(source, hook, result) ?? result;
    }
    return result;
  }

  private async activate(id: string, source: string): Promise<void> {
    this.sandbox.run(source, 'onEnable');
    this.active.add(id);
  }

  private require(id: string): string {
    const source = this.scripts.get(id);
    if (!source) throw notFound(`Lua plugin ${id}`);
    return source;
  }

  private assertId(id: string): void {
    if (!PLUGIN_ID.test(id)) throw invalid('Invalid Lua plugin id');
  }

}
