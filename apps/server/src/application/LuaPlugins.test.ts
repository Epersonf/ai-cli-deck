import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { LuaScriptSandbox } from '../infrastructure/plugins/LuaScriptSandbox.js';
import { FileLuaPluginStore } from '../infrastructure/plugins/FileLuaPluginStore.js';
import { LuaPlugins } from './LuaPlugins.js';

const folders: string[] = [];
afterEach(async () => Promise.all(folders.splice(0).map((folder) => rm(folder, { recursive: true, force: true }))));

describe('LuaPlugins', () => {
  it('installs, enables, disables, runs hooks, and removes agent-created plugins', async () => {
    const folder = await mkdtemp(join(tmpdir(), 'deck-lua-plugins-'));
    folders.push(folder);
    const plugins = new LuaPlugins(new FileLuaPluginStore(folder), new LuaScriptSandbox());
    await plugins.load();
    await plugins.install('upper', 'function onEnable() end\nfunction onPrompt(text) return string.upper(text) end\nfunction onResponse(text) return string.lower(text) end');
    expect(await plugins.prompt('hello')).toBe('HELLO');
    expect(plugins.list()).toEqual([{ id: 'upper', enabled: true }]);
    await plugins.disable('upper');
    expect(await plugins.prompt('hello')).toBe('hello');
    const restarted = new LuaPlugins(new FileLuaPluginStore(folder), new LuaScriptSandbox());
    await restarted.load();
    expect(restarted.list()).toEqual([{ id: 'upper', enabled: false }]);
    await restarted.enable('upper');
    expect(await restarted.response('DONE')).toBe('done');
    await restarted.remove('upper');
    expect(restarted.list()).toEqual([]);
    await restarted.close();
  });

  it('refuses unsafe plugin ids and scripts that fail on enable', async () => {
    const folder = await mkdtemp(join(tmpdir(), 'deck-lua-reject-'));
    folders.push(folder);
    const plugins = new LuaPlugins(new FileLuaPluginStore(folder), new LuaScriptSandbox());
    await expect(plugins.install('../outside', '')).rejects.toThrow(/id/i);
    await expect(plugins.install('broken', 'function onEnable() error("bad") end')).rejects.toThrow();
  });

  it('can disable a plugin even when its shutdown hook fails', async () => {
    const folder = await mkdtemp(join(tmpdir(), 'deck-lua-disable-'));
    folders.push(folder);
    const plugins = new LuaPlugins(new FileLuaPluginStore(folder), new LuaScriptSandbox());
    await plugins.install('broken-stop', 'function onDisable() error("bad stop") end');
    await expect(plugins.disable('broken-stop')).resolves.toBeUndefined();
    expect(plugins.list()).toEqual([{ id: 'broken-stop', enabled: false }]);
  });
});
