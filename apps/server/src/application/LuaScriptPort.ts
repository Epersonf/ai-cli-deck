/** Executes one named hook in an isolated, resource-bounded Lua state. */
export interface LuaScriptPort {
  run(source: string, hook: string, input?: string): string | null;
}
