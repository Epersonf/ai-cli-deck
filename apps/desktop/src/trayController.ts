import { app, Menu, Tray } from 'electron/main';
import { nativeImage, type NativeImage } from 'electron/common';
import { join } from 'node:path';

interface Actions {
  open(): void;
  openSettings(): void;
  quit(): void;
  quitLabel(): string;
}

/** Keeps the Deck available in the Windows notification area and shows active chat state. */
export class TrayController {
  private readonly tray: Tray;
  private busy = false;

  constructor(private readonly actions: Actions) {
    this.tray = new Tray(this.icon());
    this.tray.on('click', actions.open);
    this.refreshMenu();
  }

  setBusy(busy: boolean): void {
    if (busy === this.busy) return;
    this.busy = busy;
    this.tray.setImage(this.icon());
    this.refreshMenu();
  }

  destroy(): void {
    this.tray.destroy();
  }

  private refreshMenu(): void {
    const startup = app.getLoginItemSettings({ path: process.execPath, args: ['--server'] });
    this.tray.setToolTip(this.busy ? 'CLI Deck — chat em andamento' : 'CLI Deck');
    this.tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: 'Abrir CLI Deck', click: this.actions.open },
        { label: this.busy ? '● Chat em andamento' : 'Nenhum chat em andamento', enabled: false },
        { type: 'separator' },
        {
          label: 'Iniciar servidor com o Windows',
          type: 'checkbox',
          checked: startup.openAtLogin,
          click: (item) =>
            app.setLoginItemSettings({
              openAtLogin: item.checked,
              path: process.execPath,
              args: ['--server'],
            }),
        },
        { label: 'Configurações ⚙', click: this.actions.openSettings },
        { type: 'separator' },
        { label: this.actions.quitLabel(), click: this.actions.quit },
      ]),
    );
  }

  private icon(): NativeImage {
    return nativeImage.createFromPath(join(app.getAppPath(), 'assets', 'icon.ico'));
  }
}
