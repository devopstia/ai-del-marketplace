#!/usr/bin/env bash
# Lessons "Search, filter and sort; namespaces and contexts" and "Make K9s yours" (read-only mode): add a second kubeconfig context, "<profile>-prod-sim".
# It points at the SAME lab cluster (nothing new to run), opens in namespace shop, and stands in for a production
# cluster: switch to it with :ctx in K9s, and protect it with the read-only example in k9s/contexts-readonly.yaml.
set -euo pipefail
PROFILE="${PROFILE:-k9s-lab}"
CTX="${PROFILE}-prod-sim"
minikube -p "$PROFILE" kubectl -- config set-context "$CTX" --cluster="$PROFILE" --user="$PROFILE" --namespace=shop >/dev/null
echo "Context $CTX added (same cluster as $PROFILE, namespace shop). In K9s: :ctx, then pick it."
echo "Remove it: kubectl config delete-context $CTX   (cleanup.sh does this too)"
