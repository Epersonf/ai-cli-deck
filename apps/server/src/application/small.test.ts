import { describe, expect, it } from 'vitest';
import { PortAllocator } from './PortAllocator.js';
import { filterEntries } from './filterEntries.js';

describe('PortAllocator', () => {
  it('keeps creation fast by continuing after its last free port', async () => {
    const checks: number[] = [];
    const ports = new PortAllocator({ min: 4100, max: 4102 }, (port) => {
      checks.push(port);
      return Promise.resolve(port !== 4100);
    });
    expect(await ports.allocate()).toBe(4101);
    expect(await ports.allocate()).toBe(4102);
    expect(checks).toEqual([4100, 4101, 4102]);
  });

  it('reserves ports while checking them so simultaneous chats stay distinct', async () => {
    const ports = new PortAllocator({ min: 4200, max: 4202 }, async () => {
      await Promise.resolve();
      return true;
    });
    expect(await Promise.all([ports.allocate(), ports.allocate(), ports.allocate()])).toEqual([4200, 4201, 4202]);
  });

  it('skips busy ports and exhausts the range until a short lease expires', async () => {
    const busy = new Set([4100]);
    let now = 100;
    const ports = new PortAllocator(
      { min: 4100, max: 4102 },
      (p) => Promise.resolve(!busy.has(p)),
      () => now,
      20,
    );
    expect(await ports.allocate()).toBe(4101);
    expect(await ports.allocate()).toBe(4102);
    await expect(ports.allocate()).rejects.toThrow('No free server port');
    now += 20;
    expect(await ports.allocate()).toBe(4101);
  });

  it('does not return a lease that expires while checking the port', async () => {
    let now = 0;
    let finishCheck: ((free: boolean) => void) | undefined;
    let checks = 0;
    const ports = new PortAllocator(
      { min: 4200, max: 4201 },
      () => {
        checks += 1;
        return checks === 1
          ? new Promise<boolean>((resolve) => { finishCheck = resolve; })
          : Promise.resolve(true);
      },
      () => now,
      10,
    );
    const pending = ports.allocate();
    now = 10;
    if (!finishCheck) throw new Error('Port availability check did not start');
    finishCheck(true);

    expect(await pending).toBe(4201);
  });
});

describe('filterEntries', () => {
  const entries = [
    { name: 'b.ts', path: 'b.ts', kind: 'file' as const },
    { name: '.git', path: '.git', kind: 'dir' as const },
    { name: 'node_modules', path: 'node_modules', kind: 'dir' as const },
    { name: 'src', path: 'src', kind: 'dir' as const },
    { name: 'a.ts', path: 'a.ts', kind: 'file' as const },
    { name: '.env', path: '.env', kind: 'file' as const },
  ];

  it('hides dotfiles and sorts dirs first', () => {
    expect(filterEntries(entries, false).map((e) => e.name)).toEqual([
      'node_modules',
      'src',
      'a.ts',
      'b.ts',
    ]);
  });

  it('shows everything when asked', () => {
    expect(filterEntries(entries, true)).toHaveLength(6);
  });
});
