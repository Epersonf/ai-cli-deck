export interface LuaPluginRecord {
  id: string;
  source: string;
  enabled: boolean;
}

/** Durable script packages and their user-controlled enabled state. */
export interface LuaPluginStorePort {
  load(): Promise<LuaPluginRecord[]>;
  add(id: string, source: string): Promise<void>;
  setEnabled(id: string, enabled: boolean): Promise<void>;
  remove(id: string): Promise<void>;
}
