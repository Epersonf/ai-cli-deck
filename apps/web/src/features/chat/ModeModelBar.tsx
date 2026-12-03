import {
  AGENT_EFFORTS,
  AGENT_MODES,
  AutoCompactSchema,
  EffortSchema,
  PermissionModeSchema,
  type ChatConfig,
} from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { Dropdown } from '../../shared/ui/Dropdown';
import { WarnIcon } from '../../shared/ui/GlyphIcons';
import { sendChat } from './connection';
import { autoCompactId, autoCompactOptions } from './autoCompactOptions';
import { ModelDropdown } from './ModelDropdown';
import { RISKY } from './risky';
import { useBarOpen } from './useBarOpen';
import { VoiceToggles } from './VoiceToggles';
import { useConfirm } from '../confirm/confirmStore';

/** Mode, model and effort of this chat, in one tidy row; a change applies from the next message. Can be folded. */
export function ModeModelBar({ sessionId, config }: { sessionId: string; config: ChatConfig }) {
  const t = useT();
  const ask = useConfirm((state) => state.ask);
  const [open] = useBarOpen();

  if (!open) return null;
  const modes = (config.features?.modes ?? AGENT_MODES[config.agent] ?? ['default' as const]).map(
    (m) => ({
      id: m,
      label: t(`chat.mode.${m}`),
      description: t(`chat.modeHint.${m}`),
    }),
  );
  const efforts = (config.features?.efforts ?? AGENT_EFFORTS[config.agent] ?? []).map((e) => ({
    id: e,
    label: t(`chat.effort.${e}`),
  }));
  const compactOptions = autoCompactOptions(
    config,
    t('chat.autoCompact.provider'),
    t('chat.autoCompact.off'),
  );
  const selectedCompact = compactOptions.find((o) => o.id === autoCompactId(config.autoCompact));
  return (
    <div className="mode-bar">
      {modes.length > 1 ? (
        <Dropdown
          caption={t('chat.mode')}
          value={config.mode}
          options={modes}
          onChange={(id) => {
            const next = PermissionModeSchema.safeParse(id);
            if (!next.success) return;
            if (next.data === 'bypassPermissions') {
              ask({
                title: t('chat.mode.activateAll'),
                message: t('chat.modeHint.bypassPermissions'),
                confirmLabel: t('chat.mode.activateAllConfirm'),
                cancelLabel: t('chat.mode.activateAllCancel'),
                onConfirm: () => sendChat(sessionId, { type: 'config', mode: next.data }),
              });
              return;
            }
            sendChat(sessionId, { type: 'config', mode: next.data });
          }}
        />
      ) : (
        <div className="plate plate-static">
          <span className="plate-text">
            <small>{t('chat.mode')}</small>
            <span>{modes[0]?.label ?? t(`chat.mode.${config.mode}`)}</span>
          </span>
        </div>
      )}
      <ModelDropdown sessionId={sessionId} config={config} />
      {efforts.length > 1 ? (
        <Dropdown
          caption={t('chat.effort')}
          value={config.effort ?? efforts[0]?.id ?? ''}
          options={efforts}
          onChange={(id) => {
            const next = EffortSchema.safeParse(id);
            if (next.success) sendChat(sessionId, { type: 'config', effort: next.data });
          }}
        />
      ) : (
        <div className="plate plate-static">
          <span className="plate-text">
            <small>{t('chat.effort')}</small>
            <span>{efforts[0]?.label ?? t('chat.effortDefault')}</span>
          </span>
        </div>
      )}
      {compactOptions.length > 1 ? (
        <Dropdown
          caption={t('chat.autoCompact')}
          value={autoCompactId(config.autoCompact)}
          options={compactOptions}
          onChange={(id) => {
            const next = AutoCompactSchema.safeParse(id === 'off' ? id : Number(id));
            sendChat(sessionId, { type: 'config', autoCompact: next.success ? next.data : null });
          }}
        />
      ) : (
        <div className="plate plate-static">
          <span className="plate-text">
            <small>{t('chat.autoCompact')}</small>
            <span>{selectedCompact?.label ?? compactOptions[0]?.label}</span>
          </span>
        </div>
      )}
      <div className="bar-tools">
        <VoiceToggles />
      </div>
      {RISKY.includes(config.mode) && (
        <p className="risk-strip" role="note">
          <WarnIcon size={14} /> {t(`chat.modeHint.${config.mode}`)}
        </p>
      )}
    </div>
  );
}
