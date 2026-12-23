import { cpus } from 'node:os';

/** What the host feels right now: temperature (with its pause/resume hysteresis) and CPU use. */
export class HostLoad {
  temperatureC: number | null = null;
  hot = false;
  cpuPercent: number | null = null;
  private sample: { total: number; idle: number; at: number } | null = null;

  observeTemperature(value: number | null, limitC: number | null): void {
    this.temperatureC = value !== null && Number.isFinite(value) && value > 0 && value < 100 ? value : null;
    this.recheck(limitC);
  }

  /** Pauses at the limit and resumes one degree below it. */
  recheck(limitC: number | null): void {
    if (this.temperatureC === null || limitC === null) { this.hot = false; return; }
    if (!this.hot && this.temperatureC >= limitC) this.hot = true;
    else if (this.hot && this.temperatureC <= limitC - 1) this.hot = false;
  }

  sampleCpu(): void {
    const all = cpus();
    if (all.length === 0) return;
    const current = {
      total: all.reduce((sum, cpu) => sum + Object.values(cpu.times).reduce((a, value) => a + value, 0), 0),
      idle: all.reduce((sum, cpu) => sum + cpu.times.idle, 0),
      at: Date.now(),
    };
    const previous = this.sample;
    this.sample = current;
    if (!previous || current.at - previous.at < 1000) return;
    const total = current.total - previous.total;
    const idle = current.idle - previous.idle;
    if (total > 0) this.cpuPercent = Math.max(0, Math.min(100, (1 - idle / total) * 100));
  }
}
