import { useState } from 'react';
import { PEER_ID } from '../../shared/api/base';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { LanguageSection } from './LanguageSection';
import { SaverSection } from './SaverSection';
import { ToolsDialog } from '../tools/ToolsDialog';
import type { ToolGroup } from '../tools/toolEntry';
import { McpDialog } from './McpDialog';
import { WebhookDialog } from './WebhookDialog';
import { PasswordDialog } from './PasswordDialog';
import { TemplatesDialog } from './TemplatesDialog';
import { useMemory } from '../memory/memoryStore';
import { DevicesDialog } from '../devices/DevicesDialog';

export function SettingsDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [devicesOpen, setDevicesOpen] = useState(false);
  const [group, setGroup] = useState<ToolGroup | null>(null);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [webhookOpen, setWebhookOpen] = useState(false);
  if (mcpOpen) return <McpDialog onClose={() => setMcpOpen(false)} />;
  if (webhookOpen) return <WebhookDialog onClose={() => setWebhookOpen(false)} />;
  if (group) return <ToolsDialog group={group} onClose={() => setGroup(null)} />;
  if (passwordOpen) return <PasswordDialog onClose={() => setPasswordOpen(false)} />;
  if (templatesOpen) return <TemplatesDialog onClose={() => setTemplatesOpen(false)} />;
  if (devicesOpen) return <DevicesDialog onClose={() => setDevicesOpen(false)} />;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('settings.title')} onClose={onClose} />
        {(['tools', 'skills'] as const).map((name) => (
          <div className="setting" key={name}>
            <h3>{t(`${name}.title`)}</h3>
            <p className="hint">{t(`${name}.settingsHint`)}</p>
            <button type="button" className="primary" onClick={() => setGroup(name)}>
              {t(`${name}.open`)}
            </button>
          </div>
        ))}
        <div className="setting">
          <h3>{t('mcp.title')}</h3>
          <p className="hint">{t('mcp.settingsHint')}</p>
          <button type="button" onClick={() => setMcpOpen(true)}>
            {t('mcp.open')}
          </button>
        </div>
        <div className="setting">
          <h3>{t('webhook.title')}</h3>
          <p className="hint">{t('webhook.settingsHint')}</p>
          <button type="button" onClick={() => setWebhookOpen(true)}>
            {t('webhook.open')}
          </button>
        </div>
        <div className="setting memory-entry">
          <h3>{t('memory.title')}</h3>
          <p className="hint">{t('memory.settingsHint')}</p>
          <button
            type="button"
            className="primary"
            onClick={() => (onClose(), useMemory.getState().show(null, true))}
          >
            {t('memory.open')}
          </button>
        </div>
        <LanguageSection />
        <SaverSection />
        <div className="setting">
          <h3>{t('shortcuts.title')}</h3>
          <p className="hint">{t('shortcuts.body')}</p>
        </div>
        {!PEER_ID && (
          <div className="setting">
            <h3>{t('devices.title')}</h3>
            <p className="hint">{t('devices.hint')}</p>
            <button type="button" onClick={() => setDevicesOpen(true)}>
              {t('devices.open')}
            </button>
          </div>
        )}
        <div className="setting">
          <h3>{t('templates.title')}</h3>
          <p className="hint">{t('templates.settingsHint')}</p>
          <button type="button" onClick={() => setTemplatesOpen(true)}>
            {t('templates.open')}
          </button>
        </div>
        <div className="setting">
          <h3>{t('password.title')}</h3>
          <button type="button" onClick={() => setPasswordOpen(true)}>
            {t('password.open')}
          </button>
        </div>
        <button type="button" onClick={onClose}>
          {t('common.close')}
        </button>
      </div>
    </div>
  );
}
