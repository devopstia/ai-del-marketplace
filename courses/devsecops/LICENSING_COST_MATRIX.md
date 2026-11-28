# DevSecOps licensing and cost matrix

Checked 2026-11-28. Prices are not quoted as numbers here on purpose: they change; each cloud lab re-checks the official pricing page at recording and shows the date (UNVERIFIED list in RESEARCH_REGISTER.md).

## Tools used in labs

| Tool | Licence | Free for learners? | Notes |
|---|---|---|---|
| Argo CD 3.6.3 | Apache-2.0 | yes | |
| Checkov 3.4.11 | Apache-2.0 | yes | |
| Cilium 1.20.5 | Apache-2.0 | yes | |
| Cosign 3.1.6 | Apache-2.0 | yes | |
| DefectDojo 3.5.300 | BSD-3-Clause (open source edition; DefectDojo Pro is commercial) | yes | |
| External Secrets Operator 2.15.0 | Apache-2.0 | yes | |
| Falco 0.45.2 | Apache-2.0 (CNCF graduated) | yes | |
| Gitleaks 8.30.1 | MIT | yes | |
| Grype 0.122.1 | Apache-2.0 | yes | |
| Hadolint 2.15.1 | GPL-3.0 | yes | |
| HashiCorp Vault 2.2.2 | BUSL-1.1 (Business Source License, source-available, not open source) | yes, with terms | |
| Kubescape 4.0.21 | Apache-2.0 | yes | |
| Kyverno 1.20.0 | Apache-2.0 | yes | |
| Minikube 1.39.0 | Apache-2.0 | yes | |
| OPA Gatekeeper 3.23.1 | Apache-2.0 | yes | |
| OWASP Dependency-Check 13.0.0 | Apache-2.0 | yes | |
| OWASP ZAP 2.17.0 | Apache-2.0 | yes | |
| Ollama 0.40.19 | MIT | yes | |
| OpenBao 2.7.3 | MPL-2.0 | yes | |
| OpenSSF Scorecard 5.7.0 | Apache-2.0 | yes | |
| SOPS 3.13.3 | MPL-2.0 | yes | |
| Sealed Secrets 0.41.2 | Apache-2.0 | yes | |
| Semgrep CE 1.187.0 | LGPL-2.1 engine; Semgrep Registry rules have their own licence (Semgrep Rules License) | yes | |
| SonarQube Community Build 26.11 | LGPL-3.0 (Community Build); commercial editions are paid | yes | |
| Syft 1.57.2 | Apache-2.0 | yes | |
| Tetragon 1.8.0 | Apache-2.0 | yes | |
| Trivy 0.76.2 | Apache-2.0 | yes | |
| Trivy Operator 0.36.1 | Apache-2.0 | yes | |
| cert-manager 1.21.3 | Apache-2.0 | yes | |
| gitsign 0.18.0 | Apache-2.0 | yes | |
| kind 0.33.0 | Apache-2.0 | yes | |
| kube-bench 0.16.0 | Apache-2.0 | yes | |
| n8n 2.49.8 | Sustainable Use License (fair-code, not OSI open source; .ee files need an Enterprise licence) | yes, with terms | |

## Cloud services

| Cloud | Service | Cost behaviour and lab rule |
|---|---|---|
| AWS | GuardDuty | Trial then usage-based (events, EKS audit logs, runtime monitoring); enable only during the lab, disable at cleanup |
| AWS | Security Hub CSPM | Trial then per check and per finding ingested; enable one standard only in the lab |
| AWS | Amazon Inspector | Trial then per scanned image/instance/function; ECR enhanced scanning only during the lab |
| AWS | AWS Private CA | Monthly charge per CA (general-purpose mode is expensive; short-lived mode is cheaper) plus per certificate; DEMONSTRATE, don't leave running; cert-manager + OpenBao is the $0 alternative |
| AWS | ACM public certificates | Free when attached to ALB/CloudFront |
| AWS | EKS | Control-plane hourly fee plus nodes; one small node group, destroy after each session |
| Azure | Defender for Cloud | Foundational CSPM free; Defender plans billed per resource/hour; enable Defender for Containers only during the lab |
| Azure | Microsoft Sentinel | Per-GB ingestion (trial allowance for a new workspace); keep the lab workspace tiny and delete it |
| Azure | Key Vault | Per 10,000 operations; certificates renewals billed per request |
| Azure | AKS | Free tier control plane plus nodes; one small node pool, destroy after each session |
| Both | Local labs (Docker, kind/Minikube, OpenBao, SonarQube, DefectDojo, n8n, Ollama) | $0; 16 GB RAM recommended for the full local stack, a lighter profile for 8 GB machines |
| Both | AI | BYO key (cents per lab with sanitized, short reports) or local Ollama ($0); never send secrets or customer data |

## Rules

- Every cloud lab starts with a budget alert (A00/Z00) and ends with a cleanup script that removes only resources tagged `course=devsecops`.
- Paid detection services are enabled for the lab and disabled at cleanup; their trial status is explained honestly.
- No lab needs the other cloud; the shared labs cost $0.
