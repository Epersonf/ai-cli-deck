import { execFileSync } from 'node:child_process';
import { app, dialog } from 'electron/main';
import updater from 'electron-updater';

const { autoUpdater } = updater;

const REGISTRY_KEY = 'HKCU\\Software\\Eperson\\CLI Deck';

/** Updates the installed desktop package from GitHub Releases with skip and later choices. */
export class ReleaseUpdater {
  private available: string | null = null;
  private dismissed: string | null = null;
  private prompting = false;

  constructor(
    private readonly install: () => void,
    private readonly canPrompt: () => boolean,
  ) {}

  start(): void {
    if (!app.isPackaged || process.platform !== 'win32') return;
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = false;
    autoUpdater.on('update-available', (info) => {
      this.available = info.version;
      if (this.canPrompt()) void this.prompt();
    });
    autoUpdater.on('update-downloaded', this.install);
    autoUpdater.on('error', (error) => console.error('Desktop update failed:', error.message));
    void autoUpdater.checkForUpdates().catch((error: unknown) => console.error(error));
  }

  promptIfAvailable(): void {
    void this.prompt();
  }

  installDownloaded(): void {
    autoUpdater.quitAndInstall(false, true);
  }

  private async prompt(): Promise<void> {
    const version = this.available;
    if (
      !version ||
      this.prompting ||
      this.dismissed === version ||
      this.skippedVersion() === version
    )
      return;
    this.prompting = true;
    try {
      const result = await dialog.showMessageBox({
        type: 'info',
        title: 'Atualização do CLI Deck',
        message: `A versão ${version} está disponível. Atualizar agora?`,
        buttons: ['Atualizar', 'Pular esta versão', 'Depois'],
        defaultId: 0,
        cancelId: 2,
      });
      if (result.response === 0)
        void autoUpdater.downloadUpdate().catch((error: unknown) => console.error(error));
      if (result.response === 1) this.saveSkippedVersion(version);
      if (result.response === 2) this.dismissed = version;
    } finally {
      this.prompting = false;
    }
  }

  private skippedVersion(): string | null {
    try {
      const output = execFileSync('reg.exe', ['query', REGISTRY_KEY, '/v', 'SkippedVersion'], {
        encoding: 'utf8',
        windowsHide: true,
      });
      return /SkippedVersion\s+REG_SZ\s+(.+)/.exec(output)?.[1]?.trim() ?? null;
    } catch {
      return null;
    }
  }

  private saveSkippedVersion(version: string): void {
    execFileSync(
      'reg.exe',
      ['add', REGISTRY_KEY, '/v', 'SkippedVersion', '/t', 'REG_SZ', '/d', version, '/f'],
      { stdio: 'ignore', windowsHide: true },
    );
    this.available = null;
  }
}
