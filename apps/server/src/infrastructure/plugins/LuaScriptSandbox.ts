import { createRequire } from 'node:module';
import type { LuaScriptPort } from '../../application/LuaScriptPort.js';

interface LuaState { readonly state: unique symbol }
type OpenLibrary = (state: LuaState) => number;
interface LuaApi {
  LUA_MASKCOUNT: number;
  LUA_OK: number;
  LUA_TSTRING: number;
  lua_close(state: LuaState): void;
  lua_getglobal(state: LuaState, name: Uint8Array): number;
  lua_getfield(state: LuaState, index: number, name: Uint8Array): number;
  lua_isfunction(state: LuaState, index: number): boolean;
  lua_pcall(state: LuaState, args: number, results: number, error: number): number;
  lua_pushnil(state: LuaState): void;
  lua_pushstring(state: LuaState, value: Uint8Array): Uint8Array | null;
  lua_setglobal(state: LuaState, name: Uint8Array): void;
  lua_setfield(state: LuaState, index: number, name: Uint8Array): void;
  lua_sethook(state: LuaState, hook: (state: LuaState) => void, mask: number, count: number): void;
  lua_settop(state: LuaState, index: number): void;
  lua_tolstring(state: LuaState, index: number): Uint8Array | null;
  lua_type(state: LuaState, index: number): number;
}
interface LuaLibraries {
  luaL_newstate(): LuaState;
  luaL_error(state: LuaState, message: Uint8Array): number;
  luaL_loadstring(state: LuaState, source: Uint8Array): number;
  luaL_requiref(state: LuaState, name: Uint8Array, open: OpenLibrary, global: number): void;
  luaopen_base: OpenLibrary;
  luaopen_math: OpenLibrary;
  luaopen_string: OpenLibrary;
  luaopen_table: OpenLibrary;
}
interface FengariApi {
  lua: LuaApi;
  lauxlib: LuaLibraries;
  lualib: LuaLibraries;
  to_jsstring(value: Uint8Array): string;
  to_luastring(value: string): Uint8Array;
}

const fengari = createRequire(import.meta.url)('fengari') as FengariApi;
const MAX_SOURCE = 64_000;
const MAX_INPUT = 16_000;
const INSTRUCTION_BUDGET = 2_000;

/** Executes one Lua hook with only deterministic standard libraries and a strict instruction cap. */
export class LuaScriptSandbox implements LuaScriptPort {
  run(source: string, hook: string, input?: string): string | null {
    if (source.length > MAX_SOURCE) throw new Error('Lua plugin exceeds the size limit');
    if (input !== undefined && input.length > MAX_INPUT) throw new Error('Lua hook input exceeds the size limit');
    const state = fengari.lauxlib.luaL_newstate();
    try {
      this.openSafeLibraries(state);
      fengari.lua.lua_sethook(
        state,
        (active) => { fengari.lauxlib.luaL_error(active, fengari.to_luastring('Lua instruction limit exceeded')); },
        fengari.lua.LUA_MASKCOUNT,
        INSTRUCTION_BUDGET,
      );
      this.call(state, fengari.lauxlib.luaL_loadstring(state, fengari.to_luastring(source)));
      this.call(state, fengari.lua.lua_pcall(state, 0, 0, 0));
      fengari.lua.lua_getglobal(state, fengari.to_luastring(hook));
      if (!fengari.lua.lua_isfunction(state, -1)) return null;
      if (input !== undefined) fengari.lua.lua_pushstring(state, fengari.to_luastring(input));
      this.call(state, fengari.lua.lua_pcall(state, input === undefined ? 0 : 1, 1, 0));
      if (fengari.lua.lua_type(state, -1) !== fengari.lua.LUA_TSTRING) return null;
      const result = fengari.lua.lua_tolstring(state, -1);
      if (result === null) return null;
      const text = fengari.to_jsstring(result);
      if (text.length > MAX_SOURCE) throw new Error('Lua hook output exceeds the size limit');
      return text;
    } finally {
      fengari.lua.lua_close(state);
    }
  }

  private openSafeLibraries(state: LuaState): void {
    const { lauxlib, lualib, lua, to_luastring } = fengari;
    for (const [name, open] of [
      ['_G', lualib.luaopen_base],
      ['table', lualib.luaopen_table],
      ['string', lualib.luaopen_string],
      ['math', lualib.luaopen_math],
    ] as Array<[string, OpenLibrary]>) {
      lauxlib.luaL_requiref(state, to_luastring(name), open, 1);
      lua.lua_settop(state, -2);
    }
    for (const name of ['dofile', 'loadfile', 'load', 'require', 'collectgarbage', 'print']) {
      lua.lua_pushnil(state);
      lua.lua_setglobal(state, to_luastring(name));
    }
    lua.lua_getglobal(state, to_luastring('string'));
    for (const name of ['rep', 'format']) {
      lua.lua_pushnil(state);
      lua.lua_setfield(state, -2, to_luastring(name));
    }
    lua.lua_settop(state, -2);
  }

  private call(state: LuaState, status: number): void {
    if (status === fengari.lua.LUA_OK) return;
    const error = fengari.lua.lua_tolstring(state, -1);
    throw new Error(error ? fengari.to_jsstring(error) : 'Lua plugin failed');
  }
}
