#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RTK="$ROOT/dependencies/rtk"
TARGET="${RTK_BUILD_TARGET:-$(rustc -vV | sed -n 's/^host: //p')}"

command -v cargo >/dev/null || { echo "Install Rust with rustup first." >&2; exit 1; }
test -f "$RTK/Cargo.toml" || { echo "Clone rtk-ai/rtk into dependencies/rtk first." >&2; exit 1; }

case "$TARGET" in
  aarch64-unknown-linux-gnu) DEST=linux-arm64 ;;
  x86_64-unknown-linux-gnu) DEST=linux-x64 ;;
  aarch64-apple-darwin) DEST=macos-arm64 ;;
  x86_64-apple-darwin) DEST=macos-x64 ;;
  x86_64-pc-windows-gnu|x86_64-pc-windows-msvc) DEST=windows-x64 ;;
  *) echo "Unsupported RTK bundle target: $TARGET" >&2; exit 1 ;;
esac

HOST="$(rustc -vV | sed -n 's/^host: //p')"
if [ "$TARGET" != "$HOST" ]; then
  rustup target add "$TARGET"
fi

OUTPUT="$ROOT/apps/server/vendor/rtk/$DEST/rtk"
SUFFIX=""
if [[ "$TARGET" == *windows* ]]; then SUFFIX=".exe"; OUTPUT="$OUTPUT.exe"; fi
if [ "$TARGET" = aarch64-unknown-linux-gnu ] && [ "$HOST" != "$TARGET" ]; then
  LINKER="${CARGO_TARGET_AARCH64_UNKNOWN_LINUX_GNU_LINKER:-aarch64-linux-gnu-gcc}"
  command -v "$LINKER" >/dev/null || { echo "Install an aarch64-linux-gnu cross linker (for example gcc-aarch64-linux-gnu)." >&2; exit 1; }
  CARGO_TARGET_AARCH64_UNKNOWN_LINUX_GNU_LINKER="$LINKER" cargo build --release --locked --no-default-features --bin rtk --target "$TARGET" --manifest-path "$RTK/Cargo.toml"
else
  cargo build --release --locked --no-default-features --bin rtk --target "$TARGET" --manifest-path "$RTK/Cargo.toml"
fi
mkdir -p "$(dirname "$OUTPUT")"
cp "$RTK/target/$TARGET/release/rtk$SUFFIX" "$OUTPUT"
chmod 755 "$OUTPUT"
echo "Bundled RTK $TARGET at $OUTPUT"
