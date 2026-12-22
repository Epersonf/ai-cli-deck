# Deck Server (Android APK)

A self-contained Android app that runs the deck server on the phone, without Termux.
The server itself is unchanged: `npm run start` on Termux, Linux, macOS or Windows keeps working.

## How it works

- **Foreground service** (`DeckService`) with wake + Wi-Fi lock, a notification (Stop button) and
  auto-start on boot. It restarts Node with backoff if it exits. It is not tied to any chat session.
- The Deck's config, including its peer identity and paired-device list, lives in Android app storage
  outside the Ubuntu rootfs. Existing config is migrated there before a rootfs repair, so repairing
  the Linux environment does not make this phone appear as a new peer.
- **proot** (the Termux build, fetched from the Termux repo by `scripts/prepare.sh`) ships as `lib*.so`
  so it lands in `nativeLibraryDir`, where an app may exec from.
- On first run the app downloads **Ubuntu base 24.04 (arm64)**, extracts it into app storage and runs
  `assets/bootstrap.sh` inside proot: apt packages (git, build tools), Node 22, the deck source
  bundled in the APK (including the source-built RTK Linux ARM64 executable), `npm install`, and
  the `epoll_shim` that fixes the libuv/proot abort.
- `assets/run.sh` starts the server; the UI is at `http://127.0.0.1:7842` in any browser on the phone.
- The Deck server always binds to loopback on Android. Remote access uses the optional private tsnet HTTPS link.
- The optional AI-client link starts a bundled tsnet node only when enabled. It stores node state in app-private
  configuration, listens over MagicDNS HTTPS, and proxies to Deck's loopback server. Its proxy blocks `/mcp` and
  `/agent`; all other remote API calls use the existing Deck token.

## Build

Needs JDK 17, the Android SDK, Gradle 8.10, Go 1.27.5 and Rust (no Gradle wrapper is checked in):

```bash
npm ci
git submodule update --init -- dependencies/rtk
android/scripts/build-apk.sh
```

The APK build compiles tsnet for Linux ARM64 with Go and bundles it as an optional private-network helper.
Set `GO_BIN` if `go` is not on `PATH`. It also compiles RTK from the submodule using Rust. On an x64 Linux build host, install the
Rust `aarch64-unknown-linux-gnu` target and `aarch64-linux-gnu-gcc`; on an ARM64 Linux host those
are not needed. RTK setup details are in [`docs/token-saving.md`](../docs/token-saving.md).

The update identity is versioned in `signing/deck.keystore` (alias `androiddebugkey`, store/key
password `android`), intentionally committed at the owner's request. Keep this exact key across
machines and releases. Certificate SHA-256:
`aaf81956135b6b459e13370732a0769a27af4c40315497d77d66afb26988b3ec`.
Gradle refuses a missing or different certificate, ignores machine signing environment variables,
and never falls back to a local debug key. The build script verifies the final APK signature too.
This guarantees a stable signing identity, not byte-identical APKs or immunity to build failures.

Set `ANDROID_HOME` (or `ANDROID_SDK_ROOT`) to the Android SDK. Optional `GRADLE_BIN` and
`APKSIGNER_BIN` select tool executables. Output: `app/build/outputs/apk/release/app-release.apk`.
An installation signed with another key requires a one-time migration; uninstalling deletes app data.

## In-app Android updates

The app checks the latest stable GitHub release and looks for
`ai-cli-deck-android-update.properties` plus the named signed APK. The manifest contains package name,
version code/name, APK file name and SHA-256. Downloads go to private cache, and the app checks size and
SHA-256 before it hands the APK to Android's package installer. Create a draft GitHub release, then run
`android/scripts/upload-update-release.sh vMAJOR.MINOR.PATCH`; it builds, signs and attaches both files.
Publish the release only after the script succeeds, so the latest-release API never points at missing assets.

