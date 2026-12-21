/** Turns the Android file-sharing choice into one clear CLI help line. */
export function formatPhoneStorageAccess(access: {
  mode: 'off' | 'shared' | 'all';
  path: string | null;
}): string {
  if (access.mode === 'off') return 'Phone files: off (enable Files in Android settings)';
  const scope = access.mode === 'shared' ? 'shared folder' : 'all storage';
  return `Phone files: ${scope} at ${access.path ?? '(path unavailable)'}`;
}
