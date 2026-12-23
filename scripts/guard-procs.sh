#!/bin/bash
# Runs a command and stops it before the phone has too many processes.
# Android kills an app's child processes (the deck server included) above 32; the deck itself uses ~25.
# usage: scripts/guard-procs.sh [-l LIMIT] command...   (default LIMIT 30)
limit=30
if [ "$1" = "-l" ]; then limit=$2; shift 2; fi
count() { local d=(/proc/[0-9]*); echo "${#d[@]}"; }
setsid "$@" &
pid=$!
while kill -0 "$pid" 2>/dev/null; do
  if [ "$(count)" -ge "$limit" ]; then
    kill -TERM -- "-$pid" 2>/dev/null
    echo "guard-procs: stopped '$1' at $(count) processes (limit $limit); run less in parallel" >&2
    wait "$pid" 2>/dev/null
    exit 75
  fi
  sleep 0.1
done
wait "$pid"
