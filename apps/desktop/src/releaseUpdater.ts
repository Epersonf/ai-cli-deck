import { app } from 'electron/main';
import updater from 'electron-updater';

const { autoUpdater } = updater;

/** Downloads public GitHub releases and installs them when the user next exits the app. */
export class ReleaseUpdater {
  private downloaded = false;

  constructor() {
    autoUpdater.autoDownload = true;
    autoUpdater.autoInstallOnAppQuit = false;
  }

  start(): void {
    if (!app.isPackaged || process.platform !== 'win32') return;
    autoUpdater.on('update-downloaded', (info) => {
      this.downloaded = true;
      console.info(`Desktop update ${info.version} is ready for the next exit.`);
    });
    autoUpdater.on('error', (error) => console.error('Desktop update failed:', error.message));
    void autoUpdater.checkForUpdates().catch((error: unknown) => console.error(error));
    const check = setInterval(
      () => {
        void autoUpdater.checkForUpdates().catch((error: unknown) => console.error(error));
      },
      6 * 60 * 60 * 1000,
    );
    check.unref();
  }

  installIfDownloaded(): boolean {
    if (!this.downloaded) return false;
    autoUpdater.quitAndInstall(false, true);
    return true;
  }
}
