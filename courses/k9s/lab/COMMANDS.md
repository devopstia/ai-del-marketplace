# K9s Masterclass: every command and key, in lesson order

K9s **v0.51.0**, lab profile/context **`k9s-lab`**. In K9s, `:` opens command mode, `Enter` runs it, `Esc` goes back,
`?` shows every key of the current view. Keys are shown as `shift-s`, `ctrl-d`, etc. "Expect" is what you should see.

## Install K9s and start the lab

| Command / key | What it does | Expect |
|---|---|---|
| `curl -LO https://github.com/derailed/k9s/releases/download/v0.51.0/k9s_Linux_amd64.tar.gz` | Downloads K9s v0.51.0 for Linux / WSL2 (use `k9s_Linux_arm64.tar.gz` on ARM) | The archive in the current folder |
| `curl -LO https://github.com/derailed/k9s/releases/download/v0.51.0/checksums.sha256` | Downloads the published checksums | `checksums.sha256` |
| `sha256sum -c --ignore-missing checksums.sha256` | Proves the archive is exactly what the K9s project published | `k9s_Linux_amd64.tar.gz: OK` (anything else: download again) |
| `tar -xzf k9s_Linux_amd64.tar.gz k9s` | Extracts the `k9s` program | A `k9s` file |
| `mkdir -p ~/.local/bin && install -m 0755 k9s ~/.local/bin/k9s` | Installs it for your user (make sure `~/.local/bin` is on your PATH) | No output |
| macOS: `brew install derailed/k9s/k9s` · Windows: use WSL2 and the Linux steps above | Other systems | |
| `k9s version` | Shows the installed version | `Version: v0.51.0` (troubleshooting: `command not found` → add `~/.local/bin` to PATH and open a new terminal) |
| `unzip k9s-lab.zip && cd k9s-lab` | Opens the lab package | `setup.sh`, `reset-broken.sh`, `second-context.sh`, `cleanup.sh`, `manifests/`, `scenarios/`, `k9s/` |
| `./setup.sh` | Starts the Minikube profile `k9s-lab` if needed, turns on metrics, deploys the lab, waits | Ends without errors (2–4 min the first time, about 1 min later) |
| `k9s --context k9s-lab` | Opens K9s on the lab cluster, never on another one | Header shows `Context: k9s-lab` |
| `0` | All namespaces | Namespaces `shop`, `broken`, `load` and `kube-system` |
| `:q` then `Enter` | Quits K9s | Back in your shell |

## The K9s screen: command mode, help, status colours and essential keys

