# K9s Masterclass: Master Kubernetes Navigation and Troubleshooting

Owner brief 2026-11-28 ("Create a Free, Practical K9s Masterclass"). This file is the single source for the course's scope,
curriculum, materials and versions. Requests: CR-500 … CR-521 in `courses/CONTENT_REQUESTS.md`.

## Scope (read before adding anything)

- **This is a K9s course, not a Kubernetes course.** Students already know Kubernetes resources, basic kubectl and the
  architecture (stated as a prerequisite on the course page and in the intro).
- **Concise: 60–90 minutes, 12 videos.** Do not add lessons that explain what a Pod, Service or PVC is, how to write
  manifests, or how the control plane works. A resource appears on screen to show K9s, never to teach the resource.
- The Kubernetes resources are **provided** by the lab package; deploying them is one script, not a lesson.
- Practical K9s demonstrations come first: real terminal, real K9s, keyboard overlays for every shortcut pressed.
- **The four cheat sheets and the combined reference guide are mandatory** (owner: "one of the most important features").
- Any idea that would grow the course (Helm, Argo CD, Kubernetes troubleshooting in depth, CKA topics) goes to
  `docs/IMPROVEMENTS.md` as a separate course idea, never into this one.

## Facts

| | |
|---|---|
| Price | **Free** (owner) |
| Level | Intermediate (Kubernetes users) |
| Length | ~87 min of video, 12 lessons, 4 modules |
| Versions | **K9s v0.51.0** (latest release, 2026-06-06), Minikube v1.39.0 (docker driver), kubectl matching the Minikube Kubernetes version, metrics-server addon. Every shortcut, command and config key shown or printed is checked against v0.51.0 |
| Course folder | AI videos root `28-k9s/` (lesson folders below), plan `courses/k9s/plan.json` |
| Lab package | `courses/k9s/lab/` (built and verified by UPLOAD on Minikube; GEN records with it and attaches it as `k9s-lab.zip`) |
| Covers / sharing | **Owner's pick 2026-11-28: Option A2 "Orange-led (bolder)"**: template `blueprint-k9s-orange`, palette `k9s-ember` (orange glow, mint accents, original terminal + keys motif, no logos); matching banner `k9s-orange` (design 3). Branch `feat/k9s-covers`. FREE COURSE tag on covers: waiting for the owner |
| Related (plan `related`) | VS Code Masterclass (the editor used in lesson 10), AI-Powered DevOps Automation with n8n (Kubernetes alerts lesson), AI for DevOps on AWS / on Azure (EKS/AKS operations). Only published courses |

## Curriculum

| # | Module | Folder (`28-k9s/…`) | Title | Target | Quiz |
|---|---|---|---|---|---|
| 1 | 1 · Get started | `00-k9s-00-course-intro` | K9s in 4 minutes: why Kubernetes engineers live in it (public preview, free-course message, prerequisites) | 4 min | 3–5 |
| 2 | 1 | `01-k9s-01-install-and-lab` | Install K9s and start the lab: Minikube, one script, connect, verify | 8 min | 5–8 |
| 3 | 1 | `02-k9s-02-interface` | The K9s screen: header, crumbs, command mode, help, status colours, essential keys | 6 min | 5–8 |
| 4 | 2 · Navigate and manage | `03-k9s-03-navigation` | Jump to any resource: pods, deploy, svc, sts, ds, cm, secrets, jobs, cronjobs, nodes, events, pv/pvc | 8 min | 5–8 |
| 5 | 2 | `04-k9s-04-filter-namespaces-contexts` | Search, filter, sort; namespaces, all-namespaces, contexts; large clusters | 7 min | 5–8 |
| 6 | 2 | `05-k9s-05-inspect-and-manage` | Describe, YAML, edit, scale, restart, delete (lab only), related resources, and the precautions | 8 min | 5–8 |
| 7 | 3 · Debug and monitor | `06-k9s-06-logs-shell-portforward` | Logs (follow, filter, previous, containers), shell, port-forward and check it in the browser | 8 min | 5–8 |
| 8 | 3 | `07-k9s-07-troubleshooting` | Troubleshoot with K9s: CrashLoopBackOff, ImagePullBackOff, Pending, failing probes, failed rollout, broken Service | 12 min | 8–12 |
| 9 | 3 | `08-k9s-08-monitoring` | CPU and memory in K9s: pods, nodes, the heaviest workloads, Pulses | 6 min | 5–8 |
| 10 | 4 · Work like a pro | `09-k9s-09-config-aliases-plugins` | Make K9s yours: config.yaml, aliases, custom views, plugins, skins, read-only mode, production safety (VS Code for the files) | 8 min | 5–8 |
| 11 | 4 | `10-k9s-10-daily-workflow` | A day with K9s: the on-call routine, and the same steps in kubectl side by side | 7 min | 5–8 |
| 12 | 4 | `11-k9s-11-challenge-and-cleanup` | Final challenge, the cheat sheets, clean up, what to learn next | 5 min | 3–5 |

