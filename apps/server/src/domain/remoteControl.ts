export interface RemoteControlTarget {
  id: string;
  name: string;
  directory: string;
  env: Record<string, string>;
}

export interface RemoteControlProcess {
  stop(): void;
}

export interface RemoteControlLauncher {
  /** Trusts the folder and starts `claude remote-control`; `onExit` gets the reason it ended. */
  start(target: RemoteControlTarget, onExit: (reason: string) => void): RemoteControlProcess;
}

export interface RemoteControlStore {
  load(): Promise<string[]>;
  save(ids: string[]): Promise<void>;
}
