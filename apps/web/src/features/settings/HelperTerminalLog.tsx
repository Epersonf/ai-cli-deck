import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';

/** The Tailscale helper command and the terminal lines it printed, errors included. */
export function HelperTerminalLog() {
  const t = useT();
  const [text, setText] = useState('');
  useEffect(() => {
    api.aiClientLog()
      .then(({ command, lines }) => setText([`$ ${command}`, ...lines].join('\n')))
      .catch((reason: unknown) => setText(reason instanceof Error ? reason.message : t('integrations.aiClient.statusError')));
  }, [t]);
  return (
    <>
      <h3>{t('ai.terminalTitle')}</h3>
      <pre className="hint" data-testid="helper-terminal">{text}</pre>
    </>
  );
}
