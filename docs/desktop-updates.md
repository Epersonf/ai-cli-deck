# Desktop updates

## Windows desktop

The packaged Windows app checks GitHub Releases when it starts and offers to download an update.
Choose **Skip this version** to remember the current release as skipped, or **Later** to ask again
on the next launch. Select **Update** to download and install the release. Build a local installer
with `npm run desktop:dist:win`; it writes the NSIS installer under `release/`.

The legacy Edge launcher still uses the Git based update flow described by its server prompt. The
packaged desktop app disables that flow to avoid changing its installation directory in place.
Android builds do not check Git; update those through Google Play.

The packaged updater installs only published GitHub releases. Publishing a release is separate
from pushing source commits. The legacy Git updater still refuses dirty checkouts and never resets
local work.

## Recovery

If the packaged app does not open, launch it again from the Start menu. Its server runs as a child
process and the tray menu can stop it cleanly. The legacy Edge shortcut only opens Edge and does
not start the server.
