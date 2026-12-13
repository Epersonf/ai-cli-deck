import { join } from 'node:path';
import { app, BrowserWindow } from 'electron/main';
import { shell } from 'electron/common';

/** Owns the Deck window; closing it hides the app while the tray keeps it alive. */
export class WindowController {
  private window: BrowserWindow | null = null;
  private quitting = false;

  open(url: string): void {
    if (this.window) {
      this.window.show();
      this.window.focus();
      return;
    }
    this.window = new BrowserWindow({
      width: 1440,
      height: 960,
      minWidth: 900,
      minHeight: 620,
      show: false,
      autoHideMenuBar: true,
      webPreferences: {
        preload: join(app.getAppPath(), 'dist', 'preload.cjs'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });
    this.window.webContents.setWindowOpenHandler(({ url: target }) => {
      if (target.startsWith('https://') || target.startsWith('http://')) void shell.openExternal(target);
      return { action: 'deny' };
    });
    this.window.once('ready-to-show', () => this.window?.show());
    this.window.on('close', (event) => {
      if (this.quitting) return;
      event.preventDefault();
      this.window?.hide();
    });
    this.window.on('closed', () => (this.window = null));
    void this.window.loadURL(url);
  }

  openSettings(): void {
    const current = this.window;
    if (!current) return;
    current.show();
    current.focus();
    const send = (): void => current.webContents.send('deck:open-settings');
    if (current.webContents.isLoading()) current.webContents.once('did-finish-load', send);
    else send();
  }

  owns(senderId: number): boolean {
    return this.window?.webContents.id === senderId;
  }

  isVisible(): boolean {
    return this.window?.isVisible() ?? false;
  }

  async sessionToken(): Promise<string | null> {
    if (!this.window) return null;
    const token: unknown = await this.window.webContents.executeJavaScript(
      "localStorage.getItem('deck-token')",
    );
    return typeof token === 'string' ? token : null;
  }

  closeForQuit(): void {
    this.quitting = true;
    this.window?.close();
  }
}
