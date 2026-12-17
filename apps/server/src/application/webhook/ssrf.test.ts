import { describe, expect, it } from 'vitest';
import { checkTarget } from './checkTarget';
import { isInternalAddress } from './isInternalAddress';

describe('isInternalAddress', () => {
  it.each([
    '127.0.0.1',
    '10.1.2.3',
    '172.16.0.1',
    '172.31.255.255',
    '192.168.1.1',
    '169.254.169.254',
    '100.100.100.200',
    '0.0.0.0',
    '::1',
    '::',
    'fe80::1',
    'fd12:3456::1',
    '::ffff:127.0.0.1',
    '::ffff:a9fe:a9fe',
    'not-an-ip',
  ])('blocks %s', (address) => expect(isInternalAddress(address)).toBe(true));

  it.each(['8.8.8.8', '172.32.0.1', '1.1.1.1', '2606:4700:4700::1111'])('allows %s', (address) =>
    expect(isInternalAddress(address)).toBe(false),
  );
});

describe('checkTarget', () => {
  const publicHost = async () => ['93.184.216.34'];

  it('accepts a public https address', async () => {
    expect((await checkTarget('https://example.com/hook', false, publicHost)).hostname).toBe(
      'example.com',
    );
  });

  it('allows only http and https', async () => {
    await expect(checkTarget('file:///etc/passwd', false, publicHost)).rejects.toThrow('http');
    await expect(checkTarget('ftp://example.com', true, publicHost)).rejects.toThrow('http');
  });

  it('blocks internal addresses and the cloud metadata service', async () => {
    await expect(checkTarget('http://127.0.0.1:9000', false, publicHost)).rejects.toThrow(
      'internal',
    );
    await expect(checkTarget('http://169.254.169.254/latest', false, publicHost)).rejects.toThrow(
      'internal',
    );
    await expect(checkTarget('http://[::1]/', false, publicHost)).rejects.toThrow('internal');
  });

  it('blocks a name that resolves to an internal address', async () => {
    const rebinding = async () => ['93.184.216.34', '10.0.0.5'];
    await expect(checkTarget('https://evil.example', false, rebinding)).rejects.toThrow('internal');
  });

  it('lets local destinations through only when the person allowed them', async () => {
    expect((await checkTarget('http://localhost:8080', true, publicHost)).port).toBe('8080');
  });

  it('refuses credentials in the address and unresolvable hosts', async () => {
    await expect(checkTarget('https://u:p@example.com', false, publicHost)).rejects.toThrow(
      'secret',
    );
    await expect(checkTarget('https://nowhere.invalid', false, async () => [])).rejects.toThrow(
      'resolved',
    );
  });
});
