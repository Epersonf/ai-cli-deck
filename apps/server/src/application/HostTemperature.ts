import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

interface SensorFs {
  readdir(path: string): Promise<string[]>;
  readFile(path: string, encoding: 'utf8'): Promise<string>;
}

const fs: SensorFs = { readdir, readFile };

function celsius(raw: string): number | null {
  const value = Number(raw.trim());
  if (!Number.isFinite(value)) return null;
  const degrees = Math.abs(value) > 1000 ? value / 1000 : Math.abs(value) > 125 ? value / 10 : value;
  return degrees >= -20 && degrees <= 125 ? degrees : null;
}

/** Reads standard Linux thermal and hwmon sensors; unsupported hosts simply report no temperature. */
export async function hostTemperatureC(io: SensorFs = fs): Promise<number | null> {
  const paths: string[] = [];
  try {
    for (const name of await io.readdir('/sys/class/thermal')) {
      if (/^thermal_zone\d+$/.test(name)) paths.push(join('/sys/class/thermal', name, 'temp'));
    }
  } catch { /* Linux thermal class may be unavailable in a container or proot. */ }
  try {
    for (const device of await io.readdir('/sys/class/hwmon')) {
      const root = join('/sys/class/hwmon', device);
      try {
        for (const name of await io.readdir(root)) if (/^temp\d+_input$/.test(name)) paths.push(join(root, name));
      } catch { /* One sensor may be unreadable; inspect the others. */ }
    }
  } catch { /* hwmon is optional. */ }

  const values = await Promise.all(paths.map(async (path) => {
    try { return celsius(await io.readFile(path, 'utf8')); }
    catch { return null; }
  }));
  const available = values.filter((value): value is number => value !== null);
  return available.length > 0 ? Math.max(...available) : null;
}
