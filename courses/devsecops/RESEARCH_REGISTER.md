# DevSecOps research register

Checked 2026-11-28. Tool versions and licences come from each project's GitHub repository (latest release tag, SPDX licence field, archive flag and last push) queried on that date; non-SPDX licences were read from the LICENSE file. Re-check every version at recording and put it on screen (course standard §8c).

## Tools

| Tool | Latest stable (checked) | Licence | Repository | Maintenance |
|---|---|---|---|---|
| Argo CD | 3.6.3 | Apache-2.0 | https://github.com/argoproj/argo-cd | active |
| Checkov | 3.4.11 | Apache-2.0 | https://github.com/bridgecrewio/checkov | active |
| Cilium | 1.20.5 | Apache-2.0 | https://github.com/cilium/cilium | active |
| Cosign | 3.1.6 | Apache-2.0 | https://github.com/sigstore/cosign | active |
| DefectDojo | 3.5.300 | BSD-3-Clause (open source edition; DefectDojo Pro is commercial) | https://github.com/DefectDojo/django-DefectDojo | active |
| External Secrets Operator | 2.15.0 | Apache-2.0 | https://github.com/external-secrets/external-secrets | active |
| Falco | 0.45.2 | Apache-2.0 (CNCF graduated) | https://github.com/falcosecurity/falco | active |
| Gitleaks | 8.30.1 | MIT | https://github.com/gitleaks/gitleaks | active (last release 2026-03) |
| Grype | 0.122.1 | Apache-2.0 | https://github.com/anchore/grype | active |
| Hadolint | 2.15.1 | GPL-3.0 | https://github.com/hadolint/hadolint | active |
| HashiCorp Vault | 2.2.2 | BUSL-1.1 (Business Source License, source-available, not open source) | https://github.com/hashicorp/vault | active |
| Kubescape | 4.0.21 | Apache-2.0 | https://github.com/kubescape/kubescape | active |
| Kyverno | 1.20.0 | Apache-2.0 | https://github.com/kyverno/kyverno | active |
| Minikube | 1.39.0 | Apache-2.0 | https://github.com/kubernetes/minikube | active |
| OPA Gatekeeper | 3.23.1 | Apache-2.0 | https://github.com/open-policy-agent/gatekeeper | active |
| OWASP Dependency-Check | 13.0.0 | Apache-2.0 | https://github.com/dependency-check/DependencyCheck | active (moved from jeremylong/DependencyCheck, which is archived) |
| OWASP ZAP | 2.17.0 | Apache-2.0 | https://github.com/zaproxy/zaproxy | active |
| Ollama | 0.40.19 | MIT | https://github.com/ollama/ollama | active |
| OpenBao | 2.7.3 | MPL-2.0 | https://github.com/openbao/openbao | active |
| OpenSSF Scorecard | 5.7.0 | Apache-2.0 | https://github.com/ossf/scorecard | active |
| SOPS | 3.13.3 | MPL-2.0 | https://github.com/getsops/sops | active |
| Sealed Secrets | 0.41.2 | Apache-2.0 | https://github.com/bitnami/sealed-secrets | active (moved from bitnami-labs) |
| Semgrep CE | 1.187.0 | LGPL-2.1 engine; Semgrep Registry rules have their own licence (Semgrep Rules License) | https://github.com/semgrep/semgrep | active |
| SonarQube Community Build | 26.11 | LGPL-3.0 (Community Build); commercial editions are paid | https://github.com/SonarSource/sonarqube | active |
| Syft | 1.57.2 | Apache-2.0 | https://github.com/anchore/syft | active |
| Tetragon | 1.8.0 | Apache-2.0 | https://github.com/cilium/tetragon | active |
| Trivy | 0.76.2 | Apache-2.0 | https://github.com/aquasecurity/trivy | active |
| Trivy Operator | 0.36.1 | Apache-2.0 | https://github.com/aquasecurity/trivy-operator | active |
| cert-manager | 1.21.3 | Apache-2.0 | https://github.com/cert-manager/cert-manager | active |
| gitsign | 0.18.0 | Apache-2.0 | https://github.com/sigstore/gitsign | active |
| kind | 0.33.0 | Apache-2.0 | https://github.com/kubernetes-sigs/kind | active |
| kube-bench | 0.16.0 | Apache-2.0 | https://github.com/aquasecurity/kube-bench | active |
| n8n | 2.49.8 | Sustainable Use License (fair-code, not OSI open source; .ee files need an Enterprise licence) | https://github.com/n8n-io/n8n | active |