Install uses the same package name and committed signing key. Android updates the app in place, which keeps
private app files, settings, chats, Tailscale identity and its enabled marker. `MY_PACKAGE_REPLACED` starts the
foreground server again when auto-start is enabled; the Activity is reopened when Android permits it.

Android does not allow a normal sideloaded app to install itself silently. On first use, allow “Install unknown
apps” for CLI Deck. Each update then needs one tap to start and Android's confirmation tap. Download progress
appears in the app and notification. Root or a device-owner install permission would be needed to remove Android's
confirmation.

## Notes

- `targetSdk` is 28 on purpose (as in Termux) so exec from app storage keeps working. Sideload only.
- Android may still kill background apps: use "Exempt from battery optimization" in the app and, on
  Android 12+, enable *Developer options → Disable child process restrictions*.
- arm64 only.

## Phone access (off by default)

Settings > Phone access lets the AI agents in the deck use the phone itself. Turning it on shows a warning in plain
words and asks twice; then it makes sure the permissions the features need are granted (today: notifications).
Nothing is reachable while it is off, and turning it off takes effect on the next request.

How it works: the app opens a small HTTP server on loopback with a random token and hands the address and token
only to the deck server (inside proot). The deck server exposes it to agents as `clideck phone battery|device|notify`
and as one MCP tool, `phone`, which exists only when access is on. Every request is written to the log, and
notifications are limited to 6 a minute. Today: battery (percent, charging, temperature), device info and
notifications, plus two opt-in capabilities with their own switch, warning and permission:

- **Wi-Fi** (`clideck phone wifi status|scan|on|off|connect "<ssid>" [--password P]`): status and scans only need the
  location permission (Android hides Wi-Fi names without it). Connecting, switching or turning Wi-Fi on/off always
  shows a notification with Allow / Deny; no answer in 30 s counts as Deny. The app targets Android 9 on purpose so the
  older Wi-Fi calls keep working on newer versions, but some makers still block them: failures are reported, and I
  could not verify every phone.
- **Files**: "Shared folder only" binds the phone's `CLI Deck` folder at `/root/phone` inside the Ubuntu (agents see
  only that); "All phone storage" binds the whole internal storage at `/sdcard`. Applies after Stop > Start.
  The phone's storage has no symlinks or permissions, so use it to exchange files, not to keep git repositories.
  Newer Android also needs "Allow access to all files" for the app; the settings screen opens that page when needed.

Background tasks (the drawer) and "notify me when it's done" are described in the main README.

## Capabilities (phase 4)

Every capability is its own checkbox under Settings > Phone access, grouped by risk, off by default, each with its own
warning and permission request (and, where noted, a tap on Allow for every single use). The master switch alone grants
nothing. Agents see exactly what is enabled with `clideck phone help` (or the MCP tool `phone` with action `help`),
and the briefing tells them the phone exists, so they do not insist they cannot reach it.

| Risk | Capability | Notes |
| --- | --- | --- |
| Low | Clipboard | Reading only works while CLI Deck is on screen (Android rule). |
| Low | Vibrate, Flashlight, Volume, Speak aloud | |
| Low | Brightness | Needs "Modify system settings" (a special page). |
| Low | Share to the deck | "Send to CLI Deck" in the share sheet; items land in /root/inbox. |
| Medium | Wi-Fi | Changes need a tap. The network name needs location permission and Location switched on. |
| Medium | Location | Last known fix, or a fresh one. |
| Medium | Camera, Microphone | Each use needs a tap; files go to /root/inbox. Android only lets the app on screen use them, so open CLI Deck first. |
| Medium | Bluetooth | Switching needs a tap. |
| High | Contacts, SMS, Calls, Calendar | Every use needs a tap. Anything read goes to the AI provider. SMS can only be sent and calls only placed: reading messages or the call log is left out on purpose, because Google Play Protect blocks sideloaded apps that ask for those permissions. |

Not possible without system privileges: toggling mobile data. Generic form: `clideck phone <capability> [action] --option value`,
for example `clideck phone sms send --to +5511999999999 --text hello`.
