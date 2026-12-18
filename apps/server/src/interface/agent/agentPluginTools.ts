import type { LuaPlugins } from '../../application/LuaPlugins.js';

/** Agent access to Lua hooks; the runtime has no filesystem, network or process APIs. */
export function agentPluginTools(service: LuaPlugins | undefined, verifySession: () => unknown) {
  const requireService = (): LuaPlugins => {
    verifySession();
    if (!service) throw new Error('Lua plugins are unavailable');
    return service;
  };
  return {
    pluginList: () => requireService().list(),
    pluginInstall: async (id: string, source: string) => {
      await requireService().install(id, source);
      return { id, enabled: true };
    },
    pluginEnable: async (id: string) => {
      await requireService().enable(id);
      return { id, enabled: true };
    },
    pluginDisable: async (id: string) => {
      await requireService().disable(id);
      return { id, enabled: false };
    },
    pluginRemove: async (id: string) => {
      await requireService().remove(id);
      return { id, removed: true };
    },
  };
}
