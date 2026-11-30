# K9s Masterclass lab

> **Before you start:** every lesson needs the lab running. It is set up, step by step, in the lesson "Install K9s and start the lab" (`28-k9s/01-k9s-01-install-and-lab`).
> Every command and K9s key used in the videos, in lesson order, with the expected result: **COMMANDS.md**.

DevOps Easy Learning · K9s Masterclass: Master Kubernetes Navigation and Troubleshooting

This package gives you a ready-made cluster to practise K9s on. One script starts Minikube and deploys everything the
lessons use: a healthy app, six broken workloads to troubleshoot, and a few pods that use CPU and memory. You don't
write any Kubernetes YAML; you spend your time in K9s.

You already know Kubernetes (pods, deployments, services, kubectl). This lab doesn't teach it; it gives K9s something
real to show.

## What you need

| Tool | Version used in the course | Install |
|---|---|---|
| Docker | 27 or newer (Docker Desktop on macOS/Windows) | https://docs.docker.com/get-docker/ |
| Minikube | v1.39 (any recent version works) | https://minikube.sigs.k8s.io/docs/start/ |
| K9s | **v0.51.0** | https://k9scli.io/topics/install/ (e.g. `brew install derailed/k9s/k9s`, `winget install k9s`, or the release binary from https://github.com/derailed/k9s/releases/tag/v0.51.0) |
| kubectl | 1.26 or newer (for the context check, the kubectl comparisons and the example plugins) | https://kubernetes.io/docs/tasks/tools/ |

About 4 GB of free memory and 2 CPU cores. No cloud account, nothing costs money.
**Windows:** run everything inside WSL2 (Ubuntu) with Docker Desktop's WSL integration turned on.

## Start the lab

```bash
./setup.sh                    # uses the Minikube profile "k9s-lab"
k9s --context k9s-lab
```

The first run downloads the images and takes 2–4 minutes; later runs take about a minute. `setup.sh` always works on
the lab's own context, never on whatever cluster your kubectl currently points at. Use another profile name with
`PROFILE=my-lab ./setup.sh` (then `k9s --context my-lab`).

## What's in the cluster

| Namespace | What | Lessons |
|---|---|---|
| `shop` | A healthy app: `web` (nginx, 2 replicas, Service), `api` (2 replicas, Service), `orders` (one pod with two containers: `app` and `log-shipper`; the app logs an ERROR every few lines), `redis` (StatefulSet with a PersistentVolumeClaim), `node-agent` (DaemonSet), `db-migrate` (Job), `sales-report` (CronJob, every 2 minutes), the ConfigMaps `shop-config` and `web-content`, the Secret `shop-db-credentials` (fake lab values) | most lessons |
| `broken` | Six problems: `payment` CrashLoopBackOff, `catalog` ImagePullBackOff, `reports` Pending, `inventory` failing readiness probe, `checkout` stuck rollout, `frontend` Service with no endpoints | Troubleshoot with K9s, A day with K9s, the final challenge |
| `load` | `cpu-burner` (uses its CPU limit), `mem-hog` (holds about 150 MiB), three `idle` pods | CPU and memory in K9s |

Port-forward the web app in the lesson "Logs, shell, port-forward" (`:svc shop`, select `web`, `shift-f`). The dialog proposes the container port
(80) as the local port; ports below 1024 need root on Linux and macOS, so change the local port to e.g. **8080**, OK,
and open http://localhost:8080: you should see "The shop is up".

## The troubleshooting scenarios

One file per problem in `scenarios/`: the symptom, what to look at in K9s, the fix, and how to check it worked.
Try each one yourself before reading the fix.

