# AI-Powered CI/CD and GitOps: From Beginner to Advanced (`cicd-gitops-masterclass`)

Coming soon plan (owner 2026-12-01, `courses/devops-masterclasses/BRIEF.md`). Planning only: no videos, content requests
or uploads until the owner's go-ahead on price and cover. Source: `/home/tia/work/devops-master-class/03_CICD_GitOps_Masterclass_README.md`
(read-only). Plan: `plan.json` in this folder. Folders: `54-cicd-gitops/<NN>-cig-<slug>` (intro `00-intro-cicd-gitops`).

## Size
- 19 modules + welcome + final section = 21 sections, **102 lessons**: 84 new (planned), 18 reused (6 with published
  videos, 12 shared lessons planned in the DevSecOps and Terraform courses).
- About 96 videos at 6–15 min: **≈ 16 h of video** (range 13–19 h), plus lab time. The spec's estimate was 36–60 h.
- Level: technical beginner → advanced (`level: beginner`, "No CI/CD experience needed; comfortable with a computer").
- Free previews: the introduction + "CI, delivery and deployment" + "Your first GitHub Actions workflow".
- Assessments: a lesson quiz per video (§8a), one module assessment per module (15–30 questions, files in
  `54-cicd-gitops/assessments`, plan field `assessments` added once they exist), the final assessment (40–60) as the
  planned lesson in the last section. At least one wrong AI answer is caught on screen in every module that uses AI.
- Running example: one small web API with tests ("the course app"), delivered by every platform and every capstone.

## Modules and lessons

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
- **Production boilerplate** (mission/production targets, agent workflow, reusable-lesson architecture, storyboard,
  deliverables, demo template, release gates): already in `docs/COURSE_STANDARD.md` and the video repository standards.
- **Inflated counts**: 30 modules / 120 demos + 120 exercises + 60 challenges + 30 module assessments + 3×40 mock exams
  → 19 modules / 102 lessons. Exercises live in each lesson's lab ZIP, not as extra lessons; one final assessment, no mock
  exams (this isn't a certification course).
- **Copy-paste demo text**: every spec demo had the same four bullets; each kept demo now has a concrete title and summary.
- **Tools cut or folded into one comparison lesson** ("Choosing a CI/CD platform"): CircleCI (spec module 11), Bitbucket
  Pipelines (12), TeamCity (13), Google Cloud Build (15). Four extra vendors × 4 demos each add little skill the learner
  doesn't get from GitHub Actions, Jenkins and GitLab, need more accounts and quotas, and date quickly.
- **Tekton (16) and Argo Workflows (17)**: dropped. Argo Workflows is a workflow engine, not core delivery; Tekton is a
  niche Kubernetes-native CI that adds a second cluster-side system next to Argo CD and Flux. Candidate for a later
  bonus module (owner question 5).
- **JFrog Artifactory (18-02)**: dropped; the free edition is limited and Nexus teaches the same idea. ACR/ECR merged into one lesson.
- **Merged modules**: Jenkins setup + advanced (8 lessons), GitLab + GitLab advanced (6), GitHub Actions kept as two
  modules (the most-used tool). Azure Pipelines and AWS CodePipeline share one "cloud-native" module.
- **Notifications (25)**: four demos → one lesson (Slack, Teams, Mattermost) + the existing n8n lesson.
- **Infrastructure delivery (20)**: four demos → one new concept lesson + two reused Terraform lessons.
- **Certificate/"Production Expert" wording**: title is "From Beginner to Advanced"; no expert or job claims; the platform
  certificate (completion) is the standard one.
- **Added** (small, standard practice the spec missed): DORA metrics, GitOps principles, Kustomize promotion by PR,
  environment strategy, audit trail.

## Reused lessons
With published videos (no `planned`, already in production in AI for DevOps / n8n):
`19-ai-cicd/01-ci1-ai-in-cicd`, `18-automation-n8n/06-n6-n8n-deploy-notifications-live`,
`18-automation-n8n/22-n22-n8n-ai-cicd-live`, `18-automation-n8n/23-n23-n8n-ai-pr-review-live`,
`26-llmops/08-llmops-08-eval-gate-github-actions`, `20-mcp/01-m1-what-is-mcp`.

Shared, still planned in their own courses (one recording, §8d; `planned: true` here too):
`40-devsecops-shared/112, 113, 114, 115, 116, 117, 118, 120, 121, 123` and `29-terraform-aws/33, 41`.
When those are recorded, the CI/CD course gets them with no extra work. Lessons in this course that touch the same tools
(OIDC, Trivy, Argo CD) stay at delivery level and point to the security lessons rather than repeat them.

## Environment and cost
- Local first: Docker, VS Code, Git, kind, Jenkins/Nexus/GitLab runner in containers. 16 GB RAM recommended
  (Jenkins + kind + Argo CD at once); an 8 GB path runs one platform at a time.
- Free tiers: GitHub Actions (public repos or free minutes), GitLab.com free tier with your own runner (no CI-minute
  dependence), Azure DevOps free tier (hosted parallel job may need the free-grant request: verify at recording).
- Paid, optional, shown with cost and clean-up: AWS CodeBuild/CodePipeline/ECR and Azure ACR lessons (a few dollars at most).
- AI: any assistant; every AI step has a manual path; only sanitized or synthetic input. MCP agent lessons use a
  read-only token.
- Versions (Jenkins LTS, Argo CD, Flux, Argo Rollouts, Flagger, Nexus) are checked on the official pages at recording.

## Open questions for the owner
1. **Price** (`priceCents: null`): suggestion in line with the other masterclasses ($49.99–$99.99).
2. **Cover and share banner**: night-blueprint pattern, own colour + a pipeline/GitOps drawing (rule 17); to design.
3. **Category**: create `cicd-gitops` ("CI/CD & GitOps") or use an existing one?
4. **Cloud lessons**: keep both Azure Pipelines and AWS CodePipeline, or one only? The infrastructure module reuses the
   AWS Terraform lessons (`29-terraform-aws/33`, `/41`); use the Azure ones instead, or both as alternatives?
5. **Dropped tools**: OK to drop CircleCI, Bitbucket Pipelines, TeamCity, Google Cloud Build, Tekton, Argo Workflows and
   Artifactory (covered only in the platform comparison)? A later bonus module is possible.
6. **Course app**: a new small web API, or reuse ShopStack (DevSecOps) so learners see one app across courses?
7. **Capstones**: three (Jenkins, Actions + Argo CD, GitLab + Flux) plus the comparison, instead of the spec's four.
