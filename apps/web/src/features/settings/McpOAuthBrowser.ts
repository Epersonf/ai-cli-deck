import { mcpApi } from '../../shared/api/mcpApi';

export class McpOAuthBrowser {
  open(): Window | null {
    return window.open('about:blank', '_blank');
  }

  async login(profile: string, name: string, popup: Window | null) {
    try {
      const result = await mcpApi.login(profile, name);
      if (result.status === 'pending' && popup) {
        popup.location.href = result.authorizationUrl;
        popup.opener = null;
      } else if (result.status !== 'pending') {
        popup?.close();
      }
      return result;
    } catch (error) {
      popup?.close();
      throw error;
    }
  }
}
