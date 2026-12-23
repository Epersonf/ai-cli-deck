const SHARED = /^\/storage\/(?:emulated\/0|self\/primary)\//;

/** An .apk path under /sdcard or /root, with phone-style /storage/emulated/0 paths mapped to /sdcard; null when not allowed. */
export function apkPath(path: string): string | null {
  const mapped = path.replace(SHARED, '/sdcard/');
  return isApkPath(mapped) ? mapped : null;
}

import { isApkPath } from './isApkPath.js';
