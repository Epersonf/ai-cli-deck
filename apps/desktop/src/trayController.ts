import { app, Menu, Tray } from 'electron/main';
import { nativeImage, type NativeImage } from 'electron/common';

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
    const status = this.busy
      ? '<circle cx="27" cy="6" r="4.5" fill="#f3bd3c" stroke="#29190b" stroke-width="1.5"/>'
      : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="6" fill="#33231a" stroke="#c89b4b" stroke-width="2"/><path d="M9 10h14M9 16h14M9 22h14" stroke="#f1dfbd" stroke-width="2.5" stroke-linecap="round"/>${status}</svg>`;
    return nativeImage.createFromDataURL(
      `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    );
  }
}