| | Scenario | Symptom |
|---|---|---|
| 1 | `scenarios/01-crashloop-payment.md` | CrashLoopBackOff |
| 2 | `scenarios/02-imagepull-catalog.md` | ImagePullBackOff |
| 3 | `scenarios/03-pending-reports.md` | Pending |
| 4 | `scenarios/04-failing-probe-inventory.md` | Running but 0/1 ready |
| 5 | `scenarios/05-stuck-rollout-checkout.md` | Rollout never finishes |
| 6 | `scenarios/06-no-endpoints-frontend.md` | Service reaches nothing |

Fixed them all and want to practise again? `./reset-broken.sh` puts the six problems back.

## A second context (lessons "Search, filter, sort; namespaces, contexts" and "Make K9s yours")

```bash
./second-context.sh           # adds the context "k9s-lab-prod-sim"
```

It points at the same lab cluster (nothing new to run) and opens in namespace `shop`. Treat it as "production":
switch to it in K9s with `:ctx`, and make it read-only with `k9s/contexts-readonly.yaml`.

## K9s configuration examples (lesson "Make K9s yours")

Run `k9s info` to see where your K9s reads its files. The usual folders:

| | Linux | macOS | Windows |
|---|---|---|---|
| Config, aliases, hotkeys, views, plugins, skins | `~/.config/k9s/` | `~/Library/Application Support/k9s/` | `%LOCALAPPDATA%\k9s\` |
| Per-context settings | `~/.local/share/k9s/clusters/<cluster>/<context>/config.yaml` | as `k9s info` shows | as `k9s info` shows |

The files in `k9s/` (all checked against K9s v0.51.0):

| File | Copy to | What it shows |
|---|---|---|
| `config.yaml` | `config.yaml` | refresh rate, read-only switch, log settings, CPU/memory thresholds, the skin |
| `aliases.yaml` | `aliases.yaml` | K9s's eight default aliases (`:dp`, `:sec`, `:jo`, `:cr`, `:crb`, `:ro`, `:rb`, `:np`; your file replaces the default one, so they are kept) plus `:dep`, `:cfg`, `:ev`, `:bk` (pods in `broken`), `:shopweb` (pods with `app=web`) |
| `hotkeys.yaml` | `hotkeys.yaml` | `shift-0` pods, `shift-1` deployments, `shift-2` the broken namespace, `shift-3` events |
| `views.yaml` | `views.yaml` | your own pod columns (restarts first), a CPU-sorted view for namespace `load`, an IMAGE column on deployments |
| `plugins.yaml` | `plugins.yaml` | `shift-e` events of a pod, `shift-w` watch a rollout, `shift-d` debug a container (asks first, off in read-only) |
| `skins/del-lab.yaml` | `skins/del-lab.yaml` | the DevOps Easy Learning colours |
| `contexts-readonly.yaml` | the per-context `config.yaml` of `k9s-lab-prod-sim` | read-only for one context only |

Already have K9s files? Merge by hand instead of overwriting yours. K9s reloads most of them while it runs.

## Clean up

```bash
./cleanup.sh                  # deletes the namespaces shop, broken, load and the prod-sim context
./cleanup.sh --delete-cluster # also deletes the Minikube profile
```

## Good to know

- The scripts use `minikube kubectl`, which downloads a kubectl matching the cluster the first time (a few seconds,
  once); your own kubectl is not needed for them.
- Running a second Minikube cluster at the same time on Linux/WSL2 can exhaust the inotify limit: system pods such as
  kube-proxy crash with `too many open files`, Services and volumes stop working (setup waits on `redis`). Stop the
  other cluster (`minikube stop -p <name>`), or raise the limit:
  `sudo sysctl fs.inotify.max_user_instances=512`.
- Every command here (`setup.sh`, `reset-broken.sh`, `cleanup.sh`) targets the lab context by name. It will not touch
  another cluster even if your kubectl currently points at one.
- The Secret holds fake values on purpose. Never put real credentials in a lab.
- Image tags are pinned (`nginx:1.27-alpine`, `busybox:1.36`, `redis:7.4-alpine`, `hashicorp/http-echo:1.0`), so the
  lab behaves the same next year.
