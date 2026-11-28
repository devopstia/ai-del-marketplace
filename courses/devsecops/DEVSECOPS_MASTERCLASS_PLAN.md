# DevSecOps courses: master plan (planning only)

Owner brief 2026-11-28 (`/home/tia/work/security-devseops-cps-course.md`): "work on this and add more as needed. This should be a
real world hands-on course with AI". **Status: planning only.** No videos, labs, cloud resources, purchases or production
changes until the owner approves (brief §1, §12). Safety and scope: AGENTS rule 42.

## The three courses

| Course | Level (§1a) | Price | Lessons | Length | Plan |
|---|---|---|---|---|---|
| Security Fundamentals for DevSecOps and AI | absolute beginner | Free | 13 | ~1 h 13 min | `courses/devsecops-foundations/plan.json` |
| AI-Powered DevSecOps on AWS: From Beginner to Advanced | technical beginner → advanced | $99.99 | 217 (161 shared + 56 AWS) | ~34 h | `courses/devsecops-aws/plan.json` |
| AI-Powered DevSecOps on Azure: From Beginner to Advanced | technical beginner → advanced | $99.99 | 217 (161 shared + 56 Azure) | ~34 h | `courses/devsecops-azure/plan.json` |

- Shared content ≈ 74% (brief target ~70%): recorded once in `40-devsecops-shared/`, used by both courses (§8d); enrolment,
  progress, quizzes and certificates stay per course. Neither masterclass needs the other or the other cloud's account.
- The free course is optional preparation, never a prerequisite, and an elective after AI for Everyone course 2 (Use AI
  Safely): its companion for people curious about security work. Its only overlap is F11 (security uses of AI).
- 7 existing videos are reused as they are (REUSE_INVENTORY.md); everything else is new.
- Optional $169.99 bundle: **open decision** (the platform has no bundle feature yet).

## The hands-on project: ShopStack (PROJECT_ARCHITECTURE.md)
One deliberately insecure small shop (web, API, worker, Postgres, Redis) secured module by module: local Docker Compose →
kind/Minikube ($0) → the student's own EKS/AKS. Every module ends with a before/after scan; the **security debt scoreboard**
(`make score`: secrets, SAST, dependencies, containers, IaC, Kubernetes, TLS) is driven to zero in the capstone, with
documented exceptions in DefectDojo.

## AI in every module (brief §6)
AI drafts, explains and prioritises; **deterministic checks decide** (scanner re-run, failing test turned green, `kubectl auth
can-i`, `cosign verify`, `openssl`). BYO key or local Ollama; a redaction step before any AI call; synthetic data only;
read-only agents with scoped identities; a person approves every change. Module S19 goes deep on AI accuracy (measured
against scanners) and coding-agent permissions; S22 secures AI applications and agents themselves.

## What was added to the brief (and why)
- **S00 Welcome and your security lab:** one setup, one app, the scoreboard and the safety/redaction rules before module 1.
- **S24 Threat modeling with AI:** STRIDE on ShopStack's data flows; gives every later module a reason.
- **S25 Secure coding and the OWASP Top 10:** fixes proved by tests (scanners find, developers fix).
- **S03 additions:** leaked-secret response (revoke, rotate, history rewrite) and signed commits (gitsign/SSH).
- **S02/S05/S15 additions:** EPSS and CISA KEV for prioritisation, typosquatting and dependency confusion, VEX.
- **S26 Incident response:** runbooks (leaked credential, suspicious container), an AI-facilitated tabletop, postmortems.
- **S21 additions:** compliance evidence mapped to NIST SSDF/CIS, and the honest cost of security tooling.
- **A12/Z12 Backup, recovery and ransomware resilience;** **A00/Z00 training account safety** (budget, MFA, cleanup).
- **S19 AI coding agents safely** (permissions, rules files, deny lists).
- Removed repetition: secrets fundamentals (S08) feed OpenBao (S09) and ESO (S10) without re-teaching; Kubernetes TLS lives
  only in S23 (PKI), provider TLS only in A11/Z11.

