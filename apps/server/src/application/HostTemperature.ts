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
  const list = (path: string): Promise<string[]> => io.readdir(path).catch(() => []);
  const [zones, devices] = await Promise.all([list('/sys/class/thermal'), list('/sys/class/hwmon')]);
  const zonePaths = zones.filter((name) => /^thermal_zone\d+$/.test(name)).map((name) => join('/sys/class/thermal', name, 'temp'));
  const hwmonPaths = await Promise.all(devices.map(async (device) => {
    const root = join('/sys/class/hwmon', device);
    return (await list(root)).filter((name) => /^temp\d+_input$/.test(name)).map((name) => join(root, name));
  }));
  const paths = [...zonePaths, ...hwmonPaths.flat()];

  const values = await Promise.all(paths.map(async (path) => {
    try { return celsius(await io.readFile(path, 'utf8')); }
    catch { return null; }
  }));
  const available = values.filter((value): value is number => value !== null);
  return available.length > 0 ? Math.max(...available) : null;
}
