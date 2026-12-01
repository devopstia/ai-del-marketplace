# AI-Powered DevOps Automation with Bash and Python: curriculum (Coming soon plan)

Slug `bash-python-automation-masterclass` · folder prefix `59-bash-python` (lesson code `bpa`) · category
`scripting-automation` ("Scripting & Automation", created at upload) · level: technical beginner → advanced (site level
`beginner`) · status: **Coming soon, planning only** (owner 2026-12-01, courses/devops-masterclasses/BRIEF.md). No videos,
content requests or uploads until the owner's go-ahead on price and cover.

Source spec (owner's, read-only): `/home/tia/work/devops-master-class/07_Bash_Python_Automation_Masterclass_README.md`.
Plan: `courses/bash-python-automation-masterclass/plan.json` (dry run against production: 100 lessons, 20 sections, 0 issues).

## Size
- **20 modules, 100 lessons**: 96 new planned lessons + 4 reused published lessons.
- Estimated video time: about **16–19 hours** (new lessons 8–12 min each, capstones 15–25 min, the reused lessons about
  1 hour). Lab and exercise time on top.
- Free previews: the intro (00), "Manual versus scripted" (01) and "Variables, quoting and expansion" (06).
- Assessments: a quiz per lesson (§8a), a module assessment for modules 2–20 (`59-bash-python/assessments/module-<n>-assessment.json`,
  module 1 = the first section, so Welcome has none), and `final-assessment.json` closing module 20 (lesson 95).
- One running project, **OpsKit**: a Git repository of Bash scripts that grows into a packaged, tested Python CLI, used
  against a local mock HTTP API and synthetic logs (Python only, no Docker needed) so the core course is free to run.
- AI strand: in every module an AI assistant drafts or explains one step, the result is compared with the manual
  version and checked with tests, ShellCheck or the documentation, and at least one wrong AI answer is caught and
  explained. Modules 17–18 go deeper (assistant workflow, calling a model API safely). Every AI lab has a free mock.

## Modules and lessons
Module numbers here match the assessment file numbers.

### 0. Welcome and your delivery lab (3)
- `54-cicd-gitops/00-intro-cicd-gitops` Course introduction: AI-Powered CI/CD and GitOps [preview]: See the whole route from one commit to a GitOps-managed canary release: the course app, every module, the capstones and how AI drafts while tests and people decide.
- `54-cicd-gitops/01-cig-lab-setup` Set up your delivery lab: Git, Docker, VS Code, kind and accounts: Install and check every tool the labs use, create free GitHub and GitLab accounts, start a local Kubernetes cluster and run the course app and its tests once.
- `54-cicd-gitops/02-cig-working-safely` Working safely: sandboxes, secrets and AI with sanitized input: Disposable environments, budgets for the cloud modules, masked secrets and .env.example, and the rule for AI: synthetic or sanitized input only, output treated as untrusted until a test passes.

### 1. Delivery fundamentals: from commit to production (5)
- `54-cicd-gitops/03-cig-ci-cd-cd` Continuous integration, delivery and deployment: what each really means [preview]: Three terms people mix up, shown on one pipeline: where integration ends, where a release becomes deployable and what changes when deployment is automatic.
- `54-cicd-gitops/04-cig-commit-to-prod` Follow one commit from your laptop to production: Trace a real change through commit, build, test, artifact, deploy and verify, and see what each stage proves and what it costs when a stage is missing.
- `54-cicd-gitops/05-cig-build-by-hand` Build and test the course app by hand first: Run the build, the tests and the container build manually in the terminal, so every later pipeline step is something you already understand.
- `54-cicd-gitops/06-cig-artifacts-build-once` Artifacts, versions and the build-once rule: Why you build one artifact and promote it unchanged: version numbers, image digests and the promotion contract every later module relies on.
- `19-ai-cicd/01-ci1-ai-in-cicd` Where AI fits in a CI/CD pipeline [REUSED video exists]: Where AI helps in a pipeline and where it must not decide.

### 2. Git workflows for delivery teams (5)
- `54-cicd-gitops/07-cig-branching` Branching strategies: trunk-based development and GitFlow compared: Run both models on the same repository and see why short-lived branches and small pull requests make delivery faster and safer.
- `54-cicd-gitops/08-cig-feature-pr` Feature branch, pull request and code review: Open a branch, push, open a pull request, review it with comments and suggestions, and merge it with a clean history.
- `54-cicd-gitops/09-cig-merge-conflict` Resolve a merge conflict, and check AI's suggested resolution: Create and resolve a real conflict by hand, then ask an AI assistant for a resolution and catch the line it silently drops before the tests do.
- `54-cicd-gitops/10-cig-protected-branches` Protected branches, required checks and CODEOWNERS: Block direct pushes to main, require passing checks and an owner's review, and see a pull request refused until the rules are met.
- `54-cicd-gitops/11-cig-tags-releases-revert` Tags, semantic versions and undoing a bad release: Tag releases with semantic versions, write release notes and undo a bad change with git revert, and know when a rollback is the better move.

### 3. Pipeline design that gives fast, trustworthy feedback (4)
- `54-cicd-gitops/12-cig-pipeline-anatomy` Anatomy of a pipeline: triggers, stages, jobs and steps: The building blocks every CI/CD tool shares, drawn once and then mapped to GitHub Actions, Jenkins and GitLab so later modules feel familiar.
- `54-cicd-gitops/13-cig-fail-fast` Fast feedback: order the stages and fail early: Put the cheap checks first, run independent jobs in parallel and measure how many minutes the change saves on every push.
- `54-cicd-gitops/14-cig-test-strategy` A test strategy for pipelines: unit, integration and matrix: Decide which tests run on every push, on pull requests and before release, and run them across versions with a matrix.
- `54-cicd-gitops/15-cig-reports-artifacts` Test reports, coverage and artifacts people can read: Publish test results and coverage so a failed pull request shows which test broke and why, without digging through raw logs.

### 4. GitHub Actions: your first pipelines (6)
- `54-cicd-gitops/16-cig-gha-first-workflow` Your first GitHub Actions workflow: triggers, jobs and runners [preview]: Write a workflow that builds and tests the course app on every push and pull request, and read every line of its log.
- `54-cicd-gitops/17-cig-gha-secrets-vars` Secrets, variables and contexts in GitHub Actions: Create a repository secret and variables on screen, use them in a job with masked values and see why secrets never reach forked pull requests.
- `54-cicd-gitops/18-cig-gha-matrix-cache` Matrix builds and dependency caching in GitHub Actions: Test on several runtime versions in parallel and add a cache keyed on the lock file; then break the key and see why the cache must never hide a change.
- `54-cicd-gitops/19-cig-gha-image-ghcr` Build and push a container image to GitHub Container Registry: Build the course app image in the pipeline, tag it with the commit and push it to GHCR, recording the digest for later promotion.
- `54-cicd-gitops/20-cig-gha-reusable` Reusable workflows and composite actions: Move the build into a reusable workflow called by two repositories, so a fix is made once and every pipeline picks it up.
- `54-cicd-gitops/21-cig-gha-debug` Read a failed GitHub Actions run: logs, re-runs and debug logging: Diagnose three real failures from their logs, re-run only the failed jobs and turn on step debug logging when the log isn't enough.

### 5. GitHub Actions for production (4)
- `54-cicd-gitops/22-cig-gha-environments` Environments, protection rules and manual approvals: Create staging and production environments, require a reviewer for production and watch a deployment wait until a person approves.
- `40-devsecops-shared/114-dso-actions-least-privilege` GitHub Actions: permissions, pinned actions and OIDC [REUSED planned elsewhere]: Least-privilege tokens, actions pinned by commit and short-lived cloud credentials through OIDC.
- `54-cicd-gitops/23-cig-gha-concurrency-filters` Concurrency, path filters and saving runner minutes: Cancel outdated runs, skip jobs when only docs changed and stop two deployments from racing each other.
- `54-cicd-gitops/24-cig-gha-self-hosted` Self-hosted runners: when to use them and how to run them safely: Register an ephemeral self-hosted runner in a container, see why it must never run untrusted pull requests and remove it cleanly.

### 6. Jenkins: pipelines as code (8)
- `54-cicd-gitops/25-cig-jenkins-install` Run Jenkins in Docker: install, unlock and a minimal plugin set: Start Jenkins in a container with a persistent volume, unlock it, install only the plugins the course needs and create a non-admin user.
- `54-cicd-gitops/26-cig-jenkins-agents` Controller and agents: run builds on a Docker agent: Keep builds off the controller, connect a Docker-based agent with a label and run the first job on it.
- `54-cicd-gitops/27-cig-jenkins-credentials` Jenkins credentials done safely: Store a token as a Jenkins credential, use it with withCredentials, prove it is masked in the log and scope it to one folder.
- `54-cicd-gitops/28-cig-jenkinsfile` Your first declarative Jenkinsfile: Write a Jenkinsfile for the course app with build, test and package stages, post actions and archived test results.
- `54-cicd-gitops/29-cig-jenkins-multibranch` Multibranch pipelines and pull request builds: Connect the repository so every branch and pull request gets its own pipeline and reports its status back to GitHub.
- `54-cicd-gitops/30-cig-jenkins-shared-library` Parallel stages and a Jenkins shared library: Run tests in parallel stages and move common steps into a versioned shared library used by two Jenkinsfiles.
- `54-cicd-gitops/31-cig-jenkins-promote` Promote an immutable image with a Jenkins approval step: Build the image once, record its digest and promote it to staging and production through an input step a named person must approve.
- `40-devsecops-shared/118-dso-jenkins` Jenkins security considerations [REUSED planned elsewhere]: Controller isolation, plugin hygiene, credentials and script approval.

### 7. GitLab CI/CD (6)
- `54-cicd-gitops/32-cig-gitlab-runner` GitLab CI/CD: project, runner and your first .gitlab-ci.yml: Create a project, register a Docker runner of your own and run the course app's build and tests from a first .gitlab-ci.yml.
- `54-cicd-gitops/33-cig-gitlab-rules-needs` Stages, rules and needs: control what runs and when: Run jobs only on merge requests or the default branch, build a DAG with needs and find out why a job didn't start.
- `54-cicd-gitops/34-cig-gitlab-artifacts-registry` Artifacts, test reports and the GitLab container registry: Publish JUnit reports into the merge request, keep artifacts between jobs and push the image to the project registry by digest.
- `54-cicd-gitops/35-cig-gitlab-variables-envs` Protected variables, environments and deployment approvals: Mask and protect variables, define environments and require an approval before the production job runs.
- `54-cicd-gitops/36-cig-gitlab-child-pipelines` Includes and parent-child pipelines: Share templates with include and split a monorepo pipeline into child pipelines that run only for the part that changed.
- `54-cicd-gitops/37-cig-gitlab-troubleshoot` Diagnose GitLab runner and rules failures: Fix a stuck job, a runner with the wrong tags and a rule that never matches, from the evidence in the UI and the runner logs.

### 8. Cloud-native pipelines on Azure and AWS (5)
- `54-cicd-gitops/38-cig-azure-pipelines-yaml` Azure Pipelines: a YAML pipeline, agents and stages: Build and test the course app in an Azure DevOps pipeline with stages and a Microsoft-hosted agent, and read the run summary.
- `54-cicd-gitops/39-cig-azure-pipelines-deploy` Service connections and approvals in Azure Pipelines: Connect to Azure with workload identity federation instead of a secret, and promote through an environment with an approval check.
- `54-cicd-gitops/40-cig-aws-codebuild` AWS CodeBuild: a buildspec and a scoped role: Build the image with CodeBuild, push it to ECR and give the build role only the permissions it needs, with the cost shown up front.
- `54-cicd-gitops/41-cig-aws-codepipeline` AWS CodePipeline: source, build, approval and deploy: Chain source, build, a manual approval and a deployment into one pipeline, verify the result and delete everything at the end.
- `54-cicd-gitops/42-cig-choose-platform` Choosing a CI/CD platform for your team: Compare GitHub Actions, Jenkins, GitLab, Azure Pipelines and AWS CodePipeline on hosting, cost, security and skills, and see where CircleCI, Bitbucket Pipelines and TeamCity fit.

### 9. Artifacts and registries (4)
- `54-cicd-gitops/43-cig-tags-vs-digests` Tags and digests: why digests make releases repeatable: Overwrite a tag, watch two environments run different code under the same name and fix it by deploying by digest.
- `54-cicd-gitops/44-cig-cloud-registries` Push by digest to Amazon ECR and Azure Container Registry: Push the same image to ECR and ACR from a pipeline with short-lived credentials, turn on tag immutability and compare the two.
- `54-cicd-gitops/45-cig-nexus` Package repositories with Sonatype Nexus: Run Nexus Repository locally, publish a versioned package and a raw artifact from the pipeline and consume them in another build.
- `54-cicd-gitops/46-cig-retention-cleanup` Retention, immutability and cleanup policies: Keep what releases need and delete the rest: lifecycle rules for images and packages, and how to check nothing deployed is removed.

### 10. Security gates in the pipeline (5)
- `40-devsecops-shared/113-dso-pipeline-threats` The pipeline as a target: threats and runner security [REUSED planned elsewhere]: Why attackers target pipelines and runners, and the controls that stop them.
- `40-devsecops-shared/115-dso-security-stages` The security stages: secrets, SAST, IaC and image scanning [REUSED planned elsewhere]: Gitleaks, Semgrep, Checkov and Trivy as pipeline stages.
- `40-devsecops-shared/116-dso-sbom-signing-pipeline` SBOM and signing in the pipeline [REUSED planned elsewhere]: Generate an SBOM and sign the image in CI.
- `40-devsecops-shared/112-dso-verify-before-deploy` Verify before deploy, and the AI supply-chain report [REUSED planned elsewhere]: Refuse to deploy an unsigned or unverified image.
- `40-devsecops-shared/117-dso-gates-approvals` Gates, exceptions and environment approvals [REUSED planned elsewhere]: Which findings block a release, how exceptions are recorded and who approves.

### 11. Delivering infrastructure (3)
- `54-cicd-gitops/47-cig-app-vs-infra` Application and infrastructure pipelines: what differs: Why infrastructure changes need a plan, a review and a separate gate, and how the two pipelines hand over to each other.
- `29-terraform-aws/33-tfa-github-actions-oidc` GitHub Actions with OIDC: plan on pull request, apply on approval [REUSED planned elsewhere]: Terraform fmt, validate and plan on every pull request, apply only after approval.
- `29-terraform-aws/41-tfa-ai-review-pull-requests-plan` AI review of a pull request's plan in GitHub Actions [REUSED planned elsewhere]: An AI comment that explains the plan, checked by a person before apply.

### 12. Deploying to Kubernetes (4)
- `54-cicd-gitops/48-cig-kind-cluster` A local Kubernetes cluster for the delivery labs: Create the kind cluster with an ingress and a local registry, deploy the course app by hand once and check it in the browser.
- `54-cicd-gitops/49-cig-helm-chart` Package the course app as a Helm chart: Write a small chart, lint and render it, and see exactly what Kubernetes will receive before anything is installed.
- `54-cicd-gitops/50-cig-deploy-verify` Deploy from the pipeline and verify the rollout: Deploy the chart from the pipeline, wait for the rollout, check readiness and a smoke test, and fail the job when the app isn't healthy.
- `54-cicd-gitops/51-cig-helm-rollback` Roll back a failed Helm release: Ship a broken release on purpose, watch the probes catch it and roll back to the last good revision from the pipeline and by hand.

### 13. GitOps with Argo CD (6)
- `54-cicd-gitops/52-cig-gitops-principles` GitOps principles: Git as the source of truth: Push-based and pull-based delivery side by side, and the four GitOps principles shown with a cluster that corrects a manual change.
- `54-cicd-gitops/53-cig-argocd-install` Install Argo CD and deploy your first application: Install Argo CD, connect a Git repository with the course app's manifests and sync it, then follow the change from commit to running pod.
- `54-cicd-gitops/54-cig-argocd-sync` Sync policies, self-heal and pruning: Turn on automated sync, self-heal and prune, make a manual change in the cluster and watch Argo CD put it back.
- `54-cicd-gitops/55-cig-argocd-drift-health` Diagnose drift, health and sync failures in Argo CD: Read OutOfSync, Degraded and failed sync states, find the cause from events and diffs and fix it in Git, not in the cluster.
- `54-cicd-gitops/56-cig-argocd-appsets` Many environments with app-of-apps and ApplicationSets: Generate one application per environment from a single ApplicationSet and add a new environment with one pull request.
- `40-devsecops-shared/120-dso-argocd-security` Argo CD security: projects, RBAC, repo credentials and cluster limits [REUSED planned elsewhere]: Restrict what each team can deploy where.

### 14. GitOps with Flux (5)
- `54-cicd-gitops/57-cig-flux-bootstrap` Bootstrap Flux on your cluster: Bootstrap Flux into a Git repository, see the controllers it installs and deploy the course app from a Kustomization.
- `54-cicd-gitops/58-cig-flux-reconcile` Sources, Kustomizations and reconciliation in Flux: Control intervals, dependencies and health checks, force a reconcile and read the status of every object.
- `54-cicd-gitops/59-cig-flux-image-automation` Promote a new image through a reviewed pull request with Flux: Let Flux detect a new image and open a pull request with the change, so a person still reviews every promotion.
- `54-cicd-gitops/60-cig-flux-troubleshoot` Diagnose a Flux reconciliation failure, and choose between Flux and Argo CD: Fix a broken source and a failing Kustomization from the events and logs, then compare Flux and Argo CD for your team.
- `40-devsecops-shared/121-dso-gitops-secrets` Secrets in GitOps: SOPS, Sealed Secrets and ESO [REUSED planned elsewhere]: Keep secrets out of plain Git while still using GitOps.

### 15. Progressive delivery (4)
- `54-cicd-gitops/61-cig-rolling-updates` Rolling updates and their limits: Tune maxSurge and maxUnavailable, watch a rolling update under load and see why it can't stop a bad version reaching every user.
- `54-cicd-gitops/62-cig-blue-green` Blue-green releases with Argo Rollouts: Run two versions side by side, preview the new one, switch traffic in one step and switch back just as fast.
- `54-cicd-gitops/63-cig-canary-analysis` Canary releases with automated analysis: Send a small share of traffic to the new version, let an analysis on Prometheus metrics decide and watch a bad canary roll back by itself.
- `54-cicd-gitops/64-cig-flagger` Canary releases with Flagger and Flux: Do the same canary with Flagger in a Flux setup, compare it with Argo Rollouts and choose one for your stack.

### 16. Environments, promotion and notifications (6)
- `54-cicd-gitops/65-cig-env-strategy` Environment strategy: dev, staging and production in Git: Folders, branches or repositories for environments: what each costs, and why this course uses folders with Kustomize overlays.
- `54-cicd-gitops/66-cig-kustomize-promotion` Promote a release from dev to staging to production with pull requests: Change only the image digest in an overlay, open one pull request per environment and keep a reviewed record of every promotion.
- `40-devsecops-shared/123-dso-multi-env` Multi-environment promotion with approvals [REUSED planned elsewhere]: Approvals and checks between environments.
- `54-cicd-gitops/67-cig-audit-rollback` Who deployed what: the audit trail and rollback from Git: Answer what is running, who approved it and when from Git, the pipeline and the cluster, then roll production back with a revert.
- `54-cicd-gitops/68-cig-notifications` Pipeline notifications in Slack, Microsoft Teams and Mattermost: Create incoming webhooks on screen, store them as secrets and send failure and success messages to the right channel without noise.
- `18-automation-n8n/06-n6-n8n-deploy-notifications-live` Deployment notifications from CI with n8n [REUSED video exists]: Route deployment events through an n8n workflow.

### 17. Troubleshooting and measuring delivery (5)
- `54-cicd-gitops/69-cig-ts-missing-artifact` Troubleshooting: the artifact that isn't there: A deploy job that can't find its artifact: trace it to the producing job, the retention rule and the path, and fix it for good.
- `54-cicd-gitops/70-cig-ts-cache` Troubleshooting: a cache that hides a broken build: Tests pass in CI and fail locally: find the stale cache, fix the key and add a check so it can't happen silently again.
- `54-cicd-gitops/71-cig-ts-expired-credential` Troubleshooting: an expired or revoked credential: A deploy fails with an authorization error: read the evidence, rotate the credential safely and move the job to short-lived OIDC credentials.
- `54-cicd-gitops/72-cig-ts-failed-rollout` Troubleshooting: recover a failed rollout: A release stuck at half its pods: diagnose it with events, logs and rollout status, roll back and write a short incident note.
- `54-cicd-gitops/73-cig-dora-metrics` Measure delivery with the DORA metrics: Compute deployment frequency, lead time, change failure rate and recovery time from your own pipeline and Git history, and decide what to improve first.

### 18. AI and agents in your pipelines (8)
- `54-cicd-gitops/74-cig-ai-generate-pipeline` Generate a pipeline with AI, then prove it is right: Give an AI assistant written requirements, get a workflow, then validate it with actionlint, a dry run and a permissions review that catches what the AI got wrong.
- `18-automation-n8n/22-n22-n8n-ai-cicd-live` AI in CI/CD: explain a failed pipeline and suggest the fix [REUSED video exists]: An AI summary of a failed run with a suggested fix that a person checks.
- `18-automation-n8n/23-n23-n8n-ai-pr-review-live` Review pull requests with AI, a human still decides [REUSED video exists]: An AI review comment on every pull request; the merge stays a human decision.
- `26-llmops/08-llmops-08-eval-gate-github-actions` An evaluation gate in GitHub Actions that blocks a bad prompt [REUSED video exists]: When the change is an AI prompt, an evaluation suite becomes the gate.
- `20-mcp/01-m1-what-is-mcp` What MCP is and why every platform adopted it [REUSED video exists]: The protocol that lets AI agents use tools.
- `54-cicd-gitops/75-cig-mcp-ci-readonly` A read-only MCP connection to your CI: build status and logs: Connect an agent to the pipeline through a read-only MCP server with a scoped token, ask about a failed build and check its answer against the log.
- `54-cicd-gitops/76-cig-agent-pipeline-patch` An agent proposes a pipeline fix as a pull request, a person merges: Let the agent draft a fix on a branch, run the pipeline on it, review the diff and reject one change that would have widened permissions.
- `54-cicd-gitops/77-cig-prompt-injection-logs` Prompt injection through build logs, tested with synthetic data: Plant a malicious instruction in a synthetic log, see how an unguarded agent reacts and add the limits that keep it read-only.

### 19. Capstone projects (4)
- `54-cicd-gitops/78-cig-capstone-jenkins` Capstone 1: a Jenkins delivery chain to Kubernetes: Build, scan, sign and promote the course app with Jenkins to a Kubernetes cluster with approvals, a failure drill and a clean-up.
- `54-cicd-gitops/79-cig-capstone-gha-argocd` Capstone 2: GitHub Actions and Argo CD with a canary release: Deliver the course app from pull request to a canary in production with GitHub Actions, Argo CD and Argo Rollouts, AI review included.
- `54-cicd-gitops/80-cig-capstone-gitlab-flux` Capstone 3: GitLab CI/CD and Flux with image automation: Run the same delivery with GitLab CI/CD and Flux, promotion by reviewed merge requests and a rollback drill.
- `54-cicd-gitops/81-cig-capstone-compare` Capstone review: one app, three platforms, your recommendation: Compare the three capstones on speed, cost, security and effort, and write the recommendation you would give your own team.

### 20. Final assessment and next steps (2)
- `54-cicd-gitops/82-cig-final-assessment` Final assessment: Prove your knowledge.
- `54-cicd-gitops/83-cig-whats-next` What to learn next: Review the skills you built, keep your pipelines as a portfolio and choose the next course.

## What was removed from the owner's spec, and why
- **Production-process boilerplate**: agent workflow, reusable lesson architecture, recording storyboard, deliverable
  list, demo planning template, release gates. They already live in docs/COURSE_STANDARD.md and the video repository's
  VIDEO_PRODUCTION_STANDARDS.md (rule 48) and apply to every lesson anyway.
- **Inflated counts**: 80 demos + 80 independent exercises + 40 troubleshooting challenges + 20 ten-question module
  assessments + 3 forty-question mock exams. Replaced by 100 lessons, each with its lab (which includes the independent
  variation and solution) and quiz, plus module and final assessments. The 40 "troubleshooting challenges" are folded
  into the lessons as the controlled failure each hands-on lesson already shows. The three cumulative mock exams are
  dropped: this is not a certification course; one final assessment covers the objectives.
- **Generic placeholder demos** (every demo had identical "show initial state… AI activity… independent exercise" text):
  rewritten as concrete, distinct lessons with a real task and result, or dropped.
- **Duplicate inside the spec**: "Run Python virtual environment" (01-03) and "Create virtual environment" (08-01) are one
  lesson (39). "Implement dry-run" appears in Bash and Python: kept once per language (20, 56) because the techniques differ.
- **Separate demo "Set up VS Code and shell"** split into the reused VS Code tour plus one short Bash/Python-specific
  extension lesson; general VS Code teaching stays in the VS Code Masterclass.
- **Proposed certificate policy, capstone weighting (30/20/15/15/10/10) and "Production Expert" title**: dropped. The
  course gets the platform's standard completion certificate (rule 31); "expert" claims are not allowed (§3a). Title
  shortened to the catalogue pattern (≤ 60 characters).
- **Added** (gaps a working engineer needs that the spec skipped): arrays and parameter expansion (10), ShellCheck/shfmt
  (21), Bats tests (22), flock and overlapping jobs (27), "When to switch from Bash to Python" (32), subprocess safety
  (38), configuration and secrets (43), regex log parsing (47), packaging with pipx (57), measuring before optimising (65),
  cloud CLI `--query` scripting (66).

## Reused lessons (published, not re-recorded)
| Lesson | From | Used here |
|---|---|---|
| `22-vscode/03-vsc-03-interface-tour` | VS Code Masterclass | Module 1, the editor |
| `16-cloud-labs/01-cloud-cli-setup-live` | AI for DevOps on AWS / Azure | Module 14, AWS and Azure CLI set-up |
| `21-claude-code/01-cc1-claude-md-in-depth` | VS Code Masterclass, AI for DevOps | Module 17, agent instruction files |
| `21-claude-code/03-cc2-claude-folder-live` | VS Code Masterclass, AI for DevOps | Module 17, agent permissions |

Considered and not reused: `21-claude-code/02-cc1-claude-md-live` (overlaps 01 for this audience); the planned
`51-agents-cli/*` lessons (tied to the StatusDesk ticket project, not recorded yet; the AI Agents & CLI Masterclass is a
related course instead); `18-automation-n8n` (different tool, related course only); `19-ai-cicd/01` (AI in pipelines in
general; module 16 here is scripting, not AI). Lesson 77 (webhook notification) stays new: the n8n lessons send through
n8n, this one is a plain script.

## Environment and cost
- Local first: WSL 2, macOS or a Linux VM with Bash 5, Python 3 (3.12 or newer, versions fixed at recording), Git, jq,
  curl, ShellCheck, shfmt, Bats, Ruff, mypy, pytest. A mock HTTP API and synthetic logs in the OpsKit repo. Cost: none.
- Kubernetes module: a local kind cluster (needs Docker or Podman, about 4 GB free memory). Cost: none.
- CI lessons: a free GitHub account (public repository or the free Actions minutes).
- Cloud module: read-only only (ReadOnlyAccess-style role on AWS, Reader on Azure) against a sandbox the learner owns,
  with a budget alert; listing resources costs nothing, the cost report uses synthetic billing data. Optional.
- AI lessons: an AI coding assistant or model API key is optional; every lab runs with the local mock model. Never send
  real credentials, customer data or private logs to a model.
- Verify versions (Bash, Python, boto3, azure-identity, kubernetes client, Ruff, uv) on the official pages at recording.

## Open questions for the owner
1. **Price** (`priceCents` is null). The comparable paid masterclasses are $49.99–$99.99.
2. **Title**: "AI-Powered DevOps Automation with Bash and Python" (catalogue pattern) instead of the spec's "AI-Powered
   Bash & Python Automation Masterclass for DevOps Engineers: From Beginner to Production Expert" (too long, "expert"
   not allowed). OK?
3. **Category**: create `scripting-automation` "Scripting & Automation", or use the existing `automation-n8n`/developer-tools?
4. **Cover and sharing banner**: to design separately (night-blueprint, own colour and a terminal/script subject drawing).
5. **Cloud module**: keep both AWS and Azure in one course (as the spec does, read-only), or AWS only to shorten it?
6. **Size**: 100 lessons / ~17 h. If you want a shorter course, modules 13 (concurrency) and 18 (calling AI models) are
   the first candidates to trim or merge.
7. **Free starter**: should modules 1–3 (Welcome, Bash basics, text pipelines) also be offered later as a free
   "Bash for DevOps" gateway course (rule 3c), reusing the same recordings?
