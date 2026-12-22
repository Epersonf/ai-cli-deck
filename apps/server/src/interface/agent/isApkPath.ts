/** True for an .apk under /sdcard or /root, with no parent-directory hops. */
export function isApkPath(path: string): boolean {
  return /^\/(?:sdcard|root)\/[^\0]{1,500}\.apk$/.test(path) && !path.includes('..');
}
