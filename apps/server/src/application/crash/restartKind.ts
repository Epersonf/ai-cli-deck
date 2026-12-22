/**
 * Tells an installation or update apart from a crash. Both leave a heartbeat that never ended cleanly, but an
 * update changes the installed release marker, or Android reports the app process ended for a package update.
 * Returns null when nothing says it was an update, so the restart stays a crash.
 */
export function restartKind(
  previousRelease: string | null | undefined,
  currentRelease: string | null,
  androidCause: string | null,
): { kind: 'update'; cause: string } | null {
  if (previousRelease && currentRelease && previousRelease !== currentRelease) {
    return { kind: 'update', cause: `Deck was updated (release ${previousRelease} to ${currentRelease}): the restart came from the installation, not from a crash.` };
  }
  if (androidCause && /reason=PACKAGE_UPDATED\b/.test(androidCause)) {
    return { kind: 'update', cause: `Deck was updated: ${androidCause}` };
  }
  return null;
}
