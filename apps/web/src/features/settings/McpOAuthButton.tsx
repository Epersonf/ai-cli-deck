import { useEffect, useState } from 'react';
import type { McpServerView } from '@deck/shared';
import { useT } from '../../shared/i18n/store';
import { McpOAuthBrowser } from './McpOAuthBrowser';

interface Props {
  profile: string;
  name: string;
  label: string;
  authState: McpServerView['authState'];
  onState(state: McpServerView['authState']): void;
  onError(error: unknown): void;
}

export function McpOAuthButton({ profile, name, label, authState, onState, onError }: Props) {
  const t = useT();
  const [prompt, setPrompt] = useState<{ url: string; code?: string } | null>(null);

  useEffect(() => {
    if (authState !== 'pending') setPrompt(null);
  }, [authState]);

  const login = (): void => {
    const browser = new McpOAuthBrowser();
    const popup = browser.open();
    browser.login(profile, name, popup).then((result) => {
      onState(result.status);
      setPrompt(result.status === 'pending'
        ? { url: result.authorizationUrl, ...(result.userCode ? { code: result.userCode } : {}) }
        : null);
    }).catch(onError);
  };

  return (
    <span className="mcp-oauth-action">
      <button type="button" onClick={login}>{label}</button>
      {prompt && (
        <span>
          <a href={prompt.url} target="_blank" rel="noreferrer">{t('mcp.openLogin')}</a>
          {prompt.code && <small>{t('mcp.userCode')}: {prompt.code}</small>}
        </span>
      )}
    </span>
  );
}
