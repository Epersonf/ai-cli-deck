import { SessionSchema } from '@deck/shared';
import type { WindowController } from './windowController.js';

/** Polls authenticated session status so the tray marks any active chat yellow. */
export class ActivityMonitor {
  private timer: NodeJS.Timeout | null = null;
  private reading = false;

  constructor(
    private readonly baseUrl: string,
    private readonly window: WindowController,
    private readonly setBusy: (busy: boolean) => void,
  ) {}

  start(): void {
    if (this.timer) return;
    this.timer = setInterval(() => void this.refresh(), 2500);
    void this.refresh();
  }

  stop(): void {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  private async refresh(): Promise<void> {
    if (this.reading) return;
    this.reading = true;
    try {
      const token = await this.window.sessionToken();
      const headers = token ? { 'x-deck-token': token } : {};
      const response = await fetch(`${this.baseUrl}/api/sessions`, {
        headers,
        signal: AbortSignal.timeout(1800),
      });
      if (!response.ok) return;
      const sessions: unknown = await response.json();
      const parsed = SessionSchema.array().safeParse(sessions);
      if (parsed.success) this.setBusy(parsed.data.some((session) => session.status === 'working'));
    } catch {
      // Keep the last activity indicator during temporary network or auth changes.
    } finally {
      this.reading = false;
    }
  }
}
