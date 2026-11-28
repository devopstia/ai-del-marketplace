#!/usr/bin/env bash
# Put the six troubleshooting scenarios back in their broken state (after you fixed them).
set -euo pipefail
cd "$(dirname "$0")"
PROFILE="${PROFILE:-k9s-lab}"
echo "==> Recreating namespace broken"
minikube -p "$PROFILE" kubectl -- --context "$PROFILE" delete namespace broken --ignore-not-found --wait=true
exec ./setup.sh
