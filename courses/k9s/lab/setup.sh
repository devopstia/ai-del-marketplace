#!/usr/bin/env bash
# DevOps Easy Learning · K9s Masterclass lab: start Minikube (if needed) and deploy every lab resource.
# Usage: ./setup.sh            (profile "k9s-lab")
#        PROFILE=my-lab ./setup.sh
# Safe to run again: it re-applies everything and puts the troubleshooting scenarios back in their broken state.
set -euo pipefail
cd "$(dirname "$0")"
PROFILE="${PROFILE:-k9s-lab}"
# Always name the lab context: never act on whatever cluster happens to be current.
K() { minikube -p "$PROFILE" kubectl -- --context "$PROFILE" "$@"; }

command -v docker >/dev/null || { echo "Docker is required: https://docs.docker.com/get-docker/" >&2; exit 1; }
command -v minikube >/dev/null || { echo "Minikube is required: https://minikube.sigs.k8s.io/docs/start/" >&2; exit 1; }

if ! minikube -p "$PROFILE" status >/dev/null 2>&1; then
  echo "==> Starting Minikube profile $PROFILE (docker driver, 2 CPUs, 4 GB)"
  minikube start -p "$PROFILE" --driver=docker --cpus=2 --memory=4096
fi
echo "==> Enabling metrics-server (CPU and memory columns in K9s)"
minikube -p "$PROFILE" addons enable metrics-server >/dev/null

echo "==> Deploying the lab resources"
K apply -f manifests/00-namespaces.yaml
K apply -f manifests/shop/ -f manifests/load/ -f manifests/broken/

echo "==> Waiting for the healthy app (shop) and the load workloads"
for d in web api orders; do K -n shop rollout status "deploy/$d" --timeout=240s; done
K -n shop rollout status statefulset/redis --timeout=240s
K -n shop rollout status daemonset/node-agent --timeout=120s
K -n shop wait --for=condition=complete job/db-migrate --timeout=120s
for d in cpu-burner mem-hog idle; do K -n load rollout status "deploy/$d" --timeout=180s; done

echo "==> Preparing the stuck rollout (broken/checkout: v1 healthy, then v2 with a tag that doesn't exist)"
K -n broken rollout status deploy/checkout --timeout=180s
K -n broken set image deploy/checkout checkout=nginx:1.99-alpine >/dev/null
K -n broken annotate deploy/checkout kubernetes.io/change-cause="v2: nginx 1.99 (typo in the version)" --overwrite >/dev/null

cat <<MSG

The lab is ready.
  shop    a healthy app: web, api, orders (2 containers), redis (StatefulSet + PVC), node-agent (DaemonSet), Job, CronJob
  broken  six problems to investigate: payment, catalog, reports, inventory, checkout, frontend (see scenarios/)
  load    cpu-burner, mem-hog and idle pods for the monitoring lesson

Start K9s:  k9s --context $PROFILE
Put the scenarios back in their broken state at any time:  ./reset-broken.sh
Remove everything:  ./cleanup.sh   (add --delete-cluster to delete the Minikube profile too)
MSG
