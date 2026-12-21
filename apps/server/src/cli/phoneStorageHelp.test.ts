import { describe, expect, it } from 'vitest';
import { formatPhoneStorageAccess } from './phoneStorageHelp.js';

describe('formatPhoneStorageAccess', () => {
  it('shows only the path granted by Android settings', () => {
    expect(formatPhoneStorageAccess({ mode: 'shared', path: '/root/phone' })).toBe(
      'Phone files: shared folder at /root/phone',
    );
    expect(formatPhoneStorageAccess({ mode: 'all', path: '/sdcard' })).toBe(
      'Phone files: all storage at /sdcard',
    );
    expect(formatPhoneStorageAccess({ mode: 'off', path: null })).toBe(
      'Phone files: off (enable Files in Android settings)',
    );
  });
});
