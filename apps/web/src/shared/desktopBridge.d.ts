interface DesktopBridge {
  setBusy(busy: boolean): void;
  onOpenSettings(listener: () => void): () => void;
}

interface Window {
  deckDesktop?: DesktopBridge;
}
