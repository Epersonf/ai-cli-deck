import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { cpus, freemem, totalmem } from 'node:os';
import type { PhonePort } from '../domain/ports.js';
import { hostTemperatureC } from './HostTemperature.js';

export interface ThermalSnapshot {
  temperatureC: number | null;
  thresholdC: number;
  activeChats: number;
  queuedChats: number;
  maxConcurrentChats: number;
  paused: boolean;
  reason: string | null;
  freeMemoryBytes: number;
  totalMemoryBytes: number;
  memoryUsedPercent: number;
  cpuPercent: number | null;
}

interface Waiter { resolve(release: () => void): void; reject(error: Error): void; signal?: AbortSignal; abort?: () => void }
const MEMORY_RESERVE_BYTES = 900 * 1024 * 1024;
const SOFT_MEMORY_BUDGET_PER_CHAT = 600 * 1024 * 1024;

/** Bounds simultaneous provider work and pauses new turns when host temperature, CPU, or memory is stressed. */
export class ThermalExecutionGate {
  private readonly maxConcurrentChats: number;
  private active = 0;
  private temperatureC: number | null = null;
  private thermalPaused = false;
  private thresholdC = 42;
  private waiters: Waiter[] = [];
  private timer: NodeJS.Timeout | null = null;
  private cpuSample: { total: number; idle: number; at: number } | null = null;
  private cpuPercent: number | null = null;

  constructor(
    maxConcurrentChats = 1,
    private readonly phone: PhonePort | null = null,
    private readonly settingsPath?: string,
    private readonly memory = freemem,
    private readonly readHostTemperature: () => Promise<number | null> = hostTemperatureC,
  ) {
    this.maxConcurrentChats = Number.isFinite(maxConcurrentChats) ? Math.max(1, Math.min(8, Math.floor(maxConcurrentChats))) : 1;
  }

  async restore(): Promise<void> {
    if (!this.settingsPath) return;
    try {
      const value = JSON.parse(await readFile(this.settingsPath, 'utf8')) as { thresholdC?: unknown };
      if (typeof value.thresholdC === 'number' && value.thresholdC >= 35 && value.thresholdC <= 50) this.thresholdC = value.thresholdC;
    } catch { /* First run uses the safe default. */ }
  }

  start(): void {
    if (this.timer) return;
    void this.refresh();
    this.timer = setInterval(() => void this.refresh(), 5_000);
    this.timer.unref();
  }

  async refresh(): Promise<void> {
    let temperature: number | null = null;
    try {
      const reading = await this.phone?.request('GET', '/battery') as { temperatureC?: unknown } | undefined;
      if (typeof reading?.temperatureC === 'number') temperature = reading.temperatureC;
    } catch { /* Use a host sensor if the phone bridge is absent or temporarily unavailable. */ }
    if (temperature === null) temperature = await this.readHostTemperature().catch(() => null);
    this.observeTemperature(temperature);
    this.sampleCpu();
  }

  close(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    for (const waiter of this.waiters.splice(0)) waiter.reject(new Error('Execution gate closed'));
  }

  snapshot(): ThermalSnapshot {
    const freeMemoryBytes = this.memory();
    const totalMemoryBytes = totalmem();
    const memorySlots = Math.floor(Math.max(0, freeMemoryBytes - MEMORY_RESERVE_BYTES) / SOFT_MEMORY_BUDGET_PER_CHAT);
    const memoryPaused = memorySlots === 0;
    const hot = this.thermalPaused;
    const cpuPaused = this.cpuPercent !== null && this.cpuPercent >= 95;
    const maxSlots = Math.min(this.maxConcurrentChats, memorySlots, hot || cpuPaused ? 0 : this.maxConcurrentChats);
    return {
      temperatureC: this.temperatureC,
      thresholdC: this.thresholdC,
      activeChats: this.active,
      queuedChats: this.waiters.length,
      maxConcurrentChats: maxSlots,
      paused: hot || memoryPaused || cpuPaused,
      reason: hot ? 'Device temperature reached its limit; new turns are queued.' : memoryPaused ? 'Available memory is below the per-chat budget; new turns are queued.' : cpuPaused ? 'System CPU is saturated; new turns are queued.' : null,
      freeMemoryBytes,
      totalMemoryBytes,
      memoryUsedPercent: totalMemoryBytes > 0 ? Math.max(0, Math.min(100, (1 - freeMemoryBytes / totalMemoryBytes) * 100)) : 0,
      cpuPercent: this.cpuPercent,
    };
  }

  async setThreshold(value: number): Promise<ThermalSnapshot> {
    if (!Number.isFinite(value) || value < 35 || value > 50) throw new Error('Temperature limit must be between 35 and 50 °C');
    this.thresholdC = Math.round(value * 10) / 10;
    this.updateThermalPause();
    if (this.settingsPath) {
      await mkdir(dirname(this.settingsPath), { recursive: true });
      const temporary = `${this.settingsPath}.tmp`;
      await writeFile(temporary, `${JSON.stringify({ thresholdC: this.thresholdC })}\n`, { mode: 0o600 });
      await rename(temporary, this.settingsPath);
    }
    this.drain();
    return this.snapshot();
  }

  observeTemperature(value: number | null): void {
    this.temperatureC = value !== null && Number.isFinite(value) && value > 0 && value < 100 ? value : null;
    this.updateThermalPause();
    this.drain();
  }

  private updateThermalPause(): void {
    if (this.temperatureC === null) { this.thermalPaused = false; return; }
    if (!this.thermalPaused && this.temperatureC >= this.thresholdC) this.thermalPaused = true;
    else if (this.thermalPaused && this.temperatureC <= this.thresholdC - 1) this.thermalPaused = false;
  }

  private sampleCpu(): void {
    const all = cpus();
    if (all.length === 0) return;
    const current = {
      total: all.reduce((sum, cpu) => sum + Object.values(cpu.times).reduce((a, value) => a + value, 0), 0),
      idle: all.reduce((sum, cpu) => sum + cpu.times.idle, 0),
      at: Date.now(),
    };
    const previous = this.cpuSample;
    this.cpuSample = current;
    if (!previous || current.at - previous.at < 1000) return;
    const total = current.total - previous.total;
    const idle = current.idle - previous.idle;
    if (total > 0) this.cpuPercent = Math.max(0, Math.min(100, (1 - idle / total) * 100));
  }

  async acquire(signal?: AbortSignal): Promise<() => void> {
    if (signal?.aborted) throw new Error('Execution wait cancelled');
    return new Promise((resolve, reject) => {
      const waiter: Waiter = { resolve, reject, ...(signal ? { signal } : {}) };
      if (signal) {
        waiter.abort = () => {
          this.waiters = this.waiters.filter((item) => item !== waiter);
          reject(new Error('Execution wait cancelled'));
        };
        signal.addEventListener('abort', waiter.abort, { once: true });
      }
      this.waiters.push(waiter);
      this.drain();
    });
  }

  private drain(): void {
    const state = this.snapshot();
    if (state.paused) return;
    while (this.waiters.length > 0 && this.active < state.maxConcurrentChats) {
      const waiter = this.waiters.shift();
      if (!waiter || waiter.signal?.aborted) continue;
      if (waiter.abort) waiter.signal?.removeEventListener('abort', waiter.abort);
      this.active += 1;
      let released = false;
      waiter.resolve(() => {
        if (released) return;
        released = true;
        this.active = Math.max(0, this.active - 1);
        this.drain();
      });
    }
  }
}
