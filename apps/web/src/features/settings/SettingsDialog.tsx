import { useState } from 'react';
import { PEER_ID } from '../../shared/api/base';
import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { LanguageSection } from './LanguageSection';
import { SaverSection } from './SaverSection';
import { ToolsDialog } from '../tools/ToolsDialog';
import type { ToolGroup } from '../tools/toolEntry';
import { McpDialog } from './McpDialog';
import { PasswordDialog } from './PasswordDialog';
import { TemplatesDialog } from './TemplatesDialog';
import { useMemory } from '../memory/memoryStore';
import { useSubscriptions } from '../subscriptions/subscriptionsStore';
import { DevicesDialog } from '../devices/DevicesDialog';
import { IntegrationsDialog } from './IntegrationsDialog';
import { ResourcesDialog } from './ResourcesDialog';
import { useRoutines } from '../routines/routinesStore';

export function SettingsDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [devicesOpen, setDevicesOpen] = useState(false);
  const [group, setGroup] = useState<ToolGroup | null>(null);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [integrationsOpen, setIntegrationsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  if (integrationsOpen) return <IntegrationsDialog onClose={() => setIntegrationsOpen(false)} />;
  if (resourcesOpen) return <ResourcesDialog onClose={() => setResourcesOpen(false)} />;
  if (mcpOpen) return <McpDialog onClose={() => setMcpOpen(false)} />;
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
          <h3>{t('integrations.title')}</h3>
          <p className="hint">{t('integrations.hint')}</p>
          <button type="button" onClick={() => setIntegrationsOpen(true)}>
            {t('integrations.open')}
          </button>
          <button type="button" onClick={() => (onClose(), useSubscriptions.getState().show())}>
            {t('subscriptions.title')}
          </button>
          <button type="button" onClick={() => (onClose(), useRoutines.getState().show())}>
            {t('routines.title')}
          </button>
        </div>
        <div className="setting">
          <h3>{t('ov.title')}</h3>
          <p className="hint">{t('ov.settingsHint')}</p>
          <button type="button" onClick={() => setResourcesOpen(true)}>{t('ov.open')}</button>
        </div>
        <div className="setting">
          <h3>{t('mcp.title')}</h3>
          <p className="hint">{t('mcp.settingsHint')}</p>
          <button type="button" onClick={() => setMcpOpen(true)}>
            {t('mcp.open')}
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
