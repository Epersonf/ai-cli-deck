#!/bin/bash
# Keeps the local API up when the Node process exits independently of proot.
if [ "$#" -eq 0 ]; then
  echo "[supervisor] missing server command" >&2
  exit 2
fi

events=${DECK_RUNTIME_EVENTS:-/root/.config/ai-cli-deck/runtime-events.jsonl}
delay=${DECK_SERVER_RESTART_DELAY:-2}
max_delay=${DECK_SERVER_MAX_RESTART_DELAY:-60}
mkdir -p "$(dirname "$events")"

while true; do
  started=$SECONDS
  "$@"
  result=$?
  uptime=$((SECONDS - started))
  if [ "$uptime" -ge 300 ]; then delay=${DECK_SERVER_RESTART_DELAY:-2}; fi
  echo "[supervisor] server exit=$result uptime=${uptime}s restart=${delay}s" >&2
  printf '{"at":"%s","component":"server","cause":"server exited rc=%s uptime=%ss restart=%ss"}\n' "$(date -Is)" "$result" "$uptime" "$delay" >>"$events"
  [ "$(wc -c <"$events")" -le 65536 ] || { tail -n 100 "$events" >"$events.tmp" && mv "$events.tmp" "$events"; }
  sleep "$delay"
  if [ "$uptime" -lt 300 ] && [ "$delay" -lt "$max_delay" ]; then
    delay=$((delay * 2))
    [ "$delay" -gt "$max_delay" ] && delay=$max_delay
  fi
done