## Teaching order
Stable IDs don't dictate order. Provider modules are slotted right after the shared module they build on; the capstone and
final come last. (Generated from `scratchpad devsecops/data.py`; both lists also in the plans' section order.)

### AWS teaching order

1. A00 · Course introduction and your training account (2 lessons, 19 min)
2. S00 · Welcome and your security lab (4 lessons, 36 min)
3. S01 · DevSecOps fundamentals (5 lessons, 41 min)
4. S24 · Threat modeling with AI (4 lessons, 38 min)
5. S02 · Security vocabulary, scoring and frameworks (5 lessons, 42 min)
6. A01 · AWS security fundamentals (6 lessons, 56 min)
7. S25 · Secure coding and the OWASP Top 10 (6 lessons, 60 min)
8. S03 · Secure source code and Git (6 lessons, 55 min)
9. S04 · Static analysis with SonarQube and Semgrep (5 lessons, 49 min)
10. S05 · Dependencies and application security (6 lessons, 56 min)
11. S06 · Docker security (7 lessons, 69 min)
12. S08 · Secrets management fundamentals (4 lessons, 31 min)
13. S07 · Infrastructure-as-code security (5 lessons, 44 min)
14. A02 · Secure Terraform on AWS (4 lessons, 38 min)
15. S09 · OpenBao and Vault (7 lessons, 70 min)
16. A03 · AWS secrets (4 lessons, 37 min)
17. S23 · Digital certificates, TLS and PKI (10 lessons, 100 min)
18. A11 · AWS certificate management (5 lessons, 47 min)
19. S11 · Kubernetes hardening (7 lessons, 66 min)
20. S12 · Kubernetes network security (5 lessons, 47 min)
21. S10 · External Secrets Operator and GitOps secrets (6 lessons, 56 min)
22. A04 · EKS identity (4 lessons, 37 min)
23. S13 · Kubernetes policy as code: Kyverno and OPA Gatekeeper (8 lessons, 81 min)
24. S14 · Kubernetes security auditing (5 lessons, 44 min)
25. A05 · EKS and ECR hardening (5 lessons, 48 min)
26. S15 · Software supply chain security (7 lessons, 66 min)
27. S16 · Secure CI/CD (7 lessons, 70 min)
28. S17 · Secure GitOps (5 lessons, 47 min)
29. A07 · Secure AWS delivery (4 lessons, 36 min)
30. S18 · Runtime security and monitoring (6 lessons, 57 min)
31. A06 · AWS security monitoring (5 lessons, 43 min)
32. S26 · Incident response for DevSecOps (5 lessons, 48 min)
33. A12 · Backup, recovery and ransomware resilience (3 lessons, 26 min)
34. S21 · Vulnerability management, compliance evidence and cost (7 lessons, 61 min)
35. S19 · AI-powered DevSecOps in depth (6 lessons, 61 min)
36. A08 · Amazon Bedrock for defensive security (4 lessons, 38 min)
37. S20 · n8n security automation (5 lessons, 60 min)
38. S22 · Security for AI applications and agents (8 lessons, 77 min)
39. A09 · AWS enterprise capstone (6 lessons, 71 min)
40. A10 · Final assessment and next steps (4 lessons, 32 min)

### Azure teaching order

1. Z00 · Course introduction and your training account (2 lessons, 19 min)
2. S00 · Welcome and your security lab (4 lessons, 36 min)
3. S01 · DevSecOps fundamentals (5 lessons, 41 min)
4. S24 · Threat modeling with AI (4 lessons, 38 min)
5. S02 · Security vocabulary, scoring and frameworks (5 lessons, 42 min)
6. Z01 · Azure security fundamentals (6 lessons, 56 min)
7. S25 · Secure coding and the OWASP Top 10 (6 lessons, 60 min)
8. S03 · Secure source code and Git (6 lessons, 55 min)
9. S04 · Static analysis with SonarQube and Semgrep (5 lessons, 49 min)
10. S05 · Dependencies and application security (6 lessons, 56 min)
11. S06 · Docker security (7 lessons, 69 min)
12. S08 · Secrets management fundamentals (4 lessons, 31 min)
13. S07 · Infrastructure-as-code security (5 lessons, 44 min)
14. Z02 · Secure Terraform on Azure (4 lessons, 38 min)
15. S09 · OpenBao and Vault (7 lessons, 70 min)
16. Z03 · Azure secrets (4 lessons, 38 min)
17. S23 · Digital certificates, TLS and PKI (10 lessons, 100 min)
18. Z11 · Azure certificate management (5 lessons, 46 min)
19. S11 · Kubernetes hardening (7 lessons, 66 min)
20. S12 · Kubernetes network security (5 lessons, 47 min)
21. S10 · External Secrets Operator and GitOps secrets (6 lessons, 56 min)
22. Z04 · AKS identity (4 lessons, 39 min)
23. S13 · Kubernetes policy as code: Kyverno and OPA Gatekeeper (8 lessons, 81 min)
24. S14 · Kubernetes security auditing (5 lessons, 44 min)
25. Z05 · AKS and ACR hardening (5 lessons, 48 min)
26. S15 · Software supply chain security (7 lessons, 66 min)
27. S16 · Secure CI/CD (7 lessons, 70 min)
28. S17 · Secure GitOps (5 lessons, 47 min)
29. Z07 · Secure Azure delivery (4 lessons, 36 min)
30. S18 · Runtime security and monitoring (6 lessons, 57 min)
31. Z06 · Azure security monitoring (5 lessons, 43 min)
32. S26 · Incident response for DevSecOps (5 lessons, 48 min)
33. Z12 · Backup, recovery and ransomware resilience (3 lessons, 26 min)
34. S21 · Vulnerability management, compliance evidence and cost (7 lessons, 61 min)
35. S19 · AI-powered DevSecOps in depth (6 lessons, 61 min)
36. Z08 · Microsoft Foundry for defensive security (4 lessons, 43 min)
37. S20 · n8n security automation (5 lessons, 60 min)
38. S22 · Security for AI applications and agents (8 lessons, 77 min)
39. Z09 · Azure enterprise capstone (6 lessons, 71 min)
40. Z10 · Final assessment and next steps (4 lessons, 32 min)

## Lesson standards (all premium lessons)
§8c hands-on standard: what/why/when, real terminal and VS Code, browser checks, slides PDF, lab ZIP with README, VM
alternative and sizing, cost and cleanup, quizzes sized by §8a (3–5 / 5–8 / 8–12 by length), module assessments 15–30,
final 40–60, a defensive configuration challenge. Premium intros per §4a (8–12 min), recorded last. Cheat sheets: CR list.

## Production waves (after approval)
1. ShopStack lab repo + scoreboard; S00, S01, S24, S02, S25, S03–S06 · free foundations in parallel (browser only).
2. S08, S07, S09, S23, S11, S12, S10, S13, S14.
3. S15–S18, S26, S21, S19, S20, S22.
4. AWS modules, AWS capstone, AWS intro.
5. Azure modules, Azure capstone, Azure intro.

## Owner approval (2026-11-28)
Owner: "this is approved please move on" (review page https://claude.ai/artifact/5siBkpye5BanQmi9xeS9c6). Applied as
proposed: three courses, one masterclass per cloud (~34 h each, not split), prices free / $99.99 / $99.99, new category
`security`, covers in the approved night-blueprint style. Still open: the $169.99 bundle (needs a bundle feature; not
built). Production follows the waves above; the courses go on the site as Coming soon (plan-first workflow).

## Outstanding owner decisions (as proposed before approval)
1. Approve the plan (or modules to cut). ~34 h per masterclass; alternative: Part 1 (core, S00–S10, S23–S25) and Part 2
   (Kubernetes, supply chain, runtime, cloud, capstone) as two products.
2. Prices: free / $99.99 / $99.99; bundle later (needs a bundle feature).
3. New category **Security** (`security`) for all three.
4. Covers: render options in the approved style (AGENTS rule 17 "How to design covers"), owner picks.
5. Paid cloud detection services: demonstrate briefly then delete (proposed).
6. Create the three as Coming soon now (full curricula visible) or later.

## Files
FREE_FOUNDATIONS_CURRICULUM.md · SHARED_CURRICULUM.md · AWS_CURRICULUM.md · AZURE_CURRICULUM.md (every lesson: ID,
objectives, demo, tools and versions, quiz size, PDF/ZIP, AI, reuse, dependencies, cost, status) · RESEARCH_REGISTER.md ·
LICENSING_COST_MATRIX.md · REUSE_INVENTORY.md · PROJECT_ARCHITECTURE.md · DEVSECOPS_LESSON_FOLDERS.md · requests CR-700–CR-987.
