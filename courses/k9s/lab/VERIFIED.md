# K9s lab package: verification record

Built and verified by UPLOAD on 2026-11-28 (CR-519). Re-run these checks whenever a manifest, script or K9s
example changes, or when the course moves to a newer K9s.

## Versions

| | |
|---|---|
| K9s | **v0.51.0** (release binary, checksum verified against the release's `checksums.sha256`) |
| Minikube | v1.34.0 here, docker driver, 2 CPUs, 4 GB (students: any recent Minikube; the course uses v1.39) |
| Kubernetes | v1.31.0 (Minikube default for that version); kubectl v1.31.0 through `minikube kubectl` |
| Images | `nginx:1.27-alpine`, `busybox:1.36`, `redis:7.4-alpine`, `hashicorp/http-echo:1.0`, plus Minikube's metrics-server addon |
| Schemas | `internal/config/json/schemas/*.json` from the K9s repo at tag v0.51.0 |

## Checks run (all passed)

1. **Fresh setup**: `setup.sh` on a new profile (also from the unzipped `dist/k9s-lab.zip`, where setup starts
   Minikube itself). First run ~3–4 min with image pulls; re-runs ~75 s.
2. **Healthy workloads**: `shop` web 2/2, api 2/2, orders 2/2 containers, redis-0 1/1 with PVC `data-redis-0` Bound
   (256Mi, standard), node-agent DaemonSet 1/1, Job `db-migrate` Complete, CronJob `sales-report` ran twice in 4 min;
   `load` cpu-burner, mem-hog, 3 × idle all Running.
3. **Metrics**: `kubectl top pods -n load`: cpu-burner ~301m, mem-hog ~150Mi; `top node` works.
4. **Symptoms in `broken`** (about 90 s after setup):
   payment CrashLoopBackOff (`FATAL: DB_HOST is not set`); catalog ImagePullBackOff (`nginx:1.27-alpinee` manifest
   unknown); reports Pending (`0/1 nodes are available: 1 Insufficient cpu`); inventory Running 0/1 (`Readiness probe
   failed: HTTP probe failed with statuscode: 404`); checkout Available with `Progressing=False
   ProgressDeadlineExceeded`, old ReplicaSet 2/2, new one 0/1 ImagePullBackOff (`nginx:1.99-alpine`); frontend pods
   1/1 but Service endpoints `<none>`.
5. **Fixes**: each fix written in `scenarios/*.md` (kubectl equivalents) applied: all six deployments rolled out,
   payment logs `connected to …`, inventory logs `"GET / HTTP/1.1" 200`, frontend endpoints filled, checkout 2/2.
6. **Reset**: `reset-broken.sh` recreated `broken`; all six symptoms back, `shop` and `load` untouched.
7. **Browser path**: port-forward to `svc/web` serves "The shop is up"; to the fixed `svc/frontend` serves the nginx
   page. Multi-container logs: `app` shows ERROR lines (1 in 7), `log-shipper` shows `shipped: order N`.
8. **K9s examples, schema**: config, aliases, hotkeys, views, plugins, skin and the per-context read-only file all
   validate against the v0.51.0 JSON schemas.
9. **K9s examples, runtime** (K9s v0.51.0 in a terminal against the lab, with `K9S_CONFIG_DIR` set to a copy of
   `k9s/`, debug log read): skin and views load with no error; `:bk` → `pods(broken)`, `:shopweb` → `pods(shop)[2]`,
   `deploy broken` shows the custom IMAGE column and the `<shift-w> Watch rollout` plugin; the pods view shows
   `<shift-e> Events of this pod`; no duplicate-key error for any plugin. Commands checked: `pods`, `deploy`,
   `deployments`, `sts`, `ds`, `cj`, `ep`, `pvc`, `pv`, `events`, `nodes`, `svc`, `rs`, `ctx`.
10. **Read-only per context**: `second-context.sh` adds `<profile>-prod-sim`; with `contexts-readonly.yaml` as its
    context config, the pods view has no `<ctrl-d> Delete` or `<s> Shell`, while the normal lab context keeps them.
11. **Cleanup**: `cleanup.sh` removed the three namespaces, the PV and the prod-sim context; `--delete-cluster`
    removes the profile.
12. **Safety**: every script calls kubectl with `--context "$PROFILE"` (found during verification: `minikube kubectl`
    alone follows the *current* kubeconfig context, which could be another cluster). No secrets: the only Secret
    has fake values.

## K9s v0.51.0 facts the videos and cheat sheets must use

Checked in the v0.51.0 source (`internal/view/*.go`) and in K9s itself:

- **Sorting changed**: there are no per-column sort keys on the pod view any more (older `shift-c` CPU, `shift-m`
  MEM etc. are gone). Every table has `shift-n` (name), `shift-a` (age), `shift-s` (status); for any other column,
  select it with `shift-←` / `shift-→` and press `shift-o` (Sort Selected Column).
- **`dp` is not a command** in v0.51.0 (`"dp" command not found`); use `:deploy` or `:deployments` (or an alias).
- Deployments: `s` Scale, `r` Restart, `i` Set Image, `z` ReplicaSets, `l` Logs, `p` Logs Previous.
- ReplicaSets: `ctrl-l` Rollback (asks for confirmation).
- Pods: `s` Shell, `a` Attach, `t` Transfer, `o` Show Node, `ctrl-k` Kill, `shift-f` Port-Forward, `f` Show
  PortForward, `shift-j` Jump Owner, `l` / `p` logs; dangerous keys (`s`, `a`, `t`, `ctrl-k`, `z`) disappear in
  read-only mode.
- Services: `enter` lists the pods the selector matches; `shift-f` Port-Forward.
- All tables: `/` filter, `space` mark, `ctrl-space` mark range, `ctrl-\` clear marks, `ctrl-s` save, `ctrl-w` wide,
  `ctrl-z` toggle faults, `?` help.
- Flags: `--context`, `-n`, `-A`, `-c <command>`, `--readonly`, `--write`, `--headless`, `--logoless`,
  `--crumbsless`. `k9s info` prints every config path.
- Aliases may carry a namespace and labels: `bk: pod broken`, `shopweb: pod shop app=web`.
- Plugin shortcuts: `[a-z]`, `Shift-[A-Z]`, `Ctrl-[A-Z]`; a clash with a built-in key is refused unless
  `override: true`. Plugin variables include `$NAME`, `$NAMESPACE`, `$CONTEXT`, `$CONTAINER`, `$POD` (container view),
  `$FILTER`, `$COL-<column>`.