## Standards and official documentation (starting points, used for the curricula)

| Source | URL | Used for |
|---|---|---|
| OWASP DevSecOps Guideline | https://owasp.github.io/DevSecOpsGuideline/ | curriculum design |
| OWASP GenAI Security / Top 10 for LLM Applications | https://genai.owasp.org/ | curriculum design |
| OWASP Top 10 (web) | https://owasp.org/Top10/ | curriculum design |
| NIST SSDF (SP 800-218) | https://csrc.nist.gov/Projects/ssdf | curriculum design |
| Kubernetes security checklist | https://kubernetes.io/docs/concepts/security/security-checklist/ | curriculum design |
| Pod Security Standards | https://kubernetes.io/docs/concepts/security/pod-security-standards/ | curriculum design |
| CIS Benchmarks (Docker, Kubernetes) | https://www.cisecurity.org/cis-benchmarks | curriculum design |
| SLSA | https://slsa.dev/ | curriculum design |
| Sigstore | https://www.sigstore.dev/ | curriculum design |
| OpenSSF Scorecard | https://scorecard.dev/ | curriculum design |
| CycloneDX | https://cyclonedx.org/ | curriculum design |
| SPDX | https://spdx.dev/ | curriculum design |
| OpenVEX | https://github.com/openvex/spec | curriculum design |
| FIRST EPSS | https://www.first.org/epss/ | curriculum design |
| CISA KEV catalog | https://www.cisa.gov/known-exploited-vulnerabilities-catalog | curriculum design |
| External Secrets Operator | https://external-secrets.io/ | curriculum design |
| Kyverno | https://kyverno.io/docs/ | curriculum design |
| OPA Gatekeeper | https://open-policy-agent.github.io/gatekeeper/website/docs/ | curriculum design |
| Trivy Operator | https://aquasecurity.github.io/trivy-operator/ | curriculum design |
| cert-manager | https://cert-manager.io/docs/ | curriculum design |
| OpenSSL | https://docs.openssl.org/ | curriculum design |
| Let's Encrypt | https://letsencrypt.org/docs/ | curriculum design |
| AWS security documentation | https://docs.aws.amazon.com/security/ | curriculum design |
| AWS Certificate Manager | https://docs.aws.amazon.com/acm/ | curriculum design |
| EKS best practices (security) | https://docs.aws.amazon.com/eks/latest/best-practices/security.html | curriculum design |
| Microsoft Azure security documentation | https://learn.microsoft.com/en-us/azure/security/ | curriculum design |
| Azure Key Vault certificates | https://learn.microsoft.com/en-us/azure/key-vault/certificates/ | curriculum design |
| AKS security concepts | https://learn.microsoft.com/en-us/azure/aks/concepts-security | curriculum design |
| OWASP Threat Dragon | https://owasp.org/www-project-threat-dragon/ | curriculum design |

## Not verified (must be checked before recording)

- Cloud service prices (GuardDuty, Security Hub CSPM, Inspector, AWS Private CA, Defender for Cloud plans, Microsoft Sentinel, Key Vault operations, ACM): not fetched; re-check the official pricing pages before recording each lab and put the figure on screen with the date.
- OPA Gatekeeper and Kyverno feature parity for image signature verification: Kyverno verifyImages is native; Gatekeeper relies on external data providers (e.g. Ratify) — verify current status at recording.
- EKS Pod Identity vs IRSA support for External Secrets Operator's AWS provider, and AKS Workload Identity with ESO's Azure Key Vault provider: verify in the ESO docs for the version recorded.
- AWS Private CA short-lived certificate mode and pricing, Azure Front Door managed certificate behaviour: verify at recording.
- Semgrep Community Edition rule availability after licence changes: verify which registry rules may be used in a commercial course.

## Corrections to the brief found in research

- **OWASP Dependency-Check** moved to `dependency-check/DependencyCheck` (v13.0.0); `jeremylong/DependencyCheck` is archived. Use the new location.
- **Sealed Secrets** moved to `bitnami/sealed-secrets`.
- **HashiCorp Vault** is Business Source License 1.1 (source-available), **not open source**; labs use **OpenBao** (MPL-2.0), with Vault explained.
- **n8n** is Sustainable Use License (fair-code), not open source; fine for learners' own use, stated on screen.
- **SonarQube**: the free edition is now called **Community Build** (LGPL-3.0); Developer/Enterprise editions are paid.
- **Semgrep**: the engine (Community Edition) is LGPL-2.1, but registry rules carry their own licence: use our own rules in the lab ZIPs.