| Key | What it does | Expect |
|---|---|---|
| `?` | Help: every key of this view | Grouped key list; `Esc` closes it |
| `:deploy` `Enter` | Opens Deployments | Title `deployments(shop)` |
| `Enter` on a row / `Esc` | Goes inside (e.g. a Deployment's pods) / back up | The crumbs at the bottom grow / shrink |
| `ctrl-a` | Every command and alias K9s accepts; `/secret` searches it | Aliases list |
| `ctrl-z` | Faults only (press again for everything) | Only red/orange rows in `broken` |
| `ctrl-e` | Hides / shows the header | More room for the table |

## Jump to any resource in a few keys

| Command / key | What it opens | Expect |
|---|---|---|
| `:deploy` (`:dp` is an alias) | Deployments | `web`, `api`, `orders` in `shop` |
| `shift-j` on a pod | Jump to its owner | The ReplicaSet that created it |
| `:sts` · `:ds` | StatefulSets · DaemonSets | `redis` · `node-agent` |
| `:jobs` · `:cj` | Jobs · CronJobs | `db-migrate` · `sales-report` (every 2 min) |
| `:svc` then `Enter` | Services, then the pods behind one | The Service's pods |
| `:cm` · `:secrets` | ConfigMaps · Secrets | `shop-config`, `web-content` · `shop-db-credentials` (fake values) |
| `:pvc` · `:pv` | Claims · volumes | `data-redis-0` Bound · its volume |
| `:nodes` · `:events` | Nodes · recent events | One node · newest events first |

## Search, filter and sort; namespaces and contexts

| Command / key | What it does | Expect |
|---|---|---|
| `/web` `Enter` | Filters rows by text; `Esc` clears | Only the web pods |
| `/-l app=web` | Filters by label | The same web pods |
| `/-f <text>` | Fuzzy filter | Approximate matches |
| `/!Running` | Inverse filter | Everything not Running (finished job pods) |
| `shift-s` · `shift-a` · `shift-n` | Sort by status · age · name | Problems together · newest first · A–Z |
| `shift-→` / `shift-←`, then `shift-o` | Select a column, sort by it | e.g. sorted by RESTARTS |
| `ctrl-w` | Wide view (pod IP, node) | Extra columns |
| `:pods broken` · `0` | One namespace · all namespaces | `pods(broken)` · NAMESPACE column |
| `./second-context.sh` (in the lab folder, K9s closed) | Adds a second context to the same cluster | `Context k9s-lab-prod-sim added…` |
| `:ctx`, select, `Enter` | Switches context | Header shows the new context |

## Describe, YAML, edit, scale, restart and delete, safely

Before any key that changes something, read the **context and namespace** in the header.

| Key | What it does | Expect |
|---|---|---|
| `d` | Describe (reading) | Spec, conditions, events |
| `y` | Full YAML (reading) | The object as stored |
| `u` on a ConfigMap/Secret | Used by | The pods that use it |
| `x` on a Secret | Decodes it | Plain values (fake in the lab; never on a shared screen in real life) |
| `s` on a Deployment | Scale | Dialog on the replicas field; READY follows the new count |
| `r` on a Deployment | Restart | Dialog opens on Cancel: `Tab` to OK, `Enter`; pods replaced one by one |
| `e` | Edit the live YAML in `$EDITOR` | Change applied when you save and quit |
| `ctrl-d` on a pod | Delete | Dialog opens on Cancel; the Deployment creates a new pod |

## Logs, shell and port-forward

| Command / key | What it does | Expect |
|---|---|---|
| `Enter` on a pod, then `l` on a container | Logs of that container | `orders` → `app` logs orders and some ERROR lines |
| `/ERROR` in the log view | Filters log lines | Only error lines |
| `0` · `2`–`6` in the log view | Tail · time ranges (last minute … last hour) | |
| `t` | Timestamps on/off | |
| `p` | Logs of the previous (crashed) run | The lines before the restart |
| `s` on a pod | Shell inside the container (`exit` to come back) | A shell prompt in the container |
| `:svc shop`, select `web`, `shift-f` | Port-forward; set the local port to a free one above 1024 (e.g. 8080; the video uses 8090), `Tab` to OK | Running forward |
| Browser `http://localhost:8080` | Opens the shop through the forward | "The shop is up" |
| `f` · `:pf`, then `ctrl-d` | Lists port-forwards · stops one | The port is closed |

## Troubleshoot Kubernetes with K9s

Start from `:pods broken`, `shift-s` (problems together), `ctrl-z` (faults only). Full steps: `scenarios/01…06`.

| Case | Find it | Fix in K9s | kubectl equivalent |
|---|---|---|---|
| 1 payment CrashLoopBackOff | `l` / `p`: `FATAL: DB_HOST is not set` | `:deploy broken`, `payment`, `e`, add env `DB_HOST=redis.shop.svc.cluster.local` | `kubectl -n broken set env deploy/payment DB_HOST=redis.shop.svc.cluster.local` |
| 2 catalog ImagePullBackOff | `d`: image `nginx:1.27-alpinee` not found | `catalog`, `i` (Set Image) → `nginx:1.27-alpine` | `kubectl -n broken set image deploy/catalog catalog=nginx:1.27-alpine` |
| 3 reports Pending | `d`: `Insufficient cpu` | `reports`, `e`, requests `cpu: 100m`, limits `cpu: 200m` | `kubectl -n broken set resources deploy/reports --requests=cpu=100m --limits=cpu=200m` |
| 4 inventory 0/1 ready | `l`: 404 on `GET /healthz` | `inventory`, `e`, readiness path `/healthz` → `/` | see `scenarios/04` |
| 5 checkout stuck rollout | `d`: `ProgressDeadlineExceeded` | `ctrl-l` on the old ReplicaSet is refused (`can not rollback current replica`); fix with `i` → `nginx:1.27-alpine` | `kubectl -n broken rollout undo deploy/checkout` |
| 6 frontend no endpoints | `Enter` on the Service lists no pods | `:svc broken`, `frontend`, `e`, selector `app: frontend` | `kubectl -n broken patch svc frontend -p '{"spec":{"selector":{"app":"frontend"}}}'` |

Expect after each fix: the new pod Running 1/1 (case 6: `Enter` on the Service lists two pods).

## CPU and memory in K9s

| Command / key | What it does | Expect |
|---|---|---|
| `:pods load` | Pods with CPU/MEM columns (filled after a few seconds) | `cpu-burner` high CPU, `mem-hog` about 150 MiB |
| `shift-→` to CPU, `shift-o` (twice for highest first) | Sorts by CPU | `cpu-burner` on top |
| `:nodes` | Node CPU and memory | One node with its percentages |
| `:pulses`, `Tab`, `Enter` | Live dashboard; jump into a chart | Charts for pods, deployments, CPU, memory |

## Make K9s yours: config, aliases, views, plugins and skins

| Command / key | What it does | Expect |
|---|---|---|
| `k9s info` | Shows where K9s reads its files | Config folder (Linux: `~/.config/k9s`) |
| Copy `k9s/*.yaml` to that folder (skin into `skins/`) | Installs the lab's examples (merge if you already have files) | |
| `:bk` · `:shopweb` | Lab aliases | `pods(broken)` · the two web pods |
| `shift-1` · `shift-2` | Lab hotkeys | Deployments · broken pods |
| `shift-e` on a pod | Lab plugin: that pod's events (needs kubectl 1.26+) | BackOff warnings for `payment`; `q` closes |
| `:ctx` → `k9s-lab-prod-sim` | Read-only context | No delete, shell or edit keys in the hints |
| `k9s --readonly` | Read-only for one session | Same protection for that session |

## A day with K9s, and the same steps in kubectl

| Command / key | What it does | Expect |
|---|---|---|
| `./reset-broken.sh` | Puts the six problems back (about a minute) | `broken` recreated; `shop` and `load` untouched |
| `k9s --context k9s-lab -n broken -c pulses` | Starts K9s on Pulses for `broken` | Red pods and deployments |
| `:pods`, `0`, `ctrl-z` | Faults in every namespace | All in `broken` |
| `:events broken`, `/Warning` | Warnings only | BackOff, failed pulls, FailedScheduling, Unhealthy |
| `l`, `p` on `payment` | Logs, previous run | `FATAL: DB_HOST is not set` |
| `kubectl --context k9s-lab get pods -A \| grep -v Running` | The same check in kubectl | The failing pods |
| `kubectl --context k9s-lab -n broken logs deploy/payment --previous` | Same cause in kubectl | The same FATAL line |

## Final challenge, cheat sheets and clean-up

| Command | What it does | Expect |
|---|---|---|
| `./reset-broken.sh` | Resets the six problems for the 15-minute challenge | Six problems back |
| `./cleanup.sh` | Deletes `shop`, `broken`, `load` and the prod-sim context | Ends with `Clean.` |
| `./cleanup.sh --delete-cluster` | Also deletes the `k9s-lab` Minikube profile (only that one) | Ends with `Clean.`; your computer as before the course |

## Troubleshooting the lab

| Problem | Fix |
|---|---|
| `k9s version` isn't v0.51.0 | Install v0.51.0: the course's keys are those of this version |
| CPU/MEM columns empty | Wait a few seconds; `./setup.sh` turns on Minikube's metrics-server |
| `:dp` says `command not found` | Your own `aliases.yaml` replaced K9s's defaults; use `:deploy` or the lab's `aliases.yaml` |
| Port-forward fails on port 80 | Use a local port above 1024 (e.g. 8080) |
| Setup times out on a second Minikube cluster (Linux/WSL2) | Stop the other cluster (`minikube stop -p <name>`) or raise `fs.inotify.max_user_instances` (README) |
| `shift-e` plugin fails | Needs kubectl 1.26 or newer for `kubectl events` |
