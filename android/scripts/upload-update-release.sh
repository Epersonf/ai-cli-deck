#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
TAG="${1:-}"
if [[ ! "$TAG" =~ ^v([0-9]+)\.([0-9]+)\.([0-9]+)$ ]]; then
  echo "Usage: $0 vMAJOR.MINOR.PATCH" >&2
  exit 2
fi
version="${TAG#v}"
IFS=. read -r major minor patch <<< "$version"
version_code=$((major * 1000000 + minor * 10000 + patch))
apk_name="ai-cli-deck-android-${version}.apk"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

DECK_VERSION_CODE="$version_code" DECK_VERSION_NAME="$version" \
  bash "$ROOT/android/scripts/build-apk.sh"
cp "$ROOT/android/app/build/outputs/apk/release/app-release.apk" "$work/$apk_name"
digest="$(sha256sum "$work/$apk_name" | cut -d ' ' -f 1)"
cat > "$work/ai-cli-deck-android-update.properties" <<EOF
package=dev.epersonf.deck
versionCode=$version_code
versionName=$version
apk=$apk_name
sha256=$digest
EOF
gh release upload "$TAG" "$work/$apk_name" "$work/ai-cli-deck-android-update.properties" --clobber