Assessments (`28-k9s/assessments/`): module 1–4 (15 questions each), final (30), two scenario assessments
("the deploy that never became ready", "a pod you can't reach"). Questions test K9s use (which key, which view, what
you see next), never general Kubernetes theory.

## Lesson requirements (all lessons)

Standard `docs/COURSE_STANDARD.md` (§4a for lesson 1, §8a quizzes), plus:
- Real K9s v0.51.0 on the lab Minikube cluster; a key overlay (e.g. `:deploy⏎`, `l`, `s`) every time a key is pressed;
  the terminal font large enough to read at 1080p; no long typing of manifests.
- Slides PDF per lesson; lab instructions per lesson point into the one lab package (each lesson's `*-lab.zip` may be
  the same package or a lesson subset, never a different copy of the manifests).
- Modifications (edit, scale, restart, delete, shell, port-forward) only on the lab cluster, with the precaution said
  on screen (read-only mode, contexts, `--readonly`, RBAC).
- Lesson 12 recommends only courses published on the marketplace (the list above), never planned ones.

## Lab package (`courses/k9s/lab/`, delivered as `k9s-lab.zip`)

- `README.md`: prerequisites, `./setup.sh` (starts Minikube if needed, enables metrics-server, applies everything,
  waits), what each namespace is for, the lesson → scenario map, `./cleanup.sh`, Windows (WSL2) and macOS notes.
- `manifests/`: namespaces `shop` (healthy app: web Deployment + Service, api Deployment, Redis StatefulSet with a PVC,
  a DaemonSet, ConfigMap, a lab-only Secret, Job, CronJob, a two-container pod for container selection),
  `broken` (one per failure: CrashLoopBackOff, ImagePullBackOff, Pending, failing readiness/liveness probe, a rollout
  stuck on a bad image, a Service whose selector matches nothing), `load` (a small CPU/memory consumer for monitoring).
- `scenarios/`: one short file per failure (symptom, what to look at in K9s, the fix to apply, how to verify).
- `k9s/`: example `config.yaml`, `aliases.yaml`, `views.yaml`, `plugins.yaml`, a skin, all valid for v0.51.0.
- Lightweight (runs on a 4 GB Minikube), small public images pinned by tag, no secrets beyond obvious lab values,
  no cloud account.

## Cheat sheets (mandatory, branded, printable A4/Letter PDFs)

1. **K9s Essential Shortcuts**: navigation, filtering, logs, inspection, management.
2. **K9s Resource Navigation**: resource commands and aliases, namespaces, contexts, search.
3. **K9s Troubleshooting Quick Reference**: one workflow per common failure, in K9s keys.
4. **K9s vs kubectl**: side-by-side common operations.
5. **The K9s Reference Guide**: all four combined.

Attached as course resources (complete course package) and on the lessons where they are introduced (lesson 3: sheet 1,
lesson 4: sheet 2, lesson 8: sheet 3, lesson 11: sheet 4, lesson 12: the guide). Every key and command is checked
against K9s v0.51.0 by UPLOAD before publishing; a wrong shortcut is a blocker.

## Marketing

Course page message (honest, §3a): master the K9s shortcuts; move through clusters fast; troubleshoot applications
faster; daily productivity; the five downloadable cheat sheets; real hands-on demonstrations. Free, ~90 minutes,
prerequisite: Kubernetes basics.
