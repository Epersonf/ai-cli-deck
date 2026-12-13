# Desktop updates

## Windows desktop

When the authenticated app opens in a wide desktop window, the server fetches `origin/main` and checks whether it is ahead of the installed `main` branch. Android builds do not check Git; update those through Google Play.

When Git has new commits, the app offers **Update and restart**, **Skip this version**, and **Later**. Later closes the dialog until the next app load. Skip stores the selected commit in the local Git ref `refs/ai-cli-deck/skipped-update`. A newer upstream commit triggers a new offer.

Update is unavailable when tracked local files changed or the checkout is not on `main`. The updater does not reset local work. To update manually, stop the server first, then run `git fetch origin`, `git pull --ff-only origin main`, `npm ci`, and `npm run build` from the server checkout before starting it again.

On confirmation, the server starts `scripts/windows/update-desktop.ps1` and exits after returning the response. The script waits for the server process to stop before it changes files. It creates a detached Git worktree, installs dependencies and builds there, then fast-forwards the installed checkout. It reinstalls dependencies in the installed checkout so workspace links point to the right path, replaces web assets only after the staged build succeeds, starts the server, and checks the local HTTP endpoint.

If staging or the health check fails, the script restores the prior commit, dependencies, and web assets, then starts the old version. Logs go to `%LOCALAPPDATA%\ai-cli-deck\update.log`. Profiles, credentials, and conversations stay in their existing state directories.

## Recovery

If the Deck does not return, inspect `%LOCALAPPDATA%\ai-cli-deck\update.log`. From the server checkout, start it with the same command and environment used before. The updater leaves the old version backup until the new server passes its health check; after success it removes that temporary backup.

The Start-menu shortcut only opens Edge. It does not start the server. Updating requires the server process to have been started from the same Git checkout that the app detects.
