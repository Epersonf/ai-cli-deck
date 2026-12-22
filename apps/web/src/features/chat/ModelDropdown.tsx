import type { ChatConfig } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { Dropdown } from '../../shared/ui/Dropdown';
import type { DropOption } from '../../shared/ui/DropList';
import { sendChat } from './connection';

/** The model of this chat: what is answering now on the plate, the agent's list in the popover. */
export function ModelDropdown({ sessionId, config }: { sessionId: string; config: ChatConfig }) {
  const t = useT();
  const labelOf = (id: string): string => config.modelChoices.find((c) => c.id === id)?.label ?? id;
  const inUse = config.effectiveModel ?? config.model;
  const tag = t('chat.model.isDefault');

  const activeModel = config.model ?? config.effectiveModel;
  const options: DropOption[] = [
    ...(activeModel !== null && !config.modelChoices.some((c) => c.id === activeModel)
      ? [{ id: activeModel, label: activeModel, tag: t('chat.model.current') }]
      : []),
    ...config.modelChoices.map((c) => ({
      id: c.id,
      label: c.label,
      description: c.description,
      ...(c.id === activeModel
        ? { tag: t('chat.model.current') }
        : c.id === config.defaultModel
          ? { tag }
          : {}),
    })),
  ];
  const choose = (id: string): void => { sendChat(sessionId, { type: 'config', model: id }); };

  if (options.length <= 1) {
    return (
      <div className="plate plate-static">
        <span className="plate-text">
          <small>{t('chat.model')}</small>
          <span>{inUse === null ? t('chat.modelUnknown') : labelOf(inUse)}</span>
        </span>
      </div>
    );
  }

  return (
    <Dropdown
      caption={t('chat.model')}
      value={activeModel ?? ''}
      valueText={inUse === null ? t('chat.modelUnknown') : labelOf(inUse)}
      options={options}
      onChange={choose}
      footer={() => (
        <div className="drop-footer">
          <form
            className="drop-other"
            onSubmit={(event) => {
              event.preventDefault();
              const input = new FormData(event.currentTarget).get('model');
              if (typeof input === 'string' && input.trim()) choose(input.trim());
            }}
          >
            <input
              name="model"
              placeholder={t('chat.model.other')}
              aria-label={t('chat.model.other')}
              spellCheck={false}
              autoCapitalize="off"
            />
            <button type="submit" className="ghost">
              {t('chat.model.use')}
            </button>
          </form>
        </div>
      )}
    />
  );
}
