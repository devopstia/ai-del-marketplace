#!/usr/bin/env bash
# Remove everything the lab created. Add --delete-cluster to delete the Minikube profile as well.
set -euo pipefail
PROFILE="${PROFILE:-k9s-lab}"
if minikube -p "$PROFILE" status >/dev/null 2>&1; then
  echo "==> Deleting namespaces shop, broken and load (PersistentVolumeClaims included)"
  minikube -p "$PROFILE" kubectl -- --context "$PROFILE" delete namespace shop broken load --ignore-not-found --wait=true
  minikube -p "$PROFILE" kubectl -- config delete-context "${PROFILE}-prod-sim" >/dev/null 2>&1 || true
fi
if [[ "${1:-}" == "--delete-cluster" ]]; then
  echo "==> Deleting Minikube profile $PROFILE"
  minikube delete -p "$PROFILE"
fi
echo "Clean."
