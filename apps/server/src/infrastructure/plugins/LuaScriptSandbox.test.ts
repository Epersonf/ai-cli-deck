import { describe, expect, it } from 'vitest';
import { LuaScriptSandbox } from './LuaScriptSandbox.js';

describe('LuaScriptSandbox', () => {
  it('runs lifecycle and text hooks without exposing filesystem or process APIs', () => {
    const sandbox = new LuaScriptSandbox();
    const source = 'function onPrompt(text) return string.upper(text) end';
    expect(sandbox.run(source, 'onPrompt', 'hello')).toBe('HELLO');
    expect(() => sandbox.run('function onEnable() return os.execute("id") end', 'onEnable')).toThrow();
    expect(() => sandbox.run('function onEnable() return string.rep("x", 1000000000) end', 'onEnable')).toThrow();
  });

  it('stops scripts that exceed the instruction budget', () => {
    const source = 'function onEnable() while true do end end';
    expect(() => new LuaScriptSandbox().run(source, 'onEnable')).toThrow(/instruction limit/i);
  });
});
