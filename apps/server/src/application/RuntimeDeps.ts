import type { QueueStore } from './QueueStore.js';
import type { RetryPersistence } from './RetryDeps.js';
import type { AgentFeatures, ChatConfig } from '@deck/shared';
import type { AgentConfig, AgentPort, AgentSpec } from '../domain/agent.js';
import type { EventBus } from '../domain/events.js';
import type { ChatLogPort } from '../domain/ports.js';
import type { ModelSource, RunState } from './ChatSettings.js';
import type { UsageMeter } from './UsageMeter.js';
import type { LuaPlugins } from './LuaPlugins.js';
import type { ThermalExecutionGate } from './ThermalExecutionGate.js';

export interface RuntimeDeps {
  id: string;
  agent: AgentPort;
  log: ChatLogPort;
  bus: EventBus;
  meter: UsageMeter;
  retry?: RetryPersistence;
  /** Keeps the messages waiting for this chat across a restart. */
  queueStore?: QueueStore;
  /** A fresh uuid: the id of a `user` step, which Claude keeps as the message's uuid. */
  uuid(): string;
  now(): Date;
  /** Retrieves relevant global and profile notes for each user turn. */
  memoryContext?(query: string): Promise<string>;
  luaPlugins?: LuaPlugins;
  executionGate?: ThermalExecutionGate;
  spec(state: RunState): AgentSpec;
  remember(patch: { chatId?: string; config?: AgentConfig }): void;
  busy(busy: boolean): void;
  info: {
    features?: AgentFeatures;
    agent: ChatConfig['agent'];
    models: ModelSource;
    label: string;
  };
  initial: { config: AgentConfig; chatId: string | null; fork: boolean };
}
