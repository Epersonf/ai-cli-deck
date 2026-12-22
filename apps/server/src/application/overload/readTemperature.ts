import type { PhonePort } from '../../domain/ports.js';

/** The phone's battery temperature when there is a phone, else the host's sensor; both are asked at once. */
export async function readTemperature(phone: PhonePort | null, host: () => Promise<number | null>): Promise<number | null> {
  const [fromPhone, fromHost] = await Promise.all([
    phone ? phone.request('GET', '/battery').then((value) => (value as { temperatureC?: unknown }).temperatureC, () => undefined) : Promise.resolve(undefined),
    host().catch(() => null),
  ]);
  return typeof fromPhone === 'number' ? fromPhone : fromHost;
}
