# ShopStack: the hands-on project and lab environments

Planning only (owner approval needed before the lab repository is built). One application is secured through both
masterclasses, so every module has a concrete before/after.

## The application
A small online shop, deliberately insecure at the start, with **synthetic data only** (fake customers, fake card tokens):

| Service | Stack | Planted weaknesses (fixed in) |
|---|---|---|
| `web` | static front end + nginx | missing security headers, no TLS (S25, S23) |
| `api` | Python (FastAPI) | SQL injection, IDOR, MD5 password hashes, verbose errors (S25) |
| `worker` | Java (Dependency-Check target) | vulnerable dependencies, outdated base image (S05, S06) |
| `postgres` | PostgreSQL | shared superuser password in env files (S08, S09 dynamic credentials) |
| `redis` | Redis | no auth, exposed port (S06, S12) |
| repo | Git | a test API key committed in history; no branch protection; unsigned commits (S03) |
| Docker | Compose + Dockerfiles | root user, `latest` tags, secrets in ARG/ENV, Docker socket mounted (S06) |
| IaC | Terraform 1.17 + Helm | local state with secrets, open security group, public bucket/container (S07, A02/Z02) |
| Kubernetes | manifests/Helm | privileged pod, no NetworkPolicy, default ServiceAccount tokens, plain Secrets (S10–S14) |

## The security debt scoreboard
`make score` runs Gitleaks, Semgrep, SonarQube (if running), Trivy (fs, image, config), Grype, Checkov, Hadolint, Kubescape
and a TLS check, then prints findings by category with a single total and saves the run (JSON) for comparison. From S21 the
runs are imported into DefectDojo. Capstone goal: zero open findings, with any accepted risk documented (owner, reason,
expiry). The scoreboard never calls AI; AI only reads its (redacted) output.

## Lab environments
| Stage | Where | Cost | Used in |
|---|---|---|---|
| 1 Local | Docker Compose on Windows (WSL2), macOS or Linux; VM alternative (Ubuntu, 4 vCPU / 16 GB, 8 GB light profile) | $0 | S00–S09, S24, S25 |
| 2 Local cluster | kind (multi-node for policies) or Minikube; Cilium for S12 | $0 | S10–S18, S23, S26 |
| 3 Cloud | the student's own AWS (EKS, ECR) or Azure (AKS, ACR), built with Terraform, tagged `course=devsecops` | small per session; destroy after | A/Z modules, capstone |

Local platform services in Compose profiles: SonarQube Community Build, OpenBao, DefectDojo, n8n + Mattermost, Grafana +
Prometheus + Loki, Ollama (optional local AI). Each profile can be started alone to fit 8 GB machines.

## AI integration pattern
1. Scanner output → `redact` (removes secrets, emails, hostnames, IPs) → AI prompt from the course's prompt library.
2. AI explains, prioritises or drafts a fix.
3. The fix is applied by the student; the scanner/test is re-run; the scoreboard shows the result.
4. Agents (S19, S22) use read-only, scoped identities; any action needs a person's approval (n8n approval step).
BYO key (`.env`, never committed, never zipped) or Ollama; costs shown per lab.

## Safety (AGENTS rule 42)
Defensive only, in the student's own isolated lab; no scanning of systems the student doesn't own; no exploit development
beyond what's needed to understand and verify a defence; no real customer data; cleanup scripts delete only tagged
resources; private keys never shown on screen except synthetic lab keys created for that lesson.
