import type { AgentConfig, AgentSink } from '../../../domain/agent.js';
import type { ModelChoice } from '@deck/shared';
import { jsonList } from '../../antigravity/engine/antigravityMap.js';
import type { OpenCodeRpc } from './opencodeRpc.js';
import { obj, str, type Json } from '../../codex/engine/codexJson.js';

export function values(value: unknown): Json[] {
  return jsonList(value).flatMap((item) => {
    const nested = jsonList(item['options']);
    return nested.length ? values(nested) : [item];
  });
}

/** The values are taken from OpenCode's ACP config options for this project and selected model. */
export class OpenCodeConfig {
  private options: Json[] = [];
  private modes: Json[] = [];
  private currentModel = '';
  private currentMode = '';
  private applied: AgentConfig | null = null;

  constructor(private readonly sink: AgentSink) {}

  read(response: Json): void {
    if (Array.isArray(response['configOptions']))
      this.options = jsonList(response['configOptions']);
    const modeOption = this.options.find((item) => item['category'] === 'mode');
    if (modeOption) this.modes = values(modeOption['options']);
    const explicitModes = jsonList(obj(response['modes'])?.['availableModes']);
    if (explicitModes.length) this.modes = explicitModes;
    this.currentMode =
      str(modeOption?.['currentValue']) ||
      str(obj(response['modes'])?.['currentModeId']) ||
      this.currentMode;
    const model = this.options.find((item) => item['category'] === 'model');
    this.currentModel =
      str(model?.['currentValue']) ||
      str(obj(response['models'])?.['currentModelId']) ||
      this.currentModel;
    if (this.currentModel) this.sink.model(this.currentModel);
  }

  choices(): ModelChoice[] {
    const option = this.options.find((item) => item['category'] === 'model');
    return values(option?.['options']).flatMap((item) => {
      const id = str(item['value']) || str(item['id']);
      if (!id) return [];
      const label = str(item['name']) || str(item['label']) || id;
      return [
        {
          id,
          label,
          description: str(item['description']) || null,
        },
      ];
    });
  }

  private async choose(
    rpc: OpenCodeRpc,
    sessionId: string,
    category: 'model' | 'thought_level',
    desired: string,
  ): Promise<boolean> {
    const option = this.options.find((item) => {
      if (category === 'model') return item['category'] === 'model';
      const categoryName = str(item['category']);
      return ['thought_level', 'effort'].includes(categoryName) && categoryName !== 'mode';
    });
    if (!option) return false;
    const selected = values(option['options']).find((item) => {
      const value = str(item['value']) || str(item['id']);
      const label = (str(item['name']) || str(item['label']) || str(item['value'])).toLowerCase();
      const wanted = desired.toLowerCase();
      const aliases: Record<string, string[]> = {
        low: ['low', 'minimal', 'lite'],
        medium: ['medium', 'normal', 'balanced'],
        high: ['high', 'high'],
        xhigh: ['xhigh', 'extra', 'very high'],
        max: ['max', 'maximum'],
      };
      return value === desired || (aliases[wanted] ?? [wanted]).includes(label);
    });
    if (!selected) return false;
    const value = str(selected['value']) || str(selected['id']);
    this.read(
      await rpc.request('session/set_config_option', {
        sessionId,
        configId: str(option['id']) || (category === 'model' ? 'model' : 'effort'),
        value,
      }),
    );
    return true;
  }

  private targetMode(desired: AgentConfig['mode']): string | null {
    if (!this.modes.length) return null;
    const match = (pattern: RegExp): Json | undefined =>
      this.modes.find((item) =>
        pattern.test(`${str(item['id'])} ${str(item['name'])} ${str(item['label'])}`),
      );
    if (desired === 'plan') return str(match(/\bplan\b/i)?.['id']) || null;
    if (desired === 'acceptEdits') return str(match(/\b(build|edit)\b/i)?.['id']) || null;
    return (
      str(match(/\b(build|default)\b/i)?.['id']) ||
      this.currentMode ||
      str(this.modes[0]?.['id']) ||
      null
    );
  }

  async apply(rpc: OpenCodeRpc, sessionId: string, desired: AgentConfig): Promise<void> {
    const mode = this.targetMode(desired.mode);
    if (mode && mode !== this.currentMode)
      this.read(await rpc.request('session/set_mode', { sessionId, modeId: mode }));
    if (desired.model && desired.model !== this.currentModel) {
      if (!(await this.choose(rpc, sessionId, 'model', desired.model))) {
        throw new Error(`OpenCode does not offer model ${desired.model} in this project`);
      }
    }
    if (desired.effort && desired.effort !== this.applied?.effort)
      await this.choose(rpc, sessionId, 'thought_level', desired.effort);
    this.applied = desired;
  }
}
