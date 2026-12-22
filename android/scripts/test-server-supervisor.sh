#!/bin/bash
set -eu
root=$(cd "$(dirname "$0")/../.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
events="$tmp/events.jsonl"
count="$tmp/count"
fake="$tmp/fake-server"
cat >"$fake" <<'FAKE'
#!/bin/bash
count=0
[ ! -f "$SERVER_COUNT" ] || count=$(cat "$SERVER_COUNT")
count=$((count + 1))
echo "$count" >"$SERVER_COUNT"
[ "$count" -ne 1 ] || exit 137
exit 0
FAKE
chmod +x "$fake"
SERVER_COUNT="$count" DECK_RUNTIME_EVENTS="$events" DECK_SERVER_RESTART_DELAY=0 \
  bash "$root/android/app/src/main/assets/server-supervisor.sh" "$fake" >/dev/null 2>&1 &
supervisor=$!
for _ in $(seq 1 100); do
  runs=0
  [ ! -f "$count" ] || runs=$(cat "$count")
  [ "$runs" -ge 2 ] && break
  sleep 0.05
done
kill -TERM "$supervisor" 2>/dev/null || true
wait "$supervisor" 2>/dev/null || true
[ "$runs" -ge 2 ] || { echo "server restarted only $runs times" >&2; exit 1; }
grep -q 'server exited rc=137' "$events"
grep -q '"component":"server"' "$events"
echo "server supervisor restarted after rc=137; runs=$runs"
