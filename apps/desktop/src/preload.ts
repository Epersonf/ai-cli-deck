import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('deckDesktop', {
  setBusy: (busy: boolean) => ipcRenderer.send('deck:busy', busy),
  onOpenSettings: (listener: () => void) => {
    const receive = (): void => listener();
    ipcRenderer.on('deck:open-settings', receive);
    return () => ipcRenderer.removeListener('deck:open-settings', receive);
  },
});
