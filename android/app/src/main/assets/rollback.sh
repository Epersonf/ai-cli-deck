#!/bin/bash
# Restores the previous deck source after a new release failed to start. Usage: rollback.sh
set -e
[ -d /opt/deck.prev ] || { echo "[rollback] no previous version kept"; exit 1; }
[ -d /opt/deck/node_modules ] && [ ! -d /opt/deck.prev/node_modules ] && mv /opt/deck/node_modules /opt/deck.prev/node_modules
rm -rf /opt/deck.failed && mv /opt/deck /opt/deck.failed
mv /opt/deck.prev /opt/deck
rm -rf /opt/deck.failed
echo "[rollback] previous deck source restored"
