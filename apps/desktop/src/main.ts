import { app, dialog, ipcMain } from 'electron/main';
import { ActivityMonitor } from './activityMonitor.js';
import { ReleaseUpdater } from './releaseUpdater.js';
import { ServerHost } from './serverHost.js';
import { TrayController } from './trayController.js';
import { WindowController } from './windowController.js';

/** Starts headless with --server, or opens a tray-resident window and reuses the same server. */
export class DesktopApplication {
  private readonly server = new ServerHost();
  private readonly updater = new ReleaseUpdater(
    () => void this.installUpdate(),
    () => this.window?.isVisible() ?? false,
  );
  private readonly serverOnly = process.argv.includes('--server');
  private window: WindowController | null = null;
  private tray: TrayController | null = null;
  private activity: ActivityMonitor | null = null;
  private quitting = false;
  private canQuit = false;

  start(): void {
    app.setName('CLI Deck');
    app.setAppUserModelId('com.eperson.aicli.deck');
    if (!app.requestSingleInstanceLock()) {
      app.quit();
      return;
    }
    app.on('second-instance', (_event, args) => {
      if (!args.includes('--server'))
        void this.show().then(() => this.updater.promptIfAvailable());
    });
    app.on('window-all-closed', () => undefined);
    app.on('before-quit', (event) => {
      if (this.canQuit) return;
      event.preventDefault();
      void this.quit();
    });
    ipcMain.on('deck:busy', (event, busy: unknown) => {
      if (this.window?.owns(event.sender.id) && typeof busy === 'boolean')
        this.tray?.setBusy(busy);
    });
    void app.whenReady().then(() => this.initialize());
  }

  private async initialize(): Promise<void> {
    try {
      await this.server.start();
      this.updater.start();
      if (!this.serverOnly) {
        await this.show();
        this.updater.promptIfAvailable();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      if (!this.serverOnly) dialog.showErrorBox('CLI Deck não iniciou', message);
      this.canQuit = true;
      app.quit();
    }
  }

  private async show(): Promise<void> {
    const url = await this.server.start();
    this.window ??= new WindowController();
    this.window.open(url);
    this.tray ??= new TrayController({
      open: () => void this.show(),
      openSettings: () => void this.show().then(() => this.window?.openSettings()),
      quit: () => void this.quit(),
      quitLabel: () =>
        this.server.ownsServer ? 'Sair e parar servidor' : 'Fechar CLI Deck (servidor continua)',
    });
    this.activity ??= new ActivityMonitor(url, this.window, (busy) => this.tray?.setBusy(busy));
    this.activity.start();
  }

  private async installUpdate(): Promise<void> {
    if (this.quitting) return;
    this.quitting = true;
    this.activity?.stop();
    this.window?.closeForQuit();
    this.tray?.destroy();
    await this.server.stop();
    this.canQuit = true;
    this.updater.installDownloaded();
  }

  private async quit(): Promise<void> {
    if (this.quitting) return;
    this.quitting = true;
    this.activity?.stop();
    this.window?.closeForQuit();
    this.tray?.destroy();
    await this.server.stop();
    this.canQuit = true;
    app.quit();
  }
}

new DesktopApplication().start();
