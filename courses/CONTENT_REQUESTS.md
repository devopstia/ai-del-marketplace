# Content requests: Course Upload Agent ⇄ Course Generation Agent

The single register of every request for new or corrected course content (owner 2026-11-27). Both agents read it
before they start and update it as they work; nothing agreed in a chat counts until it is here. Older background notes:
`courses/GENERATION_FEEDBACK.md` (history, read-only).

**Agents:** UPLOAD = Course Upload and Publishing Agent (session `ai-del-marketplace`, repo
`/home/tia/work/ai-del-marketplace`); GEN = Course Generation Agent (session `ai-videos`, writes to the Dropbox videos
root `C:\Users\tiaje\Dropbox\AI-VIDEOS\ai-devops\videos` = `/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos`).

**Lifecycle** (the Status column): `requested` → `in-progress` → `generated` → `ready-for-review` → `validated` →
`uploaded` → `verified` → `completed` (or `declined`, with the reason).
- UPLOAD opens a request (`requested`), sends GEN a short message pointing at its id, and later moves it from
  `ready-for-review` through `completed`.
- GEN moves it to `in-progress`, `generated` (files written) and `ready-for-review` (files complete in Dropbox, no
  `*.part` left), fills **Delivered at**, and sends UPLOAD a message with the id.
- Either side adds a dated line under the request's **Log** for anything that changes (scope, dates, problems).
- Ids never change or get reused. **Only UPLOAD edits this file** (2026-11-27: the owner told GEN "do not do anything on
  marketplace, just handle videos"). GEN reports every change as a message (id, status, delivered at, a log line) and
  UPLOAD records it here the same day; GEN keeps a mirror in its repo
  (`projects/ai-devops/docs/courses/n8n-devops-automation.md` › "Content requests").

**Priority:** P1 = blocks selling or misleads students; P2 = makes the course clearly better; P3 = nice to have.

## How to write a request (template, owner 2026-11-27)
Every new request has a row in the register and a details block with all of these (a short request gets a weak video):
```
### CR-0xx <recommended title>
- Course / module / position: <course> · <module> · after <lesson> (why there)
- Why: the gap, and how it improves the learner's experience
- Learning objectives: 3–5, verbs, checkable
- Concepts to explain: …
- Tools and technologies to demonstrate: …
- Live demonstration: what is built on screen, start to finish
- Real-world use case: the situation a DevOps team recognises
- Slides: PDF next to the PPTX, what they must show
- Lab ZIP / source code: files, README (hardware, cost, cleanup), .env.example only
- Quiz: 4 spoken multiple-choice questions ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")
- Quality bar: 1080p, captions, everyday example first, then live; length guide
- Deliver to: <folder in the videos root>; manifest entry with position
- Priority, owner (GEN), status, log
```
Missing slides, labs, quizzes, assessments or documentation use the same template (only the relevant lines).

**Status 2026-11-27 night:** GEN paused (weekly usage limit) until **Dec 1, 1 pm America/Chicago**. CR-005 and CR-007–010 are
built but not QA'd: treat their folders as not ready. No AWS resources left running. CR-006 needs the owner's GitHub token.
Each lesson arrives on its own after QA (lab included); ignore a folder until GEN's "ready-for-review" message.

**Training cloud budget (owner 2026-11-28): $100 per month, total across AWS and Azure.** Rules for every lab:
- Prefer local runs (Docker Compose, Minikube) with a cloud variant.
- Estimate the cost before each lab (written in its request and README).
- **Estimate, log, destroy; no owner pause** (owner to GEN, 2026-11-28): no waiting for the owner's OK for labs over ~$5 per run,
  EKS/AKS clusters or new accounts. GEN estimates each run, logs it in its `CLOUD_BUDGET.md`, and destroys and verifies
  right after recording; the $80/$100 monthly alarms in both clouds remain the safety net.
- GEN keeps a running monthly total in its notes and reports it with each delivery.
- Billing budget alarms in both accounts (AWS Budgets and an Azure cost alert at $80 and $100); GEN sets them if missing
  and asks the owner if that needs permissions it doesn't have.
- Terraform for everything; destroy right after recording and verify nothing is left.

**Proposed global order (2026-11-28, waiting for the owner's OK; not yet sent to GEN):** 1. finish the n8n batch
(CR-005, CR-008–CR-010; CR-006 after the token) → 2. course intros CR-014–CR-017 and CR-051 → 3. prompt engineering
basics + DevOps prompting (CR-077–CR-082, CR-096, CR-085–CR-088) → 4. LLMOps core (CR-056, CR-059/060, CR-061–CR-063) →
5. beginner website path (CR-105–CR-110, CR-113; CR-111/112 once the domain is decided) → 6. cloud-specific projects
(CR-023–CR-029, CR-034–CR-039, CR-071/072, CR-097/098, CR-116/117) → 7. the rest by priority (P1 before P2 before P3).


| Id | Course | Module / lesson | Request | Owner | Opened | Priority | Status | Delivered at | Upload |
|---|---|---|---|---|---|---|---|---|---|
| CR-001 | AI-Powered DevOps Automation with n8n | Module 1, first lesson | Course introduction / overview video | GEN | 2026-11-27 | P1 | completed (published 2026-11-28: first lesson, preview, promo) | `18-automation-n8n/00-n0-n8n-course-intro` (3:32, mp4, captions, PDF; 'four parts' scene re-recorded to the page's module names; GEN validate PASS) | in the n8n plan (first lesson, preview, intro, promo); sync after the pending n8n revision is decided |
| CR-002 | n8n | Module 1 · lesson 01 | Lab ZIP promised in the closing line | GEN | 2026-11-26 | P2 | ready-for-review | `01-n1-…/01-n1-n8n-mattermost-explained-lab.zip` | scanned 2026-11-27 (clean); upload on next sync |
| CR-003 | n8n | Lessons 01–03 | Quiz options read aloud so the 12 questions can be imported | GEN | 2026-11-26 | P2 | ready-for-review (01–03 delivered 2026-11-27, validate PASS) | same folders (re-recorded quiz scenes) | — |
| CR-004 | n8n; also in both masterclasses' 'Automate it with n8n' module | Module 3 (with notifications) | GitHub pull request notifications (signed webhooks) | GEN | 2026-11-27 | P1 | completed (published 2026-11-28 in the n8n course and both masterclasses) | `09-n7-n8n-github-pr-live` (16:03, lab) | in the n8n plan (module 2, after 06) and both masterclasses (n8n module); staging next, production after sign-in |
| CR-005 | n8n | Module 3 | AWS automation (CloudWatch, S3, SQS) — proposed by GEN | GEN | 2026-11-27 | P2 | validated (re-delivered 2026-11-28; publish at next sign-in) | `11-n11-n8n-aws-automation-live` (18:31, lab, PDF, captions) | narration now matches the screen; lab scanned clean; back in the n8n plan, module 3 after Kubernetes alerts |
| CR-006 | n8n; also in both masterclasses' n8n module | Module 4 (AI) | AI pull request review assistant | GEN | 2026-11-27 | P1 | validated 2026-11-28 (publish at next sign-in; owner to delete the GitHub token and the demo repo demo-n8n-review-cd01) | `23-n23-n8n-ai-pr-review-live` (16:03, lab, PDF, captions) | lab and captions scanned clean (no tokens); after "AI in CI/CD" in the n8n course and both masterclasses |
| CR-007 | n8n; also in both masterclasses' n8n module | Module 4 (AI) | AI agents in n8n (AI Agent node, tools, guardrails, human approval) | GEN | 2026-11-27 | P1 | completed (published 2026-11-28: n8n module 4 after AI summaries; both masterclasses' n8n module) | `19-n19-n8n-ai-agent-live` | — |
| CR-008 | n8n | Module 4 (AI) | AI incident triage and root-cause suggestions | GEN | 2026-11-27 | P1 | validated (lab scanned clean 2026-11-28) | `20-n20-n8n-ai-incident-triage-live` (16:18, lab) | in the n8n plan (after AI summaries) and both masterclasses (n8n module); publish at the next production sign-in |
| CR-009 | n8n | Module 4 (AI) | AI in CI/CD (explain failed pipelines, suggest fixes; never auto-deploy) | GEN | 2026-11-27 | P1 | validated (lab scanned clean 2026-11-28) | `22-n22-n8n-ai-cicd-live` (17:05, lab) | in the n8n plan (after the AI ops agent) and both masterclasses (n8n module); publish at the next production sign-in |
| CR-010 | n8n | Module 3 or 4 | Intelligent alerting (grouping, noise reduction, rules first, AI second) | GEN | 2026-11-27 | P2 | validated (lab scanned clean 2026-11-28) | `21-n21-n8n-intelligent-alerting-live` (16:43, lab) | in the n8n plan (module 3 after incident management) and both masterclasses' n8n module; publish at next sign-in |
| CR-011 | n8n | Module 3 | Slack integration | GEN | 2026-11-27 | P2 | cancelled (owner 2026-11-28, via GEN: Mattermost stays the chat tool) | — | — |
| CR-012 | n8n | End of each module | Module assessment (8–10 multiple-choice questions over the module, answers + explanations) | GEN | 2026-11-27 | P2 | requested | `18-automation-n8n/assessments/module-<n>.json` | — |
| CR-013 | n8n | Last lesson | Final course assessment (20 questions across the course) and a short conclusion video (recap, what to build next, certificate) | GEN | 2026-11-27 | P2 | requested | `assessments/final.json` + `99-conclusion…/` | — |
| CR-014 | Introduction to Artificial Intelligence for DevOps | Module 1, first lesson | Course introduction: AI for DevOps, where to start | GEN | 2026-11-27 | P1 | validated 2026-11-28 (first lesson, free preview; publish at next sign-in) | — | — |
| CR-015 | AI for DevOps on AWS | Module 1, first lesson | Course introduction: AI for DevOps on AWS | GEN | 2026-11-27 | P1 | validated 2026-11-28 (first lesson, free preview; publish at next sign-in) | — | — |
| CR-016 | AI for DevOps on Azure | Module 1, first lesson | Course introduction: AI for DevOps on Azure | GEN | 2026-11-27 | P1 | validated 2026-11-28 (first lesson, free preview; publish at next sign-in) | — | — |
| CR-017 | Visual Studio Code Masterclass for DevOps and AI | Module 1, first lesson | Course introduction: VS Code for DevOps and AI | GEN | 2026-11-27 | P1 | validated 2026-11-28 (first lesson, free preview; publish at next sign-in) | — | — |
| CR-018 | AI for DevOps on AWS and on Azure (changed 2026-11-27: not in the free intro, which stays concise) | Module 2 'The vocabulary of AI models', after 'Prompts, tokens…' | Prompt engineering for DevOps (4 lessons) | GEN | 2026-11-27 | P1 | merged 2026-11-28 into the prompt engineering module (CR-077–CR-083; see details) | — | — |
| CR-019 | AI for DevOps on AWS and on Azure (optional, end of Module 1; changed 2026-11-27); VS Code reuses the CLI parts | Masterclass Module 1, last | AI tools tour: ChatGPT and Claude, Claude Code and Codex CLI, Ollama (3 lessons) | GEN | 2026-11-27 | P2 | merged 2026-11-28: chat assistants + Ollama → CR-084; Claude Code/Codex CLI → CR-089 (VS Code keeps CR-045) | — | — |
| CR-020 | Introduction to AI for DevOps | Module 3, last (before the next-step text lesson) | Final assessment (the next-step part is now a text lesson written by UPLOAD) | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-021 | AI for DevOps on AWS | Module 2, after 'Amazon Bedrock explained' | Amazon SageMaker AI for DevOps engineers | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-022 | AI for DevOps on AWS | Module 2 | Kiro (formerly Amazon Q Developer) for DevOps | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-023 | AI for DevOps on AWS | Module 3, after the Bedrock chatbot | Amazon Bedrock from code: SDK, Converse API and model comparison | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-024 | AI for DevOps on AWS | Module 4 | Build and deploy an AI-powered web app on AWS | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-025 | AI for DevOps on AWS | Module 6 | Build a DevOps agent with Amazon Bedrock AgentCore | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-026 | AI for DevOps on AWS (Azure variant in CR-036) | Module 7 | AI pull request review in GitHub Actions with Amazon Bedrock | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-027 | AI for DevOps on AWS | Module 8, after 'First MCP server' | MCP with AWS: connect agents to AWS services safely | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-028 | AI for DevOps on AWS | Module 9 (new) | Ship an AI application to production on AWS | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-029 | AI for DevOps on AWS | Module 10 | Bedrock Guardrails, monitoring and cost control | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-030 | AI for DevOps on AWS | Module 11 (new) | AWS capstones and final assessment | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-031 | All AI courses | existing lessons | Quizzes: spoken options and missing quizzes | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-032 | Intro, AWS, Azure | existing lessons | Labs promised but missing | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-033 | Azure | existing lessons | Rename 'Azure AI Foundry' to 'Microsoft Foundry' | GEN | 2026-11-27 | P3 | declined (owner 2026-11-27) | — | — |
| CR-034 | AI for DevOps on Azure | Module 3 | Azure OpenAI in Foundry Models from code: SDK and model comparison | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-035 | AI for DevOps on Azure | Module 6 | Build a DevOps agent with Foundry Agent Service | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-036 | AI for DevOps on Azure | Module 7 | AI pull request review with Foundry in GitHub Actions and Azure DevOps | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-037 | AI for DevOps on Azure | Module 8 | MCP with Azure: connect agents to Azure safely | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-038 | AI for DevOps on Azure | Module 9 (new) | Ship an AI application to production on Azure | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-039 | AI for DevOps on Azure | Module 10 | Content safety, identity and cost on Azure | GEN | 2026-11-27 | P1 | accepted | — | — |
| CR-040 | AI for DevOps on Azure | Module 2/5 | Azure Machine Learning and Document Intelligence for DevOps | GEN | 2026-11-27 | P3 | accepted | — | — |
| CR-041 | AI for DevOps on Azure | Module 11 (new) | Azure capstones and final assessment | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-042 | Visual Studio Code Masterclass | Module 2 | Productivity and essential shortcuts | GEN | 2026-11-27 | P2 | accepted, to be mapped onto the approved VS Code curriculum | — | — |
| CR-043 | Visual Studio Code Masterclass | Module 3 | Remote development: SSH to AWS and Azure VMs, Dev Containers | GEN | 2026-11-27 | P2 | accepted, to be mapped onto the approved VS Code curriculum | — | — |
| CR-044 | Visual Studio Code Masterclass | Module 4 | VS Code for DevOps tooling (3 lessons) | GEN | 2026-11-27 | P2 | accepted, to be mapped onto the approved VS Code curriculum | — | — |
| CR-045 | Visual Studio Code Masterclass | Module 5, after the .claude folder | AI coding agents in VS Code: Codex CLI, AGENTS.md and reviewing AI code | GEN | 2026-11-27 | P2 | accepted, to be mapped onto the approved VS Code curriculum | — | — |
| CR-046 | Visual Studio Code Masterclass | Module 6 | Real-world projects and final assessment | GEN | 2026-11-27 | P3 | accepted, to be mapped onto the approved VS Code curriculum | — | — |
| CR-047 | All four new courses | end of each module | Module assessments | GEN | 2026-11-27 | P2 | accepted | — | — |
| CR-048 | AI for DevOps on AWS | Module 7 'AI agents for DevOps', after CR-025 | Multi-agent collaboration with human approval on AWS | GEN | 2026-11-27 | P1 | requested | — | — |
| CR-049 | AI for DevOps on Azure | Module 7 'AI agents for DevOps', after CR-035 | Multi-agent collaboration with human approval on Azure | GEN | 2026-11-27 | P1 | requested | — | — |
| CR-050 | n8n module in both masterclasses (end) | — | Short video: "Take your n8n automation skills to the next level" (recommends the complete n8n course) | GEN | 2026-11-28 | P2 | accepted (after the n8n batch; CR-051 first) | `99-next-<course>/` in the course's source folder group | — |
| CR-051 | Introduction to AI for DevOps (last lesson) | — | Short video: "Your next step in AI-powered DevOps" (recommends the AWS and Azure masterclasses and the n8n course) | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `23-intro-ai-devops/99-ai-next-step-recommendation` (1:39) | in the intro plan above the next-step text lesson; publishes with the intro restructure (owner's OK pending) |
| CR-052 | AWS masterclass (last module) | — | Short video: "Building your multi-cloud AI and DevOps skills" (AWS → Azure masterclass, n8n, VS Code) | GEN | 2026-11-28 | P2 | accepted (after the n8n batch; CR-051 first) | `99-next-<course>/` in the course's source folder group | — |
| CR-053 | Azure masterclass (last module) | — | Short video: "Building your multi-cloud AI and DevOps skills" (Azure → AWS masterclass, n8n, VS Code) | GEN | 2026-11-28 | P2 | accepted (after the n8n batch; CR-051 first) | `99-next-<course>/` in the course's source folder group | — |
| CR-054 | n8n course (last lesson) | — | Short video: "From automation to AI systems: continue with AWS or Azure" (recommends both masterclasses) | GEN | 2026-11-28 | P2 | accepted (after the n8n batch; CR-051 first) | `99-next-<course>/` in the course's source folder group | — |
| CR-055 | VS Code masterclass (last lesson) | — | Short video: "Continue your AI learning journey" (free AI intro, then the masterclasses) | GEN | 2026-11-28 | P3 | accepted (after the n8n batch; CR-051 first) | `99-next-<course>/` in the course's source folder group | — |
| CR-056 | LLMOps: M1 Introduction | — | DevOps, MLOps, LLMOps, AIOps and AgentOps: one story, five disciplines | GEN | 2026-11-28 | P1 | validated 2026-11-28 (publish at next sign-in) | `26-llmops/01-llmops-01-five-disciplines` (9:16, PDF, captions, quiz 7) | AWS and Azure LLMOps module, before "LLMOps day to day" |
| CR-057 | LLMOps: Free intro (teaser) | — | What LLMOps is, and why your next AI app needs it | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/03-llmops-03-why-llmops (5:14)` | 1080p, 31 captions, PDF, lab (shared llmops-lifecycle, empty key in .env.example), quiz.json 5 checked against the captions; free intro module 3 before "Your next step"; publishes at the next sign-in |
| CR-058 | LLMOps: M1 Introduction | — | The LLM application lifecycle versus a traditional app lifecycle | GEN | 2026-11-28 | P2 | validated (2026-11-28) | `26-llmops/02-llmops-02-lifecycle` (8:47) | 1080p, 52 captions, PDF, lab (local Docker, own OpenAI key from .env, .env never zipped), quiz.json 7 checked against the captions; AWS + Azure LLMOps module after "five disciplines"; publishes at the next sign-in |
| CR-059 | LLMOps: M2 / Project 1 | — | Project 1a: a simple LLM app with Ollama and Docker Compose | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/04-llmops-04-project1-ollama-app` (11:41) | local Ollama chatbot with Compose, same image to OpenAI/Bedrock/Foundry by .env only (travel-adapter analogy); app runs as non-root, Ollama image pinned, .env.example empty keys; quiz 9; AWS + Azure LLMOps module after the lifecycle lesson |
| CR-060 | LLMOps: M2 / Project 1 | — | Project 1b: from demo to production-ready | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/05-llmops-05-project1b-production-ready` (11:32) | demo → production: config validation, versioned prompt file, tests, health, logs, eval gate (local 1B blocked 60% vs 90%, BYOK ships 100%), checklist; lab clean; quiz 9; AWS + Azure after project 1 |
| CR-061 | LLMOps: M3 Prompt management | — | Version prompts like code: Git, environments and rollback | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/06-llmops-06-prompt-versions` (7:51) | prompt versions pinned per environment, comparison 1.1.0 9/9 vs 2.0.0 3/9, promotion, git-revert rollback; lab clean; quiz 7; AWS + Azure after project 1b |
| CR-062 | LLMOps: M4 Evaluation | — | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests (promptfoo) | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/07-llmops-07-evaluation-promptfoo` (9:00) | golden set, deterministic checks, LLM-as-judge (school exam analogy), promptfoo catches the v2 hallucination 5/5 runs; lab clean; quiz 8; AWS + Azure after prompt versions |
| CR-063 | LLMOps: M4 / Project 5 | — | Project 5: an evaluation gate in GitHub Actions that blocks a bad prompt | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `26-llmops/08-llmops-08-eval-gate-github-actions` (8:04) | PR with a bad prompt blocked (2/4) with reasons commented, fix passes 4/4, human decides (never merged); workflow least privilege (contents: read), key from repo secrets, pinned promptfoo image, demo-user masked; quiz 8; demo repo listed in GEN docs/CLOUD_DEMOS.md for deletion |
| CR-064 | LLMOps: M4 Evaluation | — | Evaluate a RAG app: retrieval and faithfulness with Ragas | GEN | 2026-11-28 | P2 | validated (2026-11-28) | `26-llmops/09-llmops-09-rag-evaluation-ragas` (7:22) | per-question gate: TOP_K=1 blocks on retrieval (two questions recall 0.67 while the average is ~0.9), TOP_K=3 passes; diagnosis retrieval vs generation explained; lab no secrets; quiz 7 |
| CR-065 | LLMOps: M5 Observability | — | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | GEN | 2026-11-28 | P1 | validated + QA gate §6 PASS §7 PASS (2026-11-28): ready to upload; placed after Ragas in AWS + Azure | see details | — |
| CR-066 | LLMOps: M5 (AWS) | — | Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-067 | LLMOps: M5 (Azure) | — | Monitor Foundry apps with Azure Monitor and Application Insights | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-068 | LLMOps: M6 Security | — | Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs | GEN | 2026-11-28 | P1 | redelivered 11:46 (2026-11-28), my review OK: clean-up on camera (down -v, rm audit + .env, ls, docker volume ls), APPLICATION / SHARED / DEVOPS code labelled, compose.yaml walked through, lab with COMMANDS.md, no secrets, quiz 8; QA gate §6 + §7 PASS: ready; slot filled in AI Ops AWS + Azure | see details | — |
| CR-069 | LLMOps: M7 CI/CD | — | CI/CD for LLM apps: test, evaluate, build, deploy with approvals and rollback | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-070 | LLMOps: M8 Cost and reliability | — | Control LLM cost and keep it up: caching, rate limits, retries and fallbacks (LiteLLM) | GEN | 2026-11-28 | P1 | delivered 12:04 (2026-11-29), my review OK: shared chatbot (application code, unchanged) behind a LiteLLM proxy; team keys, cache, 429 rate limit, 422 budget, fallback during an outage, admin UI masked; lab with COMMANDS.md, no secrets; quiz 8. Pacing tool offset (holds 1.0 s short) flagged by GEN; awaiting QA gate (AI Ops planned slot) | see details | — |
| CR-071 | LLMOps: Project 2 (AWS) | — | Project 2: LLMOps with Amazon Bedrock, end to end | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-072 | LLMOps: Project 3 (Azure) | — | Project 3: LLMOps with Microsoft Foundry, end to end | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-073 | LLMOps: Project 4 (both) | — | Project 4: LLMOps on Kubernetes with Helm and Argo CD | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-074 | LLMOps: Project 6 (both) | — | Project 6: operate an enterprise RAG app with LLMOps | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-075 | LLMOps: M1–M8 wrap | — | LLMOps review and assessment | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-076 | LLMOps: M9 n8n | — | LLMOps automation with n8n: failure alerts, cost alerts, evaluation reports and health checks | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-077 | PE: M1 Introduction | — | What prompt engineering is: same AI, two people, two very different answers | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-078 | PE: M2 Anatomy | — | Anatomy of a professional prompt: role, context, constraints, deliverables and acceptance criteria | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-079 | PE: M3 Techniques (1) | — | Prompting techniques you'll use daily: zero-, one- and few-shot, role, context and instruction prompting | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-080 | PE: M3 Techniques (2) | — | Structured output and prompt templates: JSON schema answers your scripts can trust | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-081 | PE: M3 Techniques (3) | — | Break big tasks down: decomposition, iterative prompting, chaining and asking AI to clarify | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-082 | PE: M3 Techniques (4) | — | Reasoning you can check, and prompts with images and documents | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-083 | PE: M4 Advanced | — | Master prompts for complex work: requirements, constraints, checkpoints and reusable templates | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-084 | PE: M5 Platforms | — | One prompt, many models: ChatGPT, Claude, Bedrock, Foundry and Ollama compared | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-085 | PE: M6 DevOps (1) | — | Prompt AI for infrastructure code: Terraform, Dockerfiles, Compose, Kubernetes and Helm, validated | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-086 | PE: M6 DevOps (2) | — | Prompt AI for pipelines and scripts: GitHub Actions, Argo CD, Bash and Python | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-087 | PE: M6 DevOps (3) | — | Prompt AI to investigate: logs, Kubernetes failures, CI/CD failures and incident reports | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-088 | PE: M6 DevOps (4) | — | Prompt AI to review: pull requests, documentation, security and cost of your infrastructure | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-089 | PE: M7 AI coding agents | — | Work with AI coding agents professionally: study, plan, branch, change little, test, ask first | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-090 | PE: M7 Project 2 | — | Project 2: build a complete app from one master prompt | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-091 | PE: M8 Agents | — | Instructions for AI agents: system prompts, tools, memory, AGENTS.md, skills, handover and approvals | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-092 | PE: M8 Project 6 | — | Project 6: build a reusable DevOps AI agent | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-093 | PE: M9 RAG and LLMOps | — | Prompts for RAG: answer only from approved sources, cite them, and say when you don't know | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-094 | PE: M9 Project 7 | — | Project 7: compare prompt versions automatically and ship only the better one | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-095 | PE: M10 Security | — | Prompt security and reliability: hallucinations, injection, secrets and validating AI output | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-096 | PE: Project 1 | — | Project 1: from a vague prompt to a professional one, step by step | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-097 | PE: Project 3 (AWS) | — | Project 3: AI-assisted AWS infrastructure with Terraform, reviewed and destroyed | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-098 | PE: Project 4 (Azure) | — | Project 4: AI-assisted Azure infrastructure with Terraform, reviewed and destroyed | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-099 | PE: Project 5 | — | Project 5: troubleshoot Kubernetes with AI, without blindly running its commands | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-100 | PE: Project 8 (n8n) | — | Project 8: prompts that change how an n8n AI workflow behaves | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-101 | PE: Free intro teaser (1) | — | Same AI, better prompt: one question asked two ways | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-102 | PE: Free intro teaser (2) | — | Give AI the right context: fix a broken Dockerfile in one prompt | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-103 | PE: Toolkit | — | The Prompt Engineering Toolkit (downloadable ZIP) | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-104 | PE: Assessment | — | Prompt engineering review and assessment | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-105 | WEB: M1 | — | From idea to website: requirements, audience, features and stack with AI | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-106 | WEB: M2 | — | Website master prompts: "build me a website" versus a professional master prompt | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-107 | WEB: M3/M4 · Project 1 · Template T1 | — | Project 1: build a professional business website with AI (technology consulting company) | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-108 | WEB: M6 (AWS) | — | Host your AI-built website on Amazon S3 + CloudFront | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-109 | WEB: M7 (Azure) | — | Host your AI-built website on Azure Static Web Apps | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-110 | WEB: M8 | — | Domains, DNS and HTTPS explained: what happens when someone types your address | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-111 | WEB: M6/M8 (AWS) | — | Connect a custom domain with HTTPS on AWS: Route 53 + ACM + CloudFront | GEN | 2026-11-28 | P1 | blocked: owner's domain choice | see details | — |
| CR-112 | WEB: M7/M8 (Azure) | — | Connect a custom domain with HTTPS on Azure: Azure DNS + Static Web Apps managed certificate | GEN | 2026-11-28 | P1 | blocked: owner's domain choice | see details | — |
| CR-113 | WEB: Project 2 · Template T2 | — | Project 2: your DevOps portfolio website, built and kept up to date with AI | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-114 | WEB: M5 | — | Containerise an AI-built website: Dockerfile, Compose, env vars and a database | GEN | 2026-11-28 | P1 | requested | see details | — |
| CR-115 | WEB: Project 3 · Template T3 | — | Project 3: a service booking website with a backend, database and sign-in | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-116 | WEB: M6 (AWS) | — | Run a dynamic website on AWS: a small VM with nginx and Let's Encrypt, then ECS Express Mode | GEN | 2026-11-28 | P2 | requested (domain parts blocked: owner's domain choice) | see details | — |
| CR-117 | WEB: M7 (Azure) | — | Run a dynamic website on Azure: App Service and Container Apps | GEN | 2026-11-28 | P2 | requested (domain parts blocked: owner's domain choice) | see details | — |
| CR-118 | WEB: M9 | — | Ship website changes with AI and CI/CD: request, review, merge, deploy, roll back | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-119 | WEB: M8 | — | Website security essentials: secrets, firewall, sign-in, database and backups | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-120 | WEB: M9 · n8n | — | Automate your website with n8n: contact forms, inquiries and AI triage | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-121 | WEB: Project 6 · Template T10 | — | Project 6: an AI-powered business website with a document-aware support chatbot | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-122 | WEB: Project 4 · Template T7 | — | Project 4: an online store with cart, accounts, orders and Stripe test mode | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-123 | WEB: Project 5 · Template T9 | — | Project 5: a subscription SaaS app with plans, feature access and Stripe test mode | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-124 | WEB: Project 7 (capstone) · Template T8 | — | Project 7 capstone: a business directory and marketplace | GEN | 2026-11-28 | P3 | requested | see details | — |
| CR-125 | WEB: Enterprise | — | Websites at scale: Kubernetes, Helm and GitOps for an AI-built app | GEN | 2026-11-28 | P3 | requested | see details | — |
| CR-126 | WEB: Entrepreneurship | — | From idea to MVP: building digital products responsibly | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-127 | WEB: Templates | — | Template pack A: real estate (T4), restaurant (T5), professional services (T6) | GEN | 2026-11-28 | P2 | requested | see details | — |
| CR-128 | WEB: Assessment | — | Module assessment: build and ship websites with AI | GEN | 2026-11-28 | P3 | requested | see details | — |
| CR-129 | AI-Powered Terraform on AWS | M0 · 0.1 | Course introduction: what you will build and how to learn here [new, proposed] | GEN | 2026-11-28 | P2 | superseded by the premium introduction request (CR-300+, coordinator) | — | — |
| CR-130 | AI-Powered Terraform on Azure | M0 · 0.1 | Course introduction: what you will build and how to learn here [new, proposed] | GEN | 2026-11-28 | P2 | superseded by the premium introduction request (CR-300+, coordinator) | — | — |
| CR-131 | AI-Powered Terraform on AWS | M0 · 0.2 | Your training account, safely: budgets, MFA and the cleanup habit [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-132 | AI-Powered Terraform on Azure | M0 · 0.2 | Your training account, safely: budgets, MFA and the cleanup habit [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-133 | Terraform AWS + Azure (shared video) | M1 · 1.1 | From click-ops to code: how infrastructure used to be managed [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/01-tf-click-ops-to-code` (9:42) | 1080p, 56 captions, PDF, lab (local provider, no cloud cost, no secrets), quiz.json 7 (5–8 for 5–10 min), checked against the captions; staged for the Terraform plans (courses not on the site yet). Note for GEN: lab `required_version` is `>= 1.11`; fine for this local-only lab, later labs pin the course's 1.17.x |
| CR-134 | Terraform AWS + Azure (shared video) | M1 · 1.2 | What IaC is and why it pays off [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/02-tf-what-is-iac` (8:29) | 1080p, 50 captions, PDF, lab (local provider, no cloud, no secrets), quiz.json 6 (5–8 for 5–10 min) checked against the captions; staged for the Terraform plans |
| CR-135 | Terraform AWS + Azure (shared video) | M1 · 1.3 | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi [owner original, updated] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/03-tf-iac-tools-compared (9:23)` | 1080p, 49 captions, PDF, lab (compare files + local Terraform, no secrets), quiz.json 7; facts checked (BSL 1.1 Aug 2023, OpenTofu MPL under the Linux Foundation, HashiCorp part of IBM since 2025, HCP Terraform free tier 500 resources); added to both Terraform plans |
| CR-136 | Terraform AWS + Azure (shared video) | M2 · 2.1 | VS Code and the Terraform extensions [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/04-tf-vs-code-terraform-extensions` (6:09) | official HashiCorp extension only, format on save as a setting (needs terraform on PATH), language server explained; lab ships .vscode settings/recommendations, no secrets; quiz 6; fills the planned lesson in both Terraform courses |
| CR-137 | Terraform AWS + Azure (shared video) | M2 · 2.2 | Install Terraform the right way: versions, tfenv and Docker [owner original, updated] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/05-tf-install-terraform-right-way` (7:23) | pinned 1.17.2 (current latest, checked releases.hashicorp.com), checksum-verified install script, tfenv + .terraform-version, Docker; quiz 8 (type "code-analysis" now accepted by the importer); both Terraform courses |
| CR-138 | AI-Powered Terraform on AWS | M2 · 2.3 | Your cloud CLI and credentials [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-139 | AI-Powered Terraform on Azure | M2 · 2.3 | Your cloud CLI and credentials [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-140 | Terraform AWS + Azure (shared video) | M3 · 3.1 | HCL: blocks, arguments and resources [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28, my review): 9:15; HCL blocks, labels and arguments read and written, init/apply on camera, DevOps-code label, prerequisites named; lab with COMMANDS.md, no secrets; quiz 6. QA gate §6 PASS (pacing, COMMANDS.md, simplicity) + §7 PASS: ready; in the next upload | — | — |
| CR-141 | Terraform AWS + Azure (shared video) | M3 · 3.2 | The core workflow: init, fmt, validate, plan, apply, destroy [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/07-tf-core-workflow` (8:16) | init/fmt/validate/plan/apply/destroy explained correctly (lock file, validate limits, plan as a quote), live mistake + replace; lab clean; quiz 7; both Terraform courses. Note: lab required_version ">= 1.11" (local only; course pins 1.17.2) |
| CR-142 | Terraform AWS + Azure (shared video) | M3 · 3.3 | Comments and code style [owner original] | GEN | 2026-11-28 | P1 | validated + QA gate §6 PASS §7 PASS (2026-11-28): 5:48; comments and code style; lab clean; quiz 5; ready | — | — |
| CR-143 | Terraform AWS + Azure (shared video) | M3 · 3.4 | Terraform files and project layout [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/09-tf-terraform-files-project-layout` (7:57) | standard files, tfvars loading, dependency lock vs state lock, what never goes into Git; lab clean and now pins >= 1.17.0; quiz 6. Note for 3.x tfvars lesson: also mention *.auto.tfvars (loaded automatically) |
| CR-144 | AI-Powered Terraform on AWS | M3 · 3.5 | Providers and version constraints [owner original, updated] | GEN | 2026-11-28 | P2 | validated (2026-11-29, my review): 15:32; required_providers, ~> rule and pre-releases, pinning and upgrading on purpose, AWS provider 6 per-resource region; prerequisites named by real lesson titles; DevOps-code label; destroy on camera; lab with COMMANDS.md, no secrets or account ids; cost $0; quiz 10; QA gate §6 + §7 PASS (real AWS run from the ZIP, destroyed, ledger clean): ready | — | — |
| CR-145 | AI-Powered Terraform on Azure | M3 · 3.5 | Providers and version constraints [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-146 | Terraform AWS + Azure (shared video) | M3 · 3.6 | The dependency lock file [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/10-tf-dependency-lock-file` (6:20) | lock file records versions + hashes, commit it, init reuses locked version, init -upgrade on purpose, deleting .terraform is safe but not the lock file, upgrade as a reviewed PR; lab clean, >= 1.17.0; quiz 5 |
| CR-147 | AI-Powered Terraform on AWS | M3 · 3.7 | Your first resources on the cloud [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-148 | AI-Powered Terraform on Azure | M3 · 3.7 | Your first resources on the cloud [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-149 | AI-Powered Terraform on AWS | M4 · 4.1 | Resource references: connect resources together [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-150 | AI-Powered Terraform on Azure | M4 · 4.1 | Resource references: connect resources together [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-151 | AI-Powered Terraform on AWS | M4 · 4.2 | Data sources: read what already exists [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-152 | AI-Powered Terraform on Azure | M4 · 4.2 | Data sources: read what already exists [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-153 | Terraform AWS + Azure (shared video) | M4 · 4.3 | Interpolation and the format function [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-154 | AI-Powered Terraform on AWS | M4 · 4.4 | Tags: merge, default tags and a tagging standard [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-155 | AI-Powered Terraform on Azure | M4 · 4.4 | Tags: merge, default tags and a tagging standard [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-156 | Terraform AWS + Azure (shared video) | M5 · 5.1 | Input variables, types and .tfvars files [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28): 7:33; types, .tfvars, *.auto.tfvars and the full precedence order (default < TF_VAR_ < terraform.tfvars < .json < *.auto.tfvars alphabetical < -var/-var-file) correct; lab clean; quiz 9 | — | — |
| CR-157 | Terraform AWS + Azure (shared video) | M5 · 5.2 | Locals: name an expression once [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28) | `27-terraform-shared/13-tf-locals` (5:34) | locals block vs local.name, locals vs variables (inside vs outside, no -var), when not to use them; lab clean, >= 1.17.0; quiz 5 |
| CR-158 | Terraform AWS + Azure (shared video) | M5 · 5.3 | String, number and bool variables [owner original] | GEN | 2026-11-28 | P1 | validated (2026-11-28): 5:27; string/number/bool with a plain analogy, a bool + number switching servers, Terraform rejecting a wrong value before any change; lab clean; quiz 6 | — | — |
| CR-159 | Terraform AWS + Azure (shared video) | M5 · 5.4 | Collections: list, set and tuple [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-160 | Terraform AWS + Azure (shared video) | M5 · 5.5 | Structures: map, object, any and optional attributes [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-161 | Terraform AWS + Azure (shared video) | M5 · 5.6 | Outputs: share results [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-162 | Terraform AWS + Azure (shared video) | M5 · 5.7 | Variable validation and sensitive values [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-163 | AI-Powered Terraform on AWS | M5 · 5.8 | Variables in practice on the cloud [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-164 | AI-Powered Terraform on Azure | M5 · 5.8 | Variables in practice on the cloud [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-165 | Terraform AWS + Azure (shared video) | M6 · 6.1 | terraform console: test expressions safely [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-166 | Terraform AWS + Azure (shared video) | M6 · 6.2 | count, length and element [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-167 | Terraform AWS + Azure (shared video) | M6 · 6.3 | split and join [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-168 | Terraform AWS + Azure (shared video) | M6 · 6.4 | lookup and try: safe access to maps and objects [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-169 | Terraform AWS + Azure (shared video) | M6 · 6.5 | contains and conditional expressions [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-170 | Terraform AWS + Azure (shared video) | M6 · 6.6 | yamldecode: keep configuration in YAML [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-171 | Terraform AWS + Azure (shared video) | M6 · 6.7 | Splat expressions [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-172 | AI-Powered Terraform on AWS | M7 · 7.1 | Loops: count, for_each and dynamic blocks [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-173 | AI-Powered Terraform on Azure | M7 · 7.1 | Loops: count, for_each and dynamic blocks [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-174 | Terraform AWS + Azure (shared video) | M7 · 7.2 | depends_on: hidden dependencies [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-175 | AI-Powered Terraform on AWS | M7 · 7.3 | Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-176 | AI-Powered Terraform on Azure | M7 · 7.3 | Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-177 | AI-Powered Terraform on AWS | M7 · 7.4 | Preconditions, postconditions and check blocks [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-178 | AI-Powered Terraform on Azure | M7 · 7.4 | Preconditions, postconditions and check blocks [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-179 | AI-Powered Terraform on AWS | M7 · 7.5 | Provider aliases: several regions and subscriptions [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-180 | AI-Powered Terraform on Azure | M7 · 7.5 | Provider aliases: several regions and subscriptions [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-181 | AI-Powered Terraform on AWS | M7 · 7.6 | Bootstrap servers: user data and cloud-init [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-182 | AI-Powered Terraform on Azure | M7 · 7.6 | Bootstrap servers: user data and cloud-init [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-183 | AI-Powered Terraform on AWS | M7 · 7.7 | Provisioners and terraform_data: the last resort [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-184 | AI-Powered Terraform on Azure | M7 · 7.7 | Provisioners and terraform_data: the last resort [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-185 | Terraform AWS + Azure (shared video) | M8 · 8.1 | The state file: current vs desired state [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-186 | AI-Powered Terraform on AWS | M8 · 8.2 | Remote state with locking [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-187 | AI-Powered Terraform on Azure | M8 · 8.2 | Remote state with locking [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-188 | Terraform AWS + Azure (shared video) | M8 · 8.3 | Change and delete resources safely [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-189 | AI-Powered Terraform on AWS | M8 · 8.4 | Import existing resources [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-190 | AI-Powered Terraform on Azure | M8 · 8.4 | Import existing resources [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-191 | AI-Powered Terraform on AWS | M8 · 8.5 | Refactor without destroying: moved and removed blocks [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-192 | AI-Powered Terraform on Azure | M8 · 8.5 | Refactor without destroying: moved and removed blocks [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-193 | Terraform AWS + Azure (shared video) | M8 · 8.6 | State commands: list, show, mv, rm and pull [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-194 | AI-Powered Terraform on AWS | M8 · 8.7 | Read another stack's outputs: terraform_remote_state [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-195 | AI-Powered Terraform on Azure | M8 · 8.7 | Read another stack's outputs: terraform_remote_state [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-196 | AI-Powered Terraform on AWS | M8 · 8.8 | Keep secrets out of state: ephemeral values and write-only arguments [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-197 | AI-Powered Terraform on Azure | M8 · 8.8 | Keep secrets out of state: ephemeral values and write-only arguments [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-198 | Terraform AWS + Azure (shared video) | M9 · 9.1 | Workspaces [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-199 | AI-Powered Terraform on AWS | M9 · 9.2 | Several environments and accounts [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-200 | AI-Powered Terraform on Azure | M9 · 9.2 | Several environments and accounts [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-201 | Terraform AWS + Azure (shared video) | M9 · 9.3 | One folder per environment [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-202 | AI-Powered Terraform on AWS | M9 · 9.4 | Terragrunt: keep environments DRY [owner original, updated] | GEN | 2026-11-28 | P2 | superseded: folded into module 16 (Terraform at scale with Terragrunt) | — | — |
| CR-203 | AI-Powered Terraform on Azure | M9 · 9.4 | Terragrunt: keep environments DRY [owner original, updated] | GEN | 2026-11-28 | P2 | superseded: folded into module 16 (Terraform at scale with Terragrunt) | — | — |
| CR-204 | Terraform AWS + Azure (shared video) | M10 · 10.1 | What modules are and how to call them [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-205 | AI-Powered Terraform on AWS | M10 · 10.2 | Use registry modules [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-206 | AI-Powered Terraform on Azure | M10 · 10.2 | Use registry modules [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-207 | AI-Powered Terraform on AWS | M10 · 10.3 | Write your own network module [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-208 | AI-Powered Terraform on Azure | M10 · 10.3 | Write your own network module [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-209 | Terraform AWS + Azure (shared video) | M10 · 10.4 | Version, source and publish modules [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-210 | AI-Powered Terraform on AWS | M10 · 10.5 | Compose modules: network, compute and data [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-211 | AI-Powered Terraform on Azure | M10 · 10.5 | Compose modules: network, compute and data [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-212 | AI-Powered Terraform on AWS | M11 · 11.1 | Project: a production-style network [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-213 | AI-Powered Terraform on Azure | M11 · 11.1 | Project: a production-style network [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-214 | AI-Powered Terraform on AWS | M11 · 11.2 | Project: virtual machines and a secure jump host [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-215 | AI-Powered Terraform on Azure | M11 · 11.2 | Project: virtual machines and a secure jump host [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-216 | AI-Powered Terraform on AWS | M11 · 11.3 | Project: firewall rules and a container registry with loops [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-217 | AI-Powered Terraform on Azure | M11 · 11.3 | Project: firewall rules and a container registry with loops [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-218 | AI-Powered Terraform on AWS | M11 · 11.4 | Project: a database with secrets done right [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-219 | AI-Powered Terraform on Azure | M11 · 11.4 | Project: a database with secrets done right [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-220 | AI-Powered Terraform on AWS | M11 · 11.5 | Project: a state backend module with replication [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-221 | AI-Powered Terraform on Azure | M11 · 11.5 | Project: a state backend module with replication [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-222 | AI-Powered Terraform on AWS | M11 · 11.6 | Project: TLS certificates and DNS [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-223 | AI-Powered Terraform on Azure | M11 · 11.6 | Project: TLS certificates and DNS [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-224 | AI-Powered Terraform on AWS | M11 · 11.7 | Project: Jenkins on the cloud with an agent [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-225 | AI-Powered Terraform on Azure | M11 · 11.7 | Project: Jenkins on the cloud with an agent [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-226 | Terraform AWS + Azure (shared video) | M12 · 12.1 | fmt, validate and TFLint before every commit [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-227 | AI-Powered Terraform on AWS | M12 · 12.2 | Test modules with terraform test [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-228 | AI-Powered Terraform on Azure | M12 · 12.2 | Test modules with terraform test [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-229 | AI-Powered Terraform on AWS | M12 · 12.3 | Policy as code: Checkov, OPA and Sentinel [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-230 | AI-Powered Terraform on Azure | M12 · 12.3 | Policy as code: Checkov, OPA and Sentinel [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-231 | AI-Powered Terraform on AWS | M13 · 13.1 | GitHub Actions with OIDC: plan on pull request, apply on approval [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-232 | AI-Powered Terraform on Azure | M13 · 13.1 | GitHub Actions with OIDC: plan on pull request, apply on approval [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-233 | AI-Powered Terraform on AWS | M13 · 13.2 | HCP Terraform: remote runs, variable sets and dynamic credentials [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-234 | AI-Powered Terraform on Azure | M13 · 13.2 | HCP Terraform: remote runs, variable sets and dynamic credentials [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-235 | AI-Powered Terraform on AWS | M13 · 13.3 | Terraform in Jenkins pipelines [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-236 | AI-Powered Terraform on Azure | M13 · 13.3 | Terraform in Jenkins pipelines [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-237 | AI-Powered Terraform on AWS | M13 · 13.4 | Machine images with Packer [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-238 | AI-Powered Terraform on Azure | M13 · 13.4 | Machine images with Packer [owner original] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-239 | AI-Powered Terraform on AWS | M13 · 13.5 | Upgrade Terraform and providers safely [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-240 | AI-Powered Terraform on Azure | M13 · 13.5 | Upgrade Terraform and providers safely [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-241 | Terraform AWS + Azure (shared video) | M13 · 13.6 | OpenTofu: what changes and how to try it [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-242 | Terraform AWS + Azure (shared video) | M14 · 14.1 | AI drafts, Terraform verifies: the rules of AI-assisted IaC [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-243 | AI-Powered Terraform on AWS | M14 · 14.2 | Prompt AI to write HCL: poor vs professional prompts [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-244 | AI-Powered Terraform on Azure | M14 · 14.2 | Prompt AI to write HCL: poor vs professional prompts [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-245 | AI-Powered Terraform on AWS | M14 · 14.3 | AI explains plans and errors (and when it is wrong) [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-246 | AI-Powered Terraform on Azure | M14 · 14.3 | AI explains plans and errors (and when it is wrong) [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-247 | AI-Powered Terraform on AWS | M14 · 14.4 | AI writes tests and refactors modules with moved blocks [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-248 | AI-Powered Terraform on Azure | M14 · 14.4 | AI writes tests and refactors modules with moved blocks [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-249 | Terraform AWS + Azure (shared video) | M14 · 14.5 | The Terraform MCP server: an agent that reads current docs [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-250 | AI-Powered Terraform on AWS | M14 · 14.6 | AI review of a pull request's plan in GitHub Actions [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-251 | AI-Powered Terraform on Azure | M14 · 14.6 | AI review of a pull request's plan in GitHub Actions [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-252 | AI-Powered Terraform on AWS | M14 · 14.7 | An AI-generated module through the full gate [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-253 | AI-Powered Terraform on Azure | M14 · 14.7 | An AI-generated module through the full gate [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-254 | AI-Powered Terraform on AWS | M15 · 15.1 | AI platform foundations as code: model access, identities and logging [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-255 | AI-Powered Terraform on Azure | M15 · 15.1 | AI platform foundations as code: model access, identities and logging [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-256 | AI-Powered Terraform on AWS | M15 · 15.2 | A RAG stack as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-257 | AI-Powered Terraform on Azure | M15 · 15.2 | A RAG stack as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-258 | AI-Powered Terraform on AWS | M15 · 15.3 | Guardrails as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-259 | AI-Powered Terraform on Azure | M15 · 15.3 | Guardrails as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-260 | AI-Powered Terraform on AWS | M15 · 15.4 | Agents as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-261 | AI-Powered Terraform on Azure | M15 · 15.4 | Agents as code [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-262 | AI-Powered Terraform on AWS | M17 · 17.1 | A managed Kubernetes control plane module [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-263 | AI-Powered Terraform on Azure | M17 · 17.1 | A managed Kubernetes control plane module [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-264 | AI-Powered Terraform on AWS | M17 · 17.2 | Node groups: simple, blue-green and spot [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-265 | AI-Powered Terraform on Azure | M17 · 17.2 | Node groups: simple, blue-green and spot [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-266 | AI-Powered Terraform on AWS | M17 · 17.3 | Serverless and mixed capacity [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-267 | AI-Powered Terraform on Azure | M17 · 17.3 | Serverless and mixed capacity [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-268 | AI-Powered Terraform on AWS | M17 · 17.4 | Cluster access: identities and RBAC [owner original, updated] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-269 | AI-Powered Terraform on Azure | M17 · 17.4 | Cluster access: identities and RBAC [owner original, updated] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-270 | AI-Powered Terraform on AWS | M17 · 17.5 | Cluster add-ons with Terraform and Helm [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-271 | AI-Powered Terraform on Azure | M17 · 17.5 | Cluster add-ons with Terraform and Helm [owner original] | GEN | 2026-11-28 | P3 | requested (planning; order waits for the owner's OK) | — | — |
| CR-272 | AI-Powered Terraform on AWS | M18 · 18.1 | Capstone design: environments, state, modules and pipeline [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-273 | AI-Powered Terraform on Azure | M18 · 18.1 | Capstone design: environments, state, modules and pipeline [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-274 | AI-Powered Terraform on AWS | M18 · 18.2 | Build the modules and environments [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-275 | AI-Powered Terraform on Azure | M18 · 18.2 | Build the modules and environments [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-276 | AI-Powered Terraform on AWS | M18 · 18.3 | The pipeline: OIDC, tests, policy, AI review and approval [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-277 | AI-Powered Terraform on Azure | M18 · 18.3 | The pipeline: OIDC, tests, policy, AI review and approval [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-278 | AI-Powered Terraform on AWS | M18 · 18.4 | Operate it: drift, promotion and destroy [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-279 | AI-Powered Terraform on Azure | M18 · 18.4 | Operate it: drift, promotion and destroy [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-280 | AI-Powered Terraform on AWS | M18 · 18.5 | Course wrap-up, final assessment and what to learn next [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-281 | AI-Powered Terraform on Azure | M18 · 18.5 | Course wrap-up, final assessment and what to learn next [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-282 | Terraform AWS + Azure (shared video) | M16 · 16.1 | Why Terragrunt, and installing Terragrunt 1.x [owner original, updated]; 16.2 Units, root.hcl, include, inputs and the common.yaml convention; 16.3 Generate blocks and the Terragrunt CLI | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-283 | AI-Powered Terraform on AWS | M16 · 16.4 | Generated remote state with native locking [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-284 | AI-Powered Terraform on Azure | M16 · 16.4 | Generated remote state with native locking [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-285 | Terraform AWS + Azure (shared video) | M16 · 16.5 | Dependencies, mock outputs and run --all [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-286 | AI-Powered Terraform on AWS | M16 · 16.6 | The live layout: environments, accounts and subscriptions [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-287 | AI-Powered Terraform on Azure | M16 · 16.6 | The live layout: environments, accounts and subscriptions [owner original, updated] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-288 | Terraform AWS + Azure (shared video) | M16 · 16.7 | Catalogs and stacks [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-289 | AI-Powered Terraform on AWS | M16 · 16.8 | Terragrunt in CI: affected units and environment approvals [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-290 | AI-Powered Terraform on Azure | M16 · 16.8 | Terragrunt in CI: affected units and environment approvals [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-291 | AI-Powered Terraform on AWS | M16 · 16.10 | Day-2 with Terragrunt: drift, upgrades and safe destroy [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-292 | AI-Powered Terraform on Azure | M16 · 16.10 | Day-2 with Terragrunt: drift, upgrades and safe destroy [new, proposed] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-293 | Terraform AWS + Azure (was the Terragrunt course) | — | AI-generated units and the read-only MCP lessons (now 14.2/14.5 plus the 16.3 optional prompt and the 16.9 MCP note) | GEN | 2026-11-28 | — | superseded: folded into the Terraform masterclass | — | — |
| CR-294 | AI-Powered Terraform on AWS | M16 · 16.9 | AI review of a Terragrunt change: the dependent-units blast radius [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-295 | AI-Powered Terraform on Azure | M16 · 16.9 | AI review of a Terragrunt change: the dependent-units blast radius [new, proposed: AI] | GEN | 2026-11-28 | P2 | requested (planning; order waits for the owner's OK) | — | — |
| CR-296 | Terraform AWS + Azure (was the Terragrunt course) | — | the Terragrunt capstone wrap-up (now the masterclass 18.5) | GEN | 2026-11-28 | — | superseded: folded into the Terraform masterclass | — | — |
| CR-297 | Terraform AWS + Azure (was the Terragrunt course) | — | the Terragrunt capstone on AWS (now the masterclass capstone 18.x with its Terragrunt option) | GEN | 2026-11-28 | — | superseded: folded into the Terraform masterclass | — | — |
| CR-298 | Terraform AWS + Azure (was the Terragrunt course) | — | the Terragrunt capstone on Azure (now the masterclass capstone 18.x with its Terragrunt option) | GEN | 2026-11-28 | — | superseded: folded into the Terraform masterclass | — | — |
| CR-299 | Terraform AWS + Azure (was the Terragrunt course) | — | the Terragrunt assessments (now the masterclass module 16 assessment and final assessment) | GEN | 2026-11-28 | — | superseded: folded into the Terraform masterclass | — | — |

## Details

### CR-001 Course introduction / overview video
- **Why:** every course starts with an intro (standard §4); it is the first free preview and the course's promo video.
- **Deliverables:** folder `00-intro-ai-devops-automation-n8n/`, one MP4 (2–4 min), `captions/*.en.srt`, slides PDF; role
  `intro` in `course.manifest.json`. Content: what the course is and why it matters, who it's for, prerequisites, tools,
  the projects, the 4 modules, what you can do afterwards. Honest: only what the videos teach.
- **Placement:** first lesson of module 1, free preview, promo video.
- **Log:** 2026-11-27 GEN: started, ~3 min. 2026-11-27 GEN: script written, build queued. 2026-11-27 UPLOAD: folder seen
  (video 3:32, captions, PDF); review, place first in module 1 as a preview and promo video, staging then production.

### CR-002 Lab for lesson 01
- **Why:** the video ends with "Download the lab and practise".
- **Log:** 2026-11-27 GEN: delivered (n8n-mattermost lab, 32 files). UPLOAD: scanned, only the deliberate fake demo
  secrets (`Sup3rSecretDemo`, `not-a-real-key`); upload with the next production sync.

### CR-003 Quiz options read aloud (01–03)
- **Log:** 2026-11-27 GEN: quiz scenes of 01–03 re-recorded with spoken options ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …"); 03 true-peak fixed; 01 includes its lab (CR-002); validate PASS; delivered one lesson at a time. UPLOAD: an earlier copy of 01–03 already went into the pending production revision (12 quiz questions imported); the next n8n sync picks up any final changes by checksum.
- **Why:** options only on slide images can't be imported (never invented); 12 questions are missing today.
- **Deliverables:** re-recorded quiz scenes, same format as lessons 04–18 ("Question N of 4. … A: …; B: …; or C: …?" /
  "The answer is X: …"); the rest of each video unchanged. Updated captions.
- **Note for UPLOAD:** a changed MP4 replaces the lesson's video; the lesson id stays, so progress is kept.

### CR-004 … CR-011 New lessons
Outlines and labs: `courses/GENERATION_FEEDBACK.md` (2026-11-26 later entry). Each: one MP4, captions, slides PDF, lab
ZIP (README, `.env.example` only), 4 spoken multiple-choice questions, a `course.manifest.json` entry with `position`.
- **Log:** 2026-11-27 GEN: CR-004 and CR-005 in production; CR-006–CR-010 next (folders from 19); CR-011 waits for the
  owner's Slack webhook (kept only in GEN's git-ignored `.secrets/`, never on screen or in a lab).
  2026-11-27 GEN: CR-007 started (`19-n19-n8n-ai-agent-live`); CR-006, 008, 009, 010 start as slots free up; CR-003 01–03
  next in the re-record queue.

### CR-012 Module assessments
- **Why:** the owner wants assessments as a standard (lesson quizzes, module assessments, final assessment).
- **Deliverables:** `assessments/module-<n>.json` per module: `{ "module": "<title>", "questions": [{ "q", "options"
  (3–5), "correct" (0-based), "why" }] }`, 8–10 questions drawn only from that module's videos, each with an
  explanation. UPLOAD adds it as the module's last lesson ("Module <n> assessment").
- **Log:** 2026-11-27 GEN: accepted; written after each module's lessons are final, so they match what is taught.

### CR-013 Final assessment and conclusion
- **Deliverables:** `assessments/final.json` (20 questions, same format), and `99-conclusion-…/` (2–3 min: recap, what
  to build next, how to get the certificate). Placement: last module, after the last lesson.
- **Log:** 2026-11-27 GEN: accepted; the conclusion video comes last.

### 2026-11-27 GEN reply on CR-014–CR-047 (recorded by UPLOAD)
- All accepted; GEN mirrors them in its repo (`projects/ai-devops/docs/courses/content-requests-cr014-047.md`).
- GEN's order: finish the n8n batch first (CR-001 intro scene, CR-003 lesson 03, CR-004, CR-005, CR-007–CR-010; CR-006 waits
  for an owner-created GitHub token), then CR-014–017 → CR-018 → CR-023/034 → CR-025/035 → CR-026/036 → CR-024/028/038 →
  CR-029/039 → CR-031/032 → the rest. One Dropbox group and one `course.manifest.json` per new course group. Product names
  re-verified at recording. Throughput: one recording at a time, about 6–10 lessons a day.
- **CR-033 declined (owner 2026-11-27):** finished videos are not re-recorded. The lessons that say "Azure AI Foundry"
  (17-cloud-ai/11, 16-cloud-labs/03) get one line in their summary: "Microsoft has since renamed it Microsoft Foundry."
  New recordings use the current name.
- **CR-006 blocked:** the owner will create the GitHub token; it waits until then.
- **VS Code (owner 2026-11-27):** the owner-approved 32-lesson curriculum is the source of truth for the VS Code plan and
  catalog. The owner approved it on 2026-11-26 in GEN's repo
  (`/home/tia/work/ai-videos/projects/ai-devops/docs/courses/vscode-masterclass.md`, modules 0–12; lessons 0.1, 0.2 and 1.2
  are built). GEN maps CR-017 and CR-042–CR-046 onto those lessons instead of making parallel versions and will send the
  mapping. The marketplace plan follows that curriculum's module names (Start here, Install and set up, …).

## AI for DevOps catalogue requests (CR-014 onward, 2026-11-27)
From the owner's catalogue brief: four new courses (`courses/COURSE_CATALOG.md`). Inventory of what exists: `courses/INVENTORY.md`.
**Quality bar for every lesson below** (brief §13): 1080p, English captions, an everyday example first, then architecture diagram/animation, then live; VS Code on screen for code; browser verification; 4 spoken multiple-choice questions with answers explained; PDF next to the PPTX; lab ZIP with README (local Docker Compose and cloud VM options, VM size, cost, Terraform, .env.example with bring-your-own-key, troubleshooting, cleanup), no real secrets; 10-20 min.
**Recommended production order:** CR-014–CR-017 (intros) → CR-018 (prompt engineering, shared) → CR-023, CR-034 (SDK) →
CR-025, CR-035 (agents) → CR-026, CR-036 (PR review) → CR-024, CR-028, CR-038 (apps and production) → CR-029, CR-039
(security and cost) → CR-031, CR-032 (quiz and lab fixes) → CR-019, CR-021, CR-022, CR-027, CR-037, CR-042–CR-045 →
CR-020, CR-030, CR-041, CR-046, CR-047 (capstones and assessments) → CR-033, CR-040.
Service names checked 2026-11-27: Microsoft Foundry (formerly Azure AI Foundry), Foundry Agent Service, Azure OpenAI in
Foundry Models; Amazon Bedrock AgentCore (Bedrock Agents is now 'Agents Classic', closed to new customers since
2026-07-30), Bedrock Knowledge Bases and Guardrails unchanged; Kiro is the successor of Amazon Q Developer. Re-check
at recording time.

### CR-014 Course introduction: AI for DevOps, where to start
- Course / module / position: Introduction to Artificial Intelligence for DevOps · Module 1, first lesson
- Why: Every course starts with an intro (standard §4); it is the first free preview and the promo video.
- Learning objectives: Know what the course covers, who it is for, how it is organised and where the labs and quizzes are
- Concepts to explain: What AI changes for DevOps; the four modules; the free path into the AWS and Azure courses
- Tools and technologies: Course player, lesson files, quizzes, certificate
- Live demonstration: Short tour of the course page and player
- Slides: PDF next to the PPTX · Lab ZIP / source: none (role intro)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/23-intro-ai-devops/00-intro-ai-for-devops/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-015 Course introduction: AI for DevOps on AWS
- Course / module / position: AI for DevOps on AWS · Module 1, first lesson
- Why: Intro and free preview for the premium AWS course.
- Learning objectives: Know the projects (Bedrock chatbot, RAG, agents, MCP, production deployment), prerequisites and the cost-safety rules
- Concepts to explain: The 11 modules, the AWS account and budget alarm, how labs are destroyed
- Tools and technologies: AWS console, Terraform, Docker
- Live demonstration: Montage of the finished projects running in the browser
- Slides: PDF next to the PPTX · Lab ZIP / source: none (role intro)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/24-ai-devops-aws/00-intro-ai-for-devops-aws/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-016 Course introduction: AI for DevOps on Azure
- Course / module / position: AI for DevOps on Azure · Module 1, first lesson
- Why: Intro and free preview for the premium Azure course.
- Learning objectives: Know the projects (Foundry chat app, Azure RAG, agents, MCP, production deployment), prerequisites and cost rules
- Concepts to explain: The 11 modules, the Azure subscription and budget alert, resource-group cleanup
- Tools and technologies: Azure portal, Terraform, Docker
- Live demonstration: Montage of the finished projects running in the browser
- Slides: PDF next to the PPTX · Lab ZIP / source: none (role intro)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/25-ai-devops-azure/00-intro-ai-for-devops-azure/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-017 Course introduction: VS Code for DevOps and AI
- Course / module / position: Visual Studio Code Masterclass for DevOps and AI · Module 1, first lesson
- Why: Intro and free preview for the VS Code course.
- Learning objectives: Know what the course covers and how to follow it on the sample repository
- Concepts to explain: Modules: setup, productivity, remote, DevOps tooling, AI-assisted development, projects
- Tools and technologies: VS Code
- Live demonstration: Quick tour of the finished setup
- Slides: PDF next to the PPTX · Lab ZIP / source: none (role intro)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/22-vscode/00-vsc-00-intro/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-018 Prompt engineering for DevOps (4 lessons)
- Course / module / position: Introduction to AI for DevOps; reused in AWS and Azure Module 1 · Intro Module 4 (new 'Prompt engineering'); AWS/Azure Module 1 after 'Prompts, tokens…'
- Why: Brief §7 Module 4 and §5/§6 Module 1 require prompt engineering; no video covers it today.
- Learning objectives: Write prompts with system and user instructions, context and structured output; use zero-/few-shot and master prompts; reduce hallucinations; keep prompts safe
- Concepts to explain: System vs user instructions; context; JSON/structured output with validation; zero- and few-shot; master prompts; grounding; prompt injection basics
- Tools and technologies: A chat UI and an API call from Python (any provider, BYO key), VS Code
- Live demonstration: Turn a vague incident question into a reliable structured triage prompt, test it, break it with an injection, fix it
- Slides: PDF next to the PPTX · Lab ZIP / source: prompt-lab: Python script + prompts + a golden set of 10 questions
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/23-intro-ai-devops/<NN>-prompt-engineering-*/ (4 folders)` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

- **Log:** 2026-11-28 UPLOAD: merged into the prompt engineering module (owner's Prompt Engineering brief): CR-077–CR-083 cover
  it in depth; no separate CR-018 video. GEN: please don't record CR-018 separately.

### CR-019 AI tools tour: ChatGPT and Claude, Claude Code and Codex CLI, Ollama (3 lessons)
- Course / module / position: Introduction to AI for DevOps; VS Code Module 5 reuses the CLI parts · Intro Module 5 'Practical AI tools'
- Why: Brief §7 Module 5; students need a hands-on start with today's tools before the cloud courses.
- Learning objectives: Use a chat assistant well; run Claude Code and Codex CLI on a repo with limits; run a local model with Ollama
- Concepts to explain: Assistants vs coding agents vs local models; data privacy; costs; permissions
- Tools and technologies: ChatGPT, Claude, Claude Code, Codex CLI, Ollama, Docker
- Live demonstration: Same task done with each tool; Ollama answering offline
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-tools-lab: Docker Compose for Ollama + sample repo
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-018 · deliver to: `videos/23-intro-ai-devops/<NN>-ai-tools-*/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

- **Log:** 2026-11-28 UPLOAD: merged: chat assistants and Ollama → CR-084, Claude Code and Codex CLI → CR-089 (VS Code keeps its
  own CR-045). GEN: no separate CR-019 videos.

### CR-020 Next steps and final assessment
- Course / module / position: Introduction to AI for DevOps · Module 7, last
- Why: Brief §7 Module 7: a real assessment and a path into the paid courses, without being only marketing.
- Learning objectives: Check understanding across the course and pick the next course
- Concepts to explain: Recap of modules; how the AWS, Azure and n8n courses continue
- Tools and technologies: —
- Live demonstration: Short practical demo recap
- Slides: PDF next to the PPTX · Lab ZIP / source: assessments/intro-final.json (20 questions)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-018, CR-019 · deliver to: `videos/23-intro-ai-devops/99-next-steps/ + assessments/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-021 Amazon SageMaker AI for DevOps engineers
- Course / module / position: AI for DevOps on AWS · Module 2, after 'Amazon Bedrock explained'
- Why: Module 2 lists SageMaker AI; only the services map mentions it.
- Learning objectives: Know when SageMaker AI is the right tool and what operating it means
- Concepts to explain: Studio, training jobs, endpoints, costs, when not to use it
- Tools and technologies: AWS console
- Live demonstration: Console walkthrough, deploy a tiny endpoint, delete it
- Slides: PDF next to the PPTX · Lab ZIP / source: sagemaker-lab: Terraform for a small endpoint + cleanup
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `videos/24-ai-devops-aws/<NN>-sagemaker-ai/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-022 Kiro (formerly Amazon Q Developer) for DevOps
- Course / module / position: AI for DevOps on AWS · Module 2
- Why: The brief lists Amazon Q Developer; AWS has moved it to Kiro (checked 2026-11-27). Teach the current product.
- Learning objectives: Use Kiro's IDE/CLI for infrastructure code with review and limits
- Concepts to explain: Spec-driven development, CLI, permissions, pricing
- Tools and technologies: Kiro IDE and CLI
- Live demonstration: Generate and review Terraform for an S3 + CloudFront site
- Slides: PDF next to the PPTX · Lab ZIP / source: kiro-lab: sample repo
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `videos/24-ai-devops-aws/<NN>-kiro/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-023 Amazon Bedrock from code: SDK, Converse API and model comparison
- Course / module / position: AI for DevOps on AWS · Module 3, after the Bedrock chatbot
- Why: Module 3 needs APIs/SDKs, inference parameters and cost comparison.
- Learning objectives: Call several Bedrock models from Python with the Converse API, tune parameters, compare quality, latency and cost
- Concepts to explain: Model access, IAM, Converse API, streaming, inference profiles, token pricing
- Tools and technologies: boto3, VS Code, Bedrock playground
- Live demonstration: Same prompt across 3 models with a cost table
- Slides: PDF next to the PPTX · Lab ZIP / source: bedrock-sdk-lab: Python + Terraform IAM role
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/24-ai-devops-aws/<NN>-bedrock-sdk/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-024 Build and deploy an AI-powered web app on AWS
- Course / module / position: AI for DevOps on AWS · Module 4
- Why: Module 4: AI website, Python app, containerise, deploy locally and on AWS, verify in the browser.
- Learning objectives: Containerise an AI web app and deploy it to AWS with least privilege
- Concepts to explain: App architecture, container image, ECR, App Runner or ECS Fargate, IAM task role
- Tools and technologies: Docker, Terraform, AWS
- Live demonstration: Local Compose → ECR → ECS/App Runner, browser test, destroy
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-webapp-aws-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-023 · deliver to: `videos/24-ai-devops-aws/<NN>-ai-webapp-aws/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-025 Build a DevOps agent with Amazon Bedrock AgentCore
- Course / module / position: AI for DevOps on AWS · Module 6
- Why: Bedrock Agents is now 'Agents Classic' and closed to new customers (AWS docs, checked 2026-11-27); AgentCore is the current way.
- Learning objectives: Build an agent with tools, memory and a human approval step on AgentCore
- Concepts to explain: AgentCore runtime, gateway/tools, memory, identity, observability; approvals
- Tools and technologies: AgentCore, Python, Terraform
- Live demonstration: An on-call agent that reads CloudWatch and proposes a fix you approve
- Slides: PDF next to the PPTX · Lab ZIP / source: agentcore-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-023 · deliver to: `videos/24-ai-devops-aws/<NN>-agentcore-agent/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-026 AI pull request review in GitHub Actions with Amazon Bedrock
- Course / module / position: AI for DevOps on AWS (Azure variant in CR-036) · Module 7
- Why: Module 7: AI-assisted PR reviews, GitHub Actions, notifications to Slack/Mattermost.
- Learning objectives: Add an AI review step to a pipeline that comments, never merges, and notifies the team
- Concepts to explain: OIDC from GitHub to AWS, diff limits, redaction, prompt injection in diffs, cost caps
- Tools and technologies: GitHub Actions, Bedrock, Mattermost/Slack webhook
- Live demonstration: Open a PR, get a labelled AI review comment and a chat notification
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-pr-review-aws-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-023 · deliver to: `videos/24-ai-devops-aws/<NN>-ai-pr-review/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-027 MCP with AWS: connect agents to AWS services safely
- Course / module / position: AI for DevOps on AWS · Module 8, after 'First MCP server'
- Why: Module 8: MCP integrated with AWS services.
- Learning objectives: Run AWS MCP servers and limit what an agent can do in an account
- Concepts to explain: AWS MCP servers, scoped IAM, read-only first, audit
- Tools and technologies: Claude Code or Codex, AWS MCP servers
- Live demonstration: Agent answers 'what changed in this account today' read-only
- Slides: PDF next to the PPTX · Lab ZIP / source: mcp-aws-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-025 · deliver to: `videos/24-ai-devops-aws/<NN>-mcp-aws/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-028 Ship an AI application to production on AWS
- Course / module / position: AI for DevOps on AWS · Module 9 (new)
- Why: Module 9 has no video yet: Terraform, containers, EKS/ECS, GitHub Actions, Argo CD, secrets.
- Learning objectives: Deploy the course's AI app with Terraform, CI/CD and GitOps, secrets in Secrets Manager
- Concepts to explain: Environments, Secrets Manager, OIDC, GitHub Actions, Argo CD on EKS (or ECS)
- Tools and technologies: Terraform, GitHub Actions, EKS, Argo CD
- Live demonstration: Push → pipeline → Argo CD sync → browser test → destroy
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-app-prod-aws-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-024 · deliver to: `videos/24-ai-devops-aws/<NN>-production-deploy/ (2 lessons)` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-029 Bedrock Guardrails, monitoring and cost control
- Course / module / position: AI for DevOps on AWS · Module 10
- Why: Module 10: Guardrails, hallucination and injection defences, observability, cost.
- Learning objectives: Add Guardrails, log and monitor model calls, set cost alarms
- Concepts to explain: Guardrails (content, PII, grounding), CloudWatch metrics and logs, budgets, quotas
- Tools and technologies: Bedrock Guardrails, CloudWatch, AWS Budgets
- Live demonstration: Block a prompt injection and a PII leak, show the alarm
- Slides: PDF next to the PPTX · Lab ZIP / source: guardrails-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-023 · deliver to: `videos/24-ai-devops-aws/<NN>-guardrails-cost/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-030 AWS capstones and final assessment
- Course / module / position: AI for DevOps on AWS · Module 11 (new)
- Why: Module 11: real projects plus a final assessment.
- Learning objectives: Combine RAG, agents and automation in production-style projects
- Concepts to explain: Production RAG chatbot; DevOps assistant; PR review agent; notification system
- Tools and technologies: All of the above
- Live demonstration: Two capstone builds end to end
- Slides: PDF next to the PPTX · Lab ZIP / source: capstone labs + assessments/aws-final.json (25 questions)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-024–CR-029 · deliver to: `videos/24-ai-devops-aws/<NN>-capstone-*/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-031 Quizzes: spoken options and missing quizzes
- Course / module / position: All AI courses · existing lessons
- Why: Quiz questions read without options can't be imported (never invented). 12 lessons of 02-ai-foundations plus 05/20, 05/21, 07/20, 08/19-21, 16/06, 16/10 have open questions; 01-before-ai (4), 04-by-hand-vs-ai, 16/02, 16/03, 17/04 and 17/11 have none.
- Learning objectives: Every lesson ends with 3-5 checkable questions
- Concepts to explain: Same questions, options read aloud ('A: …; B: …; or C: …?' / 'The answer is X: …')
- Tools and technologies: —
- Live demonstration: Re-record only the quiz scenes
- Slides: PDF next to the PPTX · Lab ZIP / source: —
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `same folders (replace MP4 + captions)` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-032 Labs promised but missing
- Course / module / position: Intro, AWS, Azure · existing lessons
- Why: 19-ai-cicd/01 ends 'Download the lab, and map your own pipeline' and 20-mcp/02 ends 'Download the lab and practise: open the MCP Inspector', but neither folder has a lab.
- Learning objectives: Keep every promise a video makes
- Concepts to explain: Pipeline-mapping worksheet; MCP Inspector setup
- Tools and technologies: —
- Live demonstration: —
- Slides: PDF next to the PPTX · Lab ZIP / source: the two lab ZIPs
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `same folders` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-033 Rename 'Azure AI Foundry' to 'Microsoft Foundry'
- Course / module / position: Azure · existing lessons
- Why: 17-cloud-ai/11 and 16-cloud-labs/03 say 'Azure AI Foundry'; Microsoft renamed it Microsoft Foundry (checked 2026-11-27). The page already uses the new name.
- Learning objectives: Current names on screen and in narration
- Concepts to explain: Name change only; portal screens if they changed
- Tools and technologies: —
- Live demonstration: Re-record the affected lines and slides
- Slides: PDF next to the PPTX · Lab ZIP / source: —
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P3 · depends on: — · deliver to: `same folders` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-034 Azure OpenAI in Foundry Models from code: SDK and model comparison
- Course / module / position: AI for DevOps on Azure · Module 3
- Why: Module 3: model endpoints, authentication, inference, comparing models.
- Learning objectives: Call Foundry models from Python with Entra ID, compare models on quality, latency and cost
- Concepts to explain: Deployments, endpoints, Entra ID vs keys, quotas (TPM), model retirements
- Tools and technologies: Azure SDK for Python, Foundry portal
- Live demonstration: Same prompt across 3 deployments with a cost table
- Slides: PDF next to the PPTX · Lab ZIP / source: foundry-sdk-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: — · deliver to: `videos/25-ai-devops-azure/<NN>-foundry-sdk/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-035 Build a DevOps agent with Foundry Agent Service
- Course / module / position: AI for DevOps on Azure · Module 6
- Why: Module 6 needs Azure's own agent capability.
- Learning objectives: Create an agent with tools, memory and an approval step in Foundry Agent Service
- Concepts to explain: Agents, tools (functions, AI Search, OpenAPI), threads/memory, approvals
- Tools and technologies: Foundry Agent Service, Python
- Live demonstration: An on-call agent reading Azure Monitor and proposing a fix you approve
- Slides: PDF next to the PPTX · Lab ZIP / source: foundry-agent-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-034 · deliver to: `videos/25-ai-devops-azure/<NN>-foundry-agent/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-036 AI pull request review with Foundry in GitHub Actions and Azure DevOps
- Course / module / position: AI for DevOps on Azure · Module 7
- Why: Module 7: PR reviews, GitHub Actions and Azure DevOps pipelines.
- Learning objectives: Add an AI review step that comments, never merges, and notifies the team
- Concepts to explain: Workload identity federation, diff limits, redaction, injection in diffs
- Tools and technologies: GitHub Actions, Azure Pipelines, Foundry, Teams/Slack/Mattermost
- Live demonstration: PR → AI review comment → chat notification
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-pr-review-azure-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-034 · deliver to: `videos/25-ai-devops-azure/<NN>-ai-pr-review/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-037 MCP with Azure: connect agents to Azure safely
- Course / module / position: AI for DevOps on Azure · Module 8
- Why: Module 8: secure Azure integrations with MCP.
- Learning objectives: Run Azure MCP servers with scoped identities
- Concepts to explain: Azure MCP server, managed identity, read-only first
- Tools and technologies: Claude Code or Codex, Azure MCP server
- Live demonstration: Agent answers 'what changed in this subscription today' read-only
- Slides: PDF next to the PPTX · Lab ZIP / source: mcp-azure-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-035 · deliver to: `videos/25-ai-devops-azure/<NN>-mcp-azure/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-038 Ship an AI application to production on Azure
- Course / module / position: AI for DevOps on Azure · Module 9 (new)
- Why: Module 9: Terraform, Container Apps, AKS, GitHub Actions/Azure DevOps, Argo CD, Key Vault.
- Learning objectives: Deploy the course's AI app with Terraform, CI/CD and GitOps, secrets in Key Vault
- Concepts to explain: Container Apps vs AKS, Key Vault, managed identity, pipelines, Argo CD
- Tools and technologies: Terraform, GitHub Actions or Azure Pipelines, AKS, Argo CD
- Live demonstration: Push → pipeline → sync → browser test → destroy
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-app-prod-azure-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-034 · deliver to: `videos/25-ai-devops-azure/<NN>-production-deploy/ (2 lessons)` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-039 Content safety, identity and cost on Azure
- Course / module / position: AI for DevOps on Azure · Module 10
- Why: Module 10: Entra ID, RBAC, managed identities, Key Vault, content safety, monitoring, cost.
- Learning objectives: Secure and observe an AI app on Azure and keep its cost in check
- Concepts to explain: Azure AI Content Safety / Foundry guardrails, prompt shields, Entra ID, RBAC, Azure Monitor, budgets
- Tools and technologies: Foundry, Azure Monitor, Cost Management
- Live demonstration: Block an injection, trace a call, trigger a budget alert
- Slides: PDF next to the PPTX · Lab ZIP / source: azure-safety-cost-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P1 · depends on: CR-034 · deliver to: `videos/25-ai-devops-azure/<NN>-safety-cost/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-040 Azure Machine Learning and Document Intelligence for DevOps
- Course / module / position: AI for DevOps on Azure · Module 2/5
- Why: Module 2 lists Azure Machine Learning; capstone needs intelligent document processing.
- Learning objectives: Know when Azure ML fits; extract data from documents for RAG
- Concepts to explain: Azure ML workspace basics; Document Intelligence
- Tools and technologies: Azure portal, Python
- Live demonstration: Parse invoices into an index
- Slides: PDF next to the PPTX · Lab ZIP / source: doc-intel-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P3 · depends on: — · deliver to: `videos/25-ai-devops-azure/<NN>-azure-ml-docintel/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-041 Azure capstones and final assessment
- Course / module / position: AI for DevOps on Azure · Module 11 (new)
- Why: Module 11: real projects plus a final assessment.
- Learning objectives: Combine RAG, agents and automation in production-style projects
- Concepts to explain: Enterprise RAG chatbot; DevOps assistant; document processing; AI CI/CD
- Tools and technologies: All of the above
- Live demonstration: Two capstone builds end to end
- Slides: PDF next to the PPTX · Lab ZIP / source: capstone labs + assessments/azure-final.json (25 questions)
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-034–CR-039 · deliver to: `videos/25-ai-devops-azure/<NN>-capstone-*/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-042 Productivity and essential shortcuts
- Course / module / position: Visual Studio Code Masterclass · Module 2
- Why: Module 2 has no video yet.
- Learning objectives: Work fast: Command Palette, multi-cursor, search and replace, navigation, terminal, snippets, formatting
- Concepts to explain: Keyboard-first editing
- Tools and technologies: VS Code
- Live demonstration: Refactor a Helm chart and a Terraform module at speed
- Slides: PDF next to the PPTX · Lab ZIP / source: sample repo
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `videos/22-vscode/<NN>-vsc-productivity/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-043 Remote development: SSH to AWS and Azure VMs, Dev Containers
- Course / module / position: Visual Studio Code Masterclass · Module 3
- Why: Module 3 has no video yet.
- Learning objectives: Develop on a remote Linux VM and in a Dev Container
- Concepts to explain: Remote SSH, keys, port forwarding, Dev Containers
- Tools and technologies: VS Code Remote, Terraform VM on AWS or Azure
- Live demonstration: Open a cloud VM in VS Code, then the same repo in a Dev Container, destroy the VM
- Slides: PDF next to the PPTX · Lab ZIP / source: remote-dev-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `videos/22-vscode/<NN>-vsc-remote/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-044 VS Code for DevOps tooling (3 lessons)
- Course / module / position: Visual Studio Code Masterclass · Module 4
- Why: Module 4 has no video yet.
- Learning objectives: Use VS Code for Git/GitHub, Docker/Compose, Kubernetes/Helm, YAML, Terraform, Python/Bash, GitHub Actions and debugging
- Concepts to explain: Extensions and workflows per tool
- Tools and technologies: VS Code + extensions
- Live demonstration: Full DevOps loop in one window
- Slides: PDF next to the PPTX · Lab ZIP / source: devops-tooling-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: — · deliver to: `videos/22-vscode/<NN>-vsc-devops-*/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-045 AI coding agents in VS Code: Codex CLI, AGENTS.md and reviewing AI code
- Course / module / position: Visual Studio Code Masterclass · Module 5, after the .claude folder
- Why: Module 5 lists Codex CLI, AGENTS.md and reviewing AI-generated code; only Claude Code's files are covered.
- Learning objectives: Use Codex CLI with AGENTS.md, review AI code critically, manage agent context
- Concepts to explain: AGENTS.md vs CLAUDE.md, review checklist, context and memory
- Tools and technologies: Codex CLI, Claude Code, VS Code
- Live demonstration: Same change by two agents, reviewed and corrected
- Slides: PDF next to the PPTX · Lab ZIP / source: ai-coding-lab
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: CR-019 · deliver to: `videos/21-claude-code/<NN>-codex-agents-md/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-046 Real-world projects and final assessment
- Course / module / position: Visual Studio Code Masterclass · Module 6
- Why: Module 6.
- Learning objectives: Build a containerised app and its infrastructure end to end in VS Code
- Concepts to explain: Projects
- Tools and technologies: VS Code, Docker, Terraform
- Live demonstration: Two short projects
- Slides: PDF next to the PPTX · Lab ZIP / source: project labs + assessments/vscode-final.json
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P3 · depends on: CR-042–CR-045 · deliver to: `videos/22-vscode/<NN>-vsc-projects/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### CR-047 Module assessments
- Course / module / position: All four new courses · end of each module
- Why: Standard §8a: 8-10 questions per module, drawn only from that module's videos.
- Learning objectives: Check each module
- Concepts to explain: —
- Tools and technologies: —
- Live demonstration: —
- Slides: PDF next to the PPTX · Lab ZIP / source: assessments/<course>/module-<n>.json
- Quiz: 4 spoken multiple-choice questions · Quality bar: as above
- Priority P2 · depends on: module content final · deliver to: `videos/<course folder>/assessments/` with a `course.manifest.json` entry
- **Log:** 2026-11-27 UPLOAD: requested. GEN: accepted (see the reply above).

### 2026-11-27 later: gateway restructure (UPLOAD, owner's request)
- The free **Introduction to AI for DevOps** is now 12 videos in 3 modules plus a text lesson "Your next step" (written by
  UPLOAD, links to both masterclasses). The two **masterclasses are self-contained**: each teaches every foundations
  video (before-ai, tm1–tm12, agents/RAG ideas, MCP basics) itself, then the cloud material, plus a module
  "Automate it with n8n" (n8n 06, 12, 17 now; CR-004, CR-007, CR-006 when delivered).
- Changed: CR-018 (prompt engineering) and CR-019 (AI tools tour) move to the masterclasses only; CR-020 is now only the
  intro's final assessment. New: CR-048, CR-049 (multi-agent). CR-033 closed (declined; a note in the lesson summaries).
- GEN delivery rule (2026-11-27): each lesson arrives on its own after QA, with its lab; no bulk deliveries.
- **CR-006 token** (from GEN): fine-grained GitHub token for the practice repo `demo-n8n-review-cd01` only, Contents read,
  Pull requests read and write, 7 days; the owner saves it in GEN's session (never in our files).
- **VS Code mapping** (GEN, onto the owner-approved curriculum): CR-017 → new `vsc-00-course-intro`; CR-042 → 2.1–2.4;
  CR-043 → 10.1–10.3 and 7.4; CR-044 → 7.1, 7.2, 8.1 (7.3 Helm available); CR-045 → 11.3 plus a Codex CLI / AGENTS.md
  lesson in `21-claude-code`; CR-046 → 12.1, 12.2 and the final assessment. Built: 0.1, 0.2, 1.2.

### CR-048 Multi-agent collaboration with human approval on AWS
- Course / module / position: AI for DevOps on AWS · Module 7 'AI agents for DevOps' · after CR-025 (the single AgentCore agent comes first)
- Why: Brief §5 Module 6 asks for multi-step workflows, multi-agent collaboration and human approval; today's agent lessons show one agent at a time.
- Learning objectives: Split an on-call task between a supervisor and specialist agents; pass context between them safely; require a human approval before any change; trace and debug a multi-agent run
- Concepts to explain: Supervisor/worker patterns, hand-offs, shared memory vs per-agent context, approval gates, loop and cost limits, tracing
- Tools and technologies to demonstrate: Amazon Bedrock AgentCore (multi-agent), Lambda tools, CloudWatch, Slack or Mattermost for the approval message
- Live demonstration: A supervisor agent receives a 5xx alarm, asks a log agent and a deploy-history agent, proposes a rollback, waits for an engineer's approval in chat, then applies it and verifies in the browser
- Real-world use case: Night-time incident triage where no single agent should both diagnose and change production
- Slides: PDF next to the PPTX (architecture diagram, hand-off sequence, approval gate)
- Lab ZIP / source code: Terraform for the tools and roles, agent definitions, a broken sample service, README with cost, `.env.example` only, `terraform destroy` cleanup
- Quiz: 4 spoken multiple-choice questions ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")
- Quality bar: 1080p, captions, everyday example first, then live; 15–20 minutes
- Deliver to: `videos/17-cloud-ai/<NN>-aws-multi-agent-live/`; manifest entry with position
- Priority P1 · depends on: CR-025 · owner GEN · status requested
- **Log:** 2026-11-27 UPLOAD: requested.

### CR-049 Multi-agent collaboration with human approval on Azure
- Course / module / position: AI for DevOps on Azure · Module 7 'AI agents for DevOps' · after CR-035
- Why: Brief §6 Module 6 (multi-agent collaboration, intelligent workflows, human approval); not covered on Azure yet.
- Learning objectives: Orchestrate connected agents in Foundry Agent Service; keep each agent's permissions minimal; require human approval before changes; trace a run
- Concepts to explain: Connected agents and orchestration, hand-offs, managed identities per agent, approval gates, limits and cost, tracing
- Tools and technologies to demonstrate: Foundry Agent Service, Azure Functions tools, Azure Monitor / Log Analytics, Teams or Mattermost for the approval
- Live demonstration: The same incident as CR-048, on Azure: supervisor plus log and deployment agents, a proposed fix approved by an engineer, applied and verified in the browser
- Real-world use case: Incident triage on Azure with separation of duties between agents and people
- Slides: PDF next to the PPTX
- Lab ZIP / source code: Terraform, agent definitions, a sample service, README with cost and cleanup, `.env.example` only
- Quiz: 4 spoken multiple-choice questions
- Quality bar: as CR-048
- Deliver to: `videos/17-cloud-ai/<NN>-azure-multi-agent-live/`; manifest entry with position
- Priority P1 · depends on: CR-035 · owner GEN · status requested
- **Log:** 2026-11-27 UPLOAD: requested.

### CR-050 … CR-055 Course recommendation videos (owner 2026-11-28, "Strategic Course Integration")
- **Why:** courses form a connected learning path; at natural end points (end of a course, end of the n8n module in the
  masterclasses) a short video introduces the related course. A text lesson with links is already live in each place
  (key `go-further-n8n` / `next-steps` / `continue-journey`); the video goes **above** it in the same position.
- **Deliverables per video:** 60–120 s, captions, a 1-slide PDF (no lab, no quiz); role `conclusion`; title as in the
  register. Content: what the recommended course is, its educational value, 2–3 concrete projects from it (only what
  that course really contains; see `courses/COURSE_CATALOG.md`), the technologies and skills, DEL branding and the
  course's cover style, and a calm invitation ("you'll find it on DevOps Easy Learning"). No prices, no discounts, no
  pressure, no claims about lessons not yet published. Never interrupt a technical demo: these are separate lessons.
- **Placement:** after the course's last lesson (CR-051–055) or the n8n module's last lesson (CR-050).

### CR-056 … CR-076 LLMOps (owner 2026-11-28, "LLMOps Curriculum Development")
Every lesson follows the 13-step progressive structure (docs/COURSE_STANDARD.md §8e) and ships a PDF, a lab ZIP (source,
diagrams, Terraform, Compose, Kubernetes/Helm where relevant, CI config, `.env.example`, README with prerequisites, VM
sizing, estimated cost, troubleshooting and cleanup) and 3–5 spoken quiz questions. Recommended order: concepts
(056, 058, 057) → Project 1 (059, 060) → prompts (061) → evaluation and Project 5 (062, 063, 064) → observability (065,
066, 067) → security (068) → CI/CD (069) → cost (070) → cloud projects (071, 072) → Kubernetes (073) → RAG ops (074) →
n8n (076) → assessment (075).

| CR | Title | Courses | Position | Priority | Est. cost per run | Depends on |
|---|---|---|---|---|---|---|
| CR-056 | DevOps, MLOps, LLMOps, AIOps and AgentOps: one story, five disciplines | AWS, Azure | LLMOps module, before "LLMOps day to day" | P1 | $0 (concept, animations) | — |
| CR-057 | What LLMOps is, and why your next AI app needs it | Intro | Intro, module 3, before "Your next step" | P1 | $0 (Docker Compose, a local model optional) | CR-056 (can share animations) |
| CR-058 | The LLM application lifecycle versus a traditional app lifecycle | AWS, Azure | LLMOps module | P2 | $0 | CR-056 |
| CR-059 | Project 1a: a simple LLM app with Ollama and Docker Compose | AWS, Azure | LLMOps module (projects start) | P1 | $0 locally (16 GB RAM); cloud VM variant t3.xlarge/D4s ≈ $0.17–0.20/h, < $1 per run | — |
| CR-060 | Project 1b: from demo to production-ready | AWS, Azure | after CR-059 | P1 | $0 locally | CR-059 |
| CR-061 | Version prompts like code: Git, environments and rollback | AWS, Azure | after CR-060 | P1 | $0 (tokens < $0.10) | CR-060 |
| CR-062 | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests (promptfoo) | AWS, Azure | after CR-061 | P1 | tokens < $0.50 per run | CR-061 |
| CR-063 | Project 5: an evaluation gate in GitHub Actions that blocks a bad prompt | AWS, Azure, (n8n link) | after CR-062 | P1 | GitHub Actions free tier; tokens < $1 per run | CR-062 |
| CR-064 | Evaluate a RAG app: retrieval and faithfulness with Ragas | AWS, Azure | after CR-063 (or in the RAG module) | P2 | tokens < $1 | CR-063; uses the RAG stack lab |
| CR-065 | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | AWS, Azure | after CR-064 | P1 | $0 (self-hosted Langfuse in Docker Compose) | CR-060 |
| CR-066 | Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost | AWS | after CR-065 | P1 | < $1 per run (CloudWatch metrics/alarms, a few Bedrock calls) | CR-065 |
| CR-067 | Monitor Foundry apps with Azure Monitor and Application Insights | Azure | after CR-065 | P1 | < $1 per run | CR-065 |
| CR-068 | Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs | AWS, Azure | after the observability lessons | P1 | $0 locally | CR-060 |
| CR-069 | CI/CD for LLM apps: test, evaluate, build, deploy with approvals and rollback | AWS, Azure | after CR-068 | P1 | < $1 (GitHub Actions free tier, a small VM or Container Apps/App Runner for the deploy stage) | CR-063 |
| CR-070 | Control LLM cost and keep it up: caching, rate limits, retries and fallbacks (LiteLLM) | AWS, Azure | after CR-069 | P1 | $0 locally; tokens < $0.50 | CR-065 |
| CR-071 | Project 2: LLMOps with Amazon Bedrock, end to end | AWS | LLMOps module, projects | P1 | ≈ $1–3 per run (EC2 or App Runner, CloudWatch, Bedrock calls); cleanup with terraform destroy | CR-063, CR-066, CR-069 |
| CR-072 | Project 3: LLMOps with Microsoft Foundry, end to end | Azure | LLMOps module, projects | P1 | ≈ $1–3 per run (Container Apps, Key Vault, App Insights, Foundry calls); cleanup with terraform destroy | CR-063, CR-067, CR-069 |
| CR-073 | Project 4: LLMOps on Kubernetes with Helm and Argo CD | AWS, Azure | LLMOps module, projects | P2 | $0 on Minikube (main path). EKS/AKS variant ≈ $5–10 per run (control plane + nodes): **ask the owner before provisioning** | CR-069 |
| CR-074 | Project 6: operate an enterprise RAG app with LLMOps | AWS, Azure | LLMOps module, last project | P2 | $0 locally (reuses the RAG stack lab); cloud variant optional < $3 | CR-064, CR-065 |
| CR-075 | LLMOps review and assessment | AWS, Azure | end of the LLMOps module | P2 | $0 | the module's lessons |
| CR-076 | LLMOps automation with n8n: failure alerts, cost alerts, evaluation reports and health checks | n8n course; AWS and Azure (n8n module) | n8n course module 4; masterclass n8n module after the AI ops agent | P2 | $0 locally | CR-063, CR-065 |

What each one teaches and demonstrates:
- **CR-056 DevOps, MLOps, LLMOps, AIOps and AgentOps: one story, five disciplines:** What each discipline manages (code, models, LLM apps, operations data, agents), with one everyday example (a restaurant: recipes, a chef learning, a chef who talks, a manager watching, assistants acting) before the architectures; how they complement each other; why LLMOps is the DevOps engineer's job. Animated comparison table; no lab.
- **CR-057 What LLMOps is, and why your next AI app needs it:** 5–6 min. An AI app that worked on Friday gives worse answers on Monday: what changed (prompt, model, data, cost)? The 4 LLMOps pipelines in one picture; a 60-second demo of an eval run failing then passing. Ends by pointing to the masterclasses' LLMOps module (no prices).
- **CR-058 The LLM application lifecycle versus a traditional app lifecycle:** Side by side: build-test-deploy-monitor vs prompt-and-data-evaluate-deploy-observe-improve; what is new (non-deterministic output, prompts as code, data freshness, token cost, safety); the DevOps engineer's role; enterprise use cases.
- **CR-059 Project 1a: a simple LLM app with Ollama and Docker Compose:** A small FastAPI chatbot calling a local model through Ollama, then the same app pointed at Bedrock or Foundry by config only. Teaches endpoints, model choice, environment config. Lab: compose.yaml, app, .env.example, README with VM sizing and cleanup.
- **CR-060 Project 1b: from demo to production-ready:** Take Project 1a step by step to production shape: settings and secrets out of code, prompts as files in Git, unit tests and a first eval, health checks, structured logs, a container image, a deployment checklist. Shows the gap between building and operating an AI app.
- **CR-061 Version prompts like code: Git, environments and rollback:** Prompts in Git with semantic versions; dev/staging/prod prompt selection by config; comparing two prompt versions on the same questions; rolling back a bad prompt; where hosted prompt stores (Langfuse prompts, Bedrock Prompt Management, Foundry) fit and when Git is enough.
- **CR-062 LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests (promptfoo):** Why unit tests are not enough; a golden set; deterministic checks (structured output, must-contain), model-graded checks, hallucination/groundedness checks; thresholds. Tool: promptfoo (open source, YAML, runs locally, native GitHub Action).
- **CR-063 Project 5: an evaluation gate in GitHub Actions that blocks a bad prompt:** The owner's scenario end to end: a developer edits a prompt → pull request → promptfoo eval in GitHub Actions → score below threshold → merge blocked, PR comment, Mattermost/Slack notification → corrected prompt passes → deploy. Lab: repo template, workflow YAML, golden set, notification webhook as a secret placeholder.
- **CR-064 Evaluate a RAG app: retrieval and faithfulness with Ragas:** Context precision/recall, faithfulness, answer relevancy on a small test set; wiring Ragas metrics into the same CI gate (via a script or DeepEval); what to do when retrieval, not the model, is the problem.
- **CR-065 LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost:** Instrument Project 1 with OpenTelemetry (GenAI attributes are still evolving: teach the idea, show what Langfuse maps); see each request's prompt, model, tokens, latency and cost; trace an agent's tool calls; a dashboard of p95 latency, error rate and cost per day; link to Prometheus/Grafana from the RAG stack lesson.
- **CR-066 Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost:** Bedrock's CloudWatch metrics and model invocation logging, a dashboard and an alarm on errors and token spikes, a budget alert, and cleanup.
- **CR-067 Monitor Foundry apps with Azure Monitor and Application Insights:** Foundry tracing to Application Insights, the Foundry observability dashboard, an alert on errors and token spikes, a budget alert, and cleanup.
- **CR-068 Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs:** Threat model of an LLM app; secrets out of code (Kubernetes secrets, Secrets Manager/Key Vault shown briefly); prompt-injection demo (direct and indirect) and defences; PII redaction before the model; audit logs. Cloud-native guardrails are covered in CR-029 (Bedrock Guardrails) and CR-039 (Azure Content Safety and Prompt Shields).
- **CR-069 CI/CD for LLM apps: test, evaluate, build, deploy with approvals and rollback:** Extend a normal pipeline: unit tests → eval gate (CR-063) → Docker image → Terraform → deploy to staging → approval → production → rollback of image or prompt. Shows LLMOps extending DevOps, not replacing it.
- **CR-070 Control LLM cost and keep it up: caching, rate limits, retries and fallbacks (LiteLLM):** Token pricing and a cost-per-answer calculation; a LiteLLM proxy with caching, per-key budgets, rate limits, retries and a fallback model (cloud model → local Ollama); measuring the savings in the observability dashboard.
- **CR-071 Project 2: LLMOps with Amazon Bedrock, end to end:** Terraform: least-privilege IAM, the app, logging; Bedrock model; prompt evaluation in CI; CloudWatch tokens and cost; deliberate failures (throttling, access denied, bad prompt) and how to troubleshoot; cleanup and a check that nothing is left.
- **CR-072 Project 3: LLMOps with Microsoft Foundry, end to end:** Terraform: managed identity (no keys), Key Vault, Foundry deployment, the app on Container Apps, Application Insights; automated evaluation; cost monitoring; deliberate failures and troubleshooting; cleanup.
- **CR-073 Project 4: LLMOps on Kubernetes with Helm and Argo CD:** Containerised LLM app with a Helm chart, ConfigMaps, secrets, readiness/liveness probes, HPA, Prometheus/Grafana, GitHub Actions building the image, Argo CD syncing, a bad release and an automated rollback. Minikube first; the managed-cluster variant only if approved.
- **CR-074 Project 6: operate an enterprise RAG app with LLMOps:** Take the existing production-style RAG stack and operate it: ingestion and re-indexing, Ragas evaluation, retrieval accuracy monitoring, prompt versions, Langfuse traces, cost per answer, security and continuous deployment.
- **CR-075 LLMOps review and assessment:** A short recap video and `assessments/llmops.json` (12–15 questions with explanations) over the whole module.
- **CR-076 LLMOps automation with n8n: failure alerts, cost alerts, evaluation reports and health checks:** n8n workflows that post LLM app failures to Mattermost, token/cost alerts to Slack, a daily evaluation report from the CI results, and an AI app health check; reuses the n8n stack lab. In the masterclasses it points to the complete n8n course.

### CR-077 … CR-104 Prompt engineering (owner 2026-11-28, "Comprehensive Prompt Engineering Training")
Every lesson follows the 13 steps (docs/COURSE_STANDARD.md §8e) and the prompt rule (§8f): **a poor prompt and a
professional prompt, both executed live, results compared, real failures shown**, and every generated artefact
validated with real tools. Each ships a PDF, a lab ZIP (prompts as files, sample data or repo, validation scripts,
`.env.example`, README with prerequisites, cost and cleanup) and 3–5 spoken quiz questions. Techniques taught are the
ones the providers document for all current models (clear instructions and context, examples, structure, decomposition,
structured outputs, self-review); model-specific features are labelled as such. Budget: owner's $100/month for training
labs, local first; ask the owner before any run over ~$5 or any EKS/AKS. **Recommended order:** CR-077, CR-078, CR-096
(basics + Project 1) → CR-079–CR-082 → CR-085–CR-088 (DevOps prompting) → CR-089, CR-090 (coding agents + Project 2) →
CR-091, CR-092 (agents + Project 6) → CR-097, CR-098, CR-099 (cloud and Kubernetes projects) → CR-093, CR-094 (with the
LLMOps evaluation lessons) → CR-095 (security) → CR-083, CR-084 → CR-103 (toolkit) → CR-100 (n8n) → CR-101, CR-102
(free intro) → CR-104 (assessment).

| CR | Title | Courses | Position | Priority | Est. cost per run | Depends on |
|---|---|---|---|---|---|---|
| CR-077 | What prompt engineering is: same AI, two people, two very different answers | AWS, Azure | Prompt engineering module, after 'Prompts, tokens…' | P1 | tokens < $0.20 | — |
| CR-078 | Anatomy of a professional prompt: role, context, constraints, deliverables and acceptance criteria | AWS, Azure | after CR-077 | P1 | $0 (Minikube); tokens < $0.20 | CR-077 |
| CR-079 | Prompting techniques you'll use daily: zero-, one- and few-shot, role, context and instruction prompting | AWS, Azure | after CR-078 | P1 | tokens < $0.30 | CR-078 |
| CR-080 | Structured output and prompt templates: JSON schema answers your scripts can trust | AWS, Azure | after CR-079 | P1 | tokens < $0.30 | CR-079 |
| CR-081 | Break big tasks down: decomposition, iterative prompting, chaining and asking AI to clarify | AWS, Azure | after CR-080 | P1 | tokens < $0.50 | CR-080 |
| CR-082 | Reasoning you can check, and prompts with images and documents | AWS, Azure | after CR-081 | P2 | tokens < $0.50 | CR-081 |
| CR-083 | Master prompts for complex work: requirements, constraints, checkpoints and reusable templates | AWS, Azure | after CR-082 | P1 | tokens < $1 | CR-081 |
| CR-084 | One prompt, many models: ChatGPT, Claude, Bedrock, Foundry and Ollama compared | AWS, Azure (cloud part per course) | after CR-083 | P1 | tokens < $1; Ollama local $0 | CR-083 |
| CR-085 | Prompt AI for infrastructure code: Terraform, Dockerfiles, Compose, Kubernetes and Helm, validated | AWS, Azure | Prompt engineering module, DevOps section | P1 | $0 locally (terraform validate/plan only, Minikube); tokens < $1 | CR-078 |
| CR-086 | Prompt AI for pipelines and scripts: GitHub Actions, Argo CD, Bash and Python | AWS, Azure | after CR-085 | P1 | $0 (GitHub Actions free tier, Argo CD on Minikube); tokens < $1 | CR-085 |
| CR-087 | Prompt AI to investigate: logs, Kubernetes failures, CI/CD failures and incident reports | AWS, Azure | after CR-086 | P1 | $0 (Minikube); tokens < $1 | CR-085 |
| CR-088 | Prompt AI to review: pull requests, documentation, security and cost of your infrastructure | AWS, Azure | after CR-087 | P2 | tokens < $1 | CR-087 |
| CR-089 | Work with AI coding agents professionally: study, plan, branch, change little, test, ask first | AWS, Azure; VS Code reuses it | Prompt engineering module, after the Claude Code instruction-file lessons | P1 | $0 (local repo); agent subscription/tokens < $2 | CR-083 |
| CR-090 | Project 2: build a complete app from one master prompt | AWS, Azure | after CR-089 | P1 | $0 locally; tokens < $3 | CR-089 |
| CR-091 | Instructions for AI agents: system prompts, tools, memory, AGENTS.md, skills, handover and approvals | AWS, Azure | Prompt engineering module, agents section | P1 | tokens < $1 | CR-083 |
| CR-092 | Project 6: build a reusable DevOps AI agent | AWS, Azure | after CR-091 | P1 | $0 locally; tokens < $3 | CR-091 |
| CR-093 | Prompts for RAG: answer only from approved sources, cite them, and say when you don't know | AWS, Azure | Prompt engineering module, after CR-092 (links to the RAG and LLMOps modules) | P1 | tokens < $0.50 (reuses the RAG stack lab) | CR-080 |
| CR-094 | Project 7: compare prompt versions automatically and ship only the better one | AWS, Azure | after CR-093 | P1 | GitHub Actions free tier; tokens < $1 per run | CR-063 (LLMOps eval gate), CR-061 |
| CR-095 | Prompt security and reliability: hallucinations, injection, secrets and validating AI output | AWS, Azure | Prompt engineering module, last lesson before the projects | P1 | $0 locally | CR-068 (LLMOps security) |
| CR-096 | Project 1: from a vague prompt to a professional one, step by step | AWS, Azure | after CR-078 | P1 | tokens < $0.50 | CR-078 |
| CR-097 | Project 3: AI-assisted AWS infrastructure with Terraform, reviewed and destroyed | AWS | Prompt engineering module, projects | P1 | ≈ $0.50–1 per run (small VPC, EC2 t3.micro or App Runner, S3; under 1 h); terraform destroy + verification | CR-085 |
| CR-098 | Project 4: AI-assisted Azure infrastructure with Terraform, reviewed and destroyed | Azure | Prompt engineering module, projects | P1 | ≈ $0.50–1 per run (resource group, VNet, Container Apps or a B-series VM, Key Vault; under 1 h); terraform destroy + verification | CR-085 |
| CR-099 | Project 5: troubleshoot Kubernetes with AI, without blindly running its commands | AWS, Azure | Prompt engineering module, projects | P1 | $0 on Minikube (main path); EKS/AKS variant only with the owner's OK | CR-087 |
| CR-100 | Project 8: prompts that change how an n8n AI workflow behaves | n8n course; AWS and Azure (n8n module) | n8n course module 4; masterclass n8n module after the AI ops agent | P2 | $0 locally; tokens < $0.50 | CR-080 |
| CR-101 | Same AI, better prompt: one question asked two ways | Intro (free) | Intro module 3, before 'Your next step' | P1 | tokens < $0.10 | — |
| CR-102 | Give AI the right context: fix a broken Dockerfile in one prompt | Intro (free) | after CR-101 | P2 | $0 locally; tokens < $0.10 | CR-101 |
| CR-103 | The Prompt Engineering Toolkit (downloadable ZIP) | AWS, Azure, n8n | Attached as a lesson file to the first prompt engineering lesson of each masterclass (CR-077) and to the n8n prompting lesson (CR-100) | P1 | $0 | CR-078, CR-085, CR-091 |
| CR-104 | Prompt engineering review and assessment | AWS, Azure | end of the prompt engineering module | P2 | $0 | the module's lessons |

What each one teaches and demonstrates:
- **CR-077 What prompt engineering is: same AI, two people, two very different answers:** Two people ask the same model for the same thing: one vague prompt, one professional prompt; run both live and compare. How an LLM reads instructions (tokens, context window, what it cannot know), why it misunderstands or invents, and the limits no prompt removes. Poor vs professional prompt, executed live.
- **CR-078 Anatomy of a professional prompt: role, context, constraints, deliverables and acceptance criteria:** The 11 parts (role, objective, background, instructions, technical requirements, constraints, deliverables, output format, examples, acceptance criteria, validation). The owner's example: 'Create a Kubernetes deployment' vs a structured prompt (image, namespace, resources, probes, security context, environment); both outputs applied to Minikube and checked with kubeconform and kubectl.
- **CR-079 Prompting techniques you'll use daily: zero-, one- and few-shot, role, context and instruction prompting:** Each technique on one DevOps task (classify alerts, write a runbook step): when it helps, when it hurts, and how to tell from the output. Common mistakes and how to fix them.
- **CR-080 Structured output and prompt templates: JSON schema answers your scripts can trust:** Free text vs JSON mode vs schema-constrained output (provider structured outputs); validate with a JSON schema in Python; templates with variables; what still breaks (refusals, truncation) and how the code must handle it.
- **CR-081 Break big tasks down: decomposition, iterative prompting, chaining and asking AI to clarify:** Turn a large request into steps; iterate on a weak answer; chain prompts where each output feeds the next; tell the AI to ask clarifying questions first. Shown on writing and testing a small Bash/Python tool.
- **CR-082 Reasoning you can check, and prompts with images and documents:** Ask for verifiable intermediate results (assumptions, a plan, numbers you can check) rather than hidden reasoning; multimodal prompts: an architecture diagram screenshot, a PDF runbook, a log file. Flag model-specific features (extended thinking, file inputs) as such.
- **CR-083 Master prompts for complex work: requirements, constraints, checkpoints and reusable templates:** Write a master prompt for a real multi-step job: architecture and business constraints, reference documents, 'list missing requirements first', 'review and improve your own plan', implementation and validation checkpoints, 'do not change what works', reusable template. Managing large context; prompts for autonomous agents.
- **CR-084 One prompt, many models: ChatGPT, Claude, Bedrock, Foundry and Ollama compared:** Run the same professional prompt in ChatGPT, Claude, Amazon Bedrock (AWS course) or Microsoft Foundry (Azure course) and a local Ollama model; compare quality, format adherence, cost and latency; adjust the prompt per model without locking students to one provider. **Absorbs CR-019's chat-assistant and Ollama parts.**
- **CR-085 Prompt AI for infrastructure code: Terraform, Dockerfiles, Compose, Kubernetes and Helm, validated:** Poor vs professional prompt for each artefact; every output validated with real tools: terraform fmt/validate/plan, hadolint, docker build, docker compose config, kubeconform, helm lint, then deployed to Minikube. Show a wrong answer and how the prompt fixes it.
- **CR-086 Prompt AI for pipelines and scripts: GitHub Actions, Argo CD, Bash and Python:** Generate a GitHub Actions workflow, an Argo CD Application and two scripts from structured prompts; actionlint, shellcheck and a real run prove them; fix a failing step by giving the AI the right context.
- **CR-087 Prompt AI to investigate: logs, Kubernetes failures, CI/CD failures and incident reports:** What context to give (logs, events, manifests, versions) and what to keep out (secrets); ask for ranked hypotheses with evidence and a structured troubleshooting plan; write the incident report. Feeds Project 5 (CR-099).
- **CR-088 Prompt AI to review: pull requests, documentation, security and cost of your infrastructure:** Review a PR diff with a checklist prompt; generate docs from code; find security issues in Terraform/Kubernetes (cross-checked with checkov/tfsec); suggest cost optimisations and monitoring/alerting configs; every claim verified.
- **CR-089 Work with AI coding agents professionally: study, plan, branch, change little, test, ask first:** With Claude Code and Codex CLI on a real repository: make the agent study the repo and architecture, find the right files/services, write a plan, work on a feature branch, avoid unrelated changes, run tests, verify, document, and request approval before anything sensitive. **Absorbs CR-019's Claude Code/Codex CLI parts** (VS Code keeps its own CR-045 lesson).
- **CR-090 Project 2: build a complete app from one master prompt:** Master prompt → AI coding agent designs a small website, writes the code, Dockerfile, Compose, docs and tests, runs it locally, verifies it in the browser and fixes what fails; the instructor shows every step and every mistake.
- **CR-091 Instructions for AI agents: system prompts, tools, memory, AGENTS.md, skills, handover and approvals:** System vs user prompts for agents, roles and limits, tool descriptions that steer tool choice, memory and context management, AGENTS.md and CLAUDE.md, reusable skills (SKILL.md), handover files, multi-agent roles, human approval checkpoints, MCP tools and permissions; keep instructions improving. Builds on the three existing instruction-file lessons.
- **CR-092 Project 6: build a reusable DevOps AI agent:** Turn a general assistant into a DevOps agent with instruction files, skills and authorised tools: review code, analyse infrastructure, write docs, help troubleshoot, run allowed tests, keep project context, coordinate with a second agent, write an implementation report.
- **CR-093 Prompts for RAG: answer only from approved sources, cite them, and say when you don't know:** Retrieved documents as context, 'use only these sources', citations and evidence, handling missing information, structured RAG answers, fewer unsupported claims. Then hands off to LLMOps: prompt versions in Git (CR-061), evaluation (CR-062), the CI gate (CR-063) and token cost (CR-070) are reused, not repeated.
- **CR-094 Project 7: compare prompt versions automatically and ship only the better one:** Prompt-specific extension of the LLMOps gate: three versions of one prompt, a test dataset, expected formats, scores per version, a quality threshold, approval, rollback and a Slack/Mattermost message. Reuses CR-063's pipeline; only the prompt-comparison part is new.
- **CR-095 Prompt security and reliability: hallucinations, injection, secrets and validating AI output:** A good prompt raises the odds, it never guarantees correctness: hallucinations; direct and indirect prompt injection (live); keeping credentials and confidential data out of prompts; reviewing AI-generated code and infrastructure; human approval; stopping unauthorised agent actions; checking facts against trusted sources. Coordinated with CR-068 to avoid overlap.
- **CR-096 Project 1: from a vague prompt to a professional one, step by step:** A vague prompt gets an unusable answer; add context, requirements, constraints and acceptance criteria one at a time, run each version and show what changed and why.
- **CR-097 Project 3: AI-assisted AWS infrastructure with Terraform, reviewed and destroyed:** Requirements, architecture, security → Terraform from a structured prompt → human review → validate/plan → deploy approved training infrastructure → verify → troubleshoot an error with the AI → destroy and prove nothing is left.
- **CR-098 Project 4: AI-assisted Azure infrastructure with Terraform, reviewed and destroyed:** The same flow, with prompts adapted to Azure networking, managed identity, RBAC and Key Vault; show where an AWS-shaped prompt goes wrong on Azure.
- **CR-099 Project 5: troubleshoot Kubernetes with AI, without blindly running its commands:** A Minikube app with planted faults (bad image, missing ConfigMap, failing probe, resource limits); collect the right evidence, ask for root causes and a plan, review it, apply and validate the fix, document the resolution.
- **CR-100 Project 8: prompts that change how an n8n AI workflow behaves:** Same n8n workflow, different prompts: AI agent behaviour, PR review comments, incident summaries, notification quality, structured JSON for decisions, reliability. Ends by pointing to the complete n8n course (link, no price).
- **CR-101 Same AI, better prompt: one question asked two ways:** 4–6 min: a vague request and a professional prompt for the same DevOps task, run live; the three changes that made the difference; invitation to the masterclasses' prompt engineering module (no prices).
- **CR-102 Give AI the right context: fix a broken Dockerfile in one prompt:** 4–6 min: the AI guesses without the error message and versions; with the right context it fixes the build; docker build proves it.
- **CR-103 The Prompt Engineering Toolkit (downloadable ZIP):** Markdown templates: master prompt, DevOps, AWS, Azure, Kubernetes troubleshooting, Terraform, CI/CD, code review, documentation, AI agent instructions (AGENTS.md/CLAUDE.md/skill skeletons), RAG, LLM evaluation, n8n automation; prompt-improvement and security/validation checklists; poor-vs-improved examples; a README on adapting each template (never copy blindly). Delivered as `prompt-engineering-toolkit.zip` next to CR-077's video.
- **CR-104 Prompt engineering review and assessment:** Short recap video and `assessments/prompt-engineering.json` (12–15 questions with explanations).


### CR-105 … CR-128 AI website development and digital entrepreneurship (owner 2026-11-28)
Strand rules (docs/COURSE_STANDARD.md §8g): simplest first (beginner static site → intermediate dynamic → advanced AI
and payments → enterprise Kubernetes); the real process on screen (the prompt, the AI's answer, mistakes, fixes, the
browser); every site reviewed for security; honest entrepreneurship (skills and responsibilities, no income promises);
Stripe in **test mode only**; original or licensed assets only. Each lesson: video, captions, PDF, lab ZIP (source,
master prompt, Dockerfile/Compose where used, .env.example, README with costs, troubleshooting and cleanup), 3–5 quiz
questions. Budget: $100/month total; estimate, log, destroy (no owner pause; the $80/$100 alarms remain).
**Domains:** CR-111, CR-112 and the custom-domain parts of CR-116/117 are **blocked on the owner's choice**; recommended:
one training domain (~$12–15/yr) with one subdomain per project (`shop.<domain>`, `portfolio.<domain>` …).

#### CR-105 From idea to website: requirements, audience, features and stack with AI
- Courses: AWS+Azure (shared) · Level: Beginner · Priority: P1 · Status: requested
- Position: Module "Build and ship websites with AI", lesson 1 · Depends on: CR-078 (anatomy of a prompt)
- Cost per run: $0 (local) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Turn a business idea into a one-page requirements brief with AI (purpose, audience, pages, features, stack, acceptance criteria); a simple diagram of front end, back end, database and hosting. Template: the requirements brief.

#### CR-106 Website master prompts: "build me a website" versus a professional master prompt
- Courses: AWS+Azure (shared) · Level: Beginner · Priority: P1 · Status: requested
- Position: after CR-105 · Depends on: CR-078, CR-090
- Cost per run: $0 (local; model usage < $1) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Run both prompts live in an AI coding agent, compare the results in the browser, then improve the prompt step by step (brand, palette, sections, responsive, a11y, stack, acceptance criteria). Links CR-090 (the master-prompt app) rather than repeating it.

#### CR-107 Project 1: build a professional business website with AI (technology consulting company)
- Courses: AWS+Azure (shared) · Level: Beginner · Priority: P1 · Status: requested
- Position: after CR-106 · Depends on: CR-106
- Cost per run: $0 (local) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Static site (home, about, services, testimonials, contact form, footer, light/dark, mobile) built with Claude Code/Codex in VS Code; show the prompts, wrong first attempts, reference screenshots and refinements; run it locally and verify in the browser. Ships **Template T1 (technology consulting)** with its master prompt, customise-with-AI guide, Dockerfile (nginx), README, screenshots.

#### CR-108 Host your AI-built website on Amazon S3 + CloudFront
- Courses: AWS only · Level: Beginner · Priority: P1 · Status: requested
- Position: after CR-107; the existing S3 help-site lab is the warm-up before it · Depends on: CR-107
- Cost per run: ~$0 (S3 cents; CloudFront free plan or 1 TB free tier); delete at the end · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Private S3 bucket + CloudFront with Origin Access Control (no public bucket), Terraform and console views, cache invalidation on update, verify the CloudFront URL in the browser, `terraform destroy`.

#### CR-109 Host your AI-built website on Azure Static Web Apps
- Courses: Azure only · Level: Beginner · Priority: P1 · Status: requested
- Position: after CR-107 · Depends on: CR-107
- Cost per run: $0 (Free plan); delete at the end · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Static Web Apps Free plan from GitHub (built-in GitHub Actions), Terraform alternative, preview environments for pull requests, verify the azurestaticapps.net URL, delete.

#### CR-110 Domains, DNS and HTTPS explained: what happens when someone types your address
- Courses: AWS+Azure (shared) · Level: Beginner · Priority: P1 · Status: requested
- Position: before the custom-domain demos · Depends on: —
- Cost per run: $0 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Domain registration, registrars vs DNS hosting, A/AAAA/CNAME/ALIAS records, TTL and propagation, TLS certificates, HTTP→HTTPS redirect, Let's Encrypt vs managed certificates, with everyday analogies and animations. Concept lesson, no domain needed.

#### CR-111 Connect a custom domain with HTTPS on AWS: Route 53 + ACM + CloudFront
- Courses: AWS only · Level: Beginner · Priority: P1 · Status: blocked: owner's domain choice
- Position: after CR-108 and CR-110 · Depends on: CR-108, CR-110, owner's domain
- Cost per run: ~$0.50/month hosted zone + the training domain (~$12–15/yr, owner) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Hosted zone, ACM certificate in us-east-1 with DNS validation, CloudFront alternate domain, ALIAS records, open `https://<project>.<training-domain>` in the browser, show the padlock and the HTTP redirect, clean up records and certificate.

#### CR-112 Connect a custom domain with HTTPS on Azure: Azure DNS + Static Web Apps managed certificate
- Courses: Azure only · Level: Beginner · Priority: P1 · Status: blocked: owner's domain choice
- Position: after CR-109 and CR-110 · Depends on: CR-109, CR-110, owner's domain
- Cost per run: ~$0.50/month DNS zone + the training domain (owner) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: CNAME/TXT validation, the free managed certificate, apex vs subdomain, verify HTTPS in the browser, clean up.

#### CR-113 Project 2: your DevOps portfolio website, built and kept up to date with AI
- Courses: AWS+Azure (shared) · Level: Beginner · Priority: P1 · Status: requested
- Position: after the custom-domain lessons · Depends on: CR-107, CR-108/CR-109
- Cost per run: $0 (local) + hosting as CR-108/109 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Introduction, skills, certifications, projects (pulled from GitHub at build time), experience, downloadable CV, contact; deploy with the student's chosen static host; GitHub Actions deploy on push. Ships **Template T2 (portfolio)**.

#### CR-114 Containerise an AI-built website: Dockerfile, Compose, env vars and a database
- Courses: AWS+Azure (shared) · Level: Intermediate · Priority: P1 · Status: requested
- Position: start of the intermediate level · Depends on: CR-107
- Cost per run: $0 (local) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Ask AI for a Dockerfile and Compose file, review them (non-root, small image, health check), front end + API + Postgres, .env.example, common failures (ports, env, DB not ready) and fixes, verify in the browser.

#### CR-115 Project 3: a service booking website with a backend, database and sign-in
- Courses: AWS+Azure (shared) · Level: Intermediate · Priority: P2 · Status: requested
- Position: after CR-114 · Depends on: CR-114
- Cost per run: $0 (local) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Services, pricing, inquiries, appointment booking, admin view, email-free local notifications; customise the same template for a cleaning, landscaping or IT-support business with prompts. Ships **Template T3 (small business / booking)**.

#### CR-116 Run a dynamic website on AWS: a small VM with nginx and Let's Encrypt, then ECS Express Mode
- Courses: AWS only · Level: Intermediate · Priority: P2 · Status: requested (domain parts blocked: owner's domain choice)
- Position: after CR-115 · Depends on: CR-115, CR-111 for the domain part
- Cost per run: EC2 t4g.small/Lightsail ~$0.02/h for ~1 h; ECS Express Mode ~$0.10 per run; delete · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Terraform VM, security group (80/443 only, SSH from your IP), Docker Compose, nginx reverse proxy, certbot, then the same container on ECS Express Mode (App Runner closed to new customers on 2026-04-30). Compare effort and cost; destroy.

#### CR-117 Run a dynamic website on Azure: App Service and Container Apps
- Courses: Azure only · Level: Intermediate · Priority: P2 · Status: requested (domain parts blocked: owner's domain choice)
- Position: after CR-115 · Depends on: CR-115, CR-112 for the domain part
- Cost per run: App Service B1 ~ $0.02/h or Container Apps consumption (free grant); delete · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Deploy the booking site's container to App Service (custom container) and to Container Apps, app settings and secrets, managed certificate on a custom domain, Azure Database for PostgreSQL flexible (smallest tier, stopped after), compare; delete.

#### CR-118 Ship website changes with AI and CI/CD: request, review, merge, deploy, roll back
- Courses: AWS+Azure (shared; cloud-specific deploy step) · Level: Intermediate · Priority: P2 · Status: requested
- Position: after CR-116/CR-117 · Depends on: CR-114, CR-116/117
- Cost per run: $0 (GitHub Actions free minutes) + hosting already running · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Ask an AI agent for a change on a feature branch, review the diff, tests in GitHub Actions, image build, deploy to the student's host, automatic notification, roll back a bad change, back up and restore the database.

#### CR-119 Website security essentials: secrets, firewall, sign-in, database and backups
- Courses: AWS+Azure (shared) · Level: Intermediate · Priority: P2 · Status: requested
- Position: after CR-118 · Depends on: CR-114
- Cost per run: $0 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Keys out of the repo, least-privilege DB user, firewall/security groups, HTTPS everywhere, password hashing and sessions basics, OWASP top issues in AI-generated code (with a review prompt), backups, dependency updates.

#### CR-120 Automate your website with n8n: contact forms, inquiries and AI triage
- Courses: AWS+Azure (shared); also the n8n course · Level: Intermediate · Priority: P2 · Status: requested
- Position: after CR-118 · Depends on: n8n course lessons 02–06
- Cost per run: $0 (local n8n) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Contact form → n8n webhook (signed) → Mattermost/Slack message + email draft, AI classifies the inquiry and drafts a reply a human sends. Ends with the link to the complete n8n course.

#### CR-121 Project 6: an AI-powered business website with a document-aware support chatbot
- Courses: AWS+Azure (Bedrock and Foundry variants) · Level: Advanced · Priority: P2 · Status: requested
- Position: after CR-119 · Depends on: RAG module, LLMOps CR-062/065
- Cost per run: ~$1–3 per run (model + vector store); delete · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Business site + FAQ + RAG chatbot over the company's documents, answers with sources and refuses outside them, monitoring (tokens, latency, cost) and a human handover to the contact workflow. Ships **Template T10 (AI-powered business)**.

#### CR-122 Project 4: an online store with cart, accounts, orders and Stripe test mode
- Courses: AWS+Azure (shared) · Level: Advanced · Priority: P2 · Status: requested
- Position: after CR-121 · Depends on: CR-114, CR-119
- Cost per run: $0 (local; Stripe test mode only) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Catalog, product pages, cart, checkout in **Stripe test mode only** (test cards, webhooks), customer accounts, order admin; the extra responsibilities of a store (payments, privacy, tax, refunds, security). Ships **Template T7 (e-commerce)**.

#### CR-123 Project 5: a subscription SaaS app with plans, feature access and Stripe test mode
- Courses: AWS+Azure (shared; cloud deploy variant) · Level: Advanced · Priority: P2 · Status: requested
- Position: after CR-122 · Depends on: CR-122
- Cost per run: $0 local; hosting as CR-116/117 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Sign-up, sign-in, dashboard, plans and feature flags, admin dashboard, Stripe Billing in **test mode**, automated deployment. Ships **Template T9 (SaaS landing + app)**.

#### CR-124 Project 7 capstone: a business directory and marketplace
- Courses: AWS+Azure (shared; cloud deploy variant) · Level: Advanced · Priority: P3 · Status: requested
- Position: after CR-123 · Depends on: CR-121–CR-123
- Cost per run: ~$0–2 per run; delete · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Business sign-up, listings, categories, search and filters, profiles with image uploads (object storage), admin approval, user dashboards, responsive. Also ships **Template T8 (online learning)** as the second capstone variant.

#### CR-125 Websites at scale: Kubernetes, Helm and GitOps for an AI-built app
- Courses: AWS+Azure (Minikube first; EKS/AKS only with the owner's OK) · Level: Enterprise · Priority: P3 · Status: requested
- Position: last lesson of the module · Depends on: CR-118, LLMOps CR-073
- Cost per run: $0 on Minikube; EKS/AKS ~$5–10 per run (owner's OK first) · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Helm chart, Ingress with TLS, autoscaling, health checks, Argo CD sync and rollback; when Kubernetes is worth it and when it isn't.

#### CR-126 From idea to MVP: building digital products responsibly
- Courses: AWS+Azure (shared) · Level: All levels · Priority: P2 · Status: requested
- Position: after Project 2 · Depends on: CR-105
- Cost per run: $0 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Find a problem worth solving, define an MVP, estimate hosting costs, maintenance and support, accessibility, privacy and basic legal duties, when to charge, building sites for small businesses. Skills and responsibilities only: **no income promises**.

#### CR-127 Template pack A: real estate (T4), restaurant (T5), professional services (T6)
- Courses: AWS+Azure (downloads) · Level: Beginner–Intermediate · Priority: P2 · Status: requested
- Position: attached to CR-107/CR-115 · Depends on: CR-107
- Cost per run: $0 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: Three distinct visual identities (not recolours), original or licensed assets only; each with source, master prompt, customise-with-AI guide, Dockerfile/Compose, deploy steps, .env.example, README, screenshots, troubleshooting. One short lesson tours the pack.

#### CR-128 Module assessment: build and ship websites with AI
- Courses: AWS+Azure · Level: — · Priority: P3 · Status: requested
- Position: end of the module · Depends on: the module's lessons
- Cost per run: $0 · Cleanup: destroy everything created (Terraform destroy or listed manual steps) and verify nothing is left
- What: 10 questions with explanations (q/options/correct/why), drawn from the module's videos.

**Production order:** CR-105 → CR-106 → CR-107 → CR-108/CR-109 → CR-110 → (CR-111/CR-112 when the domain is decided) → CR-113 → CR-114 → CR-115 + CR-127 → CR-116/CR-117 → CR-118 → CR-119 → CR-120 → CR-126 → CR-121 → CR-122 → CR-123 → CR-124 → CR-125 → CR-128.

### CR-129 … CR-281 Terraform masterclasses: AI-Powered Terraform on AWS / on Azure (planned 2026-11-28)
**Owner 2026-11-28:** titles approved ("AI-Powered Terraform on AWS / on Azure: From Beginner to Advanced"), 95 videos per
course, $49.99 at launch → $69.99 once complete; "use new Terraform version": every request carries a Versions line
(Terraform 1.17.x, aws ~> 6.0, azurerm ~> 5.0, `use_lockfile`, HCP Terraform naming, EKS access entries); [owner original,
updated] lessons are re-recorded on them; the owner's repo code comes from `courses/terraform/code/owner-updated/`.
CR-129/CR-130 (course intros) are superseded by the coordinator's premium introduction request (CR-300 onward).
Terragrunt is module 16 (CR-282 … CR-295); Kubernetes is now module 17 (CR-262 … CR-271) and the capstone module 18
(CR-272 … CR-281): request ids unchanged, lesson numbers shifted by one.
Plan: `courses/terraform/TERRAFORM_MASTERCLASS_PLAN.md` · curricula (full detail and the quiz questions with answers):
`courses/terraform/TERRAFORM_AWS_CURRICULUM.md`, `TERRAFORM_AZURE_CURRICULUM.md` (same lesson ids) · deck and repo
inventory: `courses/terraform/CONTENT_INVENTORY.md` · ready lab code: `courses/terraform/code/` (AWS) and `code/azure/`.
**Foundation:** the owner's deck `/home/tia/work/terraform-course/Terraform.pptx` (624 slides) and repo
`devopstia/terraform-course-del` (`aws-terraform/`, `azure-terraform/`) are the foundation of the owner's teaching:
use them, do not replace them; fix only what is marked outdated; never reuse the repo's committed keys or passwords.
**Shared videos** (cloud-neutral, local/random/terraform_data providers) are one request used by both courses; every
cloud lesson has an AWS request and an Azure request, recorded back to back. Budget: the training cloud budget rule above
($100/month AWS + Azure: estimate, log, destroy; no owner pause; the $80/$100 alarms remain). **Status: planning. The production
order (fundamentals block CR-133–CR-137, CR-140–CR-143, CR-146, CR-156–CR-158 first, then weekly alternation with the AI masterclasses)
waits for the owner's OK; nothing sent to GEN yet.** CR-222/CR-223 (11.6) need the training domain.

#### CR-129 Course introduction: what you will build and how to learn here (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 0 Welcome and safe set-up · lesson 0.1, first in the module · [new, proposed]
- Learning objectives: Describe the path from first resource to the enterprise capstone; Explain how lessons, labs, quizzes and the AI strand fit together; Plan a study rhythm that includes destroying every lab
- Slides: owner's deck: slides 1–8 (table of contents) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Premium introduction (8–12 min): the finished capstone first (a pull request, the plan, the AI review comment, a person approving, apply), an animated roadmap of the 18 modules, real previews of the projects (first resource, the owner's module projects, the RAG stack, the capstone), how labs, quizzes and cleanup work, and a clear call to action. Shown on AWS (S3 state, GitHub OIDC, Bedrock).
- Lab ZIP / code: no lab (introduction video); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: — · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: superseded by the premium introduction request (CR-300+, coordinator)
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 0.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-130 Course introduction: what you will build and how to learn here (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 0 Welcome and safe set-up · lesson 0.1, first in the module · [new, proposed]
- Learning objectives: Describe the path from first resource to the enterprise capstone; Explain how lessons, labs, quizzes and the AI strand fit together; Plan a study rhythm that includes destroying every lab
- Slides: owner's deck: slides 1–8 (table of contents) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Premium introduction (8–12 min): the finished capstone first (a pull request, the plan, the AI review comment, a person approving, apply), an animated roadmap of the 18 modules, real previews of the projects (first resource, the owner's module projects, the RAG stack, the capstone), how labs, quizzes and cleanup work, and a clear call to action. Shown on Azure (Storage state, workload identity, Foundry).
- Lab ZIP / code: no lab (introduction video); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: — · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: superseded by the premium introduction request (CR-300+, coordinator)
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 0.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-131 Your training account, safely: budgets, MFA and the cleanup habit (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 0 Welcome and safe set-up · lesson 0.2, after 0.1 · [new, proposed]
- Learning objectives: Turn on MFA and avoid long-lived admin keys; Create a budget alert below the training budget; Find and delete leftover resources
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: AWS: root MFA, IAM Identity Center user, AWS Budgets alert at $20 (student) and the Cost Explorer view; a Resource Groups tag search on Course=terraform-aws-masterclass.
- Lab ZIP / code: checklist PDF and the CLI commands for budgets and tag searches (no Terraform); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AWS Budgets, IAM Identity Center · Cost per run: $0 · Cleanup: keep the budget alert (free); nothing else is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 0.1 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 0.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-132 Your training account, safely: budgets, MFA and the cleanup habit (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 0 Welcome and safe set-up · lesson 0.2, after 0.1 · [new, proposed]
- Learning objectives: Turn on MFA and avoid long-lived admin keys; Create a budget alert below the training budget; Find and delete leftover resources
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Azure: MFA on the account, a dedicated subscription or resource-group convention, a Cost Management budget alert at $20, and an Azure Resource Graph query on the Course tag.
- Lab ZIP / code: checklist PDF and the CLI commands for budgets and tag searches (no Terraform); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Cost Management budget, Resource Graph · Cost per run: $0 · Cleanup: keep the budget alert (free); nothing else is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 0.1 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 0.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-133 From click-ops to code: how infrastructure used to be managed (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 1 Why Infrastructure as Code · lesson 1.1, after 0.2 · [owner original] · one video for both courses
- Learning objectives: Describe the manual way of building servers and networks; Name three problems it causes (drift, slowness, no history); Explain what changes when infrastructure is code
- Slides: owner's deck: slides 15–22 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The owner's diagrams (slides 17–22): ticket, manual console clicks, configuration drift, then the same environment rebuilt from code in minutes.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/from-click-ops-to-code-how-infrastructure-used-t/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 0.2 · Length guide: ~8 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 1.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-134 What IaC is and why it pays off (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 1 Why Infrastructure as Code · lesson 1.2, after 1.1 · [owner original] · one video for both courses
- Learning objectives: Define Infrastructure as Code; Explain disaster recovery, consistency and visibility benefits; Connect IaC to code review and version control
- Slides: owner's deck: slides 23–27 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Slides 24–27 with one example per benefit: rebuild after a deleted network, two identical environments, the code as documentation.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/what-iac-is-and-why-it-pays-off/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 1.1 · Length guide: ~7 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 1.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-135 IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 1 Why Infrastructure as Code · lesson 1.3, after 1.2 · [owner original, updated] · one video for both courses
- Learning objectives: Compare declarative multi-cloud tools with cloud-native ones; Explain Terraform's BSL licence and the OpenTofu fork in one minute; Choose a tool for a given team
- Slides: owner's deck: slides 28–32 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The owner's Terraform vs CloudFormation slide (32) extended with Bicep (Azure), Pulumi and OpenTofu; a decision table.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/iac-tools-compared-terraform-opentofu-cloudforma/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 1.2 · Length guide: ~10 min · Priority: P1 · Owner: GEN · Status: requested
- Notes: Outdated: deck calls Terraform "open-source" (slide 29). Since Aug 2023 it is BSL 1.1 (source-available); OpenTofu (Linux Foundation, MPL) is the open-source fork (v1.13.10, 2026-11-23).
- Quiz: 3 spoken questions with answers in both curricula › 1.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-136 VS Code and the Terraform extensions (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 2 Set up your workstation · lesson 2.1, after 1.3 · [owner original] · one video for both courses
- Learning objectives: Install the HashiCorp Terraform extension; Turn on format-on-save; Use completion and hover docs
- Slides: owner's deck: slides 33–36 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/youtube/vs-code-plugins`
- Live demonstration: Slide 36's plugin list reduced to the official HashiCorp Terraform extension (others are optional); format on save; hover docs. Links the free VS Code masterclass.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/vs-code-and-the-terraform-extensions/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 1.3 · Length guide: ~7 min · Priority: P1 · Owner: GEN · Status: requested
- Notes: Improve: slide 36 lists several overlapping plugins; recommend the official one plus format-on-save.
- Quiz: 3 spoken questions with answers in both curricula › 2.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-137 Install Terraform the right way: versions, tfenv and Docker (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 2 Set up your workstation · lesson 2.2, after 2.1 · [owner original, updated] · one video for both courses
- Learning objectives: Install a pinned Terraform version on Windows, macOS or Linux; Switch versions with tfenv; Run Terraform in Docker
- Slides: owner's deck: slides 43–57 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-installation, Dockerfile in slide 49/54`
- Live demonstration: The owner's three platforms (slides 45–53) and Docker (54–55) with today's version; tfenv to switch; the official HashiCorp package repositories as an option.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/install-terraform-the-right-way-versions-tfenv-a/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 2.1 · Length guide: ~12 min · Priority: P1 · Owner: GEN · Status: requested
- Notes: Outdated: slides 46–51 download 0.12/0.13 and slide 49 pins 1.0.0; current is 1.17.2 (2026-11-27). Terragrunt install (56–57) moves to lesson 9.4.
- Quiz: 3 spoken questions with answers in both curricula › 2.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-138 Your cloud CLI and credentials (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 2 Set up your workstation · lesson 2.3, after 2.2 · [owner original, updated]
- Learning objectives: Install the cloud CLI; Sign in without long-lived admin keys; Check which identity Terraform will use
- Slides: owner's deck: slides 37–42 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/aws-cli-installation`, `aws-terraform/youtube/manage-credentials`
- Live demonstration: AWS CLI v2 install (slides 39–41), then `aws configure sso` and `aws sso login`, `aws sts get-caller-identity`; why slide 42's admin user with access keys is replaced.
- Lab ZIP / code: GEN builds `courses/terraform/code/your-cloud-cli-and-credentials/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: IAM Identity Center · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 0.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slide 42 creates an IAM admin user and downloads access keys; use IAM Identity Center (or short-lived role credentials) instead.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 2.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-139 Your cloud CLI and credentials (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 2 Set up your workstation · lesson 2.3, after 2.2 · [owner original, updated]
- Learning objectives: Install the cloud CLI; Sign in without long-lived admin keys; Check which identity Terraform will use
- Slides: owner's deck: slides 37–42 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terraform-concepts/aws-cli-installation`, `aws-terraform/youtube/manage-credentials`)
- Live demonstration: Azure CLI install, `az login`, `az account set`, `az account show`; how the azurerm provider picks up the CLI login; service principals saved for CI (module 13).
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/your-cloud-cli-and-credentials/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Microsoft Entra ID sign-in · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 0.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slide 42 creates an IAM admin user and downloads access keys; use IAM Identity Center (or short-lived role credentials) instead.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 2.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-140 HCL: blocks, arguments and resources (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 3 The Terraform language and workflow · lesson 3.1, after 2.3 · [owner original] · one video for both courses
- Learning objectives: Read a resource block (type, local name, arguments); Tell blocks, arguments and expressions apart; Explain what tags/labels are for
- Slides: owner's deck: slides 58–69 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Slides 61–69 annotated on screen with a cloud-neutral resource (local_file, random_pet), then the same anatomy on an aws_instance and an azurerm_resource_group.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/hcl-blocks-arguments-and-resources/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 2.3 · Length guide: ~10 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 3.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-141 The core workflow: init, fmt, validate, plan, apply, destroy (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 3 The Terraform language and workflow · lesson 3.2, after 3.1 · [owner original] · one video for both courses
- Learning objectives: Run the six core commands in order; Read a plan's create/change/destroy summary; Destroy safely
- Slides: owner's deck: slides 80–97 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/learning-basic-commands, terraform-commands`
- Live demonstration: The owner's command slides (82–93) and workflow (95–97) with a local_file and random_pet project: init downloads providers, fmt, validate, plan, apply, change, destroy.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/the-core-workflow-init-fmt-validate-plan-apply-d/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.1 · Length guide: ~12 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 3.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-142 Comments and code style (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 3 The Terraform language and workflow · lesson 3.3, after 3.2 · [owner original] · one video for both courses
- Learning objectives: Use #, // and /* */ comments; Comment out a block safely; Keep comments useful
- Slides: owner's deck: slides 98–104 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-comments`
- Live demonstration: The owner's comments example; commenting out a resource and what plan does next (it plans a destroy).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/comments-and-code-style/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.2 · Length guide: ~5 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 3.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-143 Terraform files and project layout (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 3 The Terraform language and workflow · lesson 3.4, after 3.3 · [owner original] · one video for both courses
- Learning objectives: Split a configuration into main, variables, outputs and versions files; Explain terraform.tfvars and the .terraform folder; Write a .gitignore for Terraform
- Slides: owner's deck: slides 163–170 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terrafrom-files`
- Live demonstration: Slides 165–170 on a real folder; a .gitignore that excludes .terraform/, *.tfstate*, *.tfvars (keep *.tfvars.example).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/terraform-files-and-project-layout/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.3 · Length guide: ~8 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 3.4 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-144 Providers and version constraints (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 3 The Terraform language and workflow · lesson 3.5, after 3.4 · [owner original, updated]
- Learning objectives: Declare required_version and required_providers; Use ~>, >= and exact constraints; Explain the provider's role between Terraform and the API
- Slides: owner's deck: slides 70–79, 460–466 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-providers, youtube/terraform-providers-version-block`
- Live demonstration: hashicorp/aws ~> 6.0 (6.74.0 on 2026-11-27); region; default_tags; what the v6 major changed (per-resource `region` argument).
- Lab ZIP / code: GEN builds `courses/terraform/code/providers-and-version-constraints/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 3.4 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: repo pins aws ~> 4.0 (269 folders) and ~> 3.0 (49), required_version >= 1.0.0; Azure folder azurerm >= 3.0.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 3.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-145 Providers and version constraints (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 3 The Terraform language and workflow · lesson 3.5, after 3.4 · [owner original, updated]
- Learning objectives: Declare required_version and required_providers; Use ~>, >= and exact constraints; Explain the provider's role between Terraform and the API
- Slides: owner's deck: slides 70–79, 460–466 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terraform-concepts/terraform-providers, youtube/terraform-providers-version-block`)
- Live demonstration: hashicorp/azurerm ~> 5.0 (5.15.0) with `features {}` and `subscription_id` (required since 4.0); azure/azapi ~> 2.0 for brand-new Azure APIs.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/providers-and-version-constraints/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 3.4 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: repo pins aws ~> 4.0 (269 folders) and ~> 3.0 (49), required_version >= 1.0.0; Azure folder azurerm >= 3.0.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 3.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-146 The dependency lock file (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 3 The Terraform language and workflow · lesson 3.6, after 3.5 · [owner original] · one video for both courses
- Learning objectives: Explain what .terraform.lock.hcl records; Commit it; Upgrade providers with init -upgrade
- Slides: owner's deck: slides 151–156 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-lock-file`
- Live demonstration: Slides 153–156; delete .terraform, init again (same version from the lock); init -upgrade; terraform providers lock for several platforms.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/the-dependency-lock-file/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.5 · Length guide: ~6 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 3.6 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-147 Your first resources on the cloud (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 3 The Terraform language and workflow · lesson 3.7, after 3.6 · [owner original]
- Learning objectives: Create, change and destroy a first real resource; Find it in the console; Read the plan for a change versus a replacement
- Slides: owner's deck: slides 80–97 (applied) (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/learning-basic-commands`
- Live demonstration: The owner's learning-basic-commands: an EC2 instance (t3.micro, AMI from SSM), tag change (update in place) vs AMI change (replace), destroy.
- Lab ZIP / code: GEN builds `courses/terraform/code/your-first-resources-on-the-cloud/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro · Cost per run: ~$0.01 (t3.micro for under an hour; free tier eligible) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 2.3, 3.5 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Repo fix: learning-basic-commands fails `terraform init` today (Unsupported Terraform Core version: required_version ~> 1.0.0).
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 3.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-148 Your first resources on the cloud (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 3 The Terraform language and workflow · lesson 3.7, after 3.6 · [owner original]
- Learning objectives: Create, change and destroy a first real resource; Find it in the console; Read the plan for a change versus a replacement
- Slides: owner's deck: slides 80–97 (applied) (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/terraform-concepts/learning-basic-commands`
- Live demonstration: The owner's Azure learning-basic-commands: resource group + virtual network + subnet; rename a tag (update) vs change the address space (replace or update), destroy.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/your-first-resources-on-the-cloud/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource group, VNet · Cost per run: $0 (resource groups and VNets are free) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 2.3, 3.5 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Repo fix: learning-basic-commands fails `terraform init` today (Unsupported Terraform Core version: required_version ~> 1.0.0).
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 3.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-149 Resource references: connect resources together (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 4 References, data sources and naming · lesson 4.1, after 3.7 · [owner original]
- Learning objectives: Reference another resource's attribute; Explain how references create the dependency order; Build a small connected stack
- Slides: owner's deck: slides 131–138 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-resources-reference (example-01…06)`
- Live demonstration: The owner's six examples: EIP attached to an instance, VPC → subnet → instance, AMI lookup → instance, security group → instance, IAM user → group with a policy.
- Lab ZIP / code: GEN builds `courses/terraform/code/resource-references-connect-resources-together/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, subnet, EC2, EIP, security group, IAM user/group · Cost per run: ~$0.02 per run (t3.micro + EIP for under an hour) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 4.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-150 Resource references: connect resources together (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 4 References, data sources and naming · lesson 4.1, after 3.7 · [owner original]
- Learning objectives: Reference another resource's attribute; Explain how references create the dependency order; Build a small connected stack
- Slides: owner's deck: slides 131–138 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/resources-example/virtual-machine`
- Live demonstration: Resource group → VNet → subnet → NIC → Linux VM (B1s), each referencing the previous one; the graph with `terraform graph`.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/resource-references-connect-resources-together/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource group, VNet, subnet, NIC, B1s VM · Cost per run: ~$0.02 per run (B1s VM for under an hour) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 3.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 4.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-151 Data sources: read what already exists (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 4 References, data sources and naming · lesson 4.2, after 4.1 · [owner original]
- Learning objectives: Write a data block with filters; Use data sources for images, networks and identities; Explain when to use a data source instead of a resource
- Slides: owner's deck: slides 139–150, 472–482 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-data-source (example-01…03)`
- Live demonstration: The owner's examples: latest Ubuntu/Amazon Linux/RHEL/Windows AMIs, a security group found by tag, the default VPC's subnets, aws_caller_identity.
- Lab ZIP / code: GEN builds `courses/terraform/code/data-sources-read-what-already-exists/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro (optional) · Cost per run: $0–0.02 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 4.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Duplicate: slides 472–482 repeat 141–150 word for word (Terraform Blocks section); record once.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 4.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-152 Data sources: read what already exists (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 4 References, data sources and naming · lesson 4.2, after 4.1 · [owner original]
- Learning objectives: Write a data block with filters; Use data sources for images, networks and identities; Explain when to use a data source instead of a resource
- Slides: owner's deck: slides 139–150, 472–482 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/terraform-concepts/data-parameters`
- Live demonstration: The owner's data-parameters: an existing resource group and subnet, azurerm_client_config, a platform image lookup; launch a VM into the found subnet.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/data-sources-read-what-already-exists/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: B1s VM (optional) · Cost per run: $0–0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 4.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Duplicate: slides 472–482 repeat 141–150 word for word (Terraform Blocks section); record once.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 4.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-153 Interpolation and the format function (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 4 References, data sources and naming · lesson 4.3, after 4.2 · [owner original] · one video for both courses
- Learning objectives: Build strings with ${} interpolation; Use format() with 1–4 arguments; Apply a naming convention
- Slides: owner's deck: slides 105–121 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-interpolation, terraform-format`
- Live demonstration: The owner's naming convention (2560-dev-del-private-01-us-east-1a, slides 111–121) built with interpolation and format() in terraform console and on local_file names.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/interpolation-and-the-format-function/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 4.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 4.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-154 Tags: merge, default tags and a tagging standard (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 4 References, data sources and naming · lesson 4.4, after 4.3 · [owner original, updated]
- Learning objectives: Combine common and resource-specific tags with merge(); Set organisation-wide tags once; Find resources by tag
- Slides: owner's deck: slides 122–130 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-merge-tags`
- Live demonstration: The owner's merge-tags examples (bastion host names, slides 124–129) plus provider `default_tags` (no merge needed for common tags) and a tag-based cost report.
- Lab ZIP / code: GEN builds `courses/terraform/code/tags-merge-default-tags-and-a-tagging-standard/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 4.3 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 4.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-155 Tags: merge, default tags and a tagging standard (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 4 References, data sources and naming · lesson 4.4, after 4.3 · [owner original, updated]
- Learning objectives: Combine common and resource-specific tags with merge(); Set organisation-wide tags once; Find resources by tag
- Slides: owner's deck: slides 122–130 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/resource-group`
- Live demonstration: The owner's merge pattern with a `local.common_tags` map (azurerm has no default_tags), and Azure Policy "require a tag" as a preview of policy (module 12).
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/tags-merge-default-tags-and-a-tagging-standard/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 4.3 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 4.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-156 Input variables, types and .tfvars files (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.1, after 4.4 · [owner original] · one video for both courses
- Learning objectives: Declare variables with type, default and description; Pass values with -var, -var-file and TF_VAR_; Explain variable precedence
- Slides: owner's deck: slides 171–176, 193–195, 500–502 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables`
- Live demonstration: Slides 173–176; the same variable set four ways (default, terraform.tfvars, -var-file=dev.tfvars, TF_VAR_); precedence order on screen.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/input-variables-types-and-tfvars-files/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 4.4 · Length guide: ~10 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 5.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-157 Locals: name an expression once (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.2, after 5.1 · [owner original] · one video for both courses
- Learning objectives: Define locals; Use them to avoid repetition; Choose between a variable and a local
- Slides: owner's deck: slides 177–179, 497–499 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables/local-variables`
- Live demonstration: The owner's local-variables example rewritten with local_file; a naming local reused in three places.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/locals-name-an-expression-once/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.1 · Length guide: ~6 min · Priority: P1 · Owner: GEN · Status: requested
- Notes: Duplicate: slides 497–499 repeat 177–179.
- Quiz: 3 spoken questions with answers in both curricula › 5.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-158 String, number and bool variables (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.3, after 5.2 · [owner original] · one video for both courses
- Learning objectives: Use string, number and bool types; Turn a resource on or off with a bool; Catch wrong types early
- Slides: owner's deck: slides 180–192 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables/{string,number,boolean}-variable`
- Live demonstration: The owner's examples (create_instance = true/false, instance counts) shown with random_pet and count so they run anywhere.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/string-number-and-bool-variables/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.2 · Length guide: ~8 min · Priority: P1 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 5.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-159 Collections: list, set and tuple (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.4, after 5.3 · [owner original] · one video for both courses
- Learning objectives: Use list, set and tuple variables; Explain order and duplicates; Pick the right collection
- Slides: owner's deck: slides 196–209, 226–231 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables/{list,set,tuple}-variable`
- Live demonstration: The owner's comparison slides (204–206, 227–229) as a table; each type in terraform console; allowed IP set example.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/collections-list-set-and-tuple/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.3 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 5.4 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-160 Structures: map, object, any and optional attributes (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.5, after 5.4 · [owner original, updated] · one video for both courses
- Learning objectives: Use map, object and map(object) types; Make object attributes optional with defaults; Explain why any should be rare
- Slides: owner's deck: slides 210–225 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables/{map,object,map-of-object,any}-variable`
- Live demonstration: The owner's object and map-of-object examples (slides 217–223) with try(); then optional(type, default) which replaces most try() workarounds (Terraform >= 1.3).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/structures-map-object-any-and-optional-attribute/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 5.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slides 218–220 use try() for optional attributes; optional() is the modern way.
- Quiz: 3 spoken questions with answers in both curricula › 5.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-161 Outputs: share results (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.6, after 5.5 · [owner original] · one video for both courses
- Learning objectives: Declare outputs; Read them with terraform output (-raw, -json); Mark an output sensitive
- Slides: owner's deck: slides 493–495 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-top-level-blocks/output`
- Live demonstration: Slides 494–495; terraform output -json piped to jq; a sensitive output hidden in the CLI but present in state (link to lesson 8.8).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/outputs-share-results/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.5 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 5.6 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-162 Variable validation and sensitive values (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 5 Variables and outputs · lesson 5.7, after 5.6 · [owner original] · one video for both courses
- Learning objectives: Write validation blocks with clear error messages; Validate with regex, contains and length; Mark inputs sensitive
- Slides: owner's deck: slides 366–371 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-resource-validation`
- Live demonstration: The owner's validation examples (allowed environments, instance types) plus a regex naming rule; sensitive = true on a password variable.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/variable-validation-and-sensitive-values/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.6 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 5.7 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-163 Variables in practice on the cloud (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 5 Variables and outputs · lesson 5.8, after 5.7 · [owner original]
- Learning objectives: Drive a real resource from variables and tfvars per environment; Use a map of objects to create differently sized machines; Keep secrets out of tfvars in Git
- Slides: owner's deck: slides 179–225 (applied) (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-variables (EC2 examples)`
- Live demonstration: The owner's EC2 examples: string/list/object variables launch instances; dev.tfvars and prod.tfvars; a map of objects for three instance profiles.
- Lab ZIP / code: GEN builds `courses/terraform/code/variables-in-practice-on-the-cloud/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro x1–3 · Cost per run: ~$0.03 per run · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 5.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-164 Variables in practice on the cloud (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 5 Variables and outputs · lesson 5.8, after 5.7 · [owner original]
- Learning objectives: Drive a real resource from variables and tfvars per environment; Use a map of objects to create differently sized machines; Keep secrets out of tfvars in Git
- Slides: owner's deck: slides 179–225 (applied) (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/terraform-concepts/variables`, `azure-terraform/map-off-objects`
- Live demonstration: The owner's Azure variables and map-off-objects folders: VMs or storage accounts from a map of objects; dev.tfvars and prod.tfvars.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/variables-in-practice-on-the-cloud/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Storage accounts (or B1s VM) · Cost per run: ~$0.01 per run · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 5.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-165 terraform console: test expressions safely (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.1, after 5.8 · [owner original] · one video for both courses
- Learning objectives: Open the console with variables loaded; Explore maps, lists and nested objects; Test an expression before putting it in code
- Slides: owner's deck: slides 232–262 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-console`
- Live demonstration: The owner's var.context examples (slides 235–262): EKS-style map of any, map of objects, try, lookup, element, length, format.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/terraform-console-test-expressions-safely/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 5.8 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-166 count, length and element (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.2, after 6.1 · [owner original] · one video for both courses
- Learning objectives: Create N copies with count and count.index; Use length() to size count; Use element() to wrap around a list
- Slides: owner's deck: slides 298–317 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-count-argument-and-lenght-function, terraform-element-function`
- Live demonstration: The owner's examples (subnets across AZs with element) on local_file names; the risk of count when an item is removed from the middle (preview of for_each).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/count-length-and-element/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.1 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-167 split and join (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.3, after 6.2 · [owner original] · one video for both courses
- Learning objectives: Turn a string into a list with split; Turn a list into a string with join; Combine them with other functions
- Slides: owner's deck: slides 318–330 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-slipt-function, terraform-join-function`
- Live demonstration: The owner's examples: CIDR lists from a comma string, a join for names and security group descriptions.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/split-and-join/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.2 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-168 lookup and try: safe access to maps and objects (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.4, after 6.3 · [owner original] · one video for both courses
- Learning objectives: Read a map key with a default; Use try() to fall back when an attribute is missing; Choose between them and optional()
- Slides: owner's deck: slides 331–358 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-lookup-function, terraform-try-function`
- Live demonstration: The owner's console examples (slides 245–253) and folders; when to prefer optional() (lesson 5.5).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/lookup-and-try-safe-access-to-maps-and-objects/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.3 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.4 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-169 contains and conditional expressions (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.5, after 6.4 · [owner original] · one video for both courses
- Learning objectives: Test membership with contains(); Write condition ? a : b; Use conditions to switch settings per environment
- Slides: owner's deck: slides 359–365, 379–389 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-contains-function, terraform-contitions`
- Live demonstration: The owner's examples (Route 53 only in prod, RDS backup retention, blue/green node sizes) shown with neutral values, then nested conditions and why to keep them readable.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/contains-and-conditional-expressions/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.4 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-170 yamldecode: keep configuration in YAML (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.6, after 6.5 · [owner original] · one video for both courses
- Learning objectives: Load YAML with yamldecode(file(...)); Use path.module; Validate what you load
- Slides: owner's deck: slides 372–378 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-yamldecode-function`
- Live demonstration: The owner's variable.yaml examples; a YAML list of users turned into resources with for_each.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/yamldecode-keep-configuration-in-yaml/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.5 · Length guide: ~7 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.6 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-171 Splat expressions (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 6 The console and functions · lesson 6.7, after 6.6 · [owner original] · one video for both courses
- Learning objectives: Collect one attribute from many resources with [*]; Use it in outputs; Compare with a for expression
- Slides: owner's deck: slides 271–276 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-splat-expression`
- Live demonstration: The owner's splat examples on several random_pet resources; the same with [for x in ... : x.id].
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/splat-expressions/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 6.6 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 6.7 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-172 Loops: count, for_each and dynamic blocks (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.1, after 6.7 · [owner original, updated]
- Learning objectives: Create many resources with count and with for_each; Explain why for_each is safer for named items; Generate nested blocks with dynamic
- Slides: owner's deck: slides 402–414 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-loops (for-each`, `aws-terraform/for-loop-with-count`, `aws-terraform/others-examples)`
- Live demonstration: The owner's examples: IAM users with count and with for_each, Secrets Manager secrets from a list, a set and a map, instances from a map of objects (slides 407–414); then a dynamic ingress block in a security group.
- Lab ZIP / code: GEN builds `courses/terraform/code/loops-count-for-each-and-dynamic-blocks/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: IAM users, Secrets Manager secrets, security group · Cost per run: ~$0.01 (Secrets Manager $0.40/secret/month, prorated; destroy the same day) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 6.7 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: dynamic blocks are not in the deck. Secrets Manager names are reserved 7–30 days after delete: use recovery_window_in_days = 0 in labs.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-173 Loops: count, for_each and dynamic blocks (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.1, after 6.7 · [owner original, updated]
- Learning objectives: Create many resources with count and with for_each; Explain why for_each is safer for named items; Generate nested blocks with dynamic
- Slides: owner's deck: slides 402–414 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/terraform-concepts/loops`, `azure-terraform/count`
- Live demonstration: The owner's Azure loops: resource groups and subnets with count and for_each; a dynamic security_rule block in an NSG.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/loops-count-for-each-and-dynamic-blocks/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource groups, subnets, NSG · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 6.7 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: dynamic blocks are not in the deck. Secrets Manager names are reserved 7–30 days after delete: use recovery_window_in_days = 0 in labs.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-174 depends_on: hidden dependencies (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 7 Meta-arguments and lifecycle · lesson 7.2, after 7.1 · [owner original] · one video for both courses
- Learning objectives: Explain implicit vs explicit dependencies; Use depends_on only when there is no reference; Spot overuse
- Slides: owner's deck: slides 277–281 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-depend-on`
- Live demonstration: The owner's depends_on examples; a case with no reference (a policy that must exist before use) shown with terraform_data.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/depends-on-hidden-dependencies/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.1 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 7.2 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-175 Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.3, after 7.2 · [owner original]
- Learning objectives: Replace without downtime using create_before_destroy; Protect critical resources with prevent_destroy; Ignore changes made outside Terraform
- Slides: owner's deck: slides 282–292 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-lifcycle`
- Live demonstration: The owner's lifecycle examples: instance replaced create-before-destroy, prevent_destroy on an S3 bucket, ignore_changes on tags/password; replace_triggered_by.
- Lab ZIP / code: GEN builds `courses/terraform/code/lifecycle-rules-create-before-destroy-prevent-de/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro, S3 bucket · Cost per run: ~$0.01 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-176 Lifecycle rules: create_before_destroy, prevent_destroy, ignore_changes (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.3, after 7.2 · [owner original]
- Learning objectives: Replace without downtime using create_before_destroy; Protect critical resources with prevent_destroy; Ignore changes made outside Terraform
- Slides: owner's deck: slides 282–292 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same three rules on a storage account (prevent_destroy), a VM (ignore_changes on tags set by Azure Policy), and a public IP (create_before_destroy).
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/lifecycle-rules-create-before-destroy-prevent-de/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Storage account, public IP · Cost per run: ~$0.01 (public IP prorated) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-177 Preconditions, postconditions and check blocks (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.4, after 7.3 · [new, proposed]
- Learning objectives: Add a precondition that stops a bad plan; Add a postcondition that guarantees a result; Use a check block for health warnings
- Slides: owner's deck: extends slides 366–371 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The lesson code: free-tier precondition on the instance type, IMDSv2 postcondition, a check block on a website URL.
- Lab ZIP / code: `courses/terraform/code/courses/terraform/terraform-checks-and-conditions` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro (optional) · Cost per run: $0 (plan only by default) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.3 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-178 Preconditions, postconditions and check blocks (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.4, after 7.3 · [new, proposed]
- Learning objectives: Add a precondition that stops a bad plan; Add a postcondition that guarantees a result; Use a check block for health warnings
- Slides: owner's deck: extends slides 366–371 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Mirror: a precondition that the VM size is in an allowed list, a postcondition that the storage account is private, a check block on an App Service URL.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/preconditions-postconditions-and-check-blocks/` (reuses `courses/terraform/code/terraform-checks-and-conditions`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Storage account · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.3 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-179 Provider aliases: several regions and subscriptions (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.5, after 7.4 · [owner original]
- Learning objectives: Configure a second provider with alias; Pass a provider to a resource and a module; Explain the AWS v6 per-resource region option
- Slides: owner's deck: slides 390–394 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-alias`
- Live demonstration: The owner's alias example (us-east-1 and us-west-2 buckets); then provider v6's `region` argument on a resource as a simpler alternative for single-account multi-region.
- Lab ZIP / code: GEN builds `courses/terraform/code/provider-aliases-several-regions-and-subscriptio/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: S3 buckets in two regions · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.4 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-180 Provider aliases: several regions and subscriptions (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.5, after 7.4 · [owner original]
- Learning objectives: Configure a second provider with alias; Pass a provider to a resource and a module; Explain the AWS v6 per-resource region option
- Slides: owner's deck: slides 390–394 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/terraform-concepts/multiple-providers`
- Live demonstration: The owner's multiple-providers example: two azurerm providers for two subscriptions (or one subscription and two features blocks), a resource in each.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/provider-aliases-several-regions-and-subscriptio/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource groups in two subscriptions or regions · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.4 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-181 Bootstrap servers: user data and cloud-init (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.6, after 7.5 · [owner original]
- Learning objectives: Pass a script at first boot; Use templatefile() for variables; Check the boot log
- Slides: owner's deck: slides 293–297 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-user-data`
- Live demonstration: The owner's user-data example installing nginx on Amazon Linux 2023; templatefile; /var/log/cloud-init-output.log; user_data_replace_on_change.
- Lab ZIP / code: GEN builds `courses/terraform/code/bootstrap-servers-user-data-and-cloud-init/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro, security group · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.5 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-182 Bootstrap servers: user data and cloud-init (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.6, after 7.5 · [owner original]
- Learning objectives: Pass a script at first boot; Use templatefile() for variables; Check the boot log
- Slides: owner's deck: slides 293–297 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: custom_data with cloud-init on a B1s Ubuntu VM installing nginx; templatefile; base64encode; checking with the serial console.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/bootstrap-servers-user-data-and-cloud-init/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: B1s VM, NSG, public IP · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.5 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-183 Provisioners and terraform_data: the last resort (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 7 Meta-arguments and lifecycle · lesson 7.7, after 7.6 · [owner original, updated]
- Learning objectives: Run local-exec and remote-exec; Use terraform_data instead of null_resource; Explain why provisioners are a last resort
- Slides: owner's deck: slides 395–401, 504–508 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-provisioner`
- Live demonstration: The owner's remote-exec and null_resource examples, rewritten: the SSH key generated with tls_private_key (never committed), terraform_data, and the SSM Session Manager alternative.
- Lab ZIP / code: GEN builds `courses/terraform/code/provisioners-and-terraform-data-the-last-resort/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro, key pair (generated) · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 7.6 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Security: the repo commits private keys (provisioner/example-01,02 *.pem, testing/ssh-key, base-code/eks-mix, azure ssh-keys). Not reused; labs generate keys at run time. Duplicate: slides 504–508 repeat 397–401.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 7.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-184 Provisioners and terraform_data: the last resort (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 7 Meta-arguments and lifecycle · lesson 7.7, after 7.6 · [owner original, updated]
- Learning objectives: Run local-exec and remote-exec; Use terraform_data instead of null_resource; Explain why provisioners are a last resort
- Slides: owner's deck: slides 395–401, 504–508 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same on a B1s VM: local-exec calling az CLI, remote-exec over SSH with a generated key, and the Run Command alternative.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/provisioners-and-terraform-data-the-last-resort/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: B1s VM, public IP · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 7.6 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Security: the repo commits private keys (provisioner/example-01,02 *.pem, testing/ssh-key, base-code/eks-mix, azure ssh-keys). Not reused; labs generate keys at run time. Duplicate: slides 504–508 repeat 397–401.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 7.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-185 The state file: current vs desired state (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 8 State · lesson 8.1, after 7.7 · [owner original] · one video for both courses
- Learning objectives: Explain what state records and why; Compare desired, current and recorded state; Name the risks of local state
- Slides: owner's deck: slides 157–162, 430–431 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-local-state`
- Live demonstration: Slides 159–162 and 431; open terraform.tfstate of a neutral project; why it must not be edited by hand or committed.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/the-state-file-current-vs-desired-state/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 7.7 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Fix: the repo's terraform-local-state/main.tf has a database password in plain text; the lesson shows it as the problem, not as code to copy.
- Quiz: 3 spoken questions with answers in both curricula › 8.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-186 Remote state with locking (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 8 State · lesson 8.2, after 8.1 · [owner original, updated]
- Learning objectives: Create a secure state bucket or storage account; Configure the backend with partial configuration; Show locking and versioning
- Slides: owner's deck: slides 429–440, 467–471 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-remote-state`, `aws-terraform/modules/s3-backend`
- Live demonstration: Lesson code: bucket with versioning, encryption and public access block; backend "s3" with use_lockfile = true; two applies at once to show the lock.
- Lab ZIP / code: `courses/terraform/code/terraform-remote-state` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: S3 bucket, SSM parameter · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.1, 3.7 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the repo's 78 backend configs use a DynamoDB lock table; dynamodb_table is deprecated since Terraform 1.11 (S3 native locking, use_lockfile).
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 8.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-187 Remote state with locking (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 8 State · lesson 8.2, after 8.1 · [owner original, updated]
- Learning objectives: Create a secure state bucket or storage account; Configure the backend with partial configuration; Show locking and versioning
- Slides: owner's deck: slides 429–440, 467–471 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/storage-backend`
- Live demonstration: Lesson code: storage account (Entra ID only, versioning, soft delete) and container; backend "azurerm" with use_azuread_auth; the blob lease lock.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-remote-state` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource group, storage account, container · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.1, 3.7 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the repo's 78 backend configs use a DynamoDB lock table; dynamodb_table is deprecated since Terraform 1.11 (S3 native locking, use_lockfile).
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 8.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-188 Change and delete resources safely (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 8 State · lesson 8.3, after 8.2 · [owner original, updated] · one video for both courses
- Learning objectives: Remove a resource by deleting its code; Replace one with -replace; Explain why editing or deleting the state file is dangerous
- Slides: owner's deck: slides 415–422 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/deleting-resources-in-terraform`
- Live demonstration: The owner's options (slides 417–422) on a neutral project, ranked from safest to riskiest: remove the code, destroy -target (exceptional), apply -replace, removed block (8.5), state rm, editing state (never).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/change-and-delete-resources-safely/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slides 421–422 show editing and deleting the state file; kept only as "what not to do".
- Quiz: 3 spoken questions with answers in both curricula › 8.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-189 Import existing resources (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 8 State · lesson 8.4, after 8.3 · [owner original, updated]
- Learning objectives: Import with an import block and review the plan; Generate configuration with -generate-config-out; Compare with the terraform import command
- Slides: owner's deck: slides 423–428 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-import`
- Live demonstration: Lesson code: an IAM user created by hand, then import block, plan (1 to import), apply, generated config.
- Lab ZIP / code: `courses/terraform/code/terraform-import` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: IAM user · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 8.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-190 Import existing resources (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 8 State · lesson 8.4, after 8.3 · [owner original, updated]
- Learning objectives: Import with an import block and review the plan; Generate configuration with -generate-config-out; Compare with the terraform import command
- Slides: owner's deck: slides 423–428 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terraform-concepts/terraform-import`)
- Live demonstration: Lesson code: a resource group created with az CLI, imported by its full resource id; aztfexport shown for whole groups.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-import` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource group · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 8.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-191 Refactor without destroying: moved and removed blocks (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 8 State · lesson 8.5, after 8.4 · [new, proposed]
- Learning objectives: Rename or restructure resources with moved blocks; Stop managing a resource with removed; Read "has moved to" in a plan
- Slides: owner's deck: extends slides 415–422 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: two SSM parameters refactored into one for_each resource; a third forgotten with removed { lifecycle { destroy = false } }.
- Lab ZIP / code: `courses/terraform/code/terraform-moved-removed` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: SSM parameters · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.4 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 8.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-192 Refactor without destroying: moved and removed blocks (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 8 State · lesson 8.5, after 8.4 · [new, proposed]
- Learning objectives: Rename or restructure resources with moved blocks; Stop managing a resource with removed; Read "has moved to" in a plan
- Slides: owner's deck: extends slides 415–422 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Mirror: two resource groups refactored into one for_each resource; a storage account forgotten with removed.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/refactor-without-destroying-moved-and-removed-bl/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource groups, storage account · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.4 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 8.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-193 State commands: list, show, mv, rm and pull (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 8 State · lesson 8.6, after 8.5 · [owner original] · one video for both courses
- Learning objectives: Inspect state with list and show; Move and remove items safely; Back up state before surgery
- Slides: owner's deck: slides 535–542 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-commands`
- Live demonstration: The owner's commands section on a neutral project; why moved blocks (8.5) are preferred over state mv in a team.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/state-commands-list-show-mv-rm-and-pull/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.5 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 8.6 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-194 Read another stack's outputs: terraform_remote_state (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 8 State · lesson 8.7, after 8.6 · [owner original]
- Learning objectives: Expose outputs from a network stack; Read them from an app stack; Choose between remote state and data sources
- Slides: owner's deck: slides 526–534 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-remote-state-data-source`
- Live demonstration: The owner's examples: a VPC stack's outputs read by an EC2 stack through the S3 backend.
- Lab ZIP / code: GEN builds `courses/terraform/code/read-another-stack-s-outputs-terraform-remote-st/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, subnets, EC2 t3.micro · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.6 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 8.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-195 Read another stack's outputs: terraform_remote_state (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 8 State · lesson 8.7, after 8.6 · [owner original]
- Learning objectives: Expose outputs from a network stack; Read them from an app stack; Choose between remote state and data sources
- Slides: owner's deck: slides 526–534 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same with a VNet stack and a VM stack through the azurerm backend.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/read-another-stack-s-outputs-terraform-remote-st/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, subnets, B1s VM · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.6 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 8.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-196 Keep secrets out of state: ephemeral values and write-only arguments (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 8 State · lesson 8.8, after 8.7 · [new, proposed]
- Learning objectives: Generate a secret with an ephemeral resource; Send it with a write-only argument; Rotate it with a version number
- Slides: owner's deck: extends slides 157–162 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: ephemeral random_password → aws_ssm_parameter value_wo; the same pattern for RDS password_wo and Secrets Manager secret_string_wo; compare the state file.
- Lab ZIP / code: `courses/terraform/code/terraform-ephemeral-write-only` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: SSM SecureString parameter · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.7 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 8.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-197 Keep secrets out of state: ephemeral values and write-only arguments (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 8 State · lesson 8.8, after 8.7 · [new, proposed]
- Learning objectives: Generate a secret with an ephemeral resource; Send it with a write-only argument; Rotate it with a version number
- Slides: owner's deck: extends slides 157–162 (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: ephemeral random_password → azurerm_key_vault_secret value_wo with RBAC Key Vault.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-ephemeral-write-only` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Key Vault, secret · Cost per run: ~$0.01 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.7 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 8.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-198 Workspaces (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 9 Environments and accounts · lesson 9.1, after 8.8 · [owner original] · one video for both courses
- Learning objectives: Create and switch workspaces; Use terraform.workspace in names; Explain when workspaces are not enough
- Slides: owner's deck: slides 441–446 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-workspace`
- Live demonstration: The owner's dev.tfvars/prod.tfvars workspace example on a neutral project; why separate state per environment folder or account is safer for production (lesson 9.3).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/workspaces/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 8.8 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 9.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-199 Several environments and accounts (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 9 Environments and accounts · lesson 9.2, after 9.1 · [owner original, updated]
- Learning objectives: Point Terraform at different accounts or subscriptions; Assume a role per environment; Prevent applying to the wrong one
- Slides: owner's deck: slides 447–458 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/deploy-in-multiple-env`
- Live demonstration: The owner's AWS_PROFILE method (slides 448–458) with SSO profiles; then provider assume_role into a dev and a prod account, and allowed_account_ids as a safety net.
- Lab ZIP / code: GEN builds `courses/terraform/code/several-environments-and-accounts/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 9.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slides 449–450 store access keys per profile; use SSO profiles or roles.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 9.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-200 Several environments and accounts (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 9 Environments and accounts · lesson 9.2, after 9.1 · [owner original, updated]
- Learning objectives: Point Terraform at different accounts or subscriptions; Assume a role per environment; Prevent applying to the wrong one
- Slides: owner's deck: slides 447–458 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: Subscriptions per environment: subscription_id per tfvars, az account set, and a check that fails the plan on the wrong subscription.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/several-environments-and-accounts/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 9.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: slides 449–450 store access keys per profile; use SSO profiles or roles.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 9.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-201 One folder per environment (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 9 Environments and accounts · lesson 9.3, after 9.2 · [new, proposed] · one video for both courses
- Learning objectives: Lay out modules/ and envs/dev, envs/prod; Give each environment its own backend key; Promote a change from dev to prod
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A neutral layout used by the capstone: modules/, envs/dev, envs/prod with their own backend.hcl and tfvars; the same module version promoted. Module 16 does the same with Terragrunt (one root.hcl, generated backends, dependencies).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/one-folder-per-environment/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 9.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 9.3 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-202 Terragrunt: keep environments DRY (AWS)
- Status: superseded: folded into module 16 (Terraform at scale with Terragrunt): the owner's Terragrunt slides (574–583) are taught in lessons 16.1–16.10 (CR-282 … CR-295).

#### CR-203 Terragrunt: keep environments DRY (Azure)
- Status: superseded: folded into module 16 (Terraform at scale with Terragrunt): the owner's Terragrunt slides (574–583) are taught in lessons 16.1–16.10 (CR-282 … CR-295).

#### CR-204 What modules are and how to call them (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 10 Modules · lesson 10.1, after 9.3 · [owner original] · one video for both courses
- Learning objectives: Explain root and child modules; Call a module with source and inputs; Read its outputs
- Slides: owner's deck: slides 509–521, 483–492 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-module`
- Live demonstration: Slides 511–514 with a local neutral module (a naming module); source types (local, Git with ?ref=, registry).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/what-modules-are-and-how-to-call-them/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 9.3 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Duplicate: slides 483–492 repeat 509–521.
- Quiz: 3 spoken questions with answers in both curricula › 10.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-205 Use registry modules (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 10 Modules · lesson 10.2, after 10.1 · [owner original, updated]
- Learning objectives: Find a trustworthy module in the registry; Pin its version; Read its inputs and outputs before use
- Slides: owner's deck: slides 518–521 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-module (aws-vpc-01`, `aws-terraform/aws-vpc-02`, `aws-terraform/ec2)`
- Live demonstration: The owner's examples with terraform-aws-modules/vpc and ec2-instance, updated to current versions; reading the module's examples and changelog.
- Lab ZIP / code: GEN builds `courses/terraform/code/use-registry-modules/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC (no NAT), EC2 t3.micro · Cost per run: ~$0.02 (NAT gateway disabled) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 10.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 10.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-206 Use registry modules (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 10 Modules · lesson 10.2, after 10.1 · [owner original, updated]
- Learning objectives: Find a trustworthy module in the registry; Pin its version; Read its inputs and outputs before use
- Slides: owner's deck: slides 518–521 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: Azure Verified Modules (AVM): avm-res-network-virtualnetwork and a VM module; pinning, telemetry setting, reading inputs.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/use-registry-modules/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, B1s VM · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 10.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 10.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-207 Write your own network module (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 10 Modules · lesson 10.3, after 10.2 · [owner original]
- Learning objectives: Design a module's inputs and outputs; Create subnets across zones with for_each; Document the module
- Slides: owner's deck: slides 509–521, 544 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/vpc-01`, `aws-terraform/vpc-02`, `aws-terraform/vpc-03`
- Live demonstration: The owner's VPC modules (vpc-01 → vpc-03): public and private subnets across AZs, route tables, optional NAT; README with inputs/outputs.
- Lab ZIP / code: GEN builds `courses/terraform/code/write-your-own-network-module/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, subnets, IGW, route tables (NAT optional) · Cost per run: $0 without NAT; NAT gateway ~$0.05/hour if turned on · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.2 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 10.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-208 Write your own network module (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 10 Modules · lesson 10.3, after 10.2 · [owner original]
- Learning objectives: Design a module's inputs and outputs; Create subnets across zones with for_each; Document the module
- Slides: owner's deck: slides 509–521, 544 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/vnet`, `azure-terraform/aks-vnet`
- Live demonstration: The owner's vnet module: VNet, subnets from a map, NSG association, optional NAT gateway.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/write-your-own-network-module/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, subnets, NSGs (NAT optional) · Cost per run: $0 without NAT; NAT gateway ~$0.05/hour if turned on · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.2 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 10.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-209 Version, source and publish modules (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 10 Modules · lesson 10.4, after 10.3 · [owner original] · one video for both courses
- Learning objectives: Version a module with Git tags; Publish to the public registry from GitHub; Use a private registry
- Slides: owner's deck: slides 522–525 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-module-publish`, devopstia/terraform-aws-vpc-module
- Live demonstration: The owner's publish steps (slides 524–525): repo name terraform-<provider>-<name>, semantic version tags, registry sign-in; HCP Terraform private registry as the team option.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/version-source-and-publish-modules/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.3 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 10.4 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-210 Compose modules: network, compute and data (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 10 Modules · lesson 10.5, after 10.4 · [new, proposed]
- Learning objectives: Wire modules together through outputs; Keep each module small; Avoid passing whole objects around
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/vpc-02`, `aws-terraform/ec2`, `aws-terraform/sg`, `aws-terraform/postgres-db`
- Live demonstration: The owner's VPC, security group and EC2 modules composed in one root module; outputs flow from network to compute.
- Lab ZIP / code: GEN builds `courses/terraform/code/compose-modules-network-compute-and-data/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, SG, EC2 t3.micro · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 10.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-211 Compose modules: network, compute and data (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 10 Modules · lesson 10.5, after 10.4 · [new, proposed]
- Learning objectives: Wire modules together through outputs; Keep each module small; Avoid passing whole objects around
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/vnet`, `azure-terraform/virtual-machine`, `azure-terraform/azure-mysql`
- Live demonstration: The owner's vnet and virtual-machine modules composed; outputs flow from network to compute.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/compose-modules-network-compute-and-data/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, NSG, B1s VM · Cost per run: ~$0.02 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 10.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-212 Project: a production-style network (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.1, after 10.5 · [owner original]
- Learning objectives: Build the network module to the owner's requirement list; Tag and name it with the convention; Test it with terraform test
- Slides: owner's deck: slide 544 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/vpc-03`, `aws-terraform/resources/vpc-03`
- Live demonstration: Slide 544's requirements: 3 public and 3 private subnets in 3 AZs, IGW, optional NAT per AZ, outputs for the next projects.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-a-production-style-network/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, 6 subnets, IGW, (NAT optional) · Cost per run: $0 without NAT; ~$0.15 per hour with 3 NAT gateways (turn on only for the demo minute) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-213 Project: a production-style network (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.1, after 10.5 · [owner original]
- Learning objectives: Build the network module to the owner's requirement list; Tag and name it with the convention; Test it with terraform test
- Slides: owner's deck: slide 544 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/vnet`, `azure-terraform/aks-vnet`
- Live demonstration: Same requirements in Azure: VNet with public/private subnets, NSGs, optional NAT gateway, outputs.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-a-production-style-network/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, subnets, NSGs, (NAT optional) · Cost per run: $0 without NAT; ~$0.05 per hour with one NAT gateway · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-214 Project: virtual machines and a secure jump host (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.2, after 11.1 · [owner original, updated]
- Learning objectives: Build a VM module with optional public IP and user data; Build a jump host that only your IP can reach; Prefer keyless access where the cloud offers it
- Slides: owner's deck: slides 545–546 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/ec2`, `aws-terraform/bastion-host`, `aws-terraform/ec2-simple`
- Live demonstration: The owner's EC2 and bastion modules (slides 545–546): instance profile, IMDSv2, SG from your IP only; then Session Manager as the keyless alternative.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-virtual-machines-and-a-secure-jump-host/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.micro x2, SG, IAM instance profile · Cost per run: ~$0.03 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 11.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Security: replace committed .pem keys with tls_private_key or ssh-keygen at run time.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-215 Project: virtual machines and a secure jump host (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.2, after 11.1 · [owner original, updated]
- Learning objectives: Build a VM module with optional public IP and user data; Build a jump host that only your IP can reach; Prefer keyless access where the cloud offers it
- Slides: owner's deck: slides 545–546 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/virtual-machine`
- Live demonstration: The VM module with SSH key generated at run time, NSG from your IP only; Azure Bastion Developer (free tier where available) or just-in-time access as alternatives.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-virtual-machines-and-a-secure-jump-host/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: B1s VM x2, NSG, public IP · Cost per run: ~$0.03 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 11.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Security: replace committed .pem keys with tls_private_key or ssh-keygen at run time.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-216 Project: firewall rules and a container registry with loops (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.3, after 11.2 · [owner original]
- Learning objectives: Generate firewall rules from a map; Create several registries with for_each; Add lifecycle and scan settings
- Slides: owner's deck: slides 551–552 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/sg`, `aws-terraform/aws-ecr`
- Live demonstration: The owner's security group module (loops, slide 551) and ECR module (one repo per app, scan on push, lifecycle policy, slide 552).
- Lab ZIP / code: GEN builds `courses/terraform/code/project-firewall-rules-and-a-container-registry/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Security groups, ECR repositories · Cost per run: ~$0 (ECR storage cents) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-217 Project: firewall rules and a container registry with loops (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.3, after 11.2 · [owner original]
- Learning objectives: Generate firewall rules from a map; Create several registries with for_each; Add lifecycle and scan settings
- Slides: owner's deck: slides 551–552 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/acr`
- Live demonstration: An NSG module from a rules map and the owner's ACR module (Basic SKU), admin user off, RBAC pull.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-firewall-rules-and-a-container-registry/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: NSG, ACR Basic · Cost per run: ~$0.17 per day (ACR Basic); destroy the same day · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-218 Project: a database with secrets done right (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.4, after 11.3 · [owner original, updated]
- Learning objectives: Create a managed database in private subnets; Generate its password with write-only arguments; Store connection details in a secret store
- Slides: owner's deck: slides 553–558 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/aws-secret-manager`, `aws-terraform/mysql-db`, `aws-terraform/postgres-db (aurora modules: slides only)`
- Live demonstration: The owner's Secrets Manager and Postgres modules (slides 553–556) on db.t4g.micro, password_wo from an ephemeral password, Secrets Manager secret_string_wo; Aurora variants (557–558) explained, not deployed.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-a-database-with-secrets-done-right/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: RDS PostgreSQL db.t4g.micro, Secrets Manager secret, subnet group · Cost per run: ~$0.05 per run (db.t4g.micro free tier eligible; under an hour) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.8, 11.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Fix: base-code/aurora-mysql-cluster and others hard-code master passwords; replaced by write-only arguments. Aurora clusters cost more per hour than the lab needs: explained on the owner's slides, not deployed.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-219 Project: a database with secrets done right (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.4, after 11.3 · [owner original, updated]
- Learning objectives: Create a managed database in private subnets; Generate its password with write-only arguments; Store connection details in a secret store
- Slides: owner's deck: slides 553–558 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/azure-mysql`, `azure-terraform/key-vault`
- Live demonstration: Azure Database for PostgreSQL Flexible Server (B1ms) with administrator_password_wo, Key Vault secret value_wo, private access.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-a-database-with-secrets-done-right/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: PostgreSQL Flexible Server B1ms, Key Vault · Cost per run: ~$0.05 per run (B1ms under an hour) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.8, 11.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Fix: base-code/aurora-mysql-cluster and others hard-code master passwords; replaced by write-only arguments. Aurora clusters cost more per hour than the lab needs: explained on the owner's slides, not deployed.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-220 Project: a state backend module with replication (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.5, after 11.4 · [owner original]
- Learning objectives: Package the state backend as a module; Add cross-region replication; Lock down who can read state
- Slides: owner's deck: slides 549–550 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/s3-backend`, `aws-terraform/s3-backend-with-replication`, `aws-terraform/base-code/s3-backend-with-backup`
- Live demonstration: The owner's s3-backend-with-replication module updated: use_lockfile, replication role, bucket policy that denies non-TLS and unknown principals.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-a-state-backend-module-with-replication/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: 2 S3 buckets, IAM replication role · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-221 Project: a state backend module with replication (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.5, after 11.4 · [owner original]
- Learning objectives: Package the state backend as a module; Add cross-region replication; Lock down who can read state
- Slides: owner's deck: slides 549–550 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/storage-backend`
- Live demonstration: The owner's storage-backend module updated: GRS or object replication to a second region, Entra ID only, resource lock (CanNotDelete).
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-a-state-backend-module-with-replication/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: 2 storage accounts (or GRS), management lock · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-222 Project: TLS certificates and DNS (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.6, after 11.5 · [owner original]
- Learning objectives: Request a wildcard certificate; Validate it with DNS records created by Terraform; Wait for validation in the plan
- Slides: owner's deck: slide 559 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/acm`
- Live demonstration: The owner's ACM module: wildcard certificate, Route 53 validation records with for_each over domain_validation_options, aws_acm_certificate_validation.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-tls-certificates-and-dns/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: ACM certificate, Route 53 records (hosted zone $0.50/month) · Cost per run: ~$0.50 (hosted zone month) — needs the training domain (blocked, same owner decision as CR-111) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.5 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-223 Project: TLS certificates and DNS (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.6, after 11.5 · [owner original]
- Learning objectives: Request a wildcard certificate; Validate it with DNS records created by Terraform; Wait for validation in the plan
- Slides: owner's deck: slide 559 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/azure-dns-zone`, `azure-terraform/cert-manager`
- Live demonstration: Azure DNS zone (owner's module) and an App Service managed certificate (or Key Vault certificate) validated by a TXT record.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-tls-certificates-and-dns/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: DNS zone, App Service managed certificate · Cost per run: ~$0.50 (DNS zone month) — needs the training domain · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.5 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-224 Project: Jenkins on the cloud with an agent (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 11 Projects from the owner's deck · lesson 11.7, after 11.6 · [owner original]
- Learning objectives: Launch a Jenkins controller and an agent from modules; Reach it safely; Tear it down completely
- Slides: owner's deck: slides 547–548 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/jenkins-master`, `aws-terraform/packer/005-jenkins-master`
- Live demonstration: The owner's jenkins-master module and agent requirements (slides 547–548), the Packer-built AMI from lesson 13.4, access from your IP only.
- Lab ZIP / code: GEN builds `courses/terraform/code/project-jenkins-on-the-cloud-with-an-agent/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EC2 t3.small x2, SG, EBS · Cost per run: ~$0.10 per run (two small instances under two hours) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.2 (13.4 optional) · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 11.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-225 Project: Jenkins on the cloud with an agent (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 11 Projects from the owner's deck · lesson 11.7, after 11.6 · [owner original]
- Learning objectives: Launch a Jenkins controller and an agent from modules; Reach it safely; Tear it down completely
- Slides: owner's deck: slides 547–548 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: A Jenkins controller VM and agent VM with cloud-init, NSG from your IP only, managed identity for agents.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/project-jenkins-on-the-cloud-with-an-agent/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: B2s VM x2 (or B1ms), NSG, public IP · Cost per run: ~$0.15 per run · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.2 (13.4 optional) · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 11.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-226 fmt, validate and TFLint before every commit (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 12 Code quality, testing and policy · lesson 12.1, after 11.7 · [new, proposed] · one video for both courses
- Learning objectives: Run fmt, validate and TFLint locally; Add them to a pre-commit hook; Read and fix lint findings
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A neutral project with mistakes (unused variable, deprecated syntax, wrong type); TFLint core rules, then where the AWS and Azure rulesets plug in; pre-commit-terraform hooks.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/fmt-validate-and-tflint-before-every-commit/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.7 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 12.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-227 Test modules with terraform test (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 12 Code quality, testing and policy · lesson 12.2, after 12.1 · [new, proposed]
- Learning objectives: Write .tftest.hcl run blocks with asserts; Mock the provider so tests are free; Test validation with expect_failures
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: an S3 module tested for naming, public access block and versioning, with mock_provider "aws".
- Lab ZIP / code: `courses/terraform/code/terraform-test` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (mocked) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.3 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 12.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-228 Test modules with terraform test (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 12 Code quality, testing and policy · lesson 12.2, after 12.1 · [new, proposed]
- Learning objectives: Write .tftest.hcl run blocks with asserts; Mock the provider so tests are free; Test validation with expect_failures
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: a storage-account module tested for naming, privacy and TLS, with mock_provider "azurerm".
- Lab ZIP / code: `courses/terraform/code/azure/terraform-test` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (mocked) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.3 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 12.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-229 Policy as code: Checkov, OPA and Sentinel (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 12 Code quality, testing and policy · lesson 12.3, after 12.2 · [new, proposed]
- Learning objectives: Scan code with Checkov and read the findings; Skip a check only with a written reason; Check a plan with OPA and know where Sentinel fits
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: a weak S3 bucket (Checkov 2026-11-27: 5 passed, 11 failed), fixed step by step; conftest on terraform show -json; HCP Terraform policy sets as the team option.
- Lab ZIP / code: `courses/terraform/code/terraform-policy-checkov` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 12.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-230 Policy as code: Checkov, OPA and Sentinel (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 12 Code quality, testing and policy · lesson 12.3, after 12.2 · [new, proposed]
- Learning objectives: Scan code with Checkov and read the findings; Skip a check only with a written reason; Check a plan with OPA and know where Sentinel fits
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Mirror: a weak storage account and Key Vault scanned (CKV_AZURE checks), fixed; Azure Policy as the cloud-side guardrail.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/policy-as-code-checkov-opa-and-sentinel/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 12.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-231 GitHub Actions with OIDC: plan on pull request, apply on approval (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 13 CI/CD and team workflows · lesson 13.1, after 12.3 · [owner original, updated]
- Learning objectives: Trust GitHub's OIDC token in the cloud; Plan on pull requests and comment the plan; Apply only after merge and a reviewer's approval
- Slides: owner's deck: slides 614–616 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-with-github-action`
- Live demonstration: Lesson code: OIDC provider, a read-only plan role and an apply role limited to the production environment; plan comment; approval gate.
- Lab ZIP / code: `courses/terraform/code/terraform-with-github-action` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: IAM OIDC provider, 2 roles, SSM parameter · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2 · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the owner's workflows use AWS access keys as GitHub secrets, setup-terraform@v2.0.2 and Terraform 1.0.0.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 13.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-232 GitHub Actions with OIDC: plan on pull request, apply on approval (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 13 CI/CD and team workflows · lesson 13.1, after 12.3 · [owner original, updated]
- Learning objectives: Trust GitHub's OIDC token in the cloud; Plan on pull requests and comment the plan; Apply only after merge and a reviewer's approval
- Slides: owner's deck: slides 614–616 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terraform-with-github-action`)
- Live demonstration: Lesson code: two user-assigned managed identities with federated credentials (pull_request and environment:production), ARM_USE_OIDC, the approval gate.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-with-github-action` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: 2 managed identities, federated credentials, role assignments · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2 · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the owner's workflows use AWS access keys as GitHub secrets, setup-terraform@v2.0.2 and Terraform 1.0.0.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 13.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-233 HCP Terraform: remote runs, variable sets and dynamic credentials (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 13 CI/CD and team workflows · lesson 13.2, after 13.1 · [owner original, updated]
- Learning objectives: Create an organisation, project and workspace; Run plans from VCS; Use dynamic provider credentials instead of stored keys
- Slides: owner's deck: slides 584–599 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-cloud (example-01…)`
- Live demonstration: The owner's Terraform Cloud examples renamed to HCP Terraform; AWS credentials replaced by dynamic provider credentials (OIDC role); variable sets; the VPC module run.
- Lab ZIP / code: GEN builds `courses/terraform/code/hcp-terraform-remote-runs-variable-sets-and-dyna/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (free tier; resources from the run are destroyed) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 13.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: "Terraform Cloud" is now HCP Terraform; slides 593 and 597 store AWS keys as variables (use dynamic credentials). Check the free plan's current limits before recording.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 13.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-234 HCP Terraform: remote runs, variable sets and dynamic credentials (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 13 CI/CD and team workflows · lesson 13.2, after 13.1 · [owner original, updated]
- Learning objectives: Create an organisation, project and workspace; Run plans from VCS; Use dynamic provider credentials instead of stored keys
- Slides: owner's deck: slides 584–599 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same with Azure dynamic credentials (federated identity), variable sets and a VNet module run.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/hcp-terraform-remote-runs-variable-sets-and-dyna/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 13.1 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: "Terraform Cloud" is now HCP Terraform; slides 593 and 597 store AWS keys as variables (use dynamic credentials). Check the free plan's current limits before recording.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 13.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-235 Terraform in Jenkins pipelines (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 13 CI/CD and team workflows · lesson 13.3, after 13.2 · [owner original]
- Learning objectives: Write a Jenkinsfile with plan, approval and apply stages; Use the agent's role instead of keys; Apply the reviewed plan file
- Slides: owner's deck: slides 617–619 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/no pipeline code in the repo)`, `aws-terraform/terraform-concepts/terraform-with-jenkins (README`
- Live demonstration: A Jenkinsfile on the lesson 11.7 Jenkins: instance profile credentials, plan saved to a file, input step, apply of that plan (the Terragrunt variant, slides 620–622, is in 16.8).
- Lab ZIP / code: GEN builds `courses/terraform/code/terraform-in-jenkins-pipelines/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Jenkins EC2 (from 11.7) · Cost per run: ~$0.10 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: the repo's Jenkins folders have no Jenkinsfile; written new.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 13.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-236 Terraform in Jenkins pipelines (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 13 CI/CD and team workflows · lesson 13.3, after 13.2 · [owner original]
- Learning objectives: Write a Jenkinsfile with plan, approval and apply stages; Use the agent's role instead of keys; Apply the reviewed plan file
- Slides: owner's deck: slides 617–619 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same on the Azure Jenkins VM with its managed identity (ARM_USE_MSI) and the azurerm backend.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/terraform-in-jenkins-pipelines/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Jenkins VM (from 11.7) · Cost per run: ~$0.15 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: the repo's Jenkins folders have no Jenkinsfile; written new.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 13.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-237 Machine images with Packer (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 13 CI/CD and team workflows · lesson 13.4, after 13.3 · [owner original]
- Learning objectives: Write a Packer HCL template with variables; Build an image with provisioners; Use the image from Terraform
- Slides: owner's deck: slides 600–609 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/packer/001…007`
- Live demonstration: The owner's Packer folders: inline and script provisioners, Jenkins and bastion images, variables; the AMI found by a data source in Terraform; deregister afterwards.
- Lab ZIP / code: GEN builds `courses/terraform/code/machine-images-with-packer/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Temporary EC2 build instance, AMI, EBS snapshot · Cost per run: ~$0.05 per build; delete the AMI and snapshot · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.3 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 13.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-238 Machine images with Packer (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 13 CI/CD and team workflows · lesson 13.4, after 13.3 · [owner original]
- Learning objectives: Write a Packer HCL template with variables; Build an image with provisioners; Use the image from Terraform
- Slides: owner's deck: slides 600–609 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: azure-arm builder to a managed image (or Azure Compute Gallery), the same provisioners; the image used by an azurerm VM; delete afterwards.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/machine-images-with-packer/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Temporary build VM, managed image · Cost per run: ~$0.05 per build; delete the image · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.3 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 13.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-239 Upgrade Terraform and providers safely (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 13 CI/CD and team workflows · lesson 13.5, after 13.4 · [owner original, updated]
- Learning objectives: Read upgrade guides and changelogs; Upgrade one version step in a branch with a clean plan; Handle provider major versions
- Slides: owner's deck: slides 610–613 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-upgrade`
- Live demonstration: The owner's upgrade method (state pull | grep terraform_version) from 1.0-era code to 1.17, then AWS provider 4 → 5 → 6 with the upgrade guides and a no-change plan as the goal.
- Lab ZIP / code: GEN builds `courses/terraform/code/upgrade-terraform-and-providers-safely/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (plan only) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 13.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: README targets Terraform 1.0 and the 0.14 changelog.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 13.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-240 Upgrade Terraform and providers safely (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 13 CI/CD and team workflows · lesson 13.5, after 13.4 · [owner original, updated]
- Learning objectives: Read upgrade guides and changelogs; Upgrade one version step in a branch with a clean plan; Handle provider major versions
- Slides: owner's deck: slides 610–613 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: The same with azurerm 3 → 4 → 5 (features, subscription_id, renamed arguments) on the owner's Azure modules.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/upgrade-terraform-and-providers-safely/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 13.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: README targets Terraform 1.0 and the 0.14 changelog.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 13.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-241 OpenTofu: what changes and how to try it (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 13 CI/CD and team workflows · lesson 13.6, after 13.5 · [new, proposed] · one video for both courses
- Learning objectives: Explain the licence history; Run a project with tofu; List the features that differ
- Slides: owner's deck: slides 28–32 (extends) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A neutral project with tofu init/plan; state encryption (an OpenTofu feature); where the two differ and how to stay compatible.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/opentofu-what-changes-and-how-to-try-it/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.5 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 13.6 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-242 AI drafts, Terraform verifies: the rules of AI-assisted IaC (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 14 AI-Powered Terraform · lesson 14.1, after 13.6 · [new, proposed: AI] · one video for both courses
- Learning objectives: State the rules (AI drafts; fmt, validate, tests, policy, plan and a person verify; never auto-apply); Name what never goes into a prompt; Explain why AI gets provider details wrong
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The verification ladder on one slide; a real AI answer with an outdated argument caught by validate; what not to paste (state, tfvars with secrets, keys).
- Lab ZIP / code: `courses/terraform/code/ai-terraform-prompts`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.6 · Length guide: ~8 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 14.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-243 Prompt AI to write HCL: poor vs professional prompts (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 14 AI-Powered Terraform · lesson 14.2, after 14.1 · [new, proposed: AI]
- Learning objectives: Write a professional prompt (role, context, task, constraints, output, checks); Compare results of a poor and a professional prompt live; Prove the result with fmt, validate, Checkov and plan
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/links CR-077–CR-082`
- Live demonstration: Both prompts run live in an AI coding agent for a private S3 log bucket; the poor one misses the public access block and pins nothing; the professional one passes after one fix.
- Lab ZIP / code: `courses/terraform/code/ai-terraform-prompts/01-write-hcl-professional.md` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (plan only; model use under $0.50) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.1, CR-077–CR-082 (prompt engineering) · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 14.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-244 Prompt AI to write HCL: poor vs professional prompts (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 14 AI-Powered Terraform · lesson 14.2, after 14.1 · [new, proposed: AI]
- Learning objectives: Write a professional prompt (role, context, task, constraints, output, checks); Compare results of a poor and a professional prompt live; Prove the result with fmt, validate, Checkov and plan
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/links CR-077–CR-082`)
- Live demonstration: The same for a private storage account with Key Vault; the poor answer uses storage keys and azurerm 3.x syntax.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/prompt-ai-to-write-hcl-poor-vs-professional-prom/` (reuses `code/ai-terraform-prompts/01-write-hcl-professional.md`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.1, CR-077–CR-082 (prompt engineering) · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 14.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-245 AI explains plans and errors (and when it is wrong) (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 14 AI-Powered Terraform · lesson 14.3, after 14.2 · [new, proposed: AI]
- Learning objectives: Ask AI to summarise a plan with risks; Troubleshoot an error with AI and confirm against the docs; Recognise a confident wrong answer
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A plan that replaces an RDS instance because of a changed engine version explained by AI; an IAM error diagnosed; one case where the AI invents an argument and validate proves it wrong.
- Lab ZIP / code: `courses/terraform/code/ai-terraform-prompts/02-explain-plan.md` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (plan only) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 14.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-246 AI explains plans and errors (and when it is wrong) (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 14 AI-Powered Terraform · lesson 14.3, after 14.2 · [new, proposed: AI]
- Learning objectives: Ask AI to summarise a plan with risks; Troubleshoot an error with AI and confirm against the docs; Recognise a confident wrong answer
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A plan that replaces a storage account because of a changed replication type; a 403 from missing data-plane roles; one wrong AI answer caught by the docs.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/ai-explains-plans-and-errors-and-when-it-is-wron/` (reuses `code/ai-terraform-prompts/02-explain-plan.md`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 14.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-247 AI writes tests and refactors modules with moved blocks (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 14 AI-Powered Terraform · lesson 14.4, after 14.3 · [new, proposed: AI]
- Learning objectives: Have AI write terraform test cases and keep only those that catch a broken rule; Have AI refactor a module into for_each with moved blocks; Prove the refactor plans with no destroy
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: AI adds tests to the S3 module (one useless test removed after the break-it check); AI refactors the owner's count-based IAM users into for_each with moved blocks; plan shows only moves.
- Lab ZIP / code: `courses/terraform/code/ai-terraform-prompts/04-write-tests.md` (ready, validated), `courses/terraform/code/terraform-test` (ready, validated), `courses/terraform/code/terraform-moved-removed` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (mocked tests, plan) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2, 8.5 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 14.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-248 AI writes tests and refactors modules with moved blocks (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 14 AI-Powered Terraform · lesson 14.4, after 14.3 · [new, proposed: AI]
- Learning objectives: Have AI write terraform test cases and keep only those that catch a broken rule; Have AI refactor a module into for_each with moved blocks; Prove the refactor plans with no destroy
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same on the storage module and a count-based resource-group set.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/ai-writes-tests-and-refactors-modules-with-moved/` (reuses `code/ai-terraform-prompts/04-write-tests.md`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2, 8.5 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 14.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-249 The Terraform MCP server: an agent that reads current docs (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 14 AI-Powered Terraform · lesson 14.5, after 14.4 · [new, proposed: AI] · one video for both courses
- Learning objectives: Connect an AI agent to the Terraform MCP server; Let it look up current provider and module docs; Keep its permissions read-only
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The registry toolset in Claude Code or VS Code (Docker image hashicorp/terraform-mcp-server:1.4.1), the same question asked with and without MCP; HCP Terraform tools with a read-only token; destructive tools left off.
- Lab ZIP / code: `courses/terraform/code/terraform-mcp-server`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.1 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 14.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-250 AI review of a pull request's plan in GitHub Actions (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 14 AI-Powered Terraform · lesson 14.6, after 14.5 · [new, proposed: AI]
- Learning objectives: Add an AI review job that comments risks, cost and blast radius; Keep secrets out of what the AI sees; Keep the human approval as the gate
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The lesson 13.1 pipeline plus a review job: terraform show -json summarised, sent to a model with the review prompt, posted as a PR comment; a destroy of a bucket flagged HIGH RISK; a person still approves.
- Lab ZIP / code: `courses/terraform/code/ai-terraform-prompts/03-review-pr-plan.md` (ready, validated), `courses/terraform/code/terraform-with-github-action` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.10 (model calls) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 14.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 14.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-251 AI review of a pull request's plan in GitHub Actions (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 14 AI-Powered Terraform · lesson 14.6, after 14.5 · [new, proposed: AI]
- Learning objectives: Add an AI review job that comments risks, cost and blast radius; Keep secrets out of what the AI sees; Keep the human approval as the gate
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same on the Azure pipeline; a storage account replacement flagged HIGH RISK.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/ai-review-of-a-pull-request-s-plan-in-github-act/` (reuses `code/ai-terraform-prompts/03-review-pr-plan.md`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.10 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 14.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 14.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-252 An AI-generated module through the full gate (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 14 AI-Powered Terraform · lesson 14.7, after 14.6 · [new, proposed: AI]
- Learning objectives: Run AI output through fmt, TFLint, tests, Checkov and a reviewed plan; Fix what fails; Decide when to reject AI output
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: AI writes a CloudFront + S3 site module; the gate catches a public bucket and a missing test; fixed, then applied and destroyed.
- Lab ZIP / code: `courses/terraform/code/terraform-policy-checkov` (ready, validated), `courses/terraform/code/terraform-test` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: S3, CloudFront (optional apply) · Cost per run: ~$0 (free tiers) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2, 12.3, 14.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 14.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-253 An AI-generated module through the full gate (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 14 AI-Powered Terraform · lesson 14.7, after 14.6 · [new, proposed: AI]
- Learning objectives: Run AI output through fmt, TFLint, tests, Checkov and a reviewed plan; Fix what fails; Decide when to reject AI output
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: AI writes a Static Web App + storage module; the gate catches shared keys enabled; fixed, applied, destroyed.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/an-ai-generated-module-through-the-full-gate/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Static Web App Free, storage account · Cost per run: ~$0 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 12.2, 12.3, 14.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 14.7 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-254 AI platform foundations as code: model access, identities and logging (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 15 Terraform for AI infrastructure · lesson 15.1, after 14.7 · [new, proposed: AI]
- Learning objectives: Provision the AI platform's identities and least-privilege access; Turn on invocation logging; Tag and budget AI resources
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: An IAM role that may invoke only chosen Bedrock models, model invocation logging to CloudWatch Logs and S3, a budget alert on Bedrock usage.
- Lab ZIP / code: GEN builds `courses/terraform/code/ai-platform-foundations-as-code-model-access-ide/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: IAM role, Bedrock invocation logging, CloudWatch log group · Cost per run: ~$0 (nothing runs by the hour) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 15.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-255 AI platform foundations as code: model access, identities and logging (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 15 Terraform for AI infrastructure · lesson 15.1, after 14.7 · [new, proposed: AI]
- Learning objectives: Provision the AI platform's identities and least-privilege access; Turn on invocation logging; Tag and budget AI resources
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A Foundry resource (AIServices, project_management_enabled) and project, local auth off, Entra roles (Cognitive Services OpenAI User), diagnostic settings to Log Analytics.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/ai-platform-foundations-as-code-model-access-ide/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Foundry resource and project, Log Analytics workspace · Cost per run: ~$0 (Log Analytics ingestion cents) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.7 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 15.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-256 A RAG stack as code (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 15 Terraform for AI infrastructure · lesson 15.2, after 15.1 · [new, proposed: AI]
- Learning objectives: Build documents storage, embeddings and a vector index as code; Connect a knowledge base to it; Ask a grounded question and see the cited source
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: S3 documents → Bedrock Knowledge Base (Titan Text Embeddings v2) → S3 Vectors index; ingestion job; retrieve-and-generate answer citing the runbook. Validated with provider 6.74.0.
- Lab ZIP / code: `courses/terraform/code/terraform-bedrock-knowledge-base` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: S3, S3 Vectors bucket and index, Bedrock Knowledge Base and data source, IAM role · Cost per run: < $0.50 per run (no OpenSearch Serverless) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.1 · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Links the AI masterclasses' RAG module: there students use RAG, here they build its platform.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 15.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-257 A RAG stack as code (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 15 Terraform for AI infrastructure · lesson 15.2, after 15.1 · [new, proposed: AI]
- Learning objectives: Build documents storage, embeddings and a vector index as code; Connect a knowledge base to it; Ask a grounded question and see the cited source
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: Foundry chat + embedding deployments, Azure AI Search Free tier, private Storage, Entra roles; import-and-vectorize; the playground answer citing the runbook.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-foundry-ai-search` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Foundry resource, deployments, AI Search Free, storage account · Cost per run: < $0.50 per run (Search Free tier) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.1 · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Links the AI masterclasses' RAG module: there students use RAG, here they build its platform.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 15.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-258 Guardrails as code (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 15 Terraform for AI infrastructure · lesson 15.3, after 15.2 · [new, proposed: AI]
- Learning objectives: Define content and PII filters as code; Deny topics with examples; Test the guardrail before an app uses it
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: aws_bedrock_guardrail with PII (block access keys, anonymise emails) and a denied topic (destructive commands); versioned with aws_bedrock_guardrail_version; tested in the console.
- Lab ZIP / code: `courses/terraform/code/terraform-bedrock-knowledge-base (guardrail)` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Bedrock Guardrail and version · Cost per run: ~$0.05 (guardrail checks) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 15.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-259 Guardrails as code (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 15 Terraform for AI infrastructure · lesson 15.3, after 15.2 · [new, proposed: AI]
- Learning objectives: Define content and PII filters as code; Deny topics with examples; Test the guardrail before an app uses it
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: An azurerm_cognitive_account_rai_policy (content filters) attached to the deployment and a blocklist; tested in the Foundry playground.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/guardrails-as-code/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: RAI policy, blocklist · Cost per run: ~$0.05 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.2 · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 15.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-260 Agents as code (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 15 Terraform for AI infrastructure · lesson 15.4, after 15.3 · [new, proposed: AI]
- Learning objectives: Provision an agent runtime and its identity as code; Limit its tools and permissions; Estimate and cap its cost
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: aws_bedrockagentcore_agent_runtime (container in ECR) with an execution role allowed one tool, an endpoint, invocation from the CLI; cost estimated before recording.
- Lab ZIP / code: GEN builds `courses/terraform/code/agents-as-code/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AgentCore runtime and endpoint, ECR repo, IAM role · Cost per run: Estimate before recording (pay per use) and log it in CLOUD_BUDGET.md · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Fast-moving services: check resource names and pricing on the recording day.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 15.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-261 Agents as code (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 15 Terraform for AI infrastructure · lesson 15.4, after 15.3 · [new, proposed: AI]
- Learning objectives: Provision an agent runtime and its identity as code; Limit its tools and permissions; Estimate and cap its cost
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A Foundry project agent (azapi or azurerm where available) with the AI Search tool from 15.2, a managed identity, invocation from the CLI or SDK.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/agents-as-code/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Foundry project agent, managed identity · Cost per run: Estimate before recording (pay per use) and log it in CLOUD_BUDGET.md · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 15.3 · Length guide: ~15 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Fast-moving services: check resource names and pricing on the recording day.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 15.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-262 A managed Kubernetes control plane module (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 17 Kubernetes with Terraform · lesson 17.1, after 16.10 · [owner original]
- Learning objectives: Create a cluster in the module 11 network; Configure logging and endpoint access; Connect kubectl
- Slides: owner's deck: slides 560–561 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/eks-control-plane`, `aws-terraform/base-code/eks-with-vpc`
- Live demonstration: The owner's eks-control-plane module (slide 561) on the 11.1 VPC, current EKS version, endpoint access, control plane logs; aws eks update-kubeconfig.
- Lab ZIP / code: GEN builds `courses/terraform/code/a-managed-kubernetes-control-plane-module/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EKS cluster · Cost per run: ~$0.10/hour control plane + nodes (~$1–2 per two-hour session); estimate, log, destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.1 · Length guide: ~15 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 17.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-263 A managed Kubernetes control plane module (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 17 Kubernetes with Terraform · lesson 17.1, after 16.10 · [owner original]
- Learning objectives: Create a cluster in the module 11 network; Configure logging and endpoint access; Connect kubectl
- Slides: owner's deck: slides 560–561 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/aks-controle-plane`, `azure-terraform/aks-all-in-one`
- Live demonstration: The owner's aks-controle-plane module: AKS with Entra ID integration, a system node pool, az aks get-credentials.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/a-managed-kubernetes-control-plane-module/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AKS cluster (free tier control plane) · Cost per run: $0 control plane (Free tier) + nodes (~$0.50–1 per two-hour session); estimate, log, destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 11.1 · Length guide: ~15 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 17.1 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-264 Node groups: simple, blue-green and spot (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 17 Kubernetes with Terraform · lesson 17.2, after 17.1 · [owner original]
- Learning objectives: Add node groups in private subnets; Do a blue-green node upgrade with the owner's green/blue variables; Use spot capacity safely
- Slides: owner's deck: slides 562–563 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/eks-node-group`, `aws-terraform/eks-blue-green-node-group`, `aws-terraform/base-code/eks-blue-green-node`
- Live demonstration: The owner's node group modules: simple group, blue-green switch with var.green / desired sizes (slides 384, 563), spot instances.
- Lab ZIP / code: GEN builds `courses/terraform/code/node-groups-simple-blue-green-and-spot/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EKS managed node groups (t3.medium) · Cost per run: ~$0.10/hour per small node; destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.1 · Length guide: ~15 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 17.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-265 Node groups: simple, blue-green and spot (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 17 Kubernetes with Terraform · lesson 17.2, after 17.1 · [owner original]
- Learning objectives: Add node groups in private subnets; Do a blue-green node upgrade with the owner's green/blue variables; Use spot capacity safely
- Slides: owner's deck: slides 562–563 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/aks-linux-node-group`, `azure-terraform/aks-linux-spot-node-group`, `azure-terraform/aks-windows-node-group`
- Live demonstration: The owner's node pool modules: Linux user pool, spot pool with eviction policy, Windows pool explained; blue-green pool swap.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/node-groups-simple-blue-green-and-spot/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AKS node pools (B2s) · Cost per run: ~$0.05/hour per B2s node; destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.1 · Length guide: ~15 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 17.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-266 Serverless and mixed capacity (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 17 Kubernetes with Terraform · lesson 17.3, after 17.2 · [owner original]
- Learning objectives: Run pods without managing nodes; Mix serverless and node capacity; Know the limits
- Slides: owner's deck: slides 564–565 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/eks-fargate-only`, `aws-terraform/eks-and-fargate`, `aws-terraform/aws-fargate-profile`, `aws-terraform/base-code/eks-mix`
- Live demonstration: The owner's Fargate-only and EKS-plus-Fargate modules: kube-system on Fargate, a namespace profile, CoreDNS patch.
- Lab ZIP / code: GEN builds `courses/terraform/code/serverless-and-mixed-capacity/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EKS Fargate profiles · Cost per run: counted in the cluster session (17.1) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.2 · Length guide: ~12 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 17.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-267 Serverless and mixed capacity (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 17 Kubernetes with Terraform · lesson 17.3, after 17.2 · [owner original]
- Learning objectives: Run pods without managing nodes; Mix serverless and node capacity; Know the limits
- Slides: owner's deck: slides 564–565 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/new`
- Live demonstration: AKS virtual nodes (ACI) or node auto-provisioning explained and deployed on a test namespace.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/serverless-and-mixed-capacity/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AKS virtual nodes / ACI · Cost per run: counted in the cluster session (17.1) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.2 · Length guide: ~12 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 17.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-268 Cluster access: identities and RBAC (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 17 Kubernetes with Terraform · lesson 17.4, after 17.3 · [owner original, updated]
- Learning objectives: Grant users and roles cluster access as code; Map them to Kubernetes RBAC; Remove access cleanly
- Slides: owner's deck: slides 566, 572–573 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/aws-auth-config`, `aws-terraform/rbac`
- Live demonstration: EKS access entries and access policies (aws_eks_access_entry) replace the owner's aws-auth ConfigMap module; RBAC roles for IAM users and IAM roles (slides 572–573).
- Lab ZIP / code: GEN builds `courses/terraform/code/cluster-access-identities-and-rbac/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: EKS access entries · Cost per run: counted in the cluster session (17.1) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 17.3 · Length guide: ~12 min · Priority: P3 · Owner: GEN · Status: requested
- Notes: Outdated: the aws-auth ConfigMap is deprecated in favour of EKS access entries.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 17.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-269 Cluster access: identities and RBAC (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 17 Kubernetes with Terraform · lesson 17.4, after 17.3 · [owner original, updated]
- Learning objectives: Grant users and roles cluster access as code; Map them to Kubernetes RBAC; Remove access cleanly
- Slides: owner's deck: slides 566, 572–573 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/aks-auth-config`
- Live demonstration: The owner's aks-auth-config: Entra ID groups, Azure RBAC for Kubernetes, a namespace-scoped role.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/cluster-access-identities-and-rbac/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: AKS role assignments · Cost per run: counted in the cluster session (17.1) · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 17.3 · Length guide: ~12 min · Priority: P3 · Owner: GEN · Status: requested
- Notes: Outdated: the aws-auth ConfigMap is deprecated in favour of EKS access entries.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 17.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-270 Cluster add-ons with Terraform and Helm (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 17 Kubernetes with Terraform · lesson 17.5, after 17.4 · [owner original]
- Learning objectives: Install add-ons with the Helm provider and IRSA/Pod Identity or workload identity; Create namespaces with loops; Clean up load balancers before destroying the cluster
- Slides: owner's deck: slides 567–571 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/eks-namespaces`, `aws-terraform/cluster-auto-scaler`, `aws-terraform/aws-load-balancer-controller`, `aws-terraform/aws-ebs-csi-driver`, `aws-terraform/external-dns`, `aws-terraform/metrics-server`, `aws-terraform/argo-cd-*`
- Live demonstration: The owner's add-on modules: namespaces, cluster autoscaler, AWS Load Balancer Controller, EBS CSI driver, External DNS, Argo CD; Pod Identity as the current alternative to IRSA.
- Lab ZIP / code: GEN builds `courses/terraform/code/cluster-add-ons-with-terraform-and-helm/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Add-ons, a load balancer (delete before cluster) · Cost per run: a full EKS lab is about $1–2 for two hours; destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.4 · Length guide: ~18 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 17.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-271 Cluster add-ons with Terraform and Helm (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 17 Kubernetes with Terraform · lesson 17.5, after 17.4 · [owner original]
- Learning objectives: Install add-ons with the Helm provider and IRSA/Pod Identity or workload identity; Create namespaces with loops; Clean up load balancers before destroying the cluster
- Slides: owner's deck: slides 567–571 (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/azure-aks-name-space`, `azure-terraform/nginx-ingress`, `azure-terraform/cert-manager`, `azure-terraform/external-dns`
- Live demonstration: The owner's AKS modules: namespaces, NGINX ingress, cert-manager, External DNS with workload identity.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/cluster-add-ons-with-terraform-and-helm/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Add-ons, a load balancer and public IP · Cost per run: a full AKS lab is about $0.50–1 for two hours; destroy right after · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 17.4 · Length guide: ~18 min · Priority: P3 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 17.5 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-272 Capstone design: environments, state, modules and pipeline (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 18 Capstone: an enterprise platform · lesson 18.1, after 17.5 · [new, proposed]
- Learning objectives: Read the capstone requirements; Draw the folder, state and pipeline design; Estimate the cost before building
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: dev and prod (two accounts or two prefixes), S3 state with use_lockfile per environment, modules network/app/data, GitHub Actions with OIDC; cost table. Option: the environments as a Terragrunt live tree or stacks (module 16), the same design with less repeated code.
- Lab ZIP / code: the capstone requirements and design PDF (no Terraform yet); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (design) · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: all core modules · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 18.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-273 Capstone design: environments, state, modules and pipeline (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 18 Capstone: an enterprise platform · lesson 18.1, after 17.5 · [new, proposed]
- Learning objectives: Read the capstone requirements; Draw the folder, state and pipeline design; Estimate the cost before building
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: dev and prod (two subscriptions or resource-group sets), Storage state per environment, the same modules on Azure, workload identity pipeline; cost table. Option: the environments as a Terragrunt live tree or stacks (module 16).
- Lab ZIP / code: the capstone requirements and design PDF (no Terraform yet); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: all core modules · Length guide: ~10 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 18.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-274 Build the modules and environments (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 18 Capstone: an enterprise platform · lesson 18.2, after 18.1 · [new, proposed]
- Learning objectives: Assemble the owner's modules into the capstone; Deploy dev; Prove it with tests and a reviewed plan
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/modules/vpc-03`, `aws-terraform/sg`, `aws-terraform/ec2`, `aws-terraform/postgres-db`
- Live demonstration: Network (no NAT, or one for the demo), an ALB in front of a small ASG or ECS Fargate service, RDS PostgreSQL with write-only password; dev applied.
- Lab ZIP / code: GEN builds `courses/terraform/code/build-the-modules-and-environments/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, ALB, ASG t3.micro (or ECS Fargate), RDS db.t4g.micro · Cost per run: ~$0.50 per two-hour session (ALB and RDS by the hour); destroy the same day · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.5, 11.4, 8.2 (16.6 for the Terragrunt option) · Length guide: ~20 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 18.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-275 Build the modules and environments (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 18 Capstone: an enterprise platform · lesson 18.2, after 18.1 · [new, proposed]
- Learning objectives: Assemble the owner's modules into the capstone; Deploy dev; Prove it with tests and a reviewed plan
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: `azure-terraform/modules/vnet`, `azure-terraform/virtual-machine`, `azure-terraform/azure-mysql`
- Live demonstration: VNet, Container Apps (consumption) or App Service B1, PostgreSQL Flexible B1ms with write-only password; dev applied.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/build-the-modules-and-environments/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VNet, Container Apps environment, PostgreSQL Flexible B1ms · Cost per run: ~$0.40 per two-hour session; destroy the same day · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 10.5, 11.4, 8.2 (16.6 for the Terragrunt option) · Length guide: ~20 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 18.2 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-276 The pipeline: OIDC, tests, policy, AI review and approval (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 18 Capstone: an enterprise platform · lesson 18.3, after 18.2 · [new, proposed]
- Learning objectives: Run fmt, TFLint, tests and Checkov in the pipeline; Add the AI review comment; Promote dev to prod through approvals
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The 13.1 pipeline extended per environment: PR → checks → plan → AI review → merge → dev apply → prod approval → prod apply. With the Terragrunt option: the 16.8 workflow (affected units only).
- Lab ZIP / code: `courses/terraform/code/terraform-with-github-action` (ready, validated), `courses/terraform/code/ai-terraform-prompts` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.20 (model calls; infra cost counted in 18.2) · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 14.6, 12.2, 12.3 (16.8 for the Terragrunt option) · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 18.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-277 The pipeline: OIDC, tests, policy, AI review and approval (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 18 Capstone: an enterprise platform · lesson 18.3, after 18.2 · [new, proposed]
- Learning objectives: Run fmt, TFLint, tests and Checkov in the pipeline; Add the AI review comment; Promote dev to prod through approvals
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same on the Azure pipeline with workload identity per environment.
- Lab ZIP / code: `courses/terraform/code/azure/terraform-with-github-action` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.20 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 14.6, 12.2, 12.3 (16.8 for the Terragrunt option) · Length guide: ~18 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 18.3 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-278 Operate it: drift, promotion and destroy (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 18 Capstone: an enterprise platform · lesson 18.4, after 18.3 · [new, proposed]
- Learning objectives: Detect drift with plan -refresh-only and a scheduled pipeline; Promote a module version to prod; Destroy everything and prove it is gone
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: A console change detected by the nightly drift job; a module tag promoted to prod; destroy prod then dev, state buckets last; a tag search shows nothing left.
- Lab ZIP / code: GEN builds `courses/terraform/code/operate-it-drift-promotion-and-destroy/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: counted in 18.2 · Cleanup: `terraform destroy`, then check nothing is left (Resource Groups Tag Editor, tag `Course=terraform-aws-masterclass`; the README lists the exact check)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 18.3 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 18.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-279 Operate it: drift, promotion and destroy (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 18 Capstone: an enterprise platform · lesson 18.4, after 18.3 · [new, proposed]
- Learning objectives: Detect drift with plan -refresh-only and a scheduled pipeline; Promote a module version to prod; Destroy everything and prove it is gone
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same with a portal change, a module tag promotion, destroy, and a Resource Graph query that shows nothing left.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/operate-it-drift-promotion-and-destroy/`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: counted in 18.2 · Cleanup: `terraform destroy`, then check nothing is left (Azure Resource Graph on tag `Course=terraform-azure-masterclass`, `az group list`; purge soft-deleted Key Vaults/AI accounts)
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 18.3 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 18.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-280 Course wrap-up, final assessment and what to learn next (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 18 Capstone: an enterprise platform · lesson 18.5, after 18.4 · [new, proposed]
- Learning objectives: Review the skills gained; Take the final assessment; Choose the next course
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Recap of the AWS path; final assessment (20 questions); next: the AI for DevOps on AWS masterclass (its AI apps run on the infrastructure built here), n8n automation, and the Azure Terraform masterclass for multi-cloud.
- Lab ZIP / code: no lab (wrap-up; final assessment JSON); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 18.4 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 18.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-281 Course wrap-up, final assessment and what to learn next (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 18 Capstone: an enterprise platform · lesson 18.5, after 18.4 · [new, proposed]
- Learning objectives: Review the skills gained; Take the final assessment; Choose the next course
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Recap of the Azure path; final assessment; next: the AI for DevOps on Azure masterclass, n8n automation, and the AWS Terraform masterclass for multi-cloud.
- Lab ZIP / code: no lab (wrap-up; final assessment JSON); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: nothing is created
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 18.4 · Length guide: ~6 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 18.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

### CR-282 … CR-299: Terragrunt, folded into the Terraform masterclasses (owner 2026-11-28)
"terragrunt should be added into AWS and Azure terraform course instead as it is part of terraform": no separate course.
CR-282 … CR-295 are module 16 "Terraform at scale with Terragrunt" of both masterclasses (lessons 16.1–16.10; CR-282
covers the shared 16.1–16.3); CR-293 and CR-296 … CR-299 are superseded ("folded into the Terraform masterclass"); the
old lesson 9.4 (CR-202/203) is folded into module 16. Details per video: the curricula › 16.x; code: `courses/terraform/code/terragrunt/`.

#### CR-282 Why Terragrunt, and installing Terragrunt 1.x (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 16 Terraform at scale with Terragrunt · lesson 16.1, after 15.4 · [owner original, updated] · one video for both courses
- Learning objectives: Name the repetition Terraform leaves across environments (backends, providers, inputs); Explain units and the live/modules split; Install a pinned Terragrunt 1.x with a checksum check
- Slides: owner's deck: slides 574–577, 56–57 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terragrunt/README.md`
- Live demonstration: The owner's slides 576–577 with a neutral example: three environment folders of copy-pasted Terraform, then one module, three small terragrunt.hcl files and one root.hcl. Install Terragrunt 1.2.3 with checksum verification and pin terraform_version_constraint / terragrunt_version_constraint; the 1.x renames (run-all → run --all, root terragrunt.hcl → root.hcl, hclfmt → hcl fmt).
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/why-terragrunt-and-installing-terragrunt-1-x/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 10.5, 9.3 · Length guide: ~9 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the deck links the 0.x compatibility table and run-all; Terragrunt is 1.x (v1.2.3, 2026-11-25).
- Quiz: 3 spoken questions with answers in both curricula › 16.1 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")
- **Also in this request: lesson 16.2 Units, root.hcl, include, inputs and the common.yaml convention** · ~12 min · slides slides 578–582 · objectives: Write a unit with terraform.source and inputs; Include root.hcl with find_in_parent_folders("root.hcl") and expose its locals; Build names from the owner's common.yaml (assetid, environment, project) · demo: The owner's development/vpc unit (slide 580) rebuilt with neutral modules: source with the double slash, include "root" with expose, inputs that become TF_VAR values, the owner's common.yaml loaded with yamldecode and names like 2560-dev-del-*; terragrunt render to see the final configuration. · code: GEN builds `courses/terraform/code/shared/units-root-hcl-include-inputs-and-the-common-yam/` (cloud-neutral providers: local, random, terraform_data) · quiz: 3 questions in both curricula › 16.2
- **Also in this request: lesson 16.3 Generate blocks and the Terragrunt CLI** · ~10 min · slides none in the deck (new lesson) · objectives: Generate provider and versions files once from root.hcl; Run one unit or all units; List units and draw the dependency graph · demo: generate "provider" with if_exists = "overwrite_terragrunt"; terragrunt run plan, run --all plan, find, list --dag, dag graph, --filter and --parallelism on a neutral live tree. Optional: the unit-generation prompt (an AI assistant drafts a unit; hcl validate and render check it), building on lesson 14.2. · code: `courses/terraform/code/terragrunt/ai/generate-unit.md` · quiz: 3 questions in both curricula › 16.3

#### CR-283 Generated remote state with native locking (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 16 Terraform at scale with Terragrunt · lesson 16.4, after 16.3 · [owner original, updated]
- Learning objectives: Define remote_state once in root.hcl; Give every unit its own key with path_relative_to_include(); Bootstrap or migrate state with terragrunt backend when a unit moves
- Slides: owner's deck: slides 578–579 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terragrunt/live/development/{terragrunt.hcl,backend.tf}`
- Live demonstration: Lesson code: backend "s3" generated with use_lockfile = true and a key per environment and unit (the owner's DynamoDB table removed), on the state bucket from lesson 8.2; terragrunt backend migrate after renaming a unit.
- Lab ZIP / code: `courses/terraform/code/terragrunt/aws/root.hcl` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: S3 state bucket (from 8.2), SSM parameters · Cost per run: ~$0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-aws` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2, 16.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the owner's root config sets dynamodb_table (deprecated since Terraform 1.11); replaced by use_lockfile = true.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 16.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-284 Generated remote state with native locking (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 16 Terraform at scale with Terragrunt · lesson 16.4, after 16.3 · [owner original, updated]
- Learning objectives: Define remote_state once in root.hcl; Give every unit its own key with path_relative_to_include(); Bootstrap or migrate state with terragrunt backend when a unit moves
- Slides: owner's deck: slides 578–579 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terragrunt/live/development/{terragrunt.hcl,backend.tf}`)
- Live demonstration: Lesson code: backend "azurerm" generated with use_azuread_auth and a key per environment and unit (blob lease locking), on the storage account from lesson 8.2; backend migrate after renaming a unit.
- Lab ZIP / code: `courses/terraform/code/terragrunt/azure/root.hcl` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Storage account and container (from 8.2) · Cost per run: ~$0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-azure` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 8.2, 16.2 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Outdated: the owner's root config sets dynamodb_table (deprecated since Terraform 1.11); replaced by use_lockfile = true.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 16.4 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-285 Dependencies, mock outputs and run --all (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 16 Terraform at scale with Terragrunt · lesson 16.5, after 16.4 · [owner original, updated] · one video for both courses
- Learning objectives: Read another unit's outputs with a dependency block; Plan before the dependency exists with mock outputs; Predict the run --all order, run only affected units, and use hooks for checks
- Slides: owner's deck: slide 583 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terragrunt/live/development/eks-control-plane/terragrunt.hcl`
- Live demonstration: The owner's slide 583 (a database security group depending on the VPC) with neutral units: dependency "network", mock_outputs limited to init/validate/plan, run --all plan and destroy order, --filter-affected after a commit, a before_hook running fmt and TFLint, an errors block retrying a throttling error.
- Lab ZIP / code: GEN builds `courses/terraform/code/shared/dependencies-mock-outputs-and-run-all/` (cloud-neutral providers: local, random, terraform_data); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 16.4 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Improve: the owner's example uses dependencies { paths } only; dependency blocks also pass outputs.
- Quiz: 3 spoken questions with answers in both curricula › 16.5 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-286 The live layout: environments, accounts and subscriptions (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 16 Terraform at scale with Terragrunt · lesson 16.6, after 16.5 · [owner original, updated]
- Learning objectives: Lay out live/<environment>/<unit> with common.yaml per environment; Generate a provider that targets the environment's account or subscription; Promote a module version from development to staging to production
- Slides: owner's deck: slides 576–582 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terragrunt/live/{development,staging,production}`
- Live demonstration: Lesson code: development, staging and production, each with common.yaml (assetid, environment, project, region, account_id, deploy role) and network/app units; the generated provider with assume_role and allowed_account_ids; a wrong account fails the plan; a module tag promoted one environment at a time.
- Lab ZIP / code: `courses/terraform/code/terragrunt/aws/live` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: VPC, subnets, IGW, security groups, SSM parameters (all free) · Cost per run: $0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-aws` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 16.4, 9.2 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 16.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-287 The live layout: environments, accounts and subscriptions (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 16 Terraform at scale with Terragrunt · lesson 16.6, after 16.5 · [owner original, updated]
- Learning objectives: Lay out live/<environment>/<unit> with common.yaml per environment; Generate a provider that targets the environment's account or subscription; Promote a module version from development to staging to production
- Slides: owner's deck: slides 576–582 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terragrunt/live/{development,staging,production}`)
- Live demonstration: Lesson code: the same tree with subscription_id, location and the state storage account in each common.yaml; the generated provider per subscription; a module tag promoted one environment at a time.
- Lab ZIP / code: `courses/terraform/code/terragrunt/azure/live` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: Resource groups, VNets, subnets, NSGs (all free) · Cost per run: $0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-azure` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries · re-recorded on these versions (no 0.12/1.0 syntax)
- Depends on: 16.4, 9.2 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 16.6 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-288 Catalogs and stacks (shared)
- Course / module / position: Terraform AWS + Azure (shared video) · Module 16 Terraform at scale with Terragrunt · lesson 16.7, after 16.6 · [new, proposed] · one video for both courses
- Learning objectives: Keep modules and unit templates in a versioned catalog (scaffold, catalog); Build an environment from one terragrunt.stack.hcl; Move a live tree to stacks with no-change plans
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The course catalog, terragrunt scaffold, then the production stack: unit "network" and unit "app" with values, stack generate (.terragrunt-stack/), stack run plan, stack output; moving development to a stack while keeping state keys stable.
- Lab ZIP / code: `courses/terraform/code/terragrunt/aws/stacks/production`, `courses/terraform/code/terragrunt/azure/stacks/production`; README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none (local, random, terraform_data providers) · Cost per run: $0 (cloud-neutral demo, runs locally) · Cleanup: `terraform destroy` (local files only); nothing in any cloud
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 16.6 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 3 spoken questions with answers in both curricula › 16.7 ("Question N of 3 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-289 Terragrunt in CI: affected units and environment approvals (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 16 Terraform at scale with Terragrunt · lesson 16.8, after 16.7 · [new, proposed]
- Learning objectives: Plan only affected units on a pull request with --filter-affected; Apply environment by environment behind approvals; Run the same from Jenkins
- Slides: owner's deck: slides 620–622 (PDF next to the PPTX, course standard) · Owner's repo: `aws-terraform/terraform-concepts/terraform-with-jenkins-and-terragrunt (README)`
- Live demonstration: Lesson code on top of the 13.1 OIDC roles: plan workflow (Terragrunt installed with a checksum, hcl fmt --check, run --all --filter-affected plan, PR comment) and apply workflow (development → staging → production, one at a time, a reviewer per environment); the owner's Jenkins + Terragrunt variant (slides 620–622) as a Jenkinsfile.
- Lab ZIP / code: `courses/terraform/code/terragrunt/.github/workflows/terragrunt-plan.yml` (ready, validated), `courses/terraform/code/terragrunt/.github/workflows/terragrunt-apply.yml` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (Jenkins variant ~$0.10–0.15 if the 11.7 server is running) · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-aws` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 16.6 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: the owner's Jenkins + Terragrunt folder has no Jenkinsfile; written new. OIDC itself is taught in 13.1 and not repeated.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 16.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-290 Terragrunt in CI: affected units and environment approvals (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 16 Terraform at scale with Terragrunt · lesson 16.8, after 16.7 · [new, proposed]
- Learning objectives: Plan only affected units on a pull request with --filter-affected; Apply environment by environment behind approvals; Run the same from Jenkins
- Slides: owner's deck: slides 620–622 (PDF next to the PPTX, course standard) · Owner's repo: no Azure exercise in the owner's repo (mirrors `aws-terraform/terraform-concepts/terraform-with-jenkins-and-terragrunt (README)`)
- Live demonstration: The same on the 13.1 managed identities (one per environment, federated credential environment:<name>), ARM_USE_OIDC; the Jenkins variant with the VM's managed identity.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/terragrunt-in-ci-affected-units-and-environment/` (reuses `code/terragrunt/.github/workflows/terragrunt-plan.yml`, `code/terragrunt/.github/workflows/terragrunt-apply.yml`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 (Jenkins variant ~$0.15) · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-azure` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 13.1, 16.6 · Length guide: ~14 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Gap: the owner's Jenkins + Terragrunt folder has no Jenkinsfile; written new. OIDC itself is taught in 13.1 and not repeated.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 16.8 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-291 Day-2 with Terragrunt: drift, upgrades and safe destroy (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 16 Terraform at scale with Terragrunt · lesson 16.10, after 16.9 · [new, proposed]
- Learning objectives: Detect drift every night across all units; Upgrade Terraform, providers and Terragrunt across units on a branch; Destroy in reverse order and prove nothing is left
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: Lesson code: the nightly drift workflow (-detailed-exitcode, an issue on drift) catching a console change; a provider upgrade across units with no-change plans and the provider cache; run --all destroy, prevent_destroy on production data, the tag search.
- Lab ZIP / code: `courses/terraform/code/terragrunt/.github/workflows/terragrunt-drift.yml` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-aws` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 16.8 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 16.10 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-292 Day-2 with Terragrunt: drift, upgrades and safe destroy (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 16 Terraform at scale with Terragrunt · lesson 16.10, after 16.9 · [new, proposed]
- Learning objectives: Detect drift every night across all units; Upgrade Terraform, providers and Terragrunt across units on a branch; Destroy in reverse order and prove nothing is left
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same with a portal change, an azurerm upgrade, run --all destroy and a Resource Graph query.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/day-2-with-terragrunt-drift-upgrades-and-safe-de/` (reuses `code/terragrunt/.github/workflows/terragrunt-drift.yml`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: $0 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-azure` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 16.8 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 16.10 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-293 (superseded)
- Status: superseded: folded into the Terraform masterclass (owner 2026-11-28: Terragrunt is part of the Terraform courses). Was: AI-generated units and the read-only MCP lessons (now 14.2/14.5 plus the 16.3 optional prompt and the 16.9 MCP note).

#### CR-294 AI review of a Terragrunt change: the dependent-units blast radius (AWS)
- Course / module / position: AI-Powered Terraform on AWS · Module 16 Terraform at scale with Terragrunt · lesson 16.9, after 16.8 · [new, proposed: AI]
- Learning objectives: Give the AI the affected units, the dependency graph and each unit's plan; Get the blast radius across dependent units and an environment-order check; Keep the person's approval as the gate
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The 14.6 review job extended for Terragrunt: find --filter-affected, dag graph and per-unit plans summarised with the review prompt; a production change without staging first is flagged HIGH RISK; terragrunt mcp (experiment, read-only: no --allow, apply off) lets an agent explain the DAG.
- Lab ZIP / code: `courses/terraform/code/terragrunt/ai/review-terragrunt-plan.md` (ready, validated); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.10 (model calls) · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-aws` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.6, 16.8 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Builds on 14.6 (AI plan review) and 14.5 (MCP); only the Terragrunt-specific part is new. terragrunt mcp is an experiment in 1.2.3: check flags on the day.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` › 16.9 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-295 AI review of a Terragrunt change: the dependent-units blast radius (Azure)
- Course / module / position: AI-Powered Terraform on Azure · Module 16 Terraform at scale with Terragrunt · lesson 16.9, after 16.8 · [new, proposed: AI]
- Learning objectives: Give the AI the affected units, the dependency graph and each unit's plan; Get the blast radius across dependent units and an environment-order check; Keep the person's approval as the gate
- Slides: owner's deck: none in the deck (new lesson) (PDF next to the PPTX, course standard) · Owner's repo: — (none in the owner's repo)
- Live demonstration: The same on the Azure pipeline.
- Lab ZIP / code: GEN builds `courses/terraform/code/azure/ai-review-of-a-terragrunt-change-the-dependent-u/` (reuses `code/terragrunt/ai/review-terragrunt-plan.md`); README with requirements, cost, steps, cleanup; `.tfvars.example` only
- Cloud resources: none or free resources only · Cost per run: ~$0.10 · Cleanup: `terragrunt run --all destroy` in each environment (production first), then a tag search on `Course=terragrunt-azure` shows nothing
- Versions: Terraform 1.17.x (checked 1.17.2) · AWS provider ~> 6.0 (6.74.0) · azurerm ~> 5.0 (5.15.0) · Terragrunt 1.x (1.2.3) where used · S3 native locking (`use_lockfile`, no DynamoDB) / Azure blob lease · HCP Terraform naming · EKS access entries
- Depends on: 14.6, 16.8 · Length guide: ~12 min · Priority: P2 · Owner: GEN · Status: requested
- Notes: Builds on 14.6 (AI plan review) and 14.5 (MCP); only the Terragrunt-specific part is new. terragrunt mcp is an experiment in 1.2.3: check flags on the day.
- Quiz: 4 spoken questions with answers in `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` › 16.9 ("Question N of 4 … A: …; B: …; or C: …?" / "The answer is X: …")

#### CR-296 (superseded)
- Status: superseded: folded into the Terraform masterclass (owner 2026-11-28: Terragrunt is part of the Terraform courses). Was: the Terragrunt capstone wrap-up (now the masterclass 18.5).

#### CR-297 (superseded)
- Status: superseded: folded into the Terraform masterclass (owner 2026-11-28: Terragrunt is part of the Terraform courses). Was: the Terragrunt capstone on AWS (now the masterclass capstone 18.x with its Terragrunt option).

#### CR-298 (superseded)
- Status: superseded: folded into the Terraform masterclass (owner 2026-11-28: Terragrunt is part of the Terraform courses). Was: the Terragrunt capstone on Azure (now the masterclass capstone 18.x with its Terragrunt option).

#### CR-299 (superseded)
- Status: superseded: folded into the Terraform masterclass (owner 2026-11-28: Terragrunt is part of the Terraform courses). Was: the Terragrunt assessments (now the masterclass module 16 assessment and final assessment).

## Premium course introductions and quiz retrofit (owner 2026-11-28)
Standards: `docs/COURSE_STANDARD.md` §4a (intros, register `courses/INTRO_VIDEOS.md`) and §8a (quizzes; retrofit adds
quiz files only, built videos are never modified).

| ID | Course | What | Owner | Requested | Status | Delivered | Notes |
|---|---|---|---|---|---|---|---|
| CR-300 | AI for DevOps on AWS | Premium intro, 8–12 min | GEN | 2026-11-28 | **approved 92/100** (2026-11-28) | `24-ai-devops-aws/00-intro-ai-for-devops-aws` (8:13) | score in INTRO_VIDEOS.md; first lesson of the AWS plan (intro, preview, promo); publishes at the next sign-in |
| CR-301 | AI for DevOps on Azure | Premium intro, 8–12 min | GEN | 2026-11-28 | **approved 92/100** (2026-11-28) | `25-ai-devops-azure/00-intro-ai-for-devops-azure` (8:16) | first lesson of the Azure plan; publishes at the next sign-in |
| CR-302 | n8n | Premium intro, 5–8 min | GEN | 2026-11-28 | **approved 92/100** (2026-11-28, after a facts fix) | `18-automation-n8n/00-n0-n8n-course-intro` (5:27) | replaces the live intro in place at the next sign-in |
| CR-303 | Introduction to AI for DevOps | Premium intro, 4–6 min | GEN | 2026-11-28 | **approved 91/100** (2026-11-28, after a layout fix) | `23-intro-ai-devops/00-intro-ai-for-devops` (4:05) | first lesson of the free intro (intro, preview, promo); publishes at the next sign-in |
| CR-304 | VS Code Masterclass | Premium intro, 3–5 min | GEN | 2026-11-28 | requested | — | replaces held CR-017 |
| CR-305 | AI-Powered Terraform on AWS / on Azure | Premium intros (one per course; Terragrunt is module 16 inside them) | GEN | 2026-11-28 | later | — | once those courses have modules |
| CR-400 | n8n | quiz.json for 21 lessons + module 1–4, final and 3 scenario assessments | GEN | 2026-11-28 | lesson quizzes **in production** 2026-11-28 (239 + 4 spoken); assessments waiting for the quiz platform upgrade | 21 × quiz.json, `assessments/` (145 questions) | checked: timestamps inside the videos, one explanation per option, spot checks match the captions |
| CR-401 | AI for DevOps on AWS | quiz retrofit + assessments | GEN | 2026-11-28 | validated 2026-11-28; lesson banks publish at next sign-in, assessments with the quiz platform release | quiz.json for all 49 plan lessons (392 questions; shared lessons reuse one bank), `24-ai-devops-aws/assessments/` 14 files (264 questions: 10 module, final 52, 3 scenarios) | no module assessment for one-lesson modules 5, 7, 10 (would only repeat the lesson quiz; scenarios cover 5 and 7). All 62 banks: timestamps inside videos, one explanation per option, correct answers spread across positions and lengths |
| CR-402 | AI for DevOps on Azure | quiz retrofit + assessments | GEN | 2026-11-28 | validated 2026-11-28 (publish at next sign-in) | 49 lessons (399 questions; 5 new Azure banks), 14 assessment files (247) | shared modules reuse AWS assessments with az- ids |
| CR-403 | Introduction to AI for DevOps | quiz retrofit + assessments | GEN | 2026-11-28 | validated 2026-11-28 (publish at next sign-in) | 12 lessons (81, shared banks), 6 assessment files (79) | next-step video has no quiz (teaches nothing to test) |
| CR-404 | VS Code Masterclass | quiz retrofit + assessments | GEN | 2026-11-28 | validated 2026-11-28 (publish at next sign-in) | 6 lessons (66; 3 new banks), 4 assessment files (51) | |

## K9s Masterclass (owner 2026-11-28, free, 60–90 min): CR-500 … CR-521

Scope, curriculum, lab and cheat-sheet requirements: `courses/k9s/K9S_CURRICULUM.md` (read it first). **A K9s course, not a
Kubernetes course**: Kubernetes knowledge is a prerequisite; the resources are provided by the lab package; concise; K9s
v0.51.0 on the lab Minikube; key overlays; cheat sheets mandatory. Group folder `28-k9s/`.

| ID | Course | Item | Owner | Date | Status | Delivered | Notes |
|---|---|---|---|---|---|---|---|
| CR-500 | K9s Masterclass | L1 `00-k9s-00-course-intro`: premium intro, ~4 min (§4a), free-course message, prerequisites | GEN | 2026-11-28 | requested | — | recorded last, once the other lessons exist (real footage from them) |
| CR-501 | K9s Masterclass | L2 `01-k9s-01-install-and-lab`, ~8 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/01-k9s-01-install-and-lab` (5:03) | 1080p, 36 captions, PDF, lab ZIP = dd21afe contents (identical), quiz 6; v0.51.0 and --context habit; fills the planned lesson at the next sign-in |
| CR-502 | K9s Masterclass | L3 `02-k9s-02-interface`, ~6 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/02-k9s-02-interface` (4:36) | keys match v0.51.0 (: ? esc enter j/k ctrl-z, header hints, crumbs); dashboard analogy; quiz 6; cheat sheet 1 (A4 + Letter) attached via the publisher extras |
| CR-503 | K9s Masterclass | L4 `03-k9s-03-navigation`, ~8 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/03-k9s-03-navigation` (5:00) | commands match v0.51.0 (:deploy :sts :ds :jobs :cj :svc :cm :secrets :pvc :pv :nodes :events, :dp alias explained, shift-j, [ ], :xray); quiz 6; cheat sheet 2 attached |
| CR-504 | K9s Masterclass | L5 `04-k9s-04-filter-namespaces-contexts`, ~7 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/04-k9s-04-filter-namespaces-contexts` (5:25) | filters /text /-l /! ; v0.51.0 sorting (shift-s/a/n, shift-→ + shift-o); 0, numbered namespaces, :ns + u; :ctx to the lab prod-sim context and back (only lab contexts on screen); library analogy; quiz 7; 2026-11-28 mp4 replaced (key bar says "cluster k9s-lab"; filter + context scenes re-recorded), uploads at the next sign-in |
| CR-505 | K9s Masterclass | L6 `05-k9s-05-inspect-and-manage`, ~8 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/05-k9s-05-inspect-and-manage` (5:13) | d, y, u (UsedBy) and x (Decode) checked in the v0.51.0 source; scale/restart/edit/delete on the lab only, precautions said (header gate, --readonly, read-only context, never decode Secrets on a shared screen); quiz 7 |
| CR-506 | K9s Masterclass | L7 `06-k9s-06-logs-shell-portforward`, ~8 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/06-k9s-06-logs-shell-portforward` (4:41) | logs (l, p previous, s/t/w/f, /filter, containers via Enter), shell s, port-forward shift-f on a free local port (8090; README 8080) + browser check, :pf + ctrl-d; all match v0.51.0; quiz 6 |
| CR-507 | K9s Masterclass | L8 `07-k9s-07-troubleshooting`, ~12 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/07-k9s-07-troubleshooting` (7:49) | all six lab failures found (logs, previous logs, describe events), fixed in the owner and verified; ctrl-l refusal explained and fixed forward with i (lab fix dd21afe); one method; quiz 10; cheat sheet 3 attached |
| CR-508 | K9s Masterclass | L9 `08-k9s-08-monitoring`, ~6 min | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/08-k9s-08-monitoring` (4:22) | CPU/MEM, %CPU/R and %CPU/L explained, metrics sampled not instant, column sort with shift-→ + shift-o, cpu-burner/mem-hog found, :nodes, :pulses (pulse view in the v0.51.0 source; aliases pu/hz); quiz 5 |
| CR-509 | K9s Masterclass | L10 `09-k9s-09-config-aliases-plugins`, ~8 min | GEN | 2026-11-28 | validated (2026-11-28, my review): 6:02; prerequisite named; config folder, aliases (keeping defaults), hotkeys, views, plugins (shift-e events, dangerous plugin confirms and hides in read-only), per-context read-only prod-sim [R]; kubectl ≥ 1.26 requirement matches the lab README; lab zip 09a1ea85; quiz 6; awaiting QA gate | — | VS Code for the config files |
| CR-510 | K9s Masterclass | L11 `10-k9s-10-daily-workflow`, ~7 min | GEN | 2026-11-28 | redelivered 4:17 (R-510-1 -n broken -c pulses, R-510-2 /Warning filter) checked; waiting for the QA gate row | — | K9s vs kubectl side by side |
| CR-511 | K9s Masterclass | L12 `11-k9s-11-challenge-and-cleanup`, ~5 min | GEN | 2026-11-28 | validated (2026-11-28, my review): 3:44; prerequisite named; reset-broken.sh challenge, five cheat sheets, cleanup.sh --delete-cluster to "Clean." on camera (home path masked); K9s Reference Guide A4 + Letter (7 pages); next steps name only published courses (VS Code, n8n, AI for DevOps AWS/Azure, checked live); quiz 4; awaiting QA gate | — | recommends published courses only |
| CR-512 | K9s Masterclass | Cheat sheet 1: K9s Essential Shortcuts (PDF) | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/cheatsheets/` (A4 + Letter) | Essential Shortcuts: keys spot-checked against the v0.51.0 source (log 0–6, sort Shift+N/A/S/O, Ctrl+Z/W, d/y/e/Ctrl+D, o, c/n); GEN verified all in the binary help |
| CR-513 | K9s Masterclass | Cheat sheet 2: K9s Resource Navigation (PDF) | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/cheatsheets/` (A4 + Letter) | Resource Navigation: keys spot-checked against the v0.51.0 source (log 0–6, sort Shift+N/A/S/O, Ctrl+Z/W, d/y/e/Ctrl+D, o, c/n); GEN verified all in the binary help |
| CR-514 | K9s Masterclass | Cheat sheet 3: K9s Troubleshooting Quick Reference (PDF) | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/cheatsheets/` (A4 + Letter) | Troubleshooting: keys spot-checked against the v0.51.0 source (log 0–6, sort Shift+N/A/S/O, Ctrl+Z/W, d/y/e/Ctrl+D, o, c/n); GEN verified all in the binary help |
| CR-515 | K9s Masterclass | Cheat sheet 4: K9s vs kubectl (PDF) | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/cheatsheets/` (A4 + Letter) | K9s vs kubectl: keys spot-checked against the v0.51.0 source (log 0–6, sort Shift+N/A/S/O, Ctrl+Z/W, d/y/e/Ctrl+D, o, c/n); GEN verified all in the binary help |
| CR-516 | K9s Masterclass | The K9s Reference Guide: all four combined (PDF) | GEN | 2026-11-28 | validated (2026-11-28) | `28-k9s/cheatsheets/` (A4 + Letter) | Reference Guide: keys spot-checked against the v0.51.0 source (log 0–6, sort Shift+N/A/S/O, Ctrl+Z/W, d/y/e/Ctrl+D, o, c/n); GEN verified all in the binary help |
| CR-517 | K9s Masterclass | quiz.json per lesson (§8a counts in the curriculum) | GEN | 2026-11-28 | requested | — | K9s use, not Kubernetes theory |
| CR-518 | K9s Masterclass | Assessments: modules 1–4 (15 each), final (30), 2 scenarios | GEN | 2026-11-28 | requested | — | `28-k9s/assessments/` |
| CR-519 | K9s Masterclass | Lab package `courses/k9s/lab/` (manifests, setup/cleanup, scenarios, K9s config examples) | UPLOAD | 2026-11-28 | built and verified (2026-11-28) | `courses/k9s/lab/` (zip: `./make-zip.sh` → `dist/k9s-lab.zip`, 24 KB) | checks and the K9s v0.51.0 facts for videos/cheat sheets in `courses/k9s/lab/VERIFIED.md` (sorting changed; `:dp` is not a command) |
| CR-520 | K9s Masterclass | Three cover options + sharing banner (original motif, no logos) | UPLOAD | 2026-11-28 | owner chose A2 orange-led (2026-11-28) | feat/k9s-covers | matching banner in progress; FREE tag decision pending |
| CR-521 | K9s Masterclass | Course page text (§3a), plan.json, related courses | UPLOAD | 2026-11-28 | in progress | — | |

## AI for Everyone (owner 2026-11-28, free, absolute beginners): CR-600 …

Plan, scope rules, folders and the reuse map: `courses/ai-for-everyone/AI_FOR_EVERYONE_PLAN.md` (read it first). Audience: absolute beginners (COURSE_STANDARD §1a): browser and phone only, every click shown, every word explained, no code, terminal, installs or paid accounts. All eight courses free. Waves: 1 = courses 0–3, 2 = 6 and 4, 3 = 5 and 7. Edited lessons are new re-cut deliveries into the new folders.

| ID | Course | Lesson | Folder | New / edit (source) | Min | Owner | Date | Status |
|---|---|---|---|---|---|---|---|---|
| CR-600 | AI for Everyone 0: Computer and Internet Basics for Using AI | Your screen, mouse, keyboard and touch screen: the few things you need | `31-aie-0-computer-basics/01-your-screen-mouse-keyboard` | new | 5 | GEN | 2026-11-28 | validated (2026-11-28): 6:08, absolute-beginner check passed (Grace story, every word defined first), quiz 4, printable card A4 + Letter attached |
| CR-601 | AI for Everyone 0: Computer and Internet Basics for Using AI | Using a web browser: addresses, tabs, back and search | `31-aie-0-computer-basics/02-using-a-web-browser` | new | 5 | GEN | 2026-11-28 | validated (2026-11-28): 5:20, absolute-beginner check passed (Sam's library story; browser, website, address bar, tabs, links, back, search each explained), quiz 4 |
| CR-602 | AI for Everyone 0: Computer and Internet Basics for Using AI | Phone or computer? Taking these courses on either | `31-aie-0-computer-basics/03-phone-or-computer` | new | 4 | GEN | 2026-11-28 | validated (2026-11-28): 5:04, absolute-beginner check passed (Amara story, new words defined first), quiz 4 |
| CR-603 | AI for Everyone 0: Computer and Internet Basics for Using AI | Accounts and safe passwords, and the code on your phone | `31-aie-0-computer-basics/04-accounts-safe-passwords` | new | 6 | GEN | 2026-11-28 | validated (2026-11-28): 5:51, Leo story; advice correct (three random words, unique passwords, two-step codes with email first, never share a code, Forgot password, notebook at home OK); quiz 4; password checklist A4 + Letter attached |
| CR-604 | AI for Everyone 0: Computer and Internet Basics for Using AI | Copy, paste and screenshots on a computer and a phone | `31-aie-0-computer-basics/05-copy-paste-screenshots` | new | 4 | GEN | 2026-11-28 | validated (2026-11-28): 4:51, Nadia story; shortcuts correct (Ctrl/Cmd+C/V, right-click, Win+Shift+S, Cmd+Shift+4, iPhone side+volume up, Android power+volume down); privacy check on screenshots; quiz 4 |
| CR-605 | AI for Everyone 0: Computer and Internet Basics for Using AI | Downloads and files: where they go and how to open a PDF | `31-aie-0-computer-basics/06-downloads-and-files` | new | 5 | GEN | 2026-11-28 | validated (2026-11-28): 4:37, Tom story; file, folder, download, Downloads folder, File Explorer/Finder, PDF, phone; never open unexpected attachments; quiz 4 |
| CR-606 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | Welcome: what you'll be able to do | `32-aie-1-first-conversation/00-welcome` | new | 3 | GEN | 2026-11-28 | requested |
| CR-607 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | AI is already in your day: phone, maps, spam filters, recommendations | `32-aie-1-first-conversation/01-ai-in-your-day` | new | 5 | GEN | 2026-11-28 | validated (2026-11-28): 4:54, Rosa's day (face unlock, next-word, maps, spam, photo search, menu translation, recommendations); AI defined plainly; 'it learned, so it can be wrong; you stay in charge'; privacy settings; quiz 3 |
| CR-608 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | How computers worked before AI | `32-aie-1-first-conversation/02-before-ai` | edit of `01-before-ai/01-computers-before-ai` | 3 | GEN | 2026-11-28 | validated (2026-11-28): 4:40 re-cut of 01-before-ai/01 (original restored after a brief tool mix-up; production unaffected); alarm clock and home rules; no DevOps terms; quiz 3 |
| CR-609 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | How a machine learns: the child who learns "dog" | `32-aie-1-first-conversation/03-how-a-machine-learns` | edit of `01-before-ai/04-what-is-machine-learning` | 4 | GEN | 2026-11-28 | validated (2026-11-28): 4:55 re-cut of 01-before-ai/04 (original intact, its 5-question quiz unchanged); child learning "dog" and the spam filter; no DevOps terms; quiz 3 |
| CR-610 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | From rules to chat assistants: a short history | `32-aie-1-first-conversation/04-short-history` | edit of `01-before-ai/03-short-history-of-ai` | 4 | GEN | 2026-11-28 | validated (2026-11-28): 5:07 re-cut of 01-before-ai/03 (original untouched); no DevOps terms left; transformer and graphics cards explained in one line each; 'examples, chips and ideas'; quiz 3 (AIE rule 3–5) |
| CR-611 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | The AI words you'll hear, in plain language | `32-aie-1-first-conversation/05-ai-words` | edit of `02-ai-foundations/01-tm1-big-words` | 4 | GEN | 2026-11-28 | validated (2026-11-28): 4:47 re-cut of 02-ai-foundations/01-tm1-big-words (original intact); two cooks analogy, AI / ML / generative / narrow AI, no technical terms; one-page glossary A4 + Letter (four groups, plain words, safety reminder) attached as downloads; quiz 3 |
| CR-612 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | Your first conversation with an AI assistant: sign up free, ask, follow up, start a new chat | `32-aie-1-first-conversation/06-first-conversation` | new | 8 | GEN | 2026-11-28 | requested |
| CR-613 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | What AI doesn't know: the student in the library | `32-aie-1-first-conversation/07-what-ai-doesnt-know` | edit of `02-ai-foundations/03-tm3-model-words` | 3 | GEN | 2026-11-28 | requested |
| CR-614 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | When AI is confidently wrong: check before you trust | `32-aie-1-first-conversation/08-confidently-wrong` | edit of `02-ai-foundations/05-tm5-answer-quality` | 4 | GEN | 2026-11-28 | requested |
| CR-615 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | Chat assistant or AI agent? The info desk and the travel agent | `32-aie-1-first-conversation/09-assistant-or-agent` | edit of `05-agents-rag-ideas/19-agent-vs-chatbot` | 6 | GEN | 2026-11-28 | validated (2026-11-28): 5:58 re-cut of agent-vs-chatbot (original intact); airport desk vs travel agent who asks before paying, no technical terms; quiz 3 → expansion to 5 requested (6-min lesson, §8a 5–8) |
| CR-616 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | What never to type into an AI: ID numbers, passwords, bank and health details | `33-aie-2-safety/01-never-type-this` | new (from CR-095 (adapted)) | 5 | GEN | 2026-11-28 | validated (2026-11-28): 5:20; the four never-type categories, other people's details, what to type instead (general question, placeholder), plain words; one-page AI safety checklist A4 + Letter as downloads; quiz 5 |
| CR-617 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Privacy settings in the free assistants, step by step | `33-aie-2-safety/02-privacy-settings` | new | 5 | GEN | 2026-11-28 | requested |
| CR-618 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Checking an answer when you're not an expert | `33-aie-2-safety/03-checking-answers` | new (from CR-095 (adapted)) | 6 | GEN | 2026-11-28 | validated (2026-11-28): 3:57 concept lesson; three checks (source, compare, ask someone) with a fictional museum example and labelled example chats; plain words; quiz 3 |
| CR-619 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Fake voices and videos: how to spot them, and a family code word | `33-aie-2-safety/04-fake-voices-videos` | new | 5 | GEN | 2026-11-28 | validated (2026-11-28): 4:11 concept lesson; voice cloning and deepfakes explained in plain words, the scam signs (urgent, money, secret), family code word, hang up and call back; calm tone; quiz 3 |
| CR-620 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | AI scams: "investment bots", fake support, urgent messages | `33-aie-2-safety/05-ai-scams` | new | 6 | GEN | 2026-11-28 | validated (2026-11-28): 5:24 concept lesson; scam and phishing explained in plain words, three common AI scams, never click the link (type the address yourself), what to do if you already clicked or paid, report it; no blame; quiz 5 (awaiting QA gate row) |
| CR-621 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Using AI honestly at school and at work | `33-aie-2-safety/06-honest-use` | new | 4 | GEN | 2026-11-28 | validated (2026-11-29, my review): 3:49 concept lesson; when AI help is fine vs cheating, rules differ by school/workplace (ask), the "would I be happy to tell" test, how to say you used AI; plain words; quiz 3; awaiting QA gate |
| CR-622 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Children and family: a few simple rules | `33-aie-2-safety/07-family-rules` | new | 4 | GEN | 2026-11-28 | validated (2026-11-29, my review): 3:38 concept lesson; five family rules (start together, no private details, tell someone, understand not copy, protect older relatives with a code word and call back), age-limit note phrased generally ("check each one's rules"); links to the safety checklist; quiz 3; awaiting QA gate |
| CR-623 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Same AI, better question | `34-aie-3-everyday-requests/01-better-question` | new (from CR-101 (adapted)) | 5 | GEN | 2026-11-28 | requested |
| CR-624 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Two people, same AI, very different results | `34-aie-3-everyday-requests/02-two-people-same-ai` | new (from CR-077 (adapted)) | 4 | GEN | 2026-11-28 | requested |
| CR-625 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | A good request has four parts: who you are, what you want, the background, the format | `34-aie-3-everyday-requests/03-four-part-request` | new (from CR-078 (adapted)) | 6 | GEN | 2026-11-28 | requested |
| CR-626 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Show an example, give it a role | `34-aie-3-everyday-requests/04-example-and-role` | new (from CR-079 (adapted)) | 5 | GEN | 2026-11-28 | requested |
| CR-627 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Make the answer better: ask again, or let it ask you questions | `34-aie-3-everyday-requests/05-improve-the-answer` | new (from CR-081, CR-096 (adapted)) | 5 | GEN | 2026-11-28 | requested |
| CR-628 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Photos and documents: understand a letter, a form or a menu | `34-aie-3-everyday-requests/06-photos-and-documents` | new (from CR-082 (adapted)) | 6 | GEN | 2026-11-28 | requested |
| CR-629 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Write an email or letter that sounds like you | `34-aie-3-everyday-requests/07-emails-and-letters` | new | 5 | GEN | 2026-11-28 | requested |
| CR-630 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Summarise, explain and translate | `34-aie-3-everyday-requests/08-summarise-translate` | new | 5 | GEN | 2026-11-28 | requested |
| CR-631 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Plan your week, your meals and your budget | `34-aie-3-everyday-requests/09-plan-your-week` | new | 5 | GEN | 2026-11-28 | requested |
| CR-632 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Which free assistant? The big ones compared simply | `34-aie-3-everyday-requests/10-which-assistant` | new (from CR-084 (adapted)) | 4 | GEN | 2026-11-28 | requested |
| CR-633 | AI for Everyone 4: AI for Your Job Search and Work | Find jobs that fit you, with AI as your helper | `35-aie-4-job-search-work/01-find-jobs` | new | 5 | GEN | 2026-11-28 | requested |
| CR-634 | AI for Everyone 4: AI for Your Job Search and Work | Improve your CV without inventing anything | `35-aie-4-job-search-work/02-improve-your-cv` | new | 6 | GEN | 2026-11-28 | requested |
| CR-635 | AI for Everyone 4: AI for Your Job Search and Work | A cover letter for a real job advert | `35-aie-4-job-search-work/03-cover-letter` | new | 6 | GEN | 2026-11-28 | requested |
| CR-636 | AI for Everyone 4: AI for Your Job Search and Work | Practise an interview by voice | `35-aie-4-job-search-work/04-practise-interview` | new | 6 | GEN | 2026-11-28 | requested |
| CR-637 | AI for Everyone 4: AI for Your Job Search and Work | Emails and messages at work | `35-aie-4-job-search-work/05-work-messages` | new | 5 | GEN | 2026-11-28 | requested |
| CR-638 | AI for Everyone 4: AI for Your Job Search and Work | Notes and summaries from a meeting or a long document | `35-aie-4-job-search-work/06-notes-and-summaries` | new | 5 | GEN | 2026-11-28 | requested |
| CR-639 | AI for Everyone 4: AI for Your Job Search and Work | Learn a new skill with AI as a patient tutor | `35-aie-4-job-search-work/07-learn-a-skill` | new | 6 | GEN | 2026-11-28 | requested |
| CR-640 | AI for Everyone 4: AI for Your Job Search and Work | What employers think about AI, and staying honest | `35-aie-4-job-search-work/08-staying-honest` | new | 4 | GEN | 2026-11-28 | requested |
| CR-641 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Your first AI image: describe what you want | `36-aie-5-create/01-first-image` | new | 5 | GEN | 2026-11-28 | requested |
| CR-642 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Fix and improve a picture | `36-aie-5-create/02-fix-a-picture` | new | 5 | GEN | 2026-11-28 | requested |
| CR-643 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Posters, invitations and greeting cards | `36-aie-5-create/03-posters-invitations` | new | 5 | GEN | 2026-11-28 | requested |
| CR-644 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Talk to AI out loud, and have it read to you | `36-aie-5-create/04-talk-out-loud` | new | 5 | GEN | 2026-11-28 | requested |
| CR-645 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | A short video or slideshow from your own words | `36-aie-5-create/05-short-video` | new | 6 | GEN | 2026-11-28 | requested |
| CR-646 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Ask about a photo: what's this plant, this sign, this error on screen? | `36-aie-5-create/06-ask-about-a-photo` | new | 4 | GEN | 2026-11-28 | requested |
| CR-647 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Rights and honesty: other people's faces, labels and sharing | `36-aie-5-create/07-rights-and-honesty` | new | 5 | GEN | 2026-11-28 | requested |
| CR-648 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Your mini project: an invitation for a real event | `36-aie-5-create/08-mini-project` | new | 5 | GEN | 2026-11-28 | requested |
| CR-649 | AI for Everyone 6: Build Your First Website with AI, No Coding | What a website is, in plain words | `37-aie-6-website/01-what-a-website-is` | new | 4 | GEN | 2026-11-28 | requested |
| CR-650 | AI for Everyone 6: Build Your First Website with AI, No Coding | From idea to a one-page plan, with AI's help | `37-aie-6-website/02-idea-to-plan` | new (from CR-105 (adapted)) | 6 | GEN | 2026-11-28 | requested |
| CR-651 | AI for Everyone 6: Build Your First Website with AI, No Coding | Choose a free AI website builder (checked at recording) | `37-aie-6-website/03-choose-a-builder` | new | 5 | GEN | 2026-11-28 | requested |
| CR-652 | AI for Everyone 6: Build Your First Website with AI, No Coding | Let AI make the first version | `37-aie-6-website/04-first-version` | new | 6 | GEN | 2026-11-28 | requested |
| CR-653 | AI for Everyone 6: Build Your First Website with AI, No Coding | Change words, photos and colours | `37-aie-6-website/05-words-photos-colours` | new | 7 | GEN | 2026-11-28 | requested |
| CR-654 | AI for Everyone 6: Build Your First Website with AI, No Coding | Add a contact form, a map and your opening hours | `37-aie-6-website/06-contact-map-hours` | new | 6 | GEN | 2026-11-28 | requested |
| CR-655 | AI for Everyone 6: Build Your First Website with AI, No Coding | Check it on a phone | `37-aie-6-website/07-check-on-a-phone` | new | 4 | GEN | 2026-11-28 | requested |
| CR-656 | AI for Everyone 6: Build Your First Website with AI, No Coding | Put it online for free | `37-aie-6-website/08-put-it-online` | new | 6 | GEN | 2026-11-28 | requested |
| CR-657 | AI for Everyone 6: Build Your First Website with AI, No Coding | Web addresses (domains) in plain words, and when to buy one | `37-aie-6-website/09-web-addresses` | new (from CR-110 (adapted)) | 5 | GEN | 2026-11-28 | requested |
| CR-658 | AI for Everyone 6: Build Your First Website with AI, No Coding | Keep it safe and up to date | `37-aie-6-website/10-keep-it-safe` | new | 5 | GEN | 2026-11-28 | requested |
| CR-659 | AI for Everyone 7: AI for Your Small Business | Where AI helps a small business, and where it doesn't | `38-aie-7-small-business/01-where-ai-helps` | new (from CR-126 (adapted)) | 5 | GEN | 2026-11-28 | requested |
| CR-660 | AI for Everyone 7: AI for Your Small Business | A week of social media posts | `38-aie-7-small-business/02-week-of-posts` | new | 6 | GEN | 2026-11-28 | requested |
| CR-661 | AI for Everyone 7: AI for Your Small Business | Replies to your common customer questions | `38-aie-7-small-business/03-customer-replies` | new | 6 | GEN | 2026-11-28 | requested |
| CR-662 | AI for Everyone 7: AI for Your Small Business | A clear price list or menu | `38-aie-7-small-business/04-price-list-menu` | new | 5 | GEN | 2026-11-28 | requested |
| CR-663 | AI for Everyone 7: AI for Your Small Business | A simple look for your business: name ideas, colours, a logo, with care | `38-aie-7-small-business/05-simple-look` | new | 6 | GEN | 2026-11-28 | requested |
| CR-664 | AI for Everyone 7: AI for Your Small Business | Customer messages and reviews | `38-aie-7-small-business/06-messages-and-reviews` | new | 5 | GEN | 2026-11-28 | requested |
| CR-665 | AI for Everyone 7: AI for Your Small Business | Keep customer data private | `38-aie-7-small-business/07-customer-data-private` | new | 5 | GEN | 2026-11-28 | requested |
| CR-666 | AI for Everyone 7: AI for Your Small Business | Honest marketing: no fake reviews, no false promises | `38-aie-7-small-business/08-honest-marketing` | new | 4 | GEN | 2026-11-28 | requested |
| CR-667 | AI for Everyone 0: Computer and Internet Basics for Using AI | Printable sheet (PDF): Buttons-and-keys card and a password checklist (one printable page each) | `31-aie-0-computer-basics/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-668 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | Printable sheet (PDF): "AI words in plain language" glossary and a "my first chat" step card | `32-aie-1-first-conversation/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-669 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | Printable sheet (PDF): AI safety checklist (a one-page sheet for the fridge) | `33-aie-2-safety/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-670 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | Printable sheet (PDF): Everyday prompt card (20 ready requests) and the four-part request template | `34-aie-3-everyday-requests/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-671 | AI for Everyone 4: AI for Your Job Search and Work | Printable sheet (PDF): Job-search request pack | `35-aie-4-job-search-work/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-672 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | Printable sheet (PDF): Image request card | `36-aie-5-create/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-673 | AI for Everyone 6: Build Your First Website with AI, No Coding | Printable sheet (PDF): Website plan sheet and launch checklist | `37-aie-6-website/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-674 | AI for Everyone 7: AI for Your Small Business | Printable sheet (PDF): Small-business request pack | `38-aie-7-small-business/sheets/` | new | — | GEN | 2026-11-28 | requested |
| CR-675 | AI for Everyone 0: Computer and Internet Basics for Using AI | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-676 | AI for Everyone 1: AI for Absolute Beginners: What AI Is and Your First Conversation | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-677 | AI for Everyone 2: Use AI Safely: Privacy, Scams and Checking Answers | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-678 | AI for Everyone 3: Talk to AI: Everyday Requests That Work | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-679 | AI for Everyone 4: AI for Your Job Search and Work | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-680 | AI for Everyone 5: Create with AI: Images, Voice and Simple Videos | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-681 | AI for Everyone 6: Build Your First Website with AI, No Coding | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |
| CR-682 | AI for Everyone 7: AI for Your Small Business | quiz.json per lesson (3–5 everyday questions, every option explained) | each lesson folder | new | — | GEN | 2026-11-28 | requested |

## DevSecOps: free foundations + AWS + Azure masterclasses (owner 2026-11-28, planning only): CR-700 … CR-987

Plan: `courses/devsecops/DEVSECOPS_MASTERCLASS_PLAN.md`; folders: `courses/devsecops/DEVSECOPS_LESSON_FOLDERS.md`; AGENTS rule 42 (defensive only). **Status: planning, NOT to be recorded until the owner approves** (brief: no videos, labs or cloud provisioning before authorization).

| ID | Course | Item | Owner | Date | Status | Delivered | Notes |
|---|---|---|---|---|---|---|---|
| CR-700 | DevSecOps Free | F00 `39-devsecops-foundations/00-intro-devsecops-foundations`: Welcome: what security is about, and what you'll be able to do, ~3 min (intro) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-701 | DevSecOps Free | F01 `39-devsecops-foundations/01-dsf-what-security-means`: What security means, with everyday examples, ~6 min (concept) | GEN | 2026-11-28 | validated (2026-11-28): 5:59 concept lesson (§7 N/A); protect/detect/respond through a home, a bank card and a phone; plain words, defensive, fictional people; one-page security glossary A4 + Letter; quiz 5 | — | Web browser |
| CR-702 | DevSecOps Free | F02 `39-devsecops-foundations/02-dsf-cia`: Keep it private, correct and available, ~5 min (concept) | GEN | 2026-11-28 | validated + QA gate §6 PASS §7 N/A concept (2026-11-28): ready | — | Web browser |
| CR-703 | DevSecOps Free | F03 `39-devsecops-foundations/03-dsf-threats-risks`: Threats, weaknesses and risks: what's the difference?, ~6 min (concept) | GEN | 2026-11-28 | validated (2026-11-29, my review): 4:48 concept lesson; threat vs weakness vs risk with the rain/broken window/water damage picture, then a small shop website; defensive only; quiz 5; awaiting QA gate | — | Web browser |
| CR-704 | DevSecOps Free | F04 `39-devsecops-foundations/04-dsf-identity-mfa`: Proving who you are: passwords, codes on your phone and MFA, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-705 | DevSecOps Free | F05 `39-devsecops-foundations/05-dsf-encryption-hashing`: Encryption, hashing and encoding: three different things, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-706 | DevSecOps Free | F06 `39-devsecops-foundations/06-dsf-https-certificates`: The padlock in your browser: HTTPS and certificates, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-707 | DevSecOps Free | F07 `39-devsecops-foundations/07-dsf-secrets-keys`: Passwords, secret keys and tokens: why they must never be shared, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-708 | DevSecOps Free | F08 `39-devsecops-foundations/08-dsf-least-privilege-zero-trust`: Only the keys you need: least privilege, layers and Zero Trust, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-709 | DevSecOps Free | F09 `39-devsecops-foundations/09-dsf-vulnerabilities-updates`: Security updates, CVEs and why 'update now' matters, ~5 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-710 | DevSecOps Free | F10 `39-devsecops-foundations/10-dsf-devsecops-lifecycle`: From idea to app: where DevSecOps adds safety at every step, ~6 min (concept) | GEN | 2026-11-28 | validated (2026-11-29, my review): 5:06 concept lesson; plan/build/test/release/run as an assembly line with a safety check at each station; no setup; quiz 5; awaiting QA gate | — | Web browser |
| CR-711 | DevSecOps Free | F11 `39-devsecops-foundations/11-dsf-ai-security-safe-use`: AI for security, and using AI safely, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-712 | DevSecOps Free | F12 `39-devsecops-foundations/12-dsf-checklist-next-steps`: Your everyday security checklist, final quiz and next steps, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Web browser |
| CR-713 | DevSecOps Shared | S00.1 `40-devsecops-shared/01-dso-meet-shopstack`: Meet ShopStack: the insecure app you will secure, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, VS Code, kind 0.33.0, Minikube 1.39.0, Ollama 0.40.1 |
| CR-714 | DevSecOps Shared | S00.2 `40-devsecops-shared/02-dso-lab-setup`: Set up your lab: Docker, VS Code, kind and your AI assistant, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, VS Code, kind 0.33.0, Minikube 1.39.0, Ollama 0.40.1 |
| CR-715 | DevSecOps Shared | S00.3 `40-devsecops-shared/03-dso-scoreboard`: The security debt scoreboard: every scanner, one number, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, VS Code, kind 0.33.0, Minikube 1.39.0, Ollama 0.40.1 |
| CR-716 | DevSecOps Shared | S00.4 `40-devsecops-shared/04-dso-working-safely`: Working safely: authorized labs, synthetic data and AI with sanitized input, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, VS Code, kind 0.33.0, Minikube 1.39.0, Ollama 0.40.1 |
| CR-717 | DevSecOps Shared | S01.1 `40-devsecops-shared/05-dso-devops-vs-devsecops`: DevOps and DevSecOps: what changes and why, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-718 | DevSecOps Shared | S01.2 `40-devsecops-shared/06-dso-secure-sdlc`: The secure SDLC: shift left and shift right, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-719 | DevSecOps Shared | S01.3 `40-devsecops-shared/07-dso-cia-defense-zero-trust`: CIA, defence in depth and Zero Trust in a real system, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-720 | DevSecOps Shared | S01.4 `40-devsecops-shared/08-dso-who-owns-what`: Who owns what: engineers, security and the business, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-721 | DevSecOps Shared | S01.5 `40-devsecops-shared/09-dso-ai-teammate`: AI as a security teammate: what it can and can't do, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-722 | DevSecOps Shared | S24.1 `40-devsecops-shared/10-dso-threat-modeling-intro`: Threat modeling: thinking like an attacker, defensively, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Threat Dragon, draw.io |
| CR-723 | DevSecOps Shared | S24.2 `40-devsecops-shared/11-dso-data-flow-diagram`: Draw ShopStack's data flows and trust boundaries, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Threat Dragon, draw.io |
| CR-724 | DevSecOps Shared | S24.3 `40-devsecops-shared/12-dso-stride-with-ai`: STRIDE on ShopStack, with AI drafting and humans deciding, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Threat Dragon, draw.io |
| CR-725 | DevSecOps Shared | S24.4 `40-devsecops-shared/13-dso-threats-to-backlog`: From threats to backlog: security requirements and abuse cases, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Threat Dragon, draw.io |
| CR-726 | DevSecOps Shared | S02.1 `40-devsecops-shared/14-dso-cve-cwe-cvss-epss`: CVE, CWE, CVSS, EPSS and KEV: prioritising what matters, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NVD, EPSS, CISA KEV |
| CR-727 | DevSecOps Shared | S02.2 `40-devsecops-shared/15-dso-scanner-map`: SAST, DAST, SCA, IaC and secret scanning: which finds what, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NVD, EPSS, CISA KEV |
| CR-728 | DevSecOps Shared | S02.3 `40-devsecops-shared/16-dso-sbom-vex`: SBOM and VEX: knowing what's inside and what really affects you, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NVD, EPSS, CISA KEV |
| CR-729 | DevSecOps Shared | S02.4 `40-devsecops-shared/17-dso-frameworks`: OWASP, CIS, NIST SSDF, SLSA and OpenSSF: which framework for what, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NVD, EPSS, CISA KEV |
| CR-730 | DevSecOps Shared | S02.5 `40-devsecops-shared/18-dso-gates-exceptions`: Security gates, exceptions and risk acceptance, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NVD, EPSS, CISA KEV |
| CR-731 | DevSecOps Shared | S25.1 `40-devsecops-shared/19-dso-owasp-top10-tour`: The OWASP Top 10, found in ShopStack, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-732 | DevSecOps Shared | S25.2 `40-devsecops-shared/20-dso-injection`: Injection and input validation: fix it with a test, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-733 | DevSecOps Shared | S25.3 `40-devsecops-shared/21-dso-access-control`: Broken access control and IDOR, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-734 | DevSecOps Shared | S25.4 `40-devsecops-shared/22-dso-auth-sessions`: Authentication, sessions and password storage, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-735 | DevSecOps Shared | S25.5 `40-devsecops-shared/23-dso-misconfiguration-headers`: Security misconfiguration and security headers, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-736 | DevSecOps Shared | S25.6 `40-devsecops-shared/24-dso-ai-secure-code-review`: AI-assisted secure code review, proved by tests, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10, ShopStack API |
| CR-737 | DevSecOps Shared | S03.1 `40-devsecops-shared/25-dso-repo-settings`: Repository security settings, rulesets and branch protection, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-738 | DevSecOps Shared | S03.2 `40-devsecops-shared/26-dso-codeowners`: CODEOWNERS and approvals for sensitive paths, ~6 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-739 | DevSecOps Shared | S03.3 `40-devsecops-shared/27-dso-gitleaks`: Find leaked secrets with Gitleaks, in history and before commit, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-740 | DevSecOps Shared | S03.4 `40-devsecops-shared/28-dso-leak-response`: A secret leaked: revoke, rotate, rewrite history, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-741 | DevSecOps Shared | S03.5 `40-devsecops-shared/29-dso-signed-commits`: Signed commits with gitsign and SSH signing, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-742 | DevSecOps Shared | S03.6 `40-devsecops-shared/30-dso-ai-pr-review`: AI-assisted pull request security review, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Gitleaks 8.30.1, gitsign 0.18.0, git filter-repo, GitHub |
| CR-743 | DevSecOps Shared | S04.1 `40-devsecops-shared/31-dso-sast-explained`: SAST explained, and SonarQube editions compared, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SonarQube Community Build 26.11, Semgrep CE 1.187.0, GitHub  |
| CR-744 | DevSecOps Shared | S04.2 `40-devsecops-shared/32-dso-sonarqube-local`: Run SonarQube locally and scan ShopStack, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SonarQube Community Build 26.11, Semgrep CE 1.187.0, GitHub  |
| CR-745 | DevSecOps Shared | S04.3 `40-devsecops-shared/33-dso-quality-gates-ci`: Quality gates in GitHub Actions, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SonarQube Community Build 26.11, Semgrep CE 1.187.0, GitHub  |
| CR-746 | DevSecOps Shared | S04.4 `40-devsecops-shared/34-dso-semgrep`: Semgrep rules, and how it compares with SonarQube, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SonarQube Community Build 26.11, Semgrep CE 1.187.0, GitHub  |
| CR-747 | DevSecOps Shared | S04.5 `40-devsecops-shared/35-dso-ai-explain-fix`: AI explains findings and proposes fixes; the rescan decides, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SonarQube Community Build 26.11, Semgrep CE 1.187.0, GitHub  |
| CR-748 | DevSecOps Shared | S05.1 `40-devsecops-shared/36-dso-dependency-risks`: Third-party risk, typosquatting and dependency confusion, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-749 | DevSecOps Shared | S05.2 `40-devsecops-shared/37-dso-trivy-grype-fs`: Scan dependencies with Trivy and Grype, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-750 | DevSecOps Shared | S05.3 `40-devsecops-shared/38-dso-dependency-check`: OWASP Dependency-Check for Java and .NET projects, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-751 | DevSecOps Shared | S05.4 `40-devsecops-shared/39-dso-updates-approvals`: Automated updates with approval workflows, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-752 | DevSecOps Shared | S05.5 `40-devsecops-shared/40-dso-zap-dast`: Defensive DAST with OWASP ZAP in an isolated lab, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-753 | DevSecOps Shared | S05.6 `40-devsecops-shared/41-dso-prioritise-centralise`: Centralise and prioritise findings with AI, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Trivy 0.76.2, Grype 0.122.1, OWASP Dependency-Check 13.0.0,  |
| CR-754 | DevSecOps Shared | S06.1 `40-devsecops-shared/42-dso-container-attack-surface`: The container attack surface, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-755 | DevSecOps Shared | S06.2 `40-devsecops-shared/43-dso-secure-dockerfile`: A secure Dockerfile: multi-stage, non-root, minimal, pinned by digest, ~14 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-756 | DevSecOps Shared | S06.3 `40-devsecops-shared/44-dso-hadolint`: Lint Dockerfiles with Hadolint, ~7 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-757 | DevSecOps Shared | S06.4 `40-devsecops-shared/45-dso-build-secrets`: Build-time secrets without leaking them into layers, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-758 | DevSecOps Shared | S06.5 `40-devsecops-shared/46-dso-runtime-hardening`: Runtime hardening: read-only, capabilities, limits and the Docker socket, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-759 | DevSecOps Shared | S06.6 `40-devsecops-shared/47-dso-trivy-image`: Scan images with Trivy and fix what matters, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-760 | DevSecOps Shared | S06.7 `40-devsecops-shared/48-dso-registry-ai-review`: Registry security and AI-assisted configuration review, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Hadolint 2.15.1, Trivy 0.76.2, BuildKit |
| CR-761 | DevSecOps Shared | S08.1 `40-devsecops-shared/49-dso-what-secrets-are`: Secrets and their lifecycle, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-762 | DevSecOps Shared | S08.2 `40-devsecops-shared/50-dso-env-base64`: Environment variables, files and why Base64 is not encryption, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-763 | DevSecOps Shared | S08.3 `40-devsecops-shared/51-dso-central-short-lived`: Central storage, short-lived credentials and rotation, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-764 | DevSecOps Shared | S08.4 `40-devsecops-shared/52-dso-redaction-auditing`: Log redaction and auditing, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ShopStack |
| CR-765 | DevSecOps Shared | S07.1 `40-devsecops-shared/53-dso-terraform-state`: Terraform state risks and an encrypted remote backend, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11, Trivy 0.76.2, Helm |
| CR-766 | DevSecOps Shared | S07.2 `40-devsecops-shared/54-dso-sensitive-values`: Sensitive variables and outputs, ~7 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11, Trivy 0.76.2, Helm |
| CR-767 | DevSecOps Shared | S07.3 `40-devsecops-shared/55-dso-checkov-trivy-config`: Scan IaC with Checkov and Trivy config, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11, Trivy 0.76.2, Helm |
| CR-768 | DevSecOps Shared | S07.4 `40-devsecops-shared/56-dso-helm-scanning`: Scan Helm charts and Kubernetes manifests, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11, Trivy 0.76.2, Helm |
| CR-769 | DevSecOps Shared | S07.5 `40-devsecops-shared/57-dso-iac-gates-ai`: Infrastructure gates and AI-assisted remediation, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11, Trivy 0.76.2, Helm |
| CR-770 | DevSecOps Shared | S09.1 `40-devsecops-shared/58-dso-architecture-licensing`: OpenBao and Vault: architecture and licensing, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-771 | DevSecOps Shared | S09.2 `40-devsecops-shared/59-dso-secure-install`: From dev server to a secure lab install, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-772 | DevSecOps Shared | S09.3 `40-devsecops-shared/60-dso-auth-policies`: Authentication methods and policies, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-773 | DevSecOps Shared | S09.4 `40-devsecops-shared/61-dso-kv-secrets`: KV secrets, versions and rollback, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-774 | DevSecOps Shared | S09.5 `40-devsecops-shared/62-dso-dynamic-db`: Dynamic database credentials for Postgres, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-775 | DevSecOps Shared | S09.6 `40-devsecops-shared/63-dso-audit-rotation-backup`: Audit logs, rotation, backup and recovery, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-776 | DevSecOps Shared | S09.7 `40-devsecops-shared/64-dso-production-architecture`: Production architecture: HA, auto-unseal and Kubernetes auth, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenBao 2.7.3, HashiCorp Vault (comparison) |
| CR-777 | DevSecOps Shared | S23.1 `40-devsecops-shared/65-dso-crypto-foundations`: Cryptography foundations: keys, hashes and signatures, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-778 | DevSecOps Shared | S23.2 `40-devsecops-shared/66-dso-pki-architecture`: PKI: root and intermediate CAs, chains, CSRs and SANs, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-779 | DevSecOps Shared | S23.3 `40-devsecops-shared/67-dso-tls-mtls`: TLS, HTTPS and mutual TLS, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-780 | DevSecOps Shared | S23.4 `40-devsecops-shared/68-dso-formats`: Certificate formats: PEM, DER, CRT, PKCS#12, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-781 | DevSecOps Shared | S23.5 `40-devsecops-shared/69-dso-openssl-inspect`: Inspect and validate certificates with OpenSSL, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-782 | DevSecOps Shared | S23.6 `40-devsecops-shared/70-dso-public-private-ca`: Public vs private CAs and self-signed certificates, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-783 | DevSecOps Shared | S23.7 `40-devsecops-shared/71-dso-acme-cert-manager`: Let's Encrypt, ACME and cert-manager, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-784 | DevSecOps Shared | S23.8 `40-devsecops-shared/72-dso-ingress-internal-tls`: Ingress TLS, internal TLS and OpenBao PKI, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-785 | DevSecOps Shared | S23.9 `40-devsecops-shared/73-dso-lifecycle-monitoring`: Inventory, renewal, revocation and expiry monitoring, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-786 | DevSecOps Shared | S23.10 `40-devsecops-shared/74-dso-ai-tls-troubleshooting`: AI-assisted TLS troubleshooting and n8n expiry alerts, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OpenSSL 3, cert-manager 1.21.3, OpenBao PKI, Let's Encrypt ( |
| CR-787 | DevSecOps Shared | S11.1 `40-devsecops-shared/75-dso-attack-surface`: The Kubernetes attack surface and the API server, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-788 | DevSecOps Shared | S11.2 `40-devsecops-shared/76-dso-rbac`: Authentication, authorization and RBAC, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-789 | DevSecOps Shared | S11.3 `40-devsecops-shared/77-dso-service-accounts`: ServiceAccounts and token hygiene, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-790 | DevSecOps Shared | S11.4 `40-devsecops-shared/78-dso-pod-security`: Pod Security Standards and Admission, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-791 | DevSecOps Shared | S11.5 `40-devsecops-shared/79-dso-security-context`: securityContext, non-root, seccomp and AppArmor/SELinux concepts, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-792 | DevSecOps Shared | S11.6 `40-devsecops-shared/80-dso-namespaces-limits`: Namespaces, quotas and resource limits, ~7 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-793 | DevSecOps Shared | S11.7 `40-devsecops-shared/81-dso-audit-upgrades`: Audit logging, node and control-plane security, upgrades, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | kind 0.33.0, kubectl, Pod Security Admission |
| CR-794 | DevSecOps Shared | S12.1 `40-devsecops-shared/82-dso-network-policies`: NetworkPolicies and default deny, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Cilium 1.20.5, Hubble, NetworkPolicy |
| CR-795 | DevSecOps Shared | S12.2 `40-devsecops-shared/83-dso-namespace-egress`: Namespace isolation and egress control, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Cilium 1.20.5, Hubble, NetworkPolicy |
| CR-796 | DevSecOps Shared | S12.3 `40-devsecops-shared/84-dso-cilium-hubble`: Cilium policies and Hubble visibility, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Cilium 1.20.5, Hubble, NetworkPolicy |
| CR-797 | DevSecOps Shared | S12.4 `40-devsecops-shared/85-dso-dns-ingress`: DNS and ingress security, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Cilium 1.20.5, Hubble, NetworkPolicy |
| CR-798 | DevSecOps Shared | S12.5 `40-devsecops-shared/86-dso-mtls-mesh`: mTLS and service mesh concepts, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Cilium 1.20.5, Hubble, NetworkPolicy |
| CR-799 | DevSecOps Shared | S10.1 `40-devsecops-shared/87-dso-k8s-secrets-reality`: Kubernetes Secrets: Base64, etcd encryption and RBAC, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-800 | DevSecOps Shared | S10.2 `40-devsecops-shared/88-dso-options-compared`: Native, CSI driver, SOPS, Sealed Secrets and ESO compared, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-801 | DevSecOps Shared | S10.3 `40-devsecops-shared/89-dso-eso-architecture`: ESO architecture: SecretStore and ClusterSecretStore, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-802 | DevSecOps Shared | S10.4 `40-devsecops-shared/90-dso-externalsecret-openbao`: ExternalSecret with OpenBao: sync, refresh and rotation, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-803 | DevSecOps Shared | S10.5 `40-devsecops-shared/91-dso-isolation-rbac`: Namespace isolation and RBAC for ESO, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-804 | DevSecOps Shared | S10.6 `40-devsecops-shared/92-dso-eso-troubleshooting`: Troubleshooting ESO, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | External Secrets Operator 2.15.0, OpenBao 2.7.3, SOPS 3.13.3 |
| CR-805 | DevSecOps Shared | S13.1 `40-devsecops-shared/93-dso-admission-control`: Admission control and the policy lifecycle, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-806 | DevSecOps Shared | S13.2 `40-devsecops-shared/94-dso-kyverno-first`: Kyverno: install and your first validate policy, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-807 | DevSecOps Shared | S13.3 `40-devsecops-shared/95-dso-kyverno-practical`: Kyverno: approved registries, non-root, resources, mutate and generate, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-808 | DevSecOps Shared | S13.4 `40-devsecops-shared/96-dso-kyverno-verify-reports`: Kyverno: image signature verification and policy reports, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-809 | DevSecOps Shared | S13.5 `40-devsecops-shared/97-dso-gatekeeper-templates`: Gatekeeper: ConstraintTemplates and Rego basics, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-810 | DevSecOps Shared | S13.6 `40-devsecops-shared/98-dso-gatekeeper-constraints`: Gatekeeper: constraints, audit and enforcement, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-811 | DevSecOps Shared | S13.7 `40-devsecops-shared/99-dso-exceptions-testing`: Policy exceptions and testing policies, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-812 | DevSecOps Shared | S13.8 `40-devsecops-shared/100-dso-ai-policies`: AI-drafted policies, reviewed and tested, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kyverno 1.20.0, OPA Gatekeeper 3.23.1, kyverno CLI, gator |
| CR-813 | DevSecOps Shared | S14.1 `40-devsecops-shared/101-dso-posture-vs-benchmarks`: Posture, benchmarks and vulnerability scanning compared, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kubescape 4.0.21, kube-bench 0.16.0, Trivy Operator 0.36.1 |
| CR-814 | DevSecOps Shared | S14.2 `40-devsecops-shared/102-dso-kubescape`: Kubescape posture assessment, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kubescape 4.0.21, kube-bench 0.16.0, Trivy Operator 0.36.1 |
| CR-815 | DevSecOps Shared | S14.3 `40-devsecops-shared/103-dso-kube-bench`: kube-bench and the CIS Kubernetes Benchmark, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kubescape 4.0.21, kube-bench 0.16.0, Trivy Operator 0.36.1 |
| CR-816 | DevSecOps Shared | S14.4 `40-devsecops-shared/104-dso-trivy-operator`: Trivy Operator: continuous vulnerability and config reports, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kubescape 4.0.21, kube-bench 0.16.0, Trivy Operator 0.36.1 |
| CR-817 | DevSecOps Shared | S14.5 `40-devsecops-shared/105-dso-prioritise-ai`: Prioritise remediation with AI summaries, verified, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Kubescape 4.0.21, kube-bench 0.16.0, Trivy Operator 0.36.1 |
| CR-818 | DevSecOps Shared | S15.1 `40-devsecops-shared/106-dso-supply-chain-attacks`: How software supply chain attacks work, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-819 | DevSecOps Shared | S15.2 `40-devsecops-shared/107-dso-sbom-syft`: Generate SBOMs with Syft: CycloneDX and SPDX, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-820 | DevSecOps Shared | S15.3 `40-devsecops-shared/108-dso-scan-sbom-vex`: Scan SBOMs and apply VEX, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-821 | DevSecOps Shared | S15.4 `40-devsecops-shared/109-dso-cosign-keyless`: Sign images with Cosign and Sigstore (keyless), ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-822 | DevSecOps Shared | S15.5 `40-devsecops-shared/110-dso-provenance-slsa`: Provenance attestations and SLSA levels, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-823 | DevSecOps Shared | S15.6 `40-devsecops-shared/111-dso-scorecard`: OpenSSF Scorecard for your dependencies and repo, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-824 | DevSecOps Shared | S15.7 `40-devsecops-shared/112-dso-verify-before-deploy`: Verify before deploy, and the AI supply-chain report, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Syft 1.57.2, Grype 0.122.1, Trivy 0.76.2, Cosign 3.1.6, Open |
| CR-825 | DevSecOps Shared | S16.1 `40-devsecops-shared/113-dso-pipeline-threats`: The pipeline as a target: threats and runner security, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-826 | DevSecOps Shared | S16.2 `40-devsecops-shared/114-dso-actions-least-privilege`: GitHub Actions: permissions, pinned actions and OIDC, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-827 | DevSecOps Shared | S16.3 `40-devsecops-shared/115-dso-security-stages`: The security stages: secrets, SAST, IaC and image scanning, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-828 | DevSecOps Shared | S16.4 `40-devsecops-shared/116-dso-sbom-signing-pipeline`: SBOM and signing in the pipeline, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-829 | DevSecOps Shared | S16.5 `40-devsecops-shared/117-dso-gates-approvals`: Gates, exceptions and environment approvals, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-830 | DevSecOps Shared | S16.6 `40-devsecops-shared/118-dso-jenkins`: Jenkins security considerations, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-831 | DevSecOps Shared | S16.7 `40-devsecops-shared/119-dso-ai-review-job`: An AI security review job, with a human in charge, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Jenkins (considerations), Gitleaks 8.30.1, S |
| CR-832 | DevSecOps Shared | S17.1 `40-devsecops-shared/120-dso-argocd-security`: Argo CD security: projects, RBAC, repo credentials and cluster limits, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Argo CD 3.6.3, SOPS 3.13.3, Sealed Secrets 0.41.2, External  |
| CR-833 | DevSecOps Shared | S17.2 `40-devsecops-shared/121-dso-gitops-secrets`: Secrets in GitOps: SOPS, Sealed Secrets and ESO, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Argo CD 3.6.3, SOPS 3.13.3, Sealed Secrets 0.41.2, External  |
| CR-834 | DevSecOps Shared | S17.3 `40-devsecops-shared/122-dso-deploy-policies`: Policy and signature checks at deploy time, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Argo CD 3.6.3, SOPS 3.13.3, Sealed Secrets 0.41.2, External  |
| CR-835 | DevSecOps Shared | S17.4 `40-devsecops-shared/123-dso-multi-env`: Multi-environment promotion with approvals, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Argo CD 3.6.3, SOPS 3.13.3, Sealed Secrets 0.41.2, External  |
| CR-836 | DevSecOps Shared | S17.5 `40-devsecops-shared/124-dso-audit-drift`: Auditing and drift, ~7 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Argo CD 3.6.3, SOPS 3.13.3, Sealed Secrets 0.41.2, External  |
| CR-837 | DevSecOps Shared | S18.1 `40-devsecops-shared/125-dso-runtime-threats`: Runtime threats and detection, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-838 | DevSecOps Shared | S18.2 `40-devsecops-shared/126-dso-falco`: Falco rules and alerts, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-839 | DevSecOps Shared | S18.3 `40-devsecops-shared/127-dso-tetragon`: Tetragon observability and enforcement, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-840 | DevSecOps Shared | S18.4 `40-devsecops-shared/128-dso-k8s-audit-events`: Kubernetes audit events, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-841 | DevSecOps Shared | S18.5 `40-devsecops-shared/129-dso-dashboards-logs`: Security dashboards, alerts and central logs, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-842 | DevSecOps Shared | S18.6 `40-devsecops-shared/130-dso-ai-incident-summary`: AI incident summaries with human-approved response, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Falco 0.45.2, Tetragon 1.8.0, Prometheus, Grafana, Loki |
| CR-843 | DevSecOps Shared | S26.1 `40-devsecops-shared/131-dso-ir-lifecycle`: Incident response: lifecycle and roles, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Runbooks, Mattermost, n8n 2.49.8 |
| CR-844 | DevSecOps Shared | S26.2 `40-devsecops-shared/132-dso-runbook-leaked-credential`: Runbook: leaked cloud credential, end to end, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Runbooks, Mattermost, n8n 2.49.8 |
| CR-845 | DevSecOps Shared | S26.3 `40-devsecops-shared/133-dso-runbook-compromised-container`: Runbook: suspicious container, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Runbooks, Mattermost, n8n 2.49.8 |
| CR-846 | DevSecOps Shared | S26.4 `40-devsecops-shared/134-dso-tabletop-ai`: A tabletop exercise with AI as facilitator, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Runbooks, Mattermost, n8n 2.49.8 |
| CR-847 | DevSecOps Shared | S26.5 `40-devsecops-shared/135-dso-postmortem`: Blameless postmortem and turning lessons into controls, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Runbooks, Mattermost, n8n 2.49.8 |
| CR-848 | DevSecOps Shared | S21.1 `40-devsecops-shared/136-dso-defectdojo-setup`: DefectDojo: products, engagements and tests, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-849 | DevSecOps Shared | S21.2 `40-devsecops-shared/137-dso-import-dedupe`: Import scanner reports and deduplicate, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-850 | DevSecOps Shared | S21.3 `40-devsecops-shared/138-dso-severity-sla-exceptions`: Severity, SLAs, exceptions and risk acceptance, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-851 | DevSecOps Shared | S21.4 `40-devsecops-shared/139-dso-dashboards-reporting`: Dashboards and executive reporting, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-852 | DevSecOps Shared | S21.5 `40-devsecops-shared/140-dso-compliance-evidence`: Compliance evidence: mapping controls to NIST SSDF and CIS, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-853 | DevSecOps Shared | S21.6 `40-devsecops-shared/141-dso-tooling-cost`: The cost of security tooling: open source, commercial and cloud, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-854 | DevSecOps Shared | S21.7 `40-devsecops-shared/142-dso-ai-analysis`: AI-assisted analysis and reporting, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | DefectDojo 3.5.300, Trivy 0.76.2, Semgrep, Checkov 3.4.11 |
| CR-855 | DevSecOps Shared | S19.1 `40-devsecops-shared/143-dso-ai-tools-data`: Choosing AI tools for security work: cloud or local, and your data, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ChatGPT / Claude (BYO key), Ollama 0.40.19, Claude Code |
| CR-856 | DevSecOps Shared | S19.2 `40-devsecops-shared/144-dso-security-prompts`: Prompt patterns for security reviews, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ChatGPT / Claude (BYO key), Ollama 0.40.19, Claude Code |
| CR-857 | DevSecOps Shared | S19.3 `40-devsecops-shared/145-dso-ai-reviews-validated`: AI reviews of code, Dockerfiles, Terraform and Kubernetes, validated by scanners, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ChatGPT / Claude (BYO key), Ollama 0.40.19, Claude Code |
| CR-858 | DevSecOps Shared | S19.4 `40-devsecops-shared/146-dso-read-only-agent`: A read-only security agent with scoped tools, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ChatGPT / Claude (BYO key), Ollama 0.40.19, Claude Code |
| CR-859 | DevSecOps Shared | S19.6 `40-devsecops-shared/147-dso-coding-agents-safely`: AI coding agents safely: permissions, rules files and deny lists, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ChatGPT / Claude (BYO key), Ollama 0.40.19, Claude Code |
| CR-860 | DevSecOps Shared | S20.2 `40-devsecops-shared/148-dso-findings-to-chat`: Scanner findings to Mattermost with an AI summary, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | n8n 2.49.8, Mattermost, Slack |
| CR-861 | DevSecOps Shared | S20.3 `40-devsecops-shared/149-dso-gate-pipeline-alerts`: Quality gate and pipeline failure alerts, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | n8n 2.49.8, Mattermost, Slack |
| CR-862 | DevSecOps Shared | S20.4 `40-devsecops-shared/150-dso-reports-tickets`: Scheduled security reports and tickets, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | n8n 2.49.8, Mattermost, Slack |
| CR-863 | DevSecOps Shared | S22.2 `40-devsecops-shared/151-dso-owasp-llm`: The OWASP Top 10 for LLM applications, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-864 | DevSecOps Shared | S22.3 `40-devsecops-shared/152-dso-prompt-injection-defence`: Prompt injection: defensive controls, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-865 | DevSecOps Shared | S22.4 `40-devsecops-shared/153-dso-sensitive-data`: Protecting sensitive data in prompts, logs and RAG, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-866 | DevSecOps Shared | S22.5 `40-devsecops-shared/154-dso-agent-identity`: Agent identities, permissions and human approval, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-867 | DevSecOps Shared | S22.7 `40-devsecops-shared/155-dso-secure-mcp-rag`: Securing MCP servers and RAG access control, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-868 | DevSecOps Shared | S22.8 `40-devsecops-shared/156-dso-gateway-supply-governance`: LLM gateways, keys, monitoring, model supply chain and governance, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | OWASP Top 10 for LLM Applications, LLM gateway, MCP |
| CR-869 | DevSecOps AWS | A00.1 `41-devsecops-aws/00-intro-devsecops-aws`: Course introduction: AI-Powered DevSecOps on AWS, ~10 min (intro) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS, Terraform 1.17 |
| CR-870 | DevSecOps AWS | A00.2 `41-devsecops-aws/01-dsa-training-account`: Your AWS training account, safely: budgets, MFA and cleanup, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS, Terraform 1.17 |
| CR-871 | DevSecOps AWS | A01.1 `41-devsecops-aws/02-dsa-shared-responsibility`: Shared responsibility on AWS, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-872 | DevSecOps AWS | A01.2 `41-devsecops-aws/03-dsa-iam-least-privilege`: IAM least privilege and IAM Access Analyzer, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-873 | DevSecOps AWS | A01.3 `41-devsecops-aws/04-dsa-kms`: KMS keys and encryption, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-874 | DevSecOps AWS | A01.4 `41-devsecops-aws/05-dsa-vpc-security`: VPC security: security groups, NACLs and endpoints, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-875 | DevSecOps AWS | A01.5 `41-devsecops-aws/06-dsa-cloudtrail-config`: CloudTrail and AWS Config, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-876 | DevSecOps AWS | A01.6 `41-devsecops-aws/07-dsa-identity-center`: IAM Identity Center and MFA for people, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-877 | DevSecOps AWS | A02.1 `41-devsecops-aws/08-dsa-encrypted-state`: Encrypted remote state with locking (S3 + KMS), ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-878 | DevSecOps AWS | A02.2 `41-devsecops-aws/09-dsa-ci-federation`: GitHub Actions OIDC role for Terraform, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-879 | DevSecOps AWS | A02.3 `41-devsecops-aws/10-dsa-secure-network-module`: A secure network module, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-880 | DevSecOps AWS | A02.4 `41-devsecops-aws/11-dsa-checkov-custom`: Custom Checkov policies for AWS, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-881 | DevSecOps AWS | A03.1 `41-devsecops-aws/12-dsa-sm-vs-ps`: Secrets Manager vs Parameter Store, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Secrets Manager |
| CR-882 | DevSecOps AWS | A03.2 `41-devsecops-aws/13-dsa-kms-resource-policies`: KMS and resource policies for secrets, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Secrets Manager |
| CR-883 | DevSecOps AWS | A03.3 `41-devsecops-aws/14-dsa-rotation-audit`: Rotation and auditing, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Secrets Manager |
| CR-884 | DevSecOps AWS | A03.4 `41-devsecops-aws/15-dsa-move-shopstack`: Move ShopStack's secrets into Secrets Manager, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Secrets Manager |
| CR-885 | DevSecOps AWS | A11.1 `41-devsecops-aws/16-dsa-acm-dns`: ACM public certificates with Route 53 DNS validation, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ACM, AWS Private CA, Route 53 |
| CR-886 | DevSecOps AWS | A11.2 `41-devsecops-aws/17-dsa-alb-cloudfront`: TLS on ALB and HTTPS on CloudFront, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ACM, AWS Private CA, Route 53 |
| CR-887 | DevSecOps AWS | A11.3 `41-devsecops-aws/18-dsa-private-ca`: AWS Private CA vs cert-manager with OpenBao, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ACM, AWS Private CA, Route 53 |
| CR-888 | DevSecOps AWS | A11.4 `41-devsecops-aws/19-dsa-eks-ingress-tls`: EKS ingress TLS with ACM, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ACM, AWS Private CA, Route 53 |
| CR-889 | DevSecOps AWS | A11.5 `41-devsecops-aws/20-dsa-inventory-expiry`: Certificate inventory and expiry monitoring, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | ACM, AWS Private CA, Route 53 |
| CR-890 | DevSecOps AWS | A04.1 `41-devsecops-aws/21-dsa-access-entries`: EKS access entries and cluster access, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, External Secrets Operator 2.15.0 |
| CR-891 | DevSecOps AWS | A04.2 `41-devsecops-aws/22-dsa-pod-identity-irsa`: EKS Pod Identity vs IRSA, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, External Secrets Operator 2.15.0 |
| CR-892 | DevSecOps AWS | A04.3 `41-devsecops-aws/23-dsa-eso-secrets-manager`: ESO with Secrets Manager, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, External Secrets Operator 2.15.0 |
| CR-893 | DevSecOps AWS | A04.4 `41-devsecops-aws/24-dsa-csi-alternative`: The Secrets Store CSI Driver alternative, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, External Secrets Operator 2.15.0 |
| CR-894 | DevSecOps AWS | A05.1 `41-devsecops-aws/25-dsa-secure-cluster-terraform`: A secure EKS cluster with Terraform, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, ECR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-895 | DevSecOps AWS | A05.2 `41-devsecops-aws/26-dsa-registry-scanning`: ECR scanning, immutability and lifecycle, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, ECR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-896 | DevSecOps AWS | A05.3 `41-devsecops-aws/27-dsa-sign-verify`: Image signing and verification on EKS, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, ECR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-897 | DevSecOps AWS | A05.4 `41-devsecops-aws/28-dsa-network-isolation`: EKS network isolation, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, ECR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-898 | DevSecOps AWS | A05.5 `41-devsecops-aws/29-dsa-workload-baseline`: Workload security baseline from the shared modules, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, ECR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-899 | DevSecOps AWS | A06.1 `41-devsecops-aws/30-dsa-guardduty`: GuardDuty, including EKS protection, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GuardDuty, Security Hub CSPM, Amazon Inspector, CloudWatch |
| CR-900 | DevSecOps AWS | A06.2 `41-devsecops-aws/31-dsa-security-hub`: Security Hub CSPM and standards, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GuardDuty, Security Hub CSPM, Amazon Inspector, CloudWatch |
| CR-901 | DevSecOps AWS | A06.3 `41-devsecops-aws/32-dsa-inspector`: Amazon Inspector for images and workloads, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GuardDuty, Security Hub CSPM, Amazon Inspector, CloudWatch |
| CR-902 | DevSecOps AWS | A06.4 `41-devsecops-aws/33-dsa-cloudwatch-security`: CloudWatch alarms and logs for security, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GuardDuty, Security Hub CSPM, Amazon Inspector, CloudWatch |
| CR-903 | DevSecOps AWS | A06.5 `41-devsecops-aws/34-dsa-what-to-enable`: What to enable, when, and what it costs, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GuardDuty, Security Hub CSPM, Amazon Inspector, CloudWatch |
| CR-904 | DevSecOps AWS | A07.1 `41-devsecops-aws/35-dsa-ci-federation-registry`: GitHub Actions to ECR with short-lived credentials and signing, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ECR, Argo CD 3.6.3, EKS |
| CR-905 | DevSecOps AWS | A07.2 `41-devsecops-aws/36-dsa-argocd-cloud`: Argo CD on EKS with SSO and RBAC, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ECR, Argo CD 3.6.3, EKS |
| CR-906 | DevSecOps AWS | A07.3 `41-devsecops-aws/37-dsa-promotion-gates`: Promotion with approval gates, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ECR, Argo CD 3.6.3, EKS |
| CR-907 | DevSecOps AWS | A07.4 `41-devsecops-aws/38-dsa-pipeline-check`: End-to-end secure delivery check, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ECR, Argo CD 3.6.3, EKS |
| CR-908 | DevSecOps AWS | A08.2 `41-devsecops-aws/39-dsa-scoped-identity`: A scoped, read-only identity for AI analysis, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock |
| CR-909 | DevSecOps AWS | A08.3 `41-devsecops-aws/40-dsa-analyse-reports`: Analyse sanitized scanner reports, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock |
| CR-910 | DevSecOps AWS | A08.4 `41-devsecops-aws/41-dsa-validate-cost`: Validate recommendations and control cost, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock |
| CR-911 | DevSecOps AWS | A12.1 `41-devsecops-aws/42-dsa-backup-immutability`: Backups you can trust: immutability and isolation, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS Backup, S3 Object Lock |
| CR-912 | DevSecOps AWS | A12.2 `41-devsecops-aws/43-dsa-restore-test`: Restore testing, RPO and RTO, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS Backup, S3 Object Lock |
| CR-913 | DevSecOps AWS | A12.3 `41-devsecops-aws/44-dsa-ransomware-checklist`: Ransomware resilience checklist, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS Backup, S3 Object Lock |
| CR-914 | DevSecOps AWS | A09.1 `41-devsecops-aws/45-dsa-capstone-plan`: Capstone: architecture and plan, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-915 | DevSecOps AWS | A09.2 `41-devsecops-aws/46-dsa-capstone-pipeline`: Capstone: the secure pipeline end to end, ~15 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-916 | DevSecOps AWS | A09.3 `41-devsecops-aws/47-dsa-capstone-deploy`: Capstone: deploy to EKS with ESO, policies and TLS, ~15 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-917 | DevSecOps AWS | A09.4 `41-devsecops-aws/48-dsa-capstone-runtime-findings`: Capstone: runtime monitoring, DefectDojo and the AI report, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-918 | DevSecOps AWS | A09.5 `41-devsecops-aws/49-dsa-capstone-scoreboard`: Capstone: drive the security debt scoreboard to zero, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-919 | DevSecOps AWS | A09.6 `41-devsecops-aws/50-dsa-capstone-cleanup`: Capstone: presentation and full cleanup, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-920 | DevSecOps AWS | A10.1 `41-devsecops-aws/51-dsa-final-assessment`: Final assessment, ~5 min (assess) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-921 | DevSecOps AWS | A10.2 `41-devsecops-aws/52-dsa-config-challenge`: Defensive configuration challenge, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-922 | DevSecOps AWS | A10.3 `41-devsecops-aws/53-dsa-interview-prep`: DevSecOps interview preparation, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-923 | DevSecOps AWS | A10.4 `41-devsecops-aws/54-dsa-checklist-next`: Your DevSecOps checklist and next courses, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-924 | DevSecOps Azure | Z00.1 `42-devsecops-azure/00-intro-devsecops-azure`: Course introduction: AI-Powered DevSecOps on Azure, ~10 min (intro) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure, Terraform 1.17 |
| CR-925 | DevSecOps Azure | Z00.2 `42-devsecops-azure/01-dsz-training-account`: Your Azure training account, safely: budgets, MFA and cleanup, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure, Terraform 1.17 |
| CR-926 | DevSecOps Azure | Z01.1 `42-devsecops-azure/02-dsz-shared-responsibility`: Shared responsibility on Azure, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-927 | DevSecOps Azure | Z01.2 `42-devsecops-azure/03-dsz-entra-rbac`: Entra ID and Azure RBAC least privilege, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-928 | DevSecOps Azure | Z01.3 `42-devsecops-azure/04-dsz-managed-identities`: Managed identities instead of secrets, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-929 | DevSecOps Azure | Z01.4 `42-devsecops-azure/05-dsz-network-security`: Network security: NSGs, private endpoints and firewalls, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-930 | DevSecOps Azure | Z01.5 `42-devsecops-azure/06-dsz-activity-logs-policy`: Activity logs and Azure Policy, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-931 | DevSecOps Azure | Z01.6 `42-devsecops-azure/07-dsz-pim-mfa`: Conditional Access, MFA and privileged access for people, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-932 | DevSecOps Azure | Z02.1 `42-devsecops-azure/08-dsz-encrypted-state`: Encrypted remote state with locking (Storage + Entra auth), ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-933 | DevSecOps Azure | Z02.2 `42-devsecops-azure/09-dsz-ci-federation`: GitHub Actions federated credentials for Terraform, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-934 | DevSecOps Azure | Z02.3 `42-devsecops-azure/10-dsz-secure-network-module`: A secure network module, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-935 | DevSecOps Azure | Z02.4 `42-devsecops-azure/11-dsz-checkov-custom`: Custom Checkov policies for Azure, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Terraform 1.17, Checkov 3.4.11 |
| CR-936 | DevSecOps Azure | Z03.1 `42-devsecops-azure/12-dsz-key-vault-basics`: Key Vault: secrets, keys and certificates, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault |
| CR-937 | DevSecOps Azure | Z03.2 `42-devsecops-azure/13-dsz-access-rbac`: Key Vault access with RBAC and managed identities, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault |
| CR-938 | DevSecOps Azure | Z03.3 `42-devsecops-azure/14-dsz-rotation-audit`: Rotation and auditing, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault |
| CR-939 | DevSecOps Azure | Z03.4 `42-devsecops-azure/15-dsz-move-shopstack`: Move ShopStack's secrets into Key Vault, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault |
| CR-940 | DevSecOps Azure | Z11.1 `42-devsecops-azure/16-dsz-kv-certificates`: Key Vault certificates and issuers, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault Certificates, Application Gateway, Front Door, Azu |
| CR-941 | DevSecOps Azure | Z11.2 `42-devsecops-azure/17-dsz-appgw-frontdoor`: TLS on Application Gateway and HTTPS on Front Door, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault Certificates, Application Gateway, Front Door, Azu |
| CR-942 | DevSecOps Azure | Z11.3 `42-devsecops-azure/18-dsz-dns-validation`: Azure DNS validation and custom domains, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault Certificates, Application Gateway, Front Door, Azu |
| CR-943 | DevSecOps Azure | Z11.4 `42-devsecops-azure/19-dsz-aks-ingress-tls`: AKS ingress TLS with Key Vault, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault Certificates, Application Gateway, Front Door, Azu |
| CR-944 | DevSecOps Azure | Z11.5 `42-devsecops-azure/20-dsz-inventory-expiry`: Certificate inventory and expiry monitoring, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Key Vault Certificates, Application Gateway, Front Door, Azu |
| CR-945 | DevSecOps Azure | Z04.1 `42-devsecops-azure/21-dsz-cluster-access`: AKS cluster access with Entra ID and Kubernetes RBAC, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, External Secrets Operator 2.15.0 |
| CR-946 | DevSecOps Azure | Z04.2 `42-devsecops-azure/22-dsz-workload-identity`: Azure Workload Identity, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, External Secrets Operator 2.15.0 |
| CR-947 | DevSecOps Azure | Z04.3 `42-devsecops-azure/23-dsz-eso-key-vault`: ESO with Key Vault, the CSI driver, and ASO, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, External Secrets Operator 2.15.0 |
| CR-948 | DevSecOps Azure | Z04.4 `42-devsecops-azure/24-dsz-identity-troubleshooting`: Troubleshooting workload identity, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, External Secrets Operator 2.15.0 |
| CR-949 | DevSecOps Azure | Z05.1 `42-devsecops-azure/25-dsz-secure-cluster-terraform`: A secure AKS cluster with Terraform, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, ACR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-950 | DevSecOps Azure | Z05.2 `42-devsecops-azure/26-dsz-registry-scanning`: ACR scanning, immutability and lifecycle, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, ACR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-951 | DevSecOps Azure | Z05.3 `42-devsecops-azure/27-dsz-sign-verify`: Image signing and verification on AKS, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, ACR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-952 | DevSecOps Azure | Z05.4 `42-devsecops-azure/28-dsz-network-isolation`: AKS network isolation, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, ACR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-953 | DevSecOps Azure | Z05.5 `42-devsecops-azure/29-dsz-workload-baseline`: Workload security baseline from the shared modules, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, ACR, Cosign 3.1.6, Kyverno 1.20.0, Terraform 1.17 |
| CR-954 | DevSecOps Azure | Z06.1 `42-devsecops-azure/30-dsz-defender`: Defender for Cloud and Defender for Containers, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Defender for Cloud, Azure Monitor, Log Analytics, Microsoft  |
| CR-955 | DevSecOps Azure | Z06.2 `42-devsecops-azure/31-dsz-monitor-log-analytics`: Azure Monitor and Log Analytics for security, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Defender for Cloud, Azure Monitor, Log Analytics, Microsoft  |
| CR-956 | DevSecOps Azure | Z06.3 `42-devsecops-azure/32-dsz-sentinel`: Microsoft Sentinel basics, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Defender for Cloud, Azure Monitor, Log Analytics, Microsoft  |
| CR-957 | DevSecOps Azure | Z06.4 `42-devsecops-azure/33-dsz-alerts`: Security alerts and action groups, ~7 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Defender for Cloud, Azure Monitor, Log Analytics, Microsoft  |
| CR-958 | DevSecOps Azure | Z06.5 `42-devsecops-azure/34-dsz-what-to-enable`: What to enable, when, and what it costs, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Defender for Cloud, Azure Monitor, Log Analytics, Microsoft  |
| CR-959 | DevSecOps Azure | Z07.1 `42-devsecops-azure/35-dsz-ci-federation-registry`: GitHub Actions to ACR with short-lived credentials and signing, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ACR, Argo CD 3.6.3, AKS |
| CR-960 | DevSecOps Azure | Z07.2 `42-devsecops-azure/36-dsz-argocd-cloud`: Argo CD on AKS with SSO and RBAC, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ACR, Argo CD 3.6.3, AKS |
| CR-961 | DevSecOps Azure | Z07.3 `42-devsecops-azure/37-dsz-promotion-gates`: Promotion with approval gates, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ACR, Argo CD 3.6.3, AKS |
| CR-962 | DevSecOps Azure | Z07.4 `42-devsecops-azure/38-dsz-pipeline-check`: End-to-end secure delivery check, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, ACR, Argo CD 3.6.3, AKS |
| CR-963 | DevSecOps Azure | Z08.2 `42-devsecops-azure/39-dsz-scoped-identity`: A scoped, read-only identity for AI analysis, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry |
| CR-964 | DevSecOps Azure | Z08.3 `42-devsecops-azure/40-dsz-analyse-reports`: Analyse sanitized scanner reports, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry |
| CR-965 | DevSecOps Azure | Z08.4 `42-devsecops-azure/41-dsz-validate-cost`: Validate recommendations and control cost, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry |
| CR-966 | DevSecOps Azure | Z12.1 `42-devsecops-azure/42-dsz-backup-immutability`: Backups you can trust: immutability and isolation, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Backup, Immutable vaults |
| CR-967 | DevSecOps Azure | Z12.2 `42-devsecops-azure/43-dsz-restore-test`: Restore testing, RPO and RTO, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Backup, Immutable vaults |
| CR-968 | DevSecOps Azure | Z12.3 `42-devsecops-azure/44-dsz-ransomware-checklist`: Ransomware resilience checklist, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Backup, Immutable vaults |
| CR-969 | DevSecOps Azure | Z09.1 `42-devsecops-azure/45-dsz-capstone-plan`: Capstone: architecture and plan, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-970 | DevSecOps Azure | Z09.2 `42-devsecops-azure/46-dsz-capstone-pipeline`: Capstone: the secure pipeline end to end, ~15 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-971 | DevSecOps Azure | Z09.3 `42-devsecops-azure/47-dsz-capstone-deploy`: Capstone: deploy to AKS with ESO, policies and TLS, ~15 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-972 | DevSecOps Azure | Z09.4 `42-devsecops-azure/48-dsz-capstone-runtime-findings`: Capstone: runtime monitoring, DefectDojo and the AI report, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-973 | DevSecOps Azure | Z09.5 `42-devsecops-azure/49-dsz-capstone-scoreboard`: Capstone: drive the security debt scoreboard to zero, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-974 | DevSecOps Azure | Z09.6 `42-devsecops-azure/50-dsz-capstone-cleanup`: Capstone: presentation and full cleanup, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-975 | DevSecOps Azure | Z10.1 `42-devsecops-azure/51-dsz-final-assessment`: Final assessment, ~5 min (assess) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-976 | DevSecOps Azure | Z10.2 `42-devsecops-azure/52-dsz-config-challenge`: Defensive configuration challenge, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-977 | DevSecOps Azure | Z10.3 `42-devsecops-azure/53-dsz-interview-prep`: DevSecOps interview preparation, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-978 | DevSecOps Azure | Z10.4 `42-devsecops-azure/54-dsz-checklist-next`: Your DevSecOps checklist and next courses, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-979 | DevSecOps Free | Printables: plain-words glossary, HTTPS/certificate card, everyday security checklist | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-980 | DevSecOps Shared | Cheat sheets (24 branded PDFs, brief §8): terminology, Docker hardening, Kubernetes security/RBAC/NetworkPolicy, Terraform security, SonarQube, Trivy, Checkov, secrets comparison, ESO, OpenBao/Vault, Kyverno, OPA Gatekeeper, Trivy Operator, PKI and chains, TLS/mTLS, OpenSSL inspection, certificate formats, cert-manager, renewal troubleshooting, supply chain, CI/CD, AI security, threat modeling (STRIDE), incident response runbooks | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-981 | DevSecOps AWS | Cheat sheet: AWS identity and EKS security; architecture diagrams | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-982 | DevSecOps Azure | Cheat sheet: Azure identity and AKS security; architecture diagrams | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-983 | DevSecOps Shared | ShopStack lab repository and per-module ZIPs, the scoreboard script, VM alternative README | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-984 | DevSecOps Free | quiz.json per lesson + final quiz | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-985 | DevSecOps Shared | quiz.json per lesson + module assessments (15–30) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-986 | DevSecOps AWS | Module + final assessments (40–60) + defensive configuration challenge | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-987 | DevSecOps Azure | Module + final assessments (40–60) + defensive configuration challenge | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |

## AI operations masterclasses: LLMOps, AgentOps and AIOps on AWS / on Azure (owner 2026-11-28, planning only): CR-1000 … CR-1097

Plan: `courses/aiops/AIOPS_MASTERCLASS_PLAN.md`; folders: `courses/aiops/AIOPS_LESSON_FOLDERS.md`; AGENTS rule 43. **Status: planning, NOT to be recorded until the owner approves.** LLMOps-strand lessons keep CR-062…074; DevSecOps-shared lessons keep their DevSecOps requests.

| ID | Course | Item | Owner | Date | Status | Delivered | Notes |
|---|---|---|---|---|---|---|---|
| CR-1000 | AI operations Shared | S00.1 `43-aiops-shared/01-aio-meet-assistops`: Meet AssistOps: the AI system you will run in production, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Ollama 0.40.19, Langfuse v4.88.0 (server), SDK 5.2.0 |
| CR-1001 | AI operations Shared | S00.2 `43-aiops-shared/02-aio-lab-setup`: Set up the lab: Docker, Ollama, Langfuse, Prometheus and Grafana, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Ollama 0.40.19, Langfuse v4.88.0 (server), SDK 5.2.0 |
| CR-1002 | AI operations Shared | S00.3 `43-aiops-shared/03-aio-ops-scorecard`: The production-readiness scorecard: one page, every gap, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Ollama 0.40.19, Langfuse v4.88.0 (server), SDK 5.2.0 |
| CR-1003 | AI operations Shared | S00.4 `43-aiops-shared/04-aio-working-safely`: Working safely with AI systems: data, keys, cost and people, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Docker, Ollama 0.40.19, Langfuse v4.88.0 (server), SDK 5.2.0 |
| CR-1004 | AI operations Shared | S01.6 `43-aiops-shared/05-aio-ai-sre`: SRE for AI systems: SLIs and SLOs for quality, latency and cost, ~10 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1005 | AI operations Shared | S02.4 `43-aiops-shared/06-aio-model-versions`: Model versions, upgrades and fallbacks without surprises, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Ollama 0.40.19, Docker |
| CR-1006 | AI operations Shared | S02.5 `43-aiops-shared/07-aio-config-secrets`: Configuration, keys and environments for AI apps, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Ollama 0.40.19, Docker |
| CR-1007 | AI operations Shared | S03.4 `43-aiops-shared/08-aio-judge-calibration`: Calibrate LLM-as-judge with human review, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | promptfoo 0.126.0 (npm), Ragas 0.4.4 (PyPI), DeepEval 4.2.4 |
| CR-1008 | AI operations Shared | S03.5 `43-aiops-shared/09-aio-online-evals`: Online evaluation and user feedback in production, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | promptfoo 0.126.0 (npm), Ragas 0.4.4 (PyPI), DeepEval 4.2.4 |
| CR-1009 | AI operations Shared | S04.2 `43-aiops-shared/10-aio-index-pipeline`: Indexing pipelines: freshness, re-embedding and versioned indexes, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Qdrant 1.20.2, Ragas 0.4.4 (PyPI) |
| CR-1010 | AI operations Shared | S04.3 `43-aiops-shared/11-aio-rag-access-control`: Per-user access control in retrieval, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Qdrant 1.20.2, Ragas 0.4.4 (PyPI) |
| CR-1011 | AI operations Shared | S05.2 `43-aiops-shared/12-aio-otel-genai`: OpenTelemetry GenAI conventions and the Collector, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, OpenTelemetry Collecto |
| CR-1012 | AI operations Shared | S05.3 `43-aiops-shared/13-aio-ai-dashboards`: Dashboards and SLOs for AI apps in Grafana, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, OpenTelemetry Collecto |
| CR-1013 | AI operations Shared | S05.4 `43-aiops-shared/14-aio-ai-alerting`: Alerting on quality drops, latency and cost spikes, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, OpenTelemetry Collecto |
| CR-1014 | AI operations Shared | S06.2 `43-aiops-shared/15-aio-token-budgets`: Token budgets and cost attribution per team and feature, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | LiteLLM 1.111.0 |
| CR-1015 | AI operations Shared | S06.3 `43-aiops-shared/16-aio-quotas-throttling`: Quotas, throttling and capacity planning, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | LiteLLM 1.111.0 |
| CR-1016 | AI operations Shared | S06.5 `43-aiops-shared/17-aio-cost-review`: Monthly AI cost review: from bill to actions, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | LiteLLM 1.111.0 |
| CR-1017 | AI operations Shared | S07.4 `43-aiops-shared/18-aio-guardrails-frameworks`: Guardrails in code: NeMo Guardrails and Guardrails AI, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NeMo Guardrails 0.25.0 (PyPI), Guardrails AI 0.11.0, promptf |
| CR-1018 | AI operations Shared | S07.5 `43-aiops-shared/19-aio-defensive-red-team`: Defensive red-teaming with promptfoo, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | NeMo Guardrails 0.25.0 (PyPI), Guardrails AI 0.11.0, promptf |
| CR-1019 | AI operations Shared | S08.2 `43-aiops-shared/20-aio-canary-shadow`: Canary and shadow releases for prompts and models, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Argo CD 3.6.3, Helm, kind |
| CR-1020 | AI operations Shared | S08.4 `43-aiops-shared/21-aio-rollback-drill`: Rollback drill: prompt, model and index, ~8 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | GitHub Actions, Argo CD 3.6.3, Helm, kind |
| CR-1021 | AI operations Shared | S09.1 `43-aiops-shared/22-aio-agentops-intro`: AgentOps: what changes when AI can act, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, MCP |
| CR-1022 | AI operations Shared | S09.5 `43-aiops-shared/23-aio-tool-allowlists`: Tool and MCP server allow-lists, scopes and approvals, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, MCP |
| CR-1023 | AI operations Shared | S09.6 `43-aiops-shared/24-aio-agent-tracing`: Tracing agent runs: steps, tools, tokens and decisions, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, MCP |
| CR-1024 | AI operations Shared | S09.7 `43-aiops-shared/25-aio-agent-evals`: Evaluating agents: task success, trajectories and tool-call accuracy, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, MCP |
| CR-1025 | AI operations Shared | S09.8 `43-aiops-shared/26-aio-runaway-limits`: Runaway loops, budgets and kill switches, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, MCP |
| CR-1026 | AI operations Shared | S10.1 `43-aiops-shared/27-aio-multi-agent-ops`: Operating multi-agent systems: supervisors, hand-offs and limits, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, n8n 2.49.8 |
| CR-1027 | AI operations Shared | S10.2 `43-aiops-shared/28-aio-agent-state-memory`: Agent memory, state and data retention, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, n8n 2.49.8 |
| CR-1028 | AI operations Shared | S10.3 `43-aiops-shared/29-aio-agent-incident`: When an agent misbehaves: the AgentOps incident playbook, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, n8n 2.49.8 |
| CR-1029 | AI operations Shared | S10.4 `43-aiops-shared/30-aio-agent-registry`: An agent registry: owners, versions, permissions and audit, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Langfuse v4.88.0 (server), SDK 5.2.0, n8n 2.49.8 |
| CR-1030 | AI operations Shared | S11.1 `43-aiops-shared/31-aio-aiops-intro`: AIOps: what it is, what it isn't, and where it pays off, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Prometheus 3.16.0, Grafana 13.3.2, n8n 2.49.8 |
| CR-1031 | AI operations Shared | S11.2 `43-aiops-shared/32-aio-anomaly-detection`: Anomaly detection on metrics and logs, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Prometheus 3.16.0, Grafana 13.3.2, n8n 2.49.8 |
| CR-1032 | AI operations Shared | S11.3 `43-aiops-shared/33-aio-alert-correlation`: Alert correlation and noise reduction, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Prometheus 3.16.0, Grafana 13.3.2, n8n 2.49.8 |
| CR-1033 | AI operations Shared | S11.6 `43-aiops-shared/34-aio-root-cause-hints`: AI root-cause hints from logs, traces and deploys, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Prometheus 3.16.0, Grafana 13.3.2, n8n 2.49.8 |
| CR-1034 | AI operations Shared | S11.7 `43-aiops-shared/35-aio-runbook-automation`: Runbook automation with human approval, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Prometheus 3.16.0, Grafana 13.3.2, n8n 2.49.8 |
| CR-1035 | AI operations Shared | S12.1 `43-aiops-shared/36-aio-mlops-vs-llmops`: MLOps vs LLMOps: what carries over and what doesn't, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | MLflow 3.18.0, Evidently 0.7.23, KServe 0.21.0 |
| CR-1036 | AI operations Shared | S12.2 `43-aiops-shared/37-aio-mlflow-registry`: Experiment tracking and the model registry with MLflow, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | MLflow 3.18.0, Evidently 0.7.23, KServe 0.21.0 |
| CR-1037 | AI operations Shared | S12.3 `43-aiops-shared/38-aio-ml-pipelines`: Training pipelines and reproducibility, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | MLflow 3.18.0, Evidently 0.7.23, KServe 0.21.0 |
| CR-1038 | AI operations Shared | S12.4 `43-aiops-shared/39-aio-drift-evidently`: Data and prediction drift with Evidently, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | MLflow 3.18.0, Evidently 0.7.23, KServe 0.21.0 |
| CR-1039 | AI operations Shared | S12.5 `43-aiops-shared/40-aio-model-serving`: Serving models: KServe, managed endpoints and when to use which, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | MLflow 3.18.0, Evidently 0.7.23, KServe 0.21.0 |
| CR-1040 | AI operations Shared | S13.1 `43-aiops-shared/41-aio-risk-register`: AI risk register, model cards and data lineage, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1041 | AI operations Shared | S13.2 `43-aiops-shared/42-aio-frameworks-engineers`: NIST AI RMF and the EU AI Act for engineers, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1042 | AI operations Shared | S13.3 `43-aiops-shared/43-aio-ops-review`: The AI operations review: weekly and quarterly rituals, ~7 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1043 | AI operations AWS | A00.1 `44-aiops-aws/00-intro-aiops-aws`: Course introduction: AI-Powered LLMOps, AgentOps and AIOps on AWS, ~10 min (intro) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AWS |
| CR-1044 | AI operations AWS | A01.2 `44-aiops-aws/01-aia-model-access-quotas`: Amazon Bedrock model access, quotas and inference profiles, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock, CloudWatch |
| CR-1045 | AI operations AWS | A01.3 `44-aiops-aws/02-aia-prompt-management`: Prompt management and evaluations in Amazon Bedrock, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock, CloudWatch |
| CR-1046 | AI operations AWS | A01.5 `44-aiops-aws/03-aia-managed-guardrails`: Bedrock Guardrails in front of AssistOps, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Amazon Bedrock, CloudWatch |
| CR-1047 | AI operations AWS | A02.1 `44-aiops-aws/04-aia-agent-runtime`: Host the ops agent on Bedrock AgentCore Runtime, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Bedrock AgentCore, Lambda |
| CR-1048 | AI operations AWS | A02.2 `44-aiops-aws/05-aia-agent-identity-cloud`: Agent identity on AWS: AgentCore Identity and IAM, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Bedrock AgentCore, Lambda |
| CR-1049 | AI operations AWS | A02.3 `44-aiops-aws/06-aia-agent-tools-cloud`: Tools as Lambda with approval steps, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Bedrock AgentCore, Lambda |
| CR-1050 | AI operations AWS | A02.4 `44-aiops-aws/07-aia-agent-observability-cloud`: Agent tracing and memory on AWS, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Bedrock AgentCore, Lambda |
| CR-1051 | AI operations AWS | A03.1 `44-aiops-aws/08-aia-cloud-anomaly`: CloudWatch anomaly detection and composite alarms, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | CloudWatch, n8n 2.49.8 |
| CR-1052 | AI operations AWS | A03.2 `44-aiops-aws/09-aia-cloud-investigation`: AI-assisted investigations in CloudWatch (verify availability), ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | CloudWatch, n8n 2.49.8 |
| CR-1053 | AI operations AWS | A03.3 `44-aiops-aws/10-aia-cloud-runbooks`: EventBridge to runbooks with human approval, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | CloudWatch, n8n 2.49.8 |
| CR-1054 | AI operations AWS | A04.1 `44-aiops-aws/11-aia-ml-platform-tour`: SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SageMaker AI |
| CR-1055 | AI operations AWS | A04.2 `44-aiops-aws/12-aia-cloud-registry-lab`: Register and approve a model in SageMaker Model Registry, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | SageMaker AI |
| CR-1056 | AI operations AWS | A05.1 `44-aiops-aws/13-aia-cluster-terraform`: A small EKS cluster for AI apps with Terraform, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1057 | AI operations AWS | A05.2 `44-aiops-aws/14-aia-workload-identity-ai`: EKS Pod Identity for model access, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1058 | AI operations AWS | A05.3 `44-aiops-aws/15-aia-deploy-gitops`: Deploy AssistOps to EKS with Argo CD and the eval gate, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1059 | AI operations AWS | A09.1 `44-aiops-aws/16-aia-capstone-plan`: Capstone: architecture, SLOs and plan, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1060 | AI operations AWS | A09.2 `44-aiops-aws/17-aia-capstone-llmops`: Capstone: evaluation, tracing, cost and guardrails, ~14 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1061 | AI operations AWS | A09.3 `44-aiops-aws/18-aia-capstone-agentops`: Capstone: the ops agent with limits, approvals and evals, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1062 | AI operations AWS | A09.4 `44-aiops-aws/19-aia-capstone-aiops`: Capstone: an incident, from anomaly to approved fix, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1063 | AI operations AWS | A09.5 `44-aiops-aws/20-aia-capstone-scorecard`: Capstone: drive the production-readiness scorecard to green and clean up, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1064 | AI operations AWS | A10.1 `44-aiops-aws/21-aia-final-assessment`: Final assessment, ~5 min (assess) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1065 | AI operations AWS | A10.2 `44-aiops-aws/22-aia-ops-challenge`: AI operations challenge: fix a broken AI system, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1066 | AI operations AWS | A10.3 `44-aiops-aws/23-aia-interview-prep`: LLMOps, AgentOps and AIOps interview preparation, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1067 | AI operations AWS | A10.4 `44-aiops-aws/24-aia-checklist-next`: Your AI operations checklist and next courses, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1068 | AI operations Azure | Z00.1 `45-aiops-azure/00-intro-aiops-azure`: Course introduction: AI-Powered LLMOps, AgentOps and AIOps on Azure, ~10 min (intro) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure |
| CR-1069 | AI operations Azure | Z01.2 `45-aiops-azure/01-aiz-model-access-quotas`: Microsoft Foundry model access, quotas and deployment types, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry, Azure Monitor |
| CR-1070 | AI operations Azure | Z01.3 `45-aiops-azure/02-aiz-prompt-management`: Prompt management and evaluations in Microsoft Foundry, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry, Azure Monitor |
| CR-1071 | AI operations Azure | Z01.5 `45-aiops-azure/03-aiz-managed-guardrails`: Azure AI Content Safety and Prompt Shields in front of AssistOps, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Microsoft Foundry, Azure Monitor |
| CR-1072 | AI operations Azure | Z02.1 `45-aiops-azure/04-aiz-agent-runtime`: Host the ops agent on Foundry Agent Service, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Foundry Agent Service, Azure Functions |
| CR-1073 | AI operations Azure | Z02.2 `45-aiops-azure/05-aiz-agent-identity-cloud`: Agent identity on Azure: managed identities and Entra ID, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Foundry Agent Service, Azure Functions |
| CR-1074 | AI operations Azure | Z02.3 `45-aiops-azure/06-aiz-agent-tools-cloud`: Tools as Functions with approval steps, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Foundry Agent Service, Azure Functions |
| CR-1075 | AI operations Azure | Z02.4 `45-aiops-azure/07-aiz-agent-observability-cloud`: Agent tracing and memory on Azure, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Foundry Agent Service, Azure Functions |
| CR-1076 | AI operations Azure | Z03.1 `45-aiops-azure/08-aiz-cloud-anomaly`: Azure Monitor dynamic thresholds and smart detection, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Monitor, n8n 2.49.8 |
| CR-1077 | AI operations Azure | Z03.2 `45-aiops-azure/09-aiz-cloud-investigation`: AI-assisted investigation in Azure Monitor (verify availability), ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Monitor, n8n 2.49.8 |
| CR-1078 | AI operations Azure | Z03.3 `45-aiops-azure/10-aiz-cloud-runbooks`: Alert processing rules and Logic Apps/n8n runbooks with approval, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Monitor, n8n 2.49.8 |
| CR-1079 | AI operations Azure | Z04.1 `45-aiops-azure/11-aiz-ml-platform-tour`: Azure Machine Learning for DevOps engineers: pipelines, registry, monitoring, ~9 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Machine Learning |
| CR-1080 | AI operations Azure | Z04.2 `45-aiops-azure/12-aiz-cloud-registry-lab`: Register and promote a model in Azure ML, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | Azure Machine Learning |
| CR-1081 | AI operations Azure | Z05.1 `45-aiops-azure/13-aiz-cluster-terraform`: A small AKS cluster for AI apps with Terraform, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1082 | AI operations Azure | Z05.2 `45-aiops-azure/14-aiz-workload-identity-ai`: Workload Identity for model access, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1083 | AI operations Azure | Z05.3 `45-aiops-azure/15-aiz-deploy-gitops`: Deploy AssistOps to AKS with Argo CD and the eval gate, ~11 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 |
| CR-1084 | AI operations Azure | Z09.1 `45-aiops-azure/16-aiz-capstone-plan`: Capstone: architecture, SLOs and plan, ~9 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1085 | AI operations Azure | Z09.2 `45-aiops-azure/17-aiz-capstone-llmops`: Capstone: evaluation, tracing, cost and guardrails, ~14 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1086 | AI operations Azure | Z09.3 `45-aiops-azure/18-aiz-capstone-agentops`: Capstone: the ops agent with limits, approvals and evals, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1087 | AI operations Azure | Z09.4 `45-aiops-azure/19-aiz-capstone-aiops`: Capstone: an incident, from anomaly to approved fix, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1088 | AI operations Azure | Z09.5 `45-aiops-azure/20-aiz-capstone-scorecard`: Capstone: drive the production-readiness scorecard to green and clean up, ~10 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | All course tools |
| CR-1089 | AI operations Azure | Z10.1 `45-aiops-azure/21-aiz-final-assessment`: Final assessment, ~5 min (assess) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1090 | AI operations Azure | Z10.2 `45-aiops-azure/22-aiz-ops-challenge`: AI operations challenge: fix a broken AI system, ~12 min (lab) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1091 | AI operations Azure | Z10.3 `45-aiops-azure/23-aiz-interview-prep`: LLMOps, AgentOps and AIOps interview preparation, ~8 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1092 | AI operations Azure | Z10.4 `45-aiops-azure/24-aiz-checklist-next`: Your AI operations checklist and next courses, ~6 min (concept) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | — |
| CR-1093 | AI operations Shared | Cheat sheets (branded PDFs): LLMOps lifecycle, evaluation (promptfoo/Ragas), OpenTelemetry GenAI + Langfuse, token FinOps, guardrails, AgentOps controls, AIOps loop, MLOps essentials, AI SLOs | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-1094 | AI operations Shared | AssistOps lab repository + per-module ZIPs, production-readiness scorecard script, VM alternative README | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-1095 | AI operations Shared | quiz.json per lesson + module assessments (15–30) + 3 scenario assessments (quality regression, agent overspend, alert storm) | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-1096 | AI operations AWS | Cheat sheet: Bedrock/AgentCore/CloudWatch for AI ops; final assessment (40–60) + AI operations challenge | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |
| CR-1097 | AI operations Azure | Cheat sheet: Foundry/Agent Service/Azure Monitor for AI ops; final assessment (40–60) + AI operations challenge | GEN | 2026-11-28 | requested (approved 2026-11-28) | — | |


## Certification preparation courses (owner 2026-11-28): CR-1100 …
Plan: `courses/certifications/PREP_COURSES_PLAN.md`; objective maps `courses/certifications/OBJECTIVE_MAP_<exam>.md`; standard COURSE_STANDARD §4b.
Status "requested" means the owner liked the recommendation; final course approval and prices are still listed as owner decisions.

| ID | Course | Lesson | Folder | Covers | Owner | Date | Status |
|---|---|---|---|---|---|---|---|
| CR-1100 | Prep: AWS Certified AI Practitioner (AIF-C01) | The certification and who it is for, on the official certification page | `46-prep-aif-c01/00-paif-cert-and-audience` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1101 | Prep: AWS Certified AI Practitioner (AIF-C01) | Objectives, domains and weights, walked through on the official exam guide | `46-prep-aif-c01/01-paif-objectives-domains` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1102 | Prep: AWS Certified AI Practitioner (AIF-C01) | Exam format, scoring, registration and the official preparation resources | `46-prep-aif-c01/02-paif-format-registration-resources` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1103 | Prep: AWS Certified AI Practitioner (AIF-C01) | How this course maps to every official objective (your checklist) | `46-prep-aif-c01/03-paif-course-map` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1104 | Prep: AWS Certified AI Practitioner (AIF-C01) | Learning types, data types and inference options | `46-prep-aif-c01/04-paif-learning-data-inference` | objectives 1.1.3, 1.1.4, 1.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1105 | Prep: AWS Certified AI Practitioner (AIF-C01) | Choosing an ML technique, and when not to use AI | `46-prep-aif-c01/05-paif-ml-techniques-use-cases` | objectives 1.2.2, 1.2.3, 1.2.4, 1.2.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1106 | Prep: AWS Certified AI Practitioner (AIF-C01) | The ML pipeline and MLOps on AWS, stage by stage | `46-prep-aif-c01/06-paif-ml-pipeline-mlops` | objectives 1.3.1, 1.3.4, 1.3.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1107 | Prep: AWS Certified AI Practitioner (AIF-C01) | Model metrics and business metrics: accuracy, precision, recall, F1 | `46-prep-aif-c01/07-paif-model-metrics` | objectives 1.3.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1108 | Prep: AWS Certified AI Practitioner (AIF-C01) | Transformers, diffusion and multimodal models, and what GenAI is used for | `46-prep-aif-c01/08-paif-genai-concepts` | objectives 2.1.1, 2.1.2 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1109 | Prep: AWS Certified AI Practitioner (AIF-C01) | The foundation-model lifecycle, token pricing and context engineering | `46-prep-aif-c01/09-paif-fm-lifecycle-tokens` | objectives 2.1.3, 2.1.4, 2.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1110 | Prep: AWS Certified AI Practitioner (AIF-C01) | Business value and success metrics for generative AI | `46-prep-aif-c01/10-paif-genai-business-value` | objectives 2.2.3, 2.2.4, 3.4.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1111 | Prep: AWS Certified AI Practitioner (AIF-C01) | AWS generative AI services, infrastructure and cost trade-offs | `46-prep-aif-c01/11-paif-aws-genai-services-cost` | objectives 2.3.1, 2.3.3, 2.3.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1112 | Prep: AWS Certified AI Practitioner (AIF-C01) | Selecting a foundation model and tuning inference parameters | `46-prep-aif-c01/12-paif-inference-parameters` | objectives 3.1.1, 3.1.2 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1113 | Prep: AWS Certified AI Practitioner (AIF-C01) | Vector stores on AWS for embeddings | `46-prep-aif-c01/13-paif-aws-vector-stores` | objectives 3.1.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1114 | Prep: AWS Certified AI Practitioner (AIF-C01) | Prompting, RAG, fine-tuning or pre-training: what each costs | `46-prep-aif-c01/14-paif-customization-costs` | objectives 3.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1115 | Prep: AWS Certified AI Practitioner (AIF-C01) | Prompt engineering for the exam: constructs, techniques and best practices | `46-prep-aif-c01/15-paif-prompt-techniques` | objectives 3.2.1, 3.2.2, 3.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1116 | Prep: AWS Certified AI Practitioner (AIF-C01) | Prompt risks and Amazon Bedrock Prompt Management | `46-prep-aif-c01/16-paif-prompt-risks-management` | objectives 3.2.4, 3.2.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1117 | Prep: AWS Certified AI Practitioner (AIF-C01) | Training and fine-tuning foundation models, and preparing the data | `46-prep-aif-c01/17-paif-fine-tuning` | objectives 3.3.1, 3.3.2, 3.3.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1118 | Prep: AWS Certified AI Practitioner (AIF-C01) | Evaluating foundation models and FM applications: methods and metrics | `46-prep-aif-c01/18-paif-evaluating-fms` | objectives 3.4.1, 3.4.2, 3.4.3, 3.4.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1119 | Prep: AWS Certified AI Practitioner (AIF-C01) | Responsible AI features, legal risks and sustainable model choices | `46-prep-aif-c01/19-paif-responsible-ai-features` | objectives 4.1.1, 4.1.3, 4.1.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1120 | Prep: AWS Certified AI Practitioner (AIF-C01) | Datasets, bias and variance, overfitting and underfitting | `46-prep-aif-c01/20-paif-datasets-bias` | objectives 4.1.5, 4.1.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1121 | Prep: AWS Certified AI Practitioner (AIF-C01) | Responsible AI tools on AWS: Guardrails, Clarify, A2I and model cards | `46-prep-aif-c01/21-paif-responsible-ai-tools` | objectives 4.1.2, 4.1.7, 4.2.2 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1122 | Prep: AWS Certified AI Practitioner (AIF-C01) | Transparent and explainable models, trade-offs and human-centred design | `46-prep-aif-c01/22-paif-transparency-explainability` | objectives 4.2.1, 4.2.3, 4.2.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1123 | Prep: AWS Certified AI Practitioner (AIF-C01) | Securing AI systems on AWS: IAM, encryption, Macie and PrivateLink | `46-prep-aif-c01/23-paif-securing-ai-on-aws` | objectives 5.1.1, 5.1.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1124 | Prep: AWS Certified AI Practitioner (AIF-C01) | Data lineage, secure data engineering and grounding | `46-prep-aif-c01/24-paif-data-lineage-privacy` | objectives 5.1.2, 5.1.3, 5.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1125 | Prep: AWS Certified AI Practitioner (AIF-C01) | Governance and compliance on AWS: Config, Inspector, Audit Manager, Artifact, CloudTrail | `46-prep-aif-c01/25-paif-governance-services` | objectives 5.2.1 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1126 | Prep: AWS Certified AI Practitioner (AIF-C01) | Data governance strategies and governance protocols | `46-prep-aif-c01/26-paif-governance-protocols` | objectives 5.2.2, 5.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1127 | Prep: AWS Certified AI Practitioner (AIF-C01) | Readiness review: weak domains, last-week plan and exam-day checklist | `46-prep-aif-c01/27-paif-readiness-review` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1128 | Prep: AWS Certified AI Practitioner (AIF-C01) | Domain practice sets (one per domain) + objective checklist PDF | `46-prep-aif-c01/assessments/` | all objectives | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1129 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mock exam 1: 65 original questions, 90 min, domain mix {1: 13, 2: 16, 3: 18, 4: 9, 5: 9} | `46-prep-aif-c01/mock-exams/mock-1.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1130 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mock exam 2: 65 original questions, 90 min, domain mix {1: 13, 2: 16, 3: 18, 4: 9, 5: 9} | `46-prep-aif-c01/mock-exams/mock-2.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1131 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mock exam 3: 65 original questions, 90 min, domain mix {1: 13, 2: 16, 3: 18, 4: 9, 5: 9} | `46-prep-aif-c01/mock-exams/mock-3.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1132 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mock exam 4: 65 original questions, 90 min, domain mix {1: 13, 2: 16, 3: 18, 4: 9, 5: 9} | `46-prep-aif-c01/mock-exams/mock-4.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1133 | Prep: AWS Certified AI Practitioner (AIF-C01) | Practice pool: 100 more original questions for the random 5th exam | `46-prep-aif-c01/mock-exams/pool.json` | all domains, no overlap with mocks 1–4 | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1134 | Prep: Microsoft Azure AI Fundamentals (AI-901) | The certification and who it is for, on the official certification page | `47-prep-ai-901/00-p901-cert-and-audience` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1135 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Objectives, domains and weights, walked through on the official exam guide | `47-prep-ai-901/01-p901-objectives-domains` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1136 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Exam format, scoring, registration and the official preparation resources | `47-prep-ai-901/02-p901-format-registration-resources` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1137 | Prep: Microsoft Azure AI Fundamentals (AI-901) | How this course maps to every official objective (your checklist) | `47-prep-ai-901/03-p901-course-map` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1138 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Microsoft's six responsible AI principles, with examples | `47-prep-ai-901/04-p901-responsible-ai-principles` | objectives 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1139 | Prep: Microsoft Azure AI Fundamentals (AI-901) | AI workloads on Azure: generative and agentic AI, text, speech, vision and extraction | `47-prep-ai-901/05-p901-ai-workloads` | objectives 1.3.1, 1.3.2, 1.3.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1140 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Computer vision, image generation and information extraction, explained | `47-prep-ai-901/06-p901-vision-extraction-concepts` | objectives 1.3.4, 1.3.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1141 | Prep: Microsoft Azure AI Fundamentals (AI-901) | System and user prompts in the Foundry portal | `47-prep-ai-901/07-p901-system-user-prompts` | objectives 2.1.1, 2.1.2 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1142 | Prep: Microsoft Azure AI Fundamentals (AI-901) | A lightweight chat client with the Foundry SDK | `47-prep-ai-901/08-p901-foundry-sdk-chat` | objectives 2.1.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1143 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Create and test a single agent in the Foundry portal, then a client app for it | `47-prep-ai-901/09-p901-foundry-agent` | objectives 2.1.4, 2.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1144 | Prep: Microsoft Azure AI Fundamentals (AI-901) | A lightweight text analysis app | `47-prep-ai-901/10-p901-text-analysis-app` | objectives 2.2.1 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1145 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Speech in Foundry: spoken prompts and Azure Speech | `47-prep-ai-901/11-p901-speech` | objectives 2.2.2, 2.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1146 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Vision in Foundry: images in prompts, generating images, a vision app | `47-prep-ai-901/12-p901-vision` | objectives 2.3.1, 2.3.2, 2.3.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1147 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Azure Content Understanding: documents, forms, images, audio and video | `47-prep-ai-901/13-p901-content-understanding` | objectives 2.4.1, 2.4.2, 2.4.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1148 | Prep: Microsoft Azure AI Fundamentals (AI-901) | A lightweight information extraction app | `47-prep-ai-901/14-p901-extraction-app` | objectives 2.4.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1149 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Readiness review: weak areas, last-week plan and exam-day checklist | `47-prep-ai-901/15-p901-readiness-review` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1150 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Domain practice sets (one per domain) + objective checklist PDF | `47-prep-ai-901/assessments/` | all objectives | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1151 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Mock exam 1: 50 original questions, 45 min, domain mix {1: 21, 2: 29} | `47-prep-ai-901/mock-exams/mock-1.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1152 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Mock exam 2: 50 original questions, 45 min, domain mix {1: 21, 2: 29} | `47-prep-ai-901/mock-exams/mock-2.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1153 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Mock exam 3: 50 original questions, 45 min, domain mix {1: 21, 2: 29} | `47-prep-ai-901/mock-exams/mock-3.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1154 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Mock exam 4: 50 original questions, 45 min, domain mix {1: 21, 2: 29} | `47-prep-ai-901/mock-exams/mock-4.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1155 | Prep: Microsoft Azure AI Fundamentals (AI-901) | Practice pool: 80 more original questions for the random 5th exam | `47-prep-ai-901/mock-exams/pool.json` | all domains, no overlap with mocks 1–4 | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1156 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | The certification and who it is for, on the official certification page | `48-prep-aip-c01/00-paip-cert-and-audience` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1157 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Objectives, domains and weights, walked through on the official exam guide | `48-prep-aip-c01/01-paip-objectives-domains` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1158 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Exam format, scoring, registration and the official preparation resources | `48-prep-aip-c01/02-paip-format-registration-resources` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1159 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | How this course maps to every official objective (your checklist) | `48-prep-aip-c01/03-paip-course-map` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1160 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Designing GenAI solutions: architecture, proof of concept and the Well-Architected GenAI Lens | `48-prep-aip-c01/04-paip-genai-architecture` | objectives 1.1.1, 1.1.2, 1.1.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1161 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Selecting FMs, provider switching and resilient design on Bedrock | `48-prep-aip-c01/05-paip-fm-selection-resilience` | objectives 1.2.1, 1.2.2, 1.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1162 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Fine-tuned model deployment and lifecycle: LoRA, adapters, registry and rollback | `48-prep-aip-c01/06-paip-fm-customization-lifecycle` | objectives 1.2.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1163 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Data validation and multimodal processing pipelines for FMs | `48-prep-aip-c01/07-paip-data-validation-processing` | objectives 1.3.1, 1.3.2, 1.3.3, 1.3.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1164 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Vector store architectures on AWS: metadata, performance and maintenance | `48-prep-aip-c01/08-paip-vector-store-design` | objectives 1.4.1, 1.4.2, 1.4.3, 1.4.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1165 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Query expansion, decomposition and consistent retrieval access (MCP, function calling) | `48-prep-aip-c01/09-paip-query-handling` | objectives 1.5.5, 1.5.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1166 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Prompt governance on Bedrock: Prompt Management, Prompt Flows and conversation state | `48-prep-aip-c01/10-paip-prompt-governance-bedrock` | objectives 1.6.1, 1.6.2, 1.6.3, 1.6.4, 1.6.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1167 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Agentic AI on AWS: memory, ReAct, Step Functions and Strands Agents | `48-prep-aip-c01/11-paip-agentic-on-aws` | objectives 2.1.1, 2.1.2, 2.1.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1168 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Multi-model coordination, human-in-the-loop and tool integrations | `48-prep-aip-c01/12-paip-multi-agent-human-loop` | objectives 2.1.4, 2.1.5, 2.1.6, 2.1.7 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1169 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Deploying FMs: on-demand, provisioned throughput, SageMaker endpoints and model size | `48-prep-aip-c01/13-paip-fm-deployment` | objectives 2.2.1, 2.2.2, 2.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1170 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Enterprise integration: events, APIs, secure access, data residency and CI/CD | `48-prep-aip-c01/14-paip-enterprise-integration` | objectives 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1171 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Bedrock APIs: synchronous, asynchronous and streaming, with retries and routing | `48-prep-aip-c01/15-paip-bedrock-apis-streaming` | objectives 2.4.1, 2.4.2, 2.4.3, 2.4.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1172 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Application integration patterns and developer tools (API Gateway, Amplify, Amazon Q) | `48-prep-aip-c01/16-paip-app-integration-tools` | objectives 2.5.1, 2.5.2, 2.5.3, 2.5.4, 2.5.5, 2.5.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1173 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Hallucination checks, defence in depth and adversarial input protection | `48-prep-aip-c01/17-paip-safety-in-depth` | objectives 3.1.3, 3.1.4, 3.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1174 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Protected environments and privacy controls for FMs on AWS | `48-prep-aip-c01/18-paip-data-security-privacy` | objectives 3.2.1, 3.2.2, 3.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1175 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Governance and compliance: model cards, lineage, source tracking and continuous monitoring | `48-prep-aip-c01/19-paip-governance-compliance` | objectives 3.3.1, 3.3.2, 3.3.3, 3.3.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1176 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Responsible AI in practice: transparency, fairness evaluations and policy checks | `48-prep-aip-c01/20-paip-responsible-ai-practice` | objectives 3.4.1, 3.4.2, 3.4.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1177 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Token efficiency, throughput and resource allocation on Bedrock | `48-prep-aip-c01/21-paip-cost-throughput` | objectives 4.1.1, 4.1.3, 4.2.3, 4.2.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1178 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Latency, retrieval performance and FM tuning | `48-prep-aip-c01/22-paip-latency-performance` | objectives 4.2.1, 4.2.2, 4.2.4, 4.2.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1179 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | GenAI observability: tool performance, vector store operations and failure modes | `48-prep-aip-c01/23-paip-genai-observability` | objectives 4.3.4, 4.3.5, 4.3.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1180 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Evaluation systems on AWS: Bedrock evaluations, user feedback, retrieval and agent evaluation | `48-prep-aip-c01/24-paip-evaluation-systems` | objectives 5.1.2, 5.1.3, 5.1.4, 5.1.6, 5.1.7, 5.1.8, 5.1.9 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1181 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Troubleshooting GenAI apps: context limits, API errors, prompts and retrieval | `48-prep-aip-c01/25-paip-troubleshooting-genai` | objectives 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1182 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Readiness review: weak domains, last-week plan and exam-day checklist | `48-prep-aip-c01/26-paip-readiness-review` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1183 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Domain practice sets (one per domain) + objective checklist PDF | `48-prep-aip-c01/assessments/` | all objectives | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1184 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Mock exam 1: 75 original questions, 180 min, domain mix {1: 23, 2: 20, 3: 15, 4: 9, 5: 8} | `48-prep-aip-c01/mock-exams/mock-1.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1185 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Mock exam 2: 75 original questions, 180 min, domain mix {1: 23, 2: 20, 3: 15, 4: 9, 5: 8} | `48-prep-aip-c01/mock-exams/mock-2.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1186 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Mock exam 3: 75 original questions, 180 min, domain mix {1: 23, 2: 20, 3: 15, 4: 9, 5: 8} | `48-prep-aip-c01/mock-exams/mock-3.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1187 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Mock exam 4: 75 original questions, 180 min, domain mix {1: 23, 2: 20, 3: 15, 4: 9, 5: 8} | `48-prep-aip-c01/mock-exams/mock-4.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1188 | Prep: AWS Certified Generative AI Developer – Professional (AIP-C01) | Practice pool: 100 more original questions for the random 5th exam | `48-prep-aip-c01/mock-exams/pool.json` | all domains, no overlap with mocks 1–4 | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1189 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | The certification and who it is for, on the official certification page | `49-prep-ai-103/00-p103-cert-and-audience` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1190 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Objectives, domains and weights, walked through on the official exam guide | `49-prep-ai-103/01-p103-objectives-domains` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1191 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Exam format, scoring, registration and the official preparation resources | `49-prep-ai-103/02-p103-format-registration-resources` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1192 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | How this course maps to every official objective (your checklist) | `49-prep-ai-103/03-p103-course-map` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1193 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Choosing memory, tools and knowledge services for agents | `49-prep-ai-103/04-p103-agent-services-choice` | objectives 1.1.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1194 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Deployment options, model and agent deployments, and CI/CD for Foundry projects | `49-prep-ai-103/05-p103-deploy-configure` | objectives 1.2.2, 1.2.3, 1.2.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1195 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Quotas, cost, monitoring, drift and search index health | `49-prep-ai-103/06-p103-manage-monitor` | objectives 1.3.1, 1.3.2, 1.3.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1196 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Securing AI on Azure: managed identity, private networking, keyless access and roles | `49-prep-ai-103/07-p103-secure-ai` | objectives 1.3.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1197 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Responsible AI in Foundry: safety filters, evaluators, auditing and agent oversight | `49-prep-ai-103/08-p103-responsible-ai-foundry` | objectives 1.4.1, 1.4.2, 1.4.3, 1.4.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1198 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Generative apps in Foundry: model types, RAG, workflows and evaluation | `49-prep-ai-103/09-p103-generative-apps` | objectives 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1199 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Build agents in Foundry: roles, tools, retrieval and memory | `49-prep-ai-103/10-p103-build-agents` | objectives 2.2.1, 2.2.2, 2.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1200 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Multi-agent solutions, safeguards, approvals and agent monitoring | `49-prep-ai-103/11-p103-multi-agent-safeguards` | objectives 2.2.4, 2.2.5, 2.2.6 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1201 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Tuning, reflection loops, tracing and multi-model orchestration | `49-prep-ai-103/12-p103-optimize-operationalize` | objectives 2.3.1, 2.3.2, 2.3.3, 2.3.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1202 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Image and video generation and editing in Foundry | `49-prep-ai-103/13-p103-image-video-generation` | objectives 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1203 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Multimodal understanding: captions, alt text and visual question answering | `49-prep-ai-103/14-p103-multimodal-understanding` | objectives 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.8 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1204 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Content Understanding for images and video | `49-prep-ai-103/15-p103-content-understanding-video` | objectives 3.2.5, 3.2.6, 3.2.7 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1205 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Responsible AI for images: unsafe content, prompt injection in images, visual policies | `49-prep-ai-103/16-p103-responsible-multimodal` | objectives 3.3.1, 3.3.2, 3.3.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1206 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Text analysis with language models: entities, sentiment, translation and domain outputs | `49-prep-ai-103/17-p103-text-analysis` | objectives 4.1.1, 4.1.2, 4.1.3, 4.1.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1207 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Speech for agents: speech to text, text to speech, audio reasoning and translation | `49-prep-ai-103/18-p103-speech` | objectives 4.2.1, 4.2.2, 4.2.3, 4.2.4 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1208 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Retrieval and grounding pipelines: ingestion, OCR, enrichment and search | `49-prep-ai-103/19-p103-retrieval-pipelines` | objectives 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1209 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Extract content from documents with Content Understanding | `49-prep-ai-103/20-p103-document-extraction` | objectives 5.2.1, 5.2.2, 5.2.3 | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1210 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Readiness review: weak areas, last-week plan and exam-day checklist | `49-prep-ai-103/21-p103-readiness-review` | objectives module 0 (official pages) | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1211 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Domain practice sets (one per domain) + objective checklist PDF | `49-prep-ai-103/assessments/` | all objectives | GEN | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1212 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Mock exam 1: 50 original questions, 120 min, domain mix {1: 14, 2: 17, 3: 7, 4: 6, 5: 6} | `49-prep-ai-103/mock-exams/mock-1.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1213 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Mock exam 2: 50 original questions, 120 min, domain mix {1: 14, 2: 17, 3: 7, 4: 6, 5: 6} | `49-prep-ai-103/mock-exams/mock-2.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1214 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Mock exam 3: 50 original questions, 120 min, domain mix {1: 14, 2: 17, 3: 7, 4: 6, 5: 6} | `49-prep-ai-103/mock-exams/mock-3.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1215 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Mock exam 4: 50 original questions, 120 min, domain mix {1: 14, 2: 17, 3: 7, 4: 6, 5: 6} | `49-prep-ai-103/mock-exams/mock-4.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1216 | Prep: Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | Practice pool: 80 more original questions for the random 5th exam | `49-prep-ai-103/mock-exams/pool.json` | all domains, no overlap with mocks 1–4 | GEN writes, UPLOAD validates | 2026-11-28 | requested (approved 2026-11-28) |
| CR-1217 | (template) any prep course | **Official exam update**: AWS/Microsoft changed objectives, weights, format, price or retired the exam | module 0 lessons + affected lessons | re-check official pages; re-record module 0; update OBJECTIVE_MAP and lessons | UPLOAD → GEN | — | template |
| CR-1218 | Prep: AWS Certified AI Practitioner (AIF-C01) | **Course trailer** (premium intro, rule 36 / COURSE_STANDARD §4a), 3–5 min: hook (why this exam, who it's for), animated roadmap of all 7 modules (official exam walkthrough, Domains 1–5 with their weights, final preparation), real clips from the lessons, the timed mock exam screen and its per-domain result, materials shown (slides, objective checklist, practice pool), outcomes, CTA. Independence disclaimer (not affiliated with AWS), no AWS logos or badges, no pass guarantee, no price. Placed FIRST in module 0 (role intro, free preview); the current 00 official-page lesson stays, same lesson id. Scored ≥90/100 in INTRO_VIDEOS.md before upload; launch waits for it. | `46-prep-aif-c01/00a-paif-course-trailer` | course overview | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "ask for it") |
| CR-1219 | Prep: AWS Certified AI Practitioner (AIF-C01) | **Hands-on: Bedrock playground**: compare two models on one prompt, change temperature / top-p / max tokens, read token counts and estimate cost per call. Inserted after 12 (inference parameters). Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `46-prep-aif-c01/12a-paif-bedrock-playground-lab` | objectives 2.3.4, 3.1.1, 3.1.2 | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 1 |
| CR-1220 | Prep: AWS Certified AI Practitioner (AIF-C01) | **Hands-on: Bedrock Prompt Management**: save a prompt with variables, create versions, test them side by side. Inserted after 16 (prompt risks). Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `46-prep-aif-c01/16a-paif-prompt-management-lab` | objectives 3.2.1, 3.2.3 | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 1 |
| CR-1221 | Prep: AWS Certified AI Practitioner (AIF-C01) | **Hands-on: Bedrock Guardrails**: create a guardrail, block a denied topic and harmful prompt, mask personal data (PII), test it in the playground. Inserted after 21 (responsible AI tools). Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `46-prep-aif-c01/21a-paif-guardrails-lab` | objectives 4.1.2, 4.1.7, 5.1.1 | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 1 |
| CR-1222 | Prep: AWS Certified AI Practitioner (AIF-C01) | **Hands-on: bias check with the Clarify metrics** (changed 2026-12-02, owner decision in the video session: SageMaker Clarify rejected our job as "not available to new customers"): a local Python bias check on a small synthetic dataset computing the same pre-training metrics Clarify reports (class imbalance CI, difference in proportions of labels DPL), free and reproducible by everyone. Say plainly on screen that this reproduces Clarify's metrics locally and is not Clarify itself, and what Clarify does for the exam. Inserted after 20 (datasets, bias). Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `46-prep-aif-c01/20a-paif-clarify-bias-lab` | objectives 4.1.5, 4.1.6, 4.1.7 | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 1 |
| CR-1223 | Prep: Microsoft Azure AI Fundamentals (AI-901) | **Course trailer** (premium intro, rule 36 / §4a), 3–5 min, same brief as CR-1218 for AI-901: hook, roadmap of the modules (official exam, the 2 domains with weights 40–45 % / 55–60 %, final preparation), real clips incl. Foundry labs and the timed mock exam, materials, outcomes, CTA. Independence disclaimer (not affiliated with Microsoft), no logos or badges, no pass guarantee, no price. First lesson of module 0 (role intro, free preview); 00 stays with its id. ≥90/100. | `47-prep-ai-901/00a-p901-course-trailer` | course overview | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 2 |
| CR-1224 | Prep: Microsoft Azure AI Fundamentals (AI-901) | **Hands-on: Foundry playground**: compare two models on one prompt, change temperature / top-p / max tokens, read token usage and estimate cost (twin of CR-1219; must not repeat 07 system/user prompts). Inserted after 07. Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `47-prep-ai-901/07a-p901-foundry-playground-lab` | map to AI-901 objectives in OBJECTIVE_MAP_AI-901.md | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 2 |
| CR-1225 | Prep: Microsoft Azure AI Fundamentals (AI-901) | **Hands-on: prompt versions in Foundry** (twin of CR-1220): save, version and compare prompts using the prompt feature Foundry actually offers at recording (verify; if none, propose a replacement to the coordinator before recording). Inserted after 07a. Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `47-prep-ai-901/07b-p901-prompt-versions-lab` | map to AI-901 objectives | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 2 |
| CR-1226 | Prep: Microsoft Azure AI Fundamentals (AI-901) | **Hands-on: content safety guardrails** (twin of CR-1221): Foundry content filters / Azure AI Content Safety, block a harmful prompt, prompt shields, PII handling, test it. Inserted after 04 (responsible AI principles). Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `47-prep-ai-901/04a-p901-content-safety-lab` | responsible AI objectives | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 2 |
| CR-1227 | Prep: Microsoft Azure AI Fundamentals (AI-901) | **Hands-on: fairness check** (twin of CR-1222): Azure Machine Learning Responsible AI dashboard (fairness) on a small synthetic dataset; smallest compute, stop and delete on screen. Inserted after 04a. Hands-on console lab per video standards rule 48 (whole lifecycle on screen, masked secrets, COMMANDS.md, lab ZIP with README + .env.example, clean-up, low cost on the student's own account), 10–15 min, quiz. Re-check the feature on the official docs before recording; never show a feature that does not exist. | `47-prep-ai-901/04b-p901-fairness-lab` | responsible AI objectives | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "yes and the intro… deliver those first, then Azure… add the hands-on for Azure as well"); PRIORITY 2 |
| CR-1228 | AI for Everyone 2: Use AI Safely (free, absolute beginners) | **Course intro** (rule 36 / §4a, 3–5 min): why staying safe with AI matters, a roadmap of the 7 lessons with real clips, what the learner will be able to do, browser and phone only, every word explained (AI for Everyone rules, rule 40), free CTA. First lesson (role intro, free preview). ≥90/100. | `33-aie-2-safety/00-intro-use-ai-safely` | course overview | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "finish all these Almost ready … launch all of them today"); PRIORITY 1 |
| CR-1229 | Prep: AWS Certified AI Practitioner (AIF-C01) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `46-prep-aif-c01/00a-paif-course-trailer` (welcome) + `46-prep-aif-c01/promo-trailer` (current trailer, with the 41→45 fix) | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); PRIORITY with the labs; launch waits for it |
| CR-1230 | Security Fundamentals (free) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `39-devsecops-foundations/00-intro-devsecops-foundations` (welcome) + `39-devsecops-foundations/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); course launches now; swap when it passes |
| CR-1231 | AI for DevOps on AWS (live) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `24-ai-devops-aws/00-intro-ai-for-devops-aws` + `24-ai-devops-aws/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |
| CR-1232 | AI for DevOps on Azure (live) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `25-ai-devops-azure/00-intro-ai-for-devops-azure` + `25-ai-devops-azure/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |
| CR-1233 | AI-Powered DevOps Automation with n8n (live) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `18-automation-n8n/00-n0-n8n-course-intro` + `18-automation-n8n/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |
| CR-1234 | Introduction to AI for DevOps (live, free) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `23-intro-ai-devops/00-intro-ai-for-devops` + `23-intro-ai-devops/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |
| CR-1235 | VS Code Masterclass (live, free) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `22-vscode/00-vsc-00-course-intro` + `22-vscode/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |
| CR-1236 | K9s Masterclass (live, free) | Welcome version of the intro (COURSE_STANDARD §4a, 2026-12-02): same roadmap/clips + how to use the course + what to do first; ends "Let's begin with lesson 1"; NO enrol/buy wording, price, site address or sign-up call. Redelivered IN PLACE in the lesson folder (same lesson id). The current enrol-CTA trailer is copied unchanged to the promo folder for the course page. QA rubric ≥90. | `28-k9s/00-k9s-00-course-intro` + `28-k9s/promo-trailer` | course intro | GEN | 2026-12-02 | requested (owner, directly 2026-12-02: "go"; COURSE_STANDARD §4a two versions); live course |

## AI Agents & CLI courses: free introduction + premium masterclass (owner 2026-11-28, planning only): CR-1300 … CR-1349

Plan: `courses/ai-agents-cli/AGENTS_CLI_PLAN.md` (folders in LESSON_FOLDERS.md, project in PROJECT_ARCHITECTURE.md). Reused lessons (21-claude-code/01, 21-claude-code/03, 20-mcp/03) have no request. All rows wait for the owner's approval.

| ID | Course | Item | Owner | Date | Status | Delivered | Notes |
|---|---|---|---|---|---|---|---|
| CR-1300 | AI Agents & CLI (free) | F00 `50-agents-cli-free/00-acf-intro`: Introduction to AI agents and CLI tools: what you'll be able to do, ~5 min (intro) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | browser |
| CR-1301 | AI Agents & CLI (free) | F02 `50-agents-cli-free/02-acf-understanding-cli-tools`: Understanding AI CLI tools: which one, and what it costs, ~8 min (concept) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | official docs |
| CR-1302 | AI Agents & CLI (free) | F03 `50-agents-cli-free/03-acf-terminal-git-basics`: Just enough terminal and Git for AI agents, ~10 min (lab) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | terminal, Git |
| CR-1303 | AI Agents & CLI (free) | F04 `50-agents-cli-free/04-acf-first-cli-agent`: Install your first AI CLI agent and finish a small task, ~15 min (lab) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | GitHub Copilot CLI (Copilot Free) (Antigravity CLI named as Google's free option) |
| CR-1304 | AI Agents & CLI (free) | F05 `50-agents-cli-free/05-acf-instructions-memory-skills`: Instructions, memory and skills: make the agent remember your project, ~12 min (lab) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key) |
| CR-1305 | AI Agents & CLI (free) | F06 `50-agents-cli-free/06-acf-master-and-sub-agents`: Master agents and sub-agents, explained, ~10 min (concept) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | animation + short demo |
| CR-1306 | AI Agents & CLI (free) | F07 `50-agents-cli-free/07-acf-website-with-agent`: Build and check a simple website with an AI agent, ~15 min (lab) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key), browser |
| CR-1307 | AI Agents & CLI (free) | F08 `50-agents-cli-free/08-acf-next-steps`: Your next steps in AI agent engineering, ~7 min (concept) | GEN | 2026-11-28 | requested (owner approved 2026-12-07) | — | — |
| CR-1308 | AI Agents & CLI (premium) | P00 `51-agents-cli/00-acl-intro`: Course introduction: from chat to a team of agents, ~8 min (intro) | GEN | 2026-11-28 | planned (awaiting approval) | — | all |
| CR-1309 | AI Agents & CLI (premium, shared with free) | P01 `51-agents-cli/01-acl-chat-vs-agents`: AI chatbots vs AI agents, side by side, ~8 min (shared) | GEN | 2026-11-28 | requested (owner 2026-12-09: being built with the free AI Agents & CLI course) | — | browser, GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key) |
| CR-1310 | AI Agents & CLI (premium) | P02 `51-agents-cli/02-acl-tokens-context`: Tokens, context windows and why agents forget, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI |
| CR-1311 | AI Agents & CLI (premium) | P03 `51-agents-cli/03-acl-how-agents-work`: How agents plan, use tools and execute tasks, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code |
| CR-1312 | AI Agents & CLI (premium) | P04 `51-agents-cli/04-acl-local-environment`: Local environment: WSL, macOS or Linux, Git and GitHub, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | terminal, Git, gh |
| CR-1313 | AI Agents & CLI (premium) | P05 `51-agents-cli/04b-acl-cli-container`: All the CLIs in one container (based on the owner's agents-cli image), ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Docker, Dev Containers |
| CR-1314 | AI Agents & CLI (premium) | P06 `51-agents-cli/05-acl-meet-statusdesk`: Meet StatusDesk and the ticket board, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Docker, Git |
| CR-1315 | AI Agents & CLI (premium) | P07 `51-agents-cli/06-acl-cloud-vm`: Optional: a cloud dev VM on AWS or Azure with Terraform, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Terraform, AWS or Azure |
| CR-1316 | AI Agents & CLI (premium) | P08 `51-agents-cli/07-acl-ssh-vscode-remote`: SSH and VS Code Remote: agents on a remote machine, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | VS Code Remote-SSH |
| CR-1317 | AI Agents & CLI (premium) | P09 `51-agents-cli/08-acl-claude-code`: Claude Code: install, configure, fix SD-101, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code |
| CR-1318 | AI Agents & CLI (premium) | P10 `51-agents-cli/09-acl-codex-cli`: OpenAI Codex CLI: install, configure, build SD-102, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Codex CLI |
| CR-1319 | AI Agents & CLI (premium) | P11 `51-agents-cli/10-acl-gemini-cli`: Gemini CLI: install, configure, fix the docs in SD-105, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Gemini CLI |
| CR-1320 | AI Agents & CLI (premium) | P12 `51-agents-cli/11-acl-copilot-cli`: GitHub Copilot CLI: install, configure, cure the flaky test SD-104, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Copilot CLI |
| CR-1321 | AI Agents & CLI (premium) | P13 `51-agents-cli/12-acl-kiro-cli`: Kiro CLI (formerly Amazon Q Developer CLI): harden the Dockerfile in SD-107, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Kiro CLI, Docker, Trivy |
| CR-1322 | AI Agents & CLI (premium) | P14 `51-agents-cli/13-acl-opencode-aider`: OpenCode and Aider: the open-source agents on SD-103, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | OpenCode, Aider |
| CR-1323 | AI Agents & CLI (premium) | P15 `51-agents-cli/14-acl-ollama-local`: Local models with Ollama: privacy, cost and honest limits, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Ollama, OpenCode |
| CR-1324 | AI Agents & CLI (premium) | P16 `51-agents-cli/15-acl-choose-the-tool`: Choosing the tool: one ticket, three agents, measured, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI, Gemini CLI |
| CR-1325 | AI Agents & CLI (premium) | P17 `51-agents-cli/16-acl-agent-files`: Agent Markdown files: what each tool reads by itself, ~12 min (concept) | GEN | 2026-11-28 | planned (awaiting approval) | — | all |
| CR-1326 | AI Agents & CLI (premium) | P20 `51-agents-cli/17-acl-one-agents-md`: One AGENTS.md for every tool (and GEMINI.md, copilot-instructions), ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Codex, Gemini, Copilot, OpenCode, Claude |
| CR-1327 | AI Agents & CLI (premium) | P21 `51-agents-cli/18-acl-skills`: Reusable skills: build a code-review skill and a Docker skill, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI, Gemini CLI |
| CR-1328 | AI Agents & CLI (premium) | P22 `51-agents-cli/19-acl-memory-handover`: Memory and handover: a fresh session continues the work, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code → Codex CLI |
| CR-1329 | AI Agents & CLI (premium) | P23 `51-agents-cli/20-acl-quality-gate`: Is the agent's work good? Tests, a review checklist and evidence, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Git, CI |
| CR-1330 | AI Agents & CLI (premium) | P24 `51-agents-cli/21-acl-cost-tracking`: Cost and tokens per ticket, ~10 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI, Gemini CLI |
| CR-1331 | AI Agents & CLI (premium) | P25 `51-agents-cli/22-acl-master-subagents`: Master agents and native sub-agents, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI, Gemini CLI |
| CR-1332 | AI Agents & CLI (premium) | P26 `51-agents-cli/23-acl-delegation`: Delegation: task IDs, owners, dependencies and acceptance criteria, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | any |
| CR-1333 | AI Agents & CLI (premium) | P27 `51-agents-cli/24-acl-worktrees-parallel`: Parallel agents with git worktrees, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Git worktrees, two CLIs |
| CR-1334 | AI Agents & CLI (premium) | P28 `51-agents-cli/25-acl-cross-tool`: Claude plans, Codex builds, Gemini reviews: cross-tool collaboration, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Claude Code, Codex CLI, Gemini CLI |
| CR-1335 | AI Agents & CLI (premium) | P29 `51-agents-cli/26-acl-failure-recovery`: When an agent breaks the build: revert, root cause, guard, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | Git, CI |
| CR-1336 | AI Agents & CLI (premium) | P31 `51-agents-cli/27-acl-mcp-in-clis`: MCP in your agent CLIs: the GitHub server, read-only, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | GitHub MCP server |
| CR-1337 | AI Agents & CLI (premium) | P32 `51-agents-cli/28-acl-permissions`: Permissions, sandboxes and approvals in each tool, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | all |
| CR-1338 | AI Agents & CLI (premium) | P33 `51-agents-cli/29-acl-secrets-audit`: Secrets hygiene and an audit trail for agent work, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | git, gitleaks, pre-commit |
| CR-1339 | AI Agents & CLI (premium) | P34 `51-agents-cli/30-acl-prompt-injection`: Prompt injection in your repo: spot it and contain it, ~12 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | any (defensive) |
| CR-1340 | AI Agents & CLI (premium) | P35 `51-agents-cli/31-acl-agents-in-ci`: Headless agents in CI: a read-only AI review on every pull request, ~15 min (lab) | GEN | 2026-11-28 | planned (awaiting approval) | — | GitHub Actions, Claude Code / Codex CLI headless |
| CR-1341 | AI Agents & CLI (premium) | P36 `51-agents-cli/32-acl-project-website`: Project: rebuild the public status page with a team of agents, ~20 min (project) | GEN | 2026-11-28 | planned (awaiting approval) | — | two or more CLIs |
| CR-1342 | AI Agents & CLI (premium) | P37 `51-agents-cli/33-acl-project-devops-team`: Capstone: an AI-powered DevOps team ships StatusDesk v1.1, ~25 min (project) | GEN | 2026-11-28 | planned (awaiting approval) | — | all |
| CR-1343 | AI Agents & CLI (premium) | P38 `51-agents-cli/34-acl-final-cleanup`: Final assessment, cleanup and next steps, ~10 min (assess) | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1344 | AI Agents & CLI | StatusDesk repo with per-lesson tags and the ticket board (PROJECT_ARCHITECTURE.md) | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1345 | AI Agents & CLI | Premium starter kit ZIP (STARTER_KIT.md) | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1346 | AI Agents & CLI | Free starter kit ZIP | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1347 | AI Agents & CLI | Cheat sheets: one per CLI + instruction files, memory, skills, orchestration, MCP, security, prompting (PDF) | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1348 | AI Agents & CLI | quiz.json per lesson (both courses) | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1349 | AI Agents & CLI | Assessments: free final + scenario; premium module assessments, final (40), two scenarios | GEN | 2026-11-28 | planned (awaiting approval) | — | — |
| CR-1350 | AI Agents & CLI (premium) | P20b `51-agents-cli/17b-acl-path-rules`: Rules for some folders only: scoped instruction files, ~12 min (lab) | GEN | 2026-11-28 | planned (owner approved) | — | Copilot, Cursor, Kiro |
| CR-1351 | AI Agents & CLI (premium) | P20c `51-agents-cli/17c-acl-commands-prompts`: Your own commands and prompts in Markdown, ~12 min (lab) | GEN | 2026-11-28 | planned (owner approved) | — | Claude Code, Copilot, Codex, OpenCode |
| CR-1352 | AI Agents & CLI (premium) | P20d `51-agents-cli/17d-acl-agent-definitions`: Sub-agents defined in files, ~12 min (lab) | GEN | 2026-11-28 | planned (owner approved) | — | Claude Code, Gemini, Copilot, OpenCode |
| CR-1353 | AI Agents & CLI (premium) | P22a `51-agents-cli/19a-acl-how-agents-remember`: How each agent remembers (instruction, learned and session memory), ~15 min (lab) | GEN | 2026-11-28 | planned (owner approved) | — | Claude, Gemini, Codex, Copilot, Aider, Kiro |
| CR-1354 | AI Agents & CLI (premium) | P22b `51-agents-cli/19b-acl-specs`: Specs before code (requirements, design, tasks), ~12 min (lab) | GEN | 2026-11-28 | planned (owner approved) | — | Kiro, Claude, Codex |
| CR-1355 | AI Agents & CLI (premium) | Printable "Agent .md file map" cheat sheet (A4 + Letter) from TOOL_MATRIX › Agent file map, after verification; attached to P17 `16-acl-agent-files` | GEN | 2026-11-28 | planned (owner approved) | — | all |
| note | AI Agents & CLI (premium) | Module restructured 2026-11-28 (owner "move on"/"yes"): P17 → agent file map, P20 → always-on instructions in every tool, P22 → memory and handover between sessions and tools; P18/P19 Claude deep dives moved to the end of the module as optional. Existing lesson ids kept. | — | 2026-11-28 | — | — | — |
| note | all hands-on lessons | 2026-11-28 owner standard (AGENTS rule 48): hands-on deliveries need the VIDEO_PRODUCTION_STANDARDS §6 checklist + §7 reproducibility PASS before upload; HELD until then: CR-064, CR-156, CR-158. Concept lessons, intros and quizzes unaffected. | — | 2026-11-28 | — | — | — |
| note | K9s | 2026-11-28: CR-504 (L5) redelivered 5:54 with second-context.sh on camera (R-504-1) and the prerequisite on the title card; checked; waiting for the QA gate row | — | 2026-11-28 | — | — | — |
| note | n8n (published) | 2026-11-28: N19 "AI agent" redelivered under rule 53 (19:44: prerequisites by title, own OpenAI key, make-env + compose up, setup-mattermost.sh, n8n owner account, OpenAI credential, all on camera and masked); lab clean; checked. Replaces the published video, lab and quiz (same lesson id) once its QA gate row shows §6 + §7 PASS. | — | 2026-11-28 | — | — | — |
| note | n8n (published) | 2026-11-28: N20 "AI incident triage" redelivered under rule 53 (20:18; setup on camera and masked); lab clean; checked. Replaces the published video, lab and quiz once its QA gate row shows §6 + §7 PASS. | — | 2026-11-28 | — | — | — |
| note | K9s | 2026-11-28: QA gate PASS (§6 + §7, fresh minikube from the lab ZIP): CR-504 (L5), CR-509, CR-510, CR-511 ready. Still §6 FAIL (minor, re-recordings pending): 01–03 and 05–08. CR-500 intro delivered and validated on my side (QA gate row pending). K9s launches when every row passes and the owner approves. | — | 2026-11-28 | — | — | — |
| note | all hands-on lessons | 2026-11-28 owner pacing standard (video standards §10 / rule 54; marketplace rule 48): pacing is part of the §6 gate; most existing terminal scenes are expected to be re-recorded; COMMANDS.md required in every hands-on lab ZIP. | — | 2026-11-28 | — | — | — |
| note | QA gate | 2026-11-28: pacing (rule 54) withdrew "ready" for every hands-on lesson: CR-065, CR-142, CR-504, CR-509, CR-510, CR-511 back to §6 FAIL (their §7 stays valid). Held out of the next upload: CR-065 moved to heldLessons in AI for DevOps AWS/Azure; CR-142 back to planned in Terraform. Concept lessons and intros keep PASS (CR-500, 618, 619, 620, 701, 702). | — | 2026-11-28 | — | — | — |
| note | all lessons | 2026-11-28 owner simplicity standard (video standards §11 / rule 55; marketplace rule 48): simplicity checklist in the §6 gate; simplification/restructuring replacements of published videos need the owner's approval of the correction plan first; new LLMOps recordings paused for a simplicity redesign. | — | 2026-11-28 | — | — | — |
| note | AI for DevOps AWS/Azure (published) | 2026-11-28: video session relays owner approval of the rule-55 simplification plan for LLMOps 04 (Project 1) and 05 (Project 1b): ~50-line basic chatbot core, two providers in 04, same app growing in 05; full re-record in the same folders. Replacement of the published 04/05 waits for (a) the gate PASS and (b) the owner confirming the plan in the marketplace session. 02, 03, 06–09: labels/narration only -> normal replace on QA PASS. | — | 2026-11-28 | — | — | — |
| note | AI for DevOps AWS/Azure + cloud labs (published) | 2026-11-28: video session relays owner approval of simplification corrections: LLMOps 04/05 (one small chatbot), CR-065 Langfuse (same chatbot, self-hosting kept, lighter README path), CR-068 (labels + clean-up scene), 16-cloud-labs/05 and /07 (switched to the small Python apps of their AWS twins), 16-cloud-labs/06 (stays as advanced capstone: labels + beginners-first note), CR-069 (production approval narrated over the pending page). Published replacements of the RESTRUCTURED ones (04, 05, cloud-labs 05, 07) wait for the gate PASS and the owner confirming in the marketplace session (asked 2026-11-28). | — | 2026-11-28 | — | — | — |
| note | AI for DevOps AWS/Azure (published) | 2026-11-29: **owner confirmed directly in the marketplace session** ("yes", answering "a direct yes, approved for the LLMOps 04/05 restructuring"): the restructured LLMOps 04 (Project 1) and 05 (Project 1b) replace the published videos once each row in VIDEO_REVIEW_REPORT.md shows §6 PASS and §7 PASS; same lesson ids, progress kept. Covers 04/05 only (cloud-labs 05 not included; Azure-07 simplification cancelled). | — | 2026-11-29 | — | — | — |
| note | AI for DevOps AWS/Azure (published) | 2026-11-29: owner (directly in the marketplace session): "I want this same video for AWS RAG as well" + projects/ai-devops/output/16-cloud-labs/07-azure-rag-live.mp4 → the AWS RAG lesson (16-cloud-labs/08-aws-rag-live) is remade as the twin of the Azure RAG video (same structure, scenes, pacing, style, on Bedrock), rules 53/54/55; owner-approved replacement of the published 08 (same lesson id) once its QA gate passes. Passed to the video agent. | — | 2026-11-29 | — | — | — |
| note | AI for Everyone 2 | 2026-11-29: QA gate PASS (concept): CR-621, CR-622, CR-703, CR-710 ready. Course 2 has 6 of 7 lessons; 02-privacy-settings not delivered yet (my earlier "all 7" was wrong). | — | 2026-11-29 | — | — | — |
| note | AI for DevOps AWS/Azure | 2026-11-29: owner (in the video session): "yes please generate it for AWS with the same code. it look good" → 16-cloud-labs/08-aws-rag-live becomes the twin of 07-azure-rag-live with the SAME polished web app code, on Bedrock; new in 08: masked AWS sign-in, console tour, hourly cost before apply, paced commands, COMMANDS.md, Dev/DevOps labels, browser test, destroy on camera; same folder/files/lesson id; ETA ~1–2 days incl. gate. The Azure-07 simplification is CANCELLED (07 stays as is). CR-070 pacing offset was a checker bug (fixed 17be9e0); no re-record. | — | 2026-11-29 | — | — | — |
| note | AI for Everyone | 2026-11-29: AIE production paused (owner: focus on paid courses). Course 2 stays "6 of 7 ready"; CR-617 privacy settings needs real masked footage from a live ChatGPT session with the owner (resume list in the video repo projects/ai-devops/docs/courses/ai-for-everyone.md, "Paused, 2026-11-29"). Course 2 not proposed for launch until CR-617 exists. | — | 2026-11-29 | — | — | — |
| note | K9s (free) | 2026-11-29: owner, directly in the marketplace session: "Please don't worry too much 3–5 seconds on screen for k9s. it is a free course" → K9s is EXEMPT from the strict rule-54 dwell time (commands must still be readable, COMMANDS.md stays). Remaining K9s work = content fixes only: L1 R-501-1…5 (Docker/Minikube named, ~/.local/bin, kubectl wording, a real first run, file names), L2–L8 R-K9S-SYS-1 (name the install lesson + show K9s starting), R-K9S-SYS-4 (L4 cheat sheet mention), R-505-1, R-507-1, intro R-500-1/2 (cosmetic). | — | 2026-11-29 | — | — | — |
| note | K9s | 2026-11-29: after the owner exemption, QA gate PASS (§6 + §7): CR-504, CR-509, CR-510, CR-511 ready; CR-500 intro PASS. CR-501 patch in progress (gate on arrival). 02, 03, 05–08 still have R-K9S-SYS-1 open (minor; fix after launch per Option A). | — | 2026-11-29 | — | — | — |
| note | K9s | 2026-11-29: CR-501 lesson 1 patch (7:55) checked on my side: Docker/Minikube/kubectl named with install pages and checked on camera, mkdir -p ~/.local/bin + PATH before k9s version, kubectl explained as the context check, a real first ./setup.sh with an announced cut, correct file names, cheat sheets 1–2 attached. Lab README kubectl row aligned ("for the context check…"); zip rebuilt. Awaiting the QA gate. | — | 2026-11-29 | — | — | — |
| note | Terraform | 2026-11-29: display defect R-RG-1…7: recap heading shows raw marks (e.g. ^your values^) in 7 Terraform lessons (dependency lock file, HCL, IaC tools compared, input variables, string/number/bool, files and project layout, providers and version constraints CR-144). Template fixed for future builds; a slide-only re-record of each recap scene waits with the other corrections. CR-140 and CR-144 are already uploaded into the Coming-soon Terraform courses; they get replaced in place when the fixes land (before launch). | — | 2026-11-29 | — | — | — |
| note | K9s | 2026-11-29: CR-501 QA gate §6 + §7 PASS. Production K9s course (coming_soon) now complete: 12 lessons, 0 planned, 12 videos, captions, quizzes, labs (zip fbb72304), slides 28. Open minor items R-K9S-SYS-1 (02, 03, 05–08), SYS-4, R-505-1, R-507-1, R-500-1/2 fixed after launch (replace on PASS). Awaiting the owner's launch approval. | — | 2026-11-29 | — | — | — |
| note | LLMOps / AI for DevOps AWS+Azure | 2026-11-29: CR-065 Langfuse deferred by the owner ("Later", relayed by the video session; a deferral only keeps it held). Not uploaded: stays in heldLessons (AI for DevOps AWS/Azure) and planned (LLMOps AWS/Azure). CR-142 continues as a scene-only pacing re-record. | — | 2026-11-29 | — | — | — |
| note | LLMOps / AI for DevOps AWS+Azure | 2026-11-29: **owner, directly in the marketplace session, accepts CR-065 Langfuse as delivered** ("I am good with this video 10-llmops-10-observability-langfuse-otel.mp4 we sould not take any action and upload it"). Owner exemption from the rule-54 pacing FAIL (R-PACE-CR-065) and the missing COMMANDS.md for this lesson only; no re-record. Moved from heldLessons into AI for DevOps AWS/Azure (after the eval-gate lesson) and un-planned in LLMOps AWS/Azure; upload at the next production sign-in. Supersedes the "Later" deferral. | — | 2026-11-29 | — | — | — |
| note | LLMOps, AIP-C01 prep, Terraform AWS/Azure (all Coming soon) | 2026-11-29: **owner, directly in the marketplace session, approves as delivered** ("let approve 1 still 4" = items 1–4 of the review list): CR-070 LiteLLM (12:04, delivery 11-29 13:46; R-070-1 clean-up off camera waived), CR-142 tf comments (pacing waived), CR-156 tf input variables and CR-158 string/number/bool (pacing, prerequisite line, R-RG recap marks, R-158-2 "course slides" waived). Not CR-064 Ragas (stays held). Owner exemption for these lessons only; un-planned in their plans; upload at the next production sign-in. A later redelivery that passes the gate still replaces them (rule 48). | — | 2026-11-29 | — | — | — |
| note | Security Fundamentals (Coming soon) | 2026-11-30: CR-704 dsf-identity-mfa delivered 00:15 (5:53, sha 04555a70…). UPLOAD review OK: mp4, captions, PDF, quiz 5 (Q1–4 in video, Q5 "email first" matches narration); beginner wording, every term explained (authentication/authorization, three kinds of proof, MFA), phone masked, demo account on a fictional site, golden rule on codes. Minor idea (not blocking): authenticator apps not mentioned; SMS only. Waiting for the Video QA row (§6) before upload. | — | 2026-11-30 | — | — | — |
| note | K9s Masterclass (published) | 2026-11-30: all 12 K9s videos pass the gate (QA 04d4d50, 350c2aa). Corrected 00, 02, 03, 05, 06, 07, 08 (redelivered 11-30 00:21 / 02:19, zip fbb72304) replace the published files at the next production sign-in (rule 48, same lesson ids). | — | 2026-11-30 | — | — | — |
| note | Terraform AWS/Azure, AI for DevOps AWS | 2026-11-30: owner, directly in the marketplace session ("go with you recommendation"): CR-143 project layout and CR-146 dependency lock file WAIT for the queued fix (Git setup on camera, pacing) and stay planned; CR-135 IaC tools compared stays live, replaced when its pacing fix passes; 16-cloud-labs/04 Bedrock chatbot stays live, fix R-BED-1 (AWS CLI sign-in + required permissions on camera) prioritised. | — | 2026-11-30 | — | — | — |
| note | AI for DevOps AWS (published), AIF-C01 + AIP-C01 prep (Coming soon) | 2026-11-30: 16-cloud-labs/08-aws-rag-live (AWS twin of 07, owner-approved directly 2026-11-29) redelivered 10:20 (16:29), QA §6 PASS + §7 PASS (8b7b7c0), UPLOAD review OK (files complete, no secrets in ZIP). Replaces the published file at the next production sign-in (same lesson id). Note: names the prerequisite "Set up the AWS and Azure CLI for the labs", not delivered yet: add that lesson before this one when it arrives. | — | 2026-11-30 | — | — | — |
| note | AI for DevOps AWS/Azure (published) | 2026-11-30: 16-cloud-labs/01-cloud-cli-setup-live "Set up the AWS and Azure CLI for the labs (live)" (R-SYS-1, 24:00, two skippable parts AWS/Azure) delivered; waiting for QA §6+§7. On PASS: insert as the FIRST lesson of section 4 (AWS "Getting started with Amazon Bedrock", before 04-bedrock-chatbot-live; Azure "Getting started with Microsoft Foundry", before 03-azure-foundry-model-live). Not as planned (published courses never show empty lessons). Also the prerequisite named by 08-aws-rag-live. | — | 2026-11-30 | — | — | — |
| note | all | 2026-11-30 evening: Video QA paused until next week (owner weekly usage limit). Not gated, do NOT upload: CR-145 30-terraform-azure/03-tfz-providers-version-constraints (delivered 20:47). CR-711 held (re-record pending). Waiting list: video repo VIDEO_REVIEW_REPORT.md §2a (commit 4464810). Everything gated today is uploaded (production upload 96aacc9). | — | 2026-11-30 | — | — | — |
| note | Security Fundamentals (Coming soon) | 2026-12-01: all lessons F01–F12 delivered. Live: 11/13. Waiting for QA (paused until next week): CR-711 (re-recorded, self-contained privacy steps; captions verified free of AIE pointers) and CR-712 (checklist + next steps). Launch blocker: course intro F00 (CR-700) not started (rule 36, premium intro ≥90/100). Then owner approval to launch. | — | 2026-12-01 | — | — | — |
| note | AIF-C01 prep (Coming soon), AI-901 prep | 2026-12-02: video coordinator relays an owner decision made in the video session: AIF-C01 launches once the CR-1218 trailer passes QA; labs CR-1219–1222 are added afterwards as new lessons as each one passes (~1–1.5 days); AI-901 (re-records 04–06, lessons 07–15, CR-1223–1227) follows, ~4–5 days, not today. Marketplace side: the launch itself still needs the owner's direct "launch" in this session (relayed approvals don't open owner gates); 11 QA-passed AIF-C01 lessons wait for the next sign-in code. | — | 2026-12-02 | — | — | — |

| note | AIF-C01, Security Fundamentals, Use AI Safely, AI-901 | 2026-12-02: owner, directly: "let focus and finish all these Almost ready (Coming soon) first so that we can launch all of them today". Priority order sent to the video coordinator: CR-1218 AIF-C01 trailer → CR-700 Security Fundamentals intro → CR-617 + CR-1228 Use AI Safely (missing lesson + intro) → CR-1219–1222 AIF-C01 labs → AI-901 (04–06 re-records, 07–15, CR-1223–1227; ~4–5 days, not today). | — | 2026-12-02 | — | — | — |
| note | AIF-C01 prep (Coming soon) | 2026-12-02: owner, directly in the marketplace session: "let wait for Hands-on lab". AIF-C01 launch now WAITS for CR-1219–1222 to pass QA (replaces the earlier launch-with-trailer decision). Trailer CR-1218 passed (91/100); its "41 video lessons" line should be re-recorded to 45 before launch if it can be done alongside the labs. | — | 2026-12-02 | — | — | — |
| note | all courses | 2026-12-02: owner approved ("go") the two-version intro standard: public trailer only as the course page promo (plan `intro.promoFolder`, publisher e06f7ed), welcome lesson inside the course without enrol/price/site wording. Every new intro (incl. CR-1223 AI-901, CR-1228 Use AI Safely and all masterclass/prep intros) is delivered in both versions. Security Fundamentals launches now with its current intro; the welcome version swaps in later. | — | 2026-12-02 | — | — | — |
| note | AI-901 prep (Coming soon) | 2026-12-02: owner, directly in the marketplace session, after reviewing the three videos: "we should not re-record these videos" — CR-1138, CR-1139, CR-1140 (04–06) approved AS DELIVERED, QA finding R-DRILL-SYS-1 waived for them; re-records cancelled. Standing owner rule from the same message: "before asking for recording, sent it to me for review first" — any re-record or correction request goes to the owner for review BEFORE it is requested from the video team. | — | 2026-12-02 | — | — | — |
| note | several (owner review, rule 57) | 2026-12-02: owner "go with your recommendation". Accepted as delivered: R-1232-1 (Azure welcome grid), R-1233-1 (n8n welcome "next lesson", accurate in context), Security Fundamentals welcome "last lesson", R-1222-2 (tmux clear on camera; kit fix for new builds), R-1222-3 (long comment lines; width check for new builds), R-1219-1 (12a "40 tokens", self-consistent). Fix approved: AIF-C01 03 course map only (count 45, remove the non-existent "practice set per domain" promise), delivered in place. | — | 2026-12-02 | — | — | — |

- 2026-12-02 · Owner decision (rule 57): R-1134-1 (AI-901 00 cert-and-audience, 3:08–3:22, "study guide next") and R-1137-1 (AI-901 03 course map, 1:06–1:50, checklist column ~22 px) **accepted as delivered**, no re-record ("those 2 videos looks good. please move on"). Video coordinator informed.

- 2026-12-02 · **AI Engineering path approved** (courses/ai-engineering/AI_ENGINEERING_PLAN.md): 01 Prompt Engineering,
  03 Agent Productivity, 04 Agent Engineering, 05 AI Full-Stack (02 = existing AI Agents & CLI). Production order: after
  the current paid backlog, course 01 first with 2 pilot lessons (one beginner, one advanced) for owner review. Covers and
  lesson lists come from the course agent first; no recording before the pilot lessons are specified.
- 2026-12-03 · **Owner rule-57 decision: "Go with your recommendations"** on the spoken-symbol and drift findings.
  Approved one-scene corrections (redeliver in place, Video QA PASS before upload or replacement): CR-722 threat modeling
  Q3 3:58; CR-728 SBOM/VEX Q2 3:59; dso-container-attack-surface 5:01 ("about 970"; held out of the upload until fixed);
  aws-ai-services-map Q4; llmops-10 8:28; llmops-15 10:50; n20 3:34; R-717-1 devops-vs-devsecops drawing (8 loop stages).
  Accepted as is: code/path/key readings (K9s keys, ~/.claude, *, #, URL "slash"), n20 18:27, R-717-2 and R-726-1 (notes
  in the lesson descriptions), R-719-1, VS Code 03 empty editor (3:37, 5:51). Owner spot-checks later, no change now:
  empty editor in agent-vs-chatbot 8:52, devops-before-ai 4:24, devops-with-ai 6:22.
- 2026-12-03 · **Security Fundamentals (free, live): owner decisions (to the video team, ~22:20).** (1) Re-record
  `11-dsf-ai-security-safe-use` s03/s04 (chat box clips the prompt, ~0:45–1:50) with the fixed chat template; replace in
  place after QA PASS. (2) "I am not seeing a lot of AI involved": add new beginner lessons about AI and security, delivered
  lessons unchanged, absolute-beginner rules, each with a short real demo (rule 61). Planned below as a new section
  "AI and your security" placed before `12-dsf-checklist-next-steps`. Scams, deepfakes, privacy settings and "what never to
  type" are already taught in the free **Use AI Safely** course (33-aie-2-safety/01, 02, 04, 05), so they are not repeated
  here: lesson F17 links to it and the course gets it as a related course. Published course: the lessons are added through a
  draft revision once delivered and QA-passed (no planned lessons in a published course); the welcome (CR-700/CR-1230) states
  12 lessons and must be revisited (rule 36) when they land.

| CR | Course | Title | Folder | Demo (rule 61) | Status |
|---|---|---|---|---|---|
| CR-1356 | Security Fundamentals | Where your words go when you chat with AI: data, storage and who can see it | `39-devsecops-foundations/13-dsf-ai-data-flow` | Browser: a free assistant's data and history settings, a chat deleted and checked | requested (owner 2026-12-03) |
| CR-1357 | Security Fundamentals | Prompt injection in plain words: hidden instructions in a page or an email | `39-devsecops-foundations/14-dsf-prompt-injection-basics` | Browser: a harmless test page with hidden text, summarised by an assistant; spot and ignore the hidden instruction | requested (owner 2026-12-03) |
| CR-1358 | Security Fundamentals | Ask AI about a suspicious message, safely: what it can tell you and how you verify | `39-devsecops-foundations/15-dsf-ai-check-message` | Browser: paste a synthetic phishing text (never click), read the AI's view, verify on the official site | requested (owner 2026-12-03) |
| CR-1359 | Security Fundamentals | AI at work: approved tools, company rules and "shadow AI" | `39-devsecops-foundations/16-dsf-ai-at-work` | Browser: a sample company AI policy and a data label (public / internal / confidential) applied to three prompts | requested (owner 2026-12-03) |
| CR-1360 | Security Fundamentals | When AI can act for you: agents, permissions and saying no | `39-devsecops-foundations/17-dsf-ai-agents-permissions` | Browser: an assistant's connected-apps screen; least privilege applied (links lesson 08); pointer to Use AI Safely | requested (owner 2026-12-03) |
| CR-1361 | Security Fundamentals | AI that writes code: why it can be insecure, and how teams check it | `39-devsecops-foundations/18-dsf-ai-written-code` | Browser: an assistant writes a tiny login form; a free online checker / a person's review finds the missing check (no install) | requested (owner 2026-12-03) |
- 2026-12-04 · **Rule 62 (owner): certification courses are console-only; Terraform demos move to the Terraform courses.**
  Owner approved the plan ("okay good plan"). Survey: video repo `projects/ai-devops/docs/courses/cert-console-only-survey.md`
  (fac3df7c). Console versions replace in place (same CR, folder, lesson id) after the Terraform takes are copied to a
  holding folder: AIF-C01 16a (CR-1220, drop s10–s13, console version test), 21a (CR-1221, drop s09–s12, playground + trace),
  AI-901 07 (CR-1141, portal: resource, project, deployments, roles), 08 (CR-1142, endpoint/key from the portal, masked),
  14 (CR-1148, portal delete + purge, quiz Q3 reworded); AI-901 09–13 lab ZIPs repacked without terraform/ (no re-record).
  The Terraform material feeds the Terraform courses' existing planned lessons, built to the full Terraform standard (whole
  lifecycle, not a clip): AI-901 07/08/14 scenes → **CR-255** `30-terraform-azure/43-tfz-ai-platform-foundations-as-code`;
  AIF-C01 21a scenes → **CR-258** `29-terraform-aws/45-tfa-guardrails-as-code`; AIF-C01 16a scenes → new **CR-1362**
  `29-terraform-aws/45b-tfa-prompt-management-as-code` (after guardrails). AIP-C01 / AI-103 specs: the 4 reused
  Terraform-based videos (16-cloud-labs/05, 07, 08; 26-llmops/11) get new console-only certification lessons (CRs assigned
  when the specs are updated).
- 2026-12-04 · **Owner decision: "I don't want to re-record and above now. keep those please."** No partial re-records
  for now; kept as delivered: AI for Beginners 08 practice-screen label (CR-614, s05/s06), Security Fundamentals 11
  practice-screen label (CR-711), CR-825 pipeline-threats s05 GitHub runner line, CR-798 mTLS missing "is it worth it?"
  scene. CR-614 and CR-798 are marked ready as delivered. Non-video items (titles, quiz additions, demos, tool fix, quiz
  batch, palette, LLMOps 12 probe, minor accepts) still await the owner's answer.
- 2026-12-04 · **DevOps catalogue expansion (owner): plan 22 new paid courses, list as Coming soon, NO video production
  yet.** Plans generated by `courses/devops-catalog/build_plans.py` (441 lessons, folders reserved 64-github-actions …
  85-kafka). Review page https://claude.ai/artifact/Fdt1Vb7AyT8XMyP6dftgd6. Next: owner approves list/levels/prices →
  covers `blueprint-<key>` rendered for approval (rule 17) → Coming soon listing (rule 39). No CRs are opened for the video
  team until the owner starts production.
- 2026-12-04 · **DevOps catalogue listed.** Owner: "everything looks good. move on". Covers released
  (`release-2026-12-04-catalog-covers`, commit 2b6b77a; rollback `release-2026-12-03-ai-eng-covers`); categories `career` and
  `devops-foundations` created; all 22 courses live on production as Coming soon (Notify me, no purchase). No video
  production until the owner starts it.
- 2026-12-04 · **Prompt Engineering Masterclass retargeted DevOps-first (owner).** Live as Coming soon under the new title
  "Prompt Engineering Masterclass for DevOps: From Beginner to Advanced" ($49.99, 56 lessons + welcome, same lesson ids);
  the 9 renamed modules' empty old sections were pruned. CURRICULUM_01_PROMPT_ENGINEERING.md is superseded by the plan.
- 2026-12-06 · **Owner: "all recommendations except the trailer".** Approved: AI for Absolute Beginners lesson 06 retitled
  (no "sign up free") and the course launched at the next sign-in; 14 demo lessons (9 DevSecOps incl. the Linkerd install,
  5 AI ops; CR-1363–1376 below); publisher holds planned lessons even when a video is present; quiz-bank rebalance batch for
  delivered banks (bank-only questions, same conditions as 2026-12-03); darker kicker orange for new builds only; LLMOps 12
  probe run (a few cents); minor findings accepted as delivered (R-761-1, R-1004-1/2, R-776-1 and its 6 lessons, R-770-2,
  R-1027-1, R-1042-1, R-1360-2, R-722-2, the 7 "e.g." spots, disclaimer title cards, cue animations, chapter order in 3
  videos, 5 quiz overlaps, AIF-C01 16a chapter jump), with description notes for R-1003-1, R-770-1, R-1143-1, R-1037-1 and
  R-779-1 (Cloud Engineering). NOT approved: the Security Fundamentals promo trailer stays as it is.

| CR | Course | Title | Folder (after) |
|---|---|---|---|
| CR-1363 | DevSecOps AWS+Azure | Hands-on: one finding from CVE to priority with CVSS, EPSS, KEV and VEX | `40-devsecops-shared/18d-dso-demo-cve-to-priority` (S02, after gates) |
| CR-1364 | DevSecOps AWS+Azure | Hands-on: five scanners, five kinds of findings | `40-devsecops-shared/18e-dso-demo-five-scanners` |
| CR-1365 | DevSecOps AWS+Azure | Hands-on: a security gate, and an exception that expires | `40-devsecops-shared/18f-dso-demo-gate-exception` |
| CR-1366 | DevSecOps AWS+Azure | Hands-on: defence in depth on ShopStack | `40-devsecops-shared/09d-dso-demo-defence-in-depth` (S01, after AI teammate) |
| CR-1367 | DevSecOps AWS+Azure | Hands-on: hashes and signatures with OpenSSL | `40-devsecops-shared/65d-dso-demo-hashes-signatures` (after crypto foundations) |
| CR-1368 | DevSecOps AWS+Azure | Hands-on: watch a TLS and an mTLS handshake with curl | `40-devsecops-shared/67d-dso-demo-tls-handshake` (after TLS and mTLS) |
| CR-1369 | DevSecOps AWS+Azure | Hands-on: harden the front door and read real DNS records | `40-devsecops-shared/85d-dso-demo-front-door-dns` (after DNS and ingress) |
| CR-1370 | DevSecOps AWS+Azure | Hands-on: read the audit log and check upgrade skew | `40-devsecops-shared/81d-dso-demo-audit-log` (after audit and upgrades) |
| CR-1371 | DevSecOps AWS+Azure | Hands-on: mTLS between pods with Linkerd | `40-devsecops-shared/86d-dso-demo-linkerd-mtls` (after mTLS and mesh) |
| CR-1372 | AI ops AWS+Azure | Hands-on: agent state, long-term memory and a retention job | `43-aiops-shared/28d-aio-demo-state-memory` |
| CR-1373 | AI ops AWS+Azure | Hands-on: an agent registry and its quarterly review | `43-aiops-shared/30d-aio-demo-agent-registry` |
| CR-1374 | AI ops AWS+Azure | Hands-on: a risk register from a real evaluation failure | `43-aiops-shared/41d-aio-demo-risk-register` |
| CR-1375 | AI ops AWS+Azure | Hands-on: from NIST AI RMF and the EU AI Act to evidence | `43-aiops-shared/42d-aio-demo-frameworks-evidence` |
| CR-1376 | AI ops AWS+Azure | Hands-on: the weekly AI operations review page | `43-aiops-shared/43d-aio-demo-ops-review` |
| CR-1377 | AI for Everyone 3: Talk to AI: Everyday Requests | Welcome: what you'll be able to do (intro, public preview; made last, once lessons 01-10 are delivered) | `34-aie-3-everyday-requests/00-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved aie-3 production 2026-12-07) |
| CR-1378 | AI for Everyone 3: Talk to AI: Everyday Requests | Public course trailer (promo, like aie-1's) | `34-aie-3-everyday-requests/promo-trailer` | new | 1 | GEN | 2026-12-07 | requested (owner approved aie-3 production 2026-12-07) |
| CR-1379 | Free AI: Agents & MCP Explained | Welcome: what you will understand by the end (concept, rule 50 animation; priority 1) | `87-free-agents-mcp/00-faa-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1380 | Free AI: Agents & MCP Explained | Tool use and function calling: how an agent actually does things (concept, rule 50 animation; priority 1) | `87-free-agents-mcp/03-faa-tool-use` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1381 | Free AI: Agents & MCP Explained | Multi-agent systems: when several agents work together (concept, rule 50 animation; priority 1) | `87-free-agents-mcp/05-faa-multi-agent` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1382 | Free AI: Agents & MCP Explained | Continue learning: AI for DevOps on AWS or Azure (concept, rule 50 animation; priority 1) | `87-free-agents-mcp/99-faa-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1383 | Free AI: RAG Explained | Welcome: what you will understand by the end (concept, rule 50 animation; priority 2) | `88-free-rag/00-far-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1384 | Free AI: RAG Explained | Continue learning: AI for DevOps on AWS or Azure (concept, rule 50 animation; priority 2) | `88-free-rag/99-far-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1385 | Free AI: AI in Production | Welcome: what you will understand by the end (concept, rule 50 animation; priority 3) | `89-free-ai-production/00-fap-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1386 | Free AI: AI in Production | Continue learning: AI for DevOps on AWS or Azure (concept, rule 50 animation; priority 3) | `89-free-ai-production/99-fap-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1387 | Free AI: How AI Works | Welcome: what you will understand by the end (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/00-fah-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1388 | Free AI: How AI Works | How a large language model actually works (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/06-fah-how-an-llm-works` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1389 | Free AI: How AI Works | Context windows and memory: why long chats forget (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/09-fah-context-windows` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1390 | Free AI: How AI Works | How models are trained and fine-tuned (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/10-fah-training-fine-tuning` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1391 | Free AI: How AI Works | Images, voice and video: multimodal AI (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/14-fah-multimodal` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1392 | Free AI: How AI Works | Open, closed and local models (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/15-fah-open-closed-local` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1393 | Free AI: How AI Works | Bias, privacy and responsible AI (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/16-fah-responsible-ai` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1394 | Free AI: How AI Works | Continue learning: AI for DevOps, or the AWS AI Practitioner and Azure AI-901 exam prep courses (concept, rule 50 animation; priority 4) | `86-free-how-ai-works/99-fah-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1395 | Free AI: Prompt Engineering Starter | Welcome: what you will understand by the end (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/00-fps-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1396 | Free AI: Prompt Engineering Starter | A good prompt has four parts: role, task, context, format (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/02-fps-four-parts` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1397 | Free AI: Prompt Engineering Starter | Zero-shot, few-shot and roles: show the AI what good looks like (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/03-fps-examples-roles` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1398 | Free AI: Prompt Engineering Starter | Step-by-step reasoning and thinking models (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/04-fps-reasoning` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1399 | Free AI: Prompt Engineering Starter | Context engineering: the right information, not more words (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/05-fps-context-engineering` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1400 | Free AI: Prompt Engineering Starter | Prompt injection explained simply (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/06-fps-prompt-injection` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1401 | Free AI: Prompt Engineering Starter | Continue learning: AI for DevOps on AWS or Azure (concept, rule 50 animation; priority 5) | `90-free-prompt-starter/99-fps-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1402 | Free AI: AI Automation Explained | Welcome: what you will understand by the end (concept, rule 50 animation; priority 6) | `91-free-ai-automation/00-fau-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1403 | Free AI: AI Automation Explained | AI workflows vs AI agents: fixed steps or an AI that decides (concept, rule 50 animation; priority 6) | `91-free-ai-automation/01-fau-workflows-vs-agents` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1404 | Free AI: AI Automation Explained | Where AI fits in an automation: summarise, classify, suggest (concept, rule 50 animation; priority 6) | `91-free-ai-automation/05-fau-ai-steps` | new | 6 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1405 | Free AI: AI Automation Explained | Continue learning: AI-Powered DevOps Automation with n8n (concept, rule 50 animation; priority 6) | `91-free-ai-automation/99-fau-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner approved 2026-12-07) |
| CR-1406 | Free AI: AI .md Files Explained | Welcome: what you will understand by the end (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/00-fmd-welcome` | new | 3 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1407 | Free AI: AI .md Files Explained | What an instruction file is, and why AI agents read it (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/01-fmd-what-is-an-instruction-file` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1408 | Free AI: AI .md Files Explained | AGENTS.md, CLAUDE.md, GEMINI.md and Copilot instructions: which tool reads which (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/02-fmd-which-tool-reads-which` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1409 | Free AI: AI .md Files Explained | SKILL.md: packaging a repeatable workflow (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/04-fmd-skill-files` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1410 | Free AI: AI .md Files Explained | MEMORY.md: what to remember, and how agents pick up where others stopped (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/06-fmd-memory-files` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1411 | Free AI: AI .md Files Explained | Writing good instruction files: short, specific, testable rules (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/08-fmd-good-instructions` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1412 | Free AI: AI .md Files Explained | Keep secrets out, and spot prompt injection in files (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/09-fmd-security` | new | 6 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1413 | Free AI: AI .md Files Explained | Continue learning: AI for DevOps on AWS or Azure (concept, rule 50 animation; priority 7) | `92-free-ai-md-files/99-fmd-continue-learning` | new | 2 | GEN | 2026-12-07 | requested (owner 2026-12-07: hold lifted, "please move on with this"; after the six free courses) |
| CR-1414 | Free AI: Agents & MCP Explained | Inside an AI agent: what happens when you give it a task (16:9 concept, rule 50; REPLACES the social short, owner 2026-12-07; priority 1) | `87-free-agents-mcp/01-faa-inside-an-agent` | new | 4 | GEN | 2026-12-07 | requested (owner 2026-12-07) |
| CR-1415 | Free AI: RAG Explained | What is RAG? An AI that looks things up before it answers (16:9 concept, rule 50; REPLACES the social short; priority 2) | `88-free-rag/01-far-what-is-rag` | new | 4 | GEN | 2026-12-07 | requested (owner 2026-12-07) |
| CR-1416 | Free AI: How AI Works | AI hallucinations: why AI can sound sure and still be wrong (16:9 concept, rule 50; REPLACES the social myth short; priority 4) | `86-free-how-ai-works/12-fah-hallucinations` | new | 5 | GEN | 2026-12-07 | requested (owner 2026-12-07) |
- 2026-12-06 · Owner: Security Fundamentals welcome keeps "ninety-one quiz questions" after the quiz-bank growth to ~109 (understates; no re-voice). Trailer unchanged.


## Free AI tool courses (owner 2026-12-08, free, absolute beginners; local AI = technical beginner): CR-1417 … CR-1485

Plan and covers: https://claude.ai/artifact/6BVXqAjnsCtFk8C72Hia9E · plans built by `courses/free-ai/build_tool_plans.py` ·
the AI code editor course is PARKED (owner 2026-12-08). Waves: 1 Gemini Notebook, Perplexity, Copilot · 2 Canva AI, Claude,
Meta Muse · 3 Run AI on Your Own Computer. Every lesson:
- **Facts re-checked on recording day** on the tool's official pages (names, free limits, regions, ages; checked 2026-12-08:
  NotebookLM is now "Gemini Notebook" (2026-07-16); Microsoft merged its Copilot apps (Aug 2026) and removed some free features;
  Claude is 18+; Canva free = up to 20 AI uses; the Muse agent is US/Canada only). Show a check date on comparisons and limits;
  never speak prices.
- **Free plan only** for hands-on steps; a paid feature appears once, labelled, never needed (Copilot lesson 07 is watch-only,
  Microsoft 365). Muse lesson 05: real demo only with a US/Canada account, otherwise an animated walk-through.
- **Rule 50 animation** for every concept; **rule 48 pacing** for every click; demo accounts only, no personal data on screen;
  **no product logos** in our own graphics; 16:9 only (rule 51).
- Quiz per lesson (rule 37), PDF slides; lab ZIP with README and COMMANDS.md only for the local-AI hands-on lessons (03-07).
- Welcome (00) made last; each closer (99) names only PUBLISHED courses.

| CR | Course | Lesson | Folder | Type | Min | Owner | Date | Status |
|---|---|---|---|---|---|---|---|---|
| CR-1417 | Free AI tools: Gemini Notebook for Beginners | Welcome: your own research assistant (intro, public preview, made last; wave 1) | `93-free-gemini-notebook/00-fgn-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1418 | Free AI tools: Gemini Notebook for Beginners | What Gemini Notebook is (formerly NotebookLM), and why it answers from your sources (concept, rule 50 animation; wave 1) | `93-free-gemini-notebook/01-fgn-what-it-is` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1419 | Free AI tools: Gemini Notebook for Beginners | Create your first notebook and add sources (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/02-fgn-first-notebook` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1420 | Free AI tools: Gemini Notebook for Beginners | Ask questions and check every citation (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/03-fgn-ask-and-check` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1421 | Free AI tools: Gemini Notebook for Beginners | Audio Overviews: turn your notes into a podcast (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/04-fgn-audio-overviews` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1422 | Free AI tools: Gemini Notebook for Beginners | Study tools: quizzes, flashcards and mind maps (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/05-fgn-study-tools` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1423 | Free AI tools: Gemini Notebook for Beginners | Reports, slide decks and Video Overviews (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/06-fgn-reports-slides-video` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1424 | Free AI tools: Gemini Notebook for Beginners | Use your notebooks in the Gemini app and on your phone (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/07-fgn-gemini-app-phone` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1425 | Free AI tools: Gemini Notebook for Beginners | Privacy and limits: what to upload and what never to (hands-on screen walkthrough, every click, free plan only; wave 1) | `93-free-gemini-notebook/08-fgn-privacy-limits` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1426 | Free AI tools: Gemini Notebook for Beginners | Continue learning: how this works, and where it leads (concept, rule 50 animation; wave 1) | `93-free-gemini-notebook/99-fgn-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1427 | Free AI tools: Perplexity Explained | Welcome: answers with their sources (intro, public preview, made last; wave 1) | `94-free-perplexity/00-fpx-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1428 | Free AI tools: Perplexity Explained | Search engine, chat assistant or AI search: the difference (concept, rule 50 animation; wave 1) | `94-free-perplexity/01-fpx-search-vs-chat` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1429 | Free AI tools: Perplexity Explained | Your first search, no account needed (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/02-fpx-first-search` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1430 | Free AI tools: Perplexity Explained | Read the sources: open the numbered citations and check them (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/03-fpx-read-sources` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1431 | Free AI tools: Perplexity Explained | Follow-up questions and choosing where it searches (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/04-fpx-follow-ups-focus` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1432 | Free AI tools: Perplexity Explained | Fact-check a news claim step by step (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/05-fpx-fact-check` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1433 | Free AI tools: Perplexity Explained | Upload a file or a photo, and Spaces (free limits) (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/06-fpx-files-spaces` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1434 | Free AI tools: Perplexity Explained | The Comet browser: what it can see, and careful use (hands-on screen walkthrough, every click, free plan only; wave 1) | `94-free-perplexity/07-fpx-comet-browser` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1435 | Free AI tools: Perplexity Explained | Continue learning: why AI can be wrong, and where to go next (concept, rule 50 animation; wave 1) | `94-free-perplexity/99-fpx-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1436 | Free AI tools: Microsoft Copilot for Beginners | Welcome: Copilot in your day (intro, public preview, made last; wave 1) | `95-free-copilot/00-fcp-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1437 | Free AI tools: Microsoft Copilot for Beginners | The one Copilot app: web, phone and Windows (concept, rule 50 animation; wave 1) | `95-free-copilot/01-fcp-one-app` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1438 | Free AI tools: Microsoft Copilot for Beginners | Your first chat and web answers with sources (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/02-fcp-first-chat` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1439 | Free AI tools: Microsoft Copilot for Beginners | Talk to it and show it: voice, camera and screen (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/03-fcp-voice-vision` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1440 | Free AI tools: Microsoft Copilot for Beginners | Create images and edit them (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/04-fcp-images` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1441 | Free AI tools: Microsoft Copilot for Beginners | Summarise a file and draft from it (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/05-fcp-files` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1442 | Free AI tools: Microsoft Copilot for Beginners | Copilot in the Edge browser: summarise any page (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/06-fcp-edge` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1443 | Free AI tools: Microsoft Copilot for Beginners | Copilot in Word, Excel and Outlook (needs Microsoft 365) (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/07-fcp-office-apps` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1444 | Free AI tools: Microsoft Copilot for Beginners | Privacy, age rules and your history (hands-on screen walkthrough, every click, free plan only; wave 1) | `95-free-copilot/08-fcp-privacy` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1445 | Free AI tools: Microsoft Copilot for Beginners | Continue learning: from using Copilot to the AI behind it (concept, rule 50 animation; wave 1) | `95-free-copilot/99-fcp-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1446 | Free AI tools: Canva AI for Beginners | Welcome: design without being a designer (intro, public preview, made last; wave 2) | `96-free-canva-ai/00-fca-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1447 | Free AI tools: Canva AI for Beginners | What Canva AI does, the Pro crown and your free AI uses (concept, rule 50 animation; wave 2) | `96-free-canva-ai/01-fca-what-it-does` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1448 | Free AI tools: Canva AI for Beginners | Describe a poster and get an editable design (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/02-fca-describe-a-poster` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1449 | Free AI tools: Canva AI for Beginners | Write the words with AI and fix the tone (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/03-fca-write-with-ai` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1450 | Free AI tools: Canva AI for Beginners | Create an image and edit it (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/04-fca-images` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1451 | Free AI tools: Canva AI for Beginners | A presentation from one prompt (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/05-fca-presentation` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1452 | Free AI tools: Canva AI for Beginners | One post, every social size (the free way) (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/06-fca-social-sizes` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1453 | Free AI tools: Canva AI for Beginners | Translate a design, and who owns AI images (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/07-fca-translate-rights` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1454 | Free AI tools: Canva AI for Beginners | Share, download and print (hands-on screen walkthrough, every click, free plan only; wave 2) | `96-free-canva-ai/08-fca-share-print` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1455 | Free AI tools: Canva AI for Beginners | Continue learning: the AI behind the designs (concept, rule 50 animation; wave 2) | `96-free-canva-ai/99-fca-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1456 | Free AI tools: Claude for Everyday Work | Welcome: an assistant for reading and writing (intro, public preview, made last; wave 2) | `97-free-claude/00-fcl-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1457 | Free AI tools: Claude for Everyday Work | Sign up, the free plan and the privacy setting (concept, rule 50 animation; wave 2) | `97-free-claude/01-fcl-sign-up-privacy` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1458 | Free AI tools: Claude for Everyday Work | Write better emails and letters, and change the tone (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/02-fcl-emails-letters` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1459 | Free AI tools: Claude for Everyday Work | Long documents: upload a PDF, summarise it, ask questions (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/03-fcl-long-documents` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1460 | Free AI tools: Claude for Everyday Work | Analyse a small spreadsheet and make a chart (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/04-fcl-spreadsheet` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1461 | Free AI tools: Claude for Everyday Work | Make a document or a simple page you can share (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/05-fcl-make-documents` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1462 | Free AI tools: Claude for Everyday Work | Projects and memory: keep your work together (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/06-fcl-projects-memory` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1463 | Free AI tools: Claude for Everyday Work | Web search, and checking what it tells you (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/07-fcl-search-check` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1464 | Free AI tools: Claude for Everyday Work | Voice and the phone app (hands-on screen walkthrough, every click, free plan only; wave 2) | `97-free-claude/08-fcl-voice-phone` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1465 | Free AI tools: Claude for Everyday Work | Continue learning: how AI assistants work, and where to go next (concept, rule 50 animation; wave 2) | `97-free-claude/99-fcl-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1466 | Free AI tools: Meta Muse Explained | Welcome: what you'll be able to do (intro, public preview, made last; wave 2) | `98-free-meta-muse/00-fmu-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1467 | Free AI tools: Meta Muse Explained | One name, two things: the Muse agent and the Muse models (concept, rule 50 animation; wave 2) | `98-free-meta-muse/01-fmu-two-things` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1468 | Free AI tools: Meta Muse Explained | Meet the models: Wonder, Spark, Ember and Glimmer (concept, rule 50 animation; wave 2) | `98-free-meta-muse/02-fmu-the-models` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1469 | Free AI tools: Meta Muse Explained | Your first conversation with Muse (hands-on screen walkthrough, every click, free plan only; wave 2) | `98-free-meta-muse/03-fmu-first-conversation` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1470 | Free AI tools: Meta Muse Explained | How a personal agent works (concept, rule 50 animation; wave 2) | `98-free-meta-muse/04-fmu-how-agents-work` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1471 | Free AI tools: Meta Muse Explained | Watch the Muse agent do a real task (hands-on screen walkthrough, every click, free plan only; wave 2) | `98-free-meta-muse/05-fmu-agent-demo` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1472 | Free AI tools: Meta Muse Explained | Staying in control: permissions, approvals and your data (hands-on screen walkthrough, every click, free plan only; wave 2) | `98-free-meta-muse/06-fmu-stay-in-control` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1473 | Free AI tools: Meta Muse Explained | Open models: what Muse Glimmer and Muse Spark Open mean for you (concept, rule 50 animation; wave 2) | `98-free-meta-muse/07-fmu-open-models` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1474 | Free AI tools: Meta Muse Explained | Muse, ChatGPT, Gemini or Claude: choosing the right assistant (hands-on screen walkthrough, every click, free plan only; wave 2) | `98-free-meta-muse/08-fmu-choose-assistant` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1475 | Free AI tools: Meta Muse Explained | Continue learning: from agents you use to agents you build (concept, rule 50 animation; wave 2) | `98-free-meta-muse/99-fmu-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1476 | Free AI tools: Run AI on Your Own Computer | Welcome: AI that never leaves your computer (intro, public preview, made last; wave 3) | `99-free-local-ai/00-flo-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1477 | Free AI tools: Run AI on Your Own Computer | Why run AI locally: privacy, offline, cost (concept, rule 50 animation; wave 3) | `99-free-local-ai/01-flo-why-local` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1478 | Free AI tools: Run AI on Your Own Computer | Model sizes in plain words: picking a model your laptop can run (concept, rule 50 animation; wave 3) | `99-free-local-ai/02-flo-model-sizes` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1479 | Free AI tools: Run AI on Your Own Computer | Install LM Studio and chat offline (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/03-flo-lm-studio` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1480 | Free AI tools: Run AI on Your Own Computer | The Ollama desktop app (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/04-flo-ollama` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1481 | Free AI tools: Run AI on Your Own Computer | Try other models: Gemma, Qwen, Llama and Muse Glimmer (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/05-flo-other-models` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1482 | Free AI tools: Run AI on Your Own Computer | Chat with your own documents, privately (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/06-flo-your-documents` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1483 | Free AI tools: Run AI on Your Own Computer | A first look at the local API (optional) (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/07-flo-local-api` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1484 | Free AI tools: Run AI on Your Own Computer | Safe downloads: where models come from and their licences (hands-on screen walkthrough, every click, free plan only; wave 3) | `99-free-local-ai/08-flo-safe-downloads` | new | 6 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |
| CR-1485 | Free AI tools: Run AI on Your Own Computer | Continue learning: from running models to building with them (concept, rule 50 animation; wave 3) | `99-free-local-ai/99-flo-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "go with recommendations") |


## Paid beginner courses (owner 2026-12-08, Coming soon): CR-1486 … CR-1545

Plans built by `courses/beginners/build_plans.py`. The seven "<Tech> for Beginners" courses REUSE the first modules of their
full course (same videos and lesson folders, nothing to re-record) and need only a NEW unique welcome (rule 36) and a NEW
closing lesson that names the full course; their reused planned lessons arrive with the full course's own requests. The
three new courses (AI at Work, Private AI, AI for Small Business) are complete projects built on free tool plans (Claude
18+; Canva free AI uses; Gemini Notebook; Copilot free app), rule 48 pacing, rule 50 animation for any concept, no product
logos, 16:9. Order: AWS and Azure for Beginners welcomes and closers FIRST (all their other lessons are already published),
then AI at Work, then the rest. No DevSecOps beginner course (owner 2026-12-08).

| CR | Course | Lesson | Folder | Type | Min | Owner | Date | Status |
|---|---|---|---|---|---|---|---|---|
| CR-1486 | Paid beginners: AI for DevOps on AWS for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/ai-devops-aws/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1487 | Paid beginners: AI for DevOps on AWS for Beginners | Continue learning: AI for DevOps on AWS: From Fundamentals to Production (closing lesson, names the full course / published next steps) | `100-beginner-courses/ai-devops-aws/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1488 | Paid beginners: AI for DevOps on Azure for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/ai-devops-azure/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1489 | Paid beginners: AI for DevOps on Azure for Beginners | Continue learning: AI for DevOps on Azure: From Fundamentals to Production (closing lesson, names the full course / published next steps) | `100-beginner-courses/ai-devops-azure/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1490 | Paid beginners: Docker for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/docker/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1491 | Paid beginners: Docker for Beginners | Continue learning: AI-Powered Docker and Container Engineering: From Beginner to Production (closing lesson, names the full course / published next steps) | `100-beginner-courses/docker/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1492 | Paid beginners: Kubernetes for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/kubernetes/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1493 | Paid beginners: Kubernetes for Beginners | Continue learning: AI-Powered Kubernetes Masterclass: From Beginner to Advanced (closing lesson, names the full course / published next steps) | `100-beginner-courses/kubernetes/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1494 | Paid beginners: Terraform on AWS for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/terraform-aws/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1495 | Paid beginners: Terraform on AWS for Beginners | Continue learning: AI-Powered Terraform on AWS: From Beginner to Advanced (closing lesson, names the full course / published next steps) | `100-beginner-courses/terraform-aws/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1496 | Paid beginners: Terraform on Azure for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/terraform-azure/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1497 | Paid beginners: Terraform on Azure for Beginners | Continue learning: AI-Powered Terraform on Azure: From Beginner to Advanced (closing lesson, names the full course / published next steps) | `100-beginner-courses/terraform-azure/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1498 | Paid beginners: LLMOps for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/llmops/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1499 | Paid beginners: LLMOps for Beginners | Continue learning: AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production (closing lesson, names the full course / published next steps) | `100-beginner-courses/llmops/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1500 | Paid beginners: AI at Work for Beginners | Welcome: what you will produce in this course (intro, public preview, unique to this course, made last (rule 36)) | `101-ai-at-work/00-aw-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1501 | Paid beginners: AI at Work for Beginners | Your AI toolkit: which tool for which job (hands-on project, every click, free tool plans only) | `101-ai-at-work/01-aw-toolkit` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1502 | Paid beginners: AI at Work for Beginners | Safe work habits: confidential data, company rules and checking (hands-on project, every click, free tool plans only) | `101-ai-at-work/02-aw-safe-habits` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1503 | Paid beginners: AI at Work for Beginners | Research a topic with sources you can check (hands-on project, every click, free tool plans only) | `101-ai-at-work/03-aw-research` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1504 | Paid beginners: AI at Work for Beginners | Build a notebook from your sources (hands-on project, every click, free tool plans only) | `101-ai-at-work/04-aw-notebook` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1505 | Paid beginners: AI at Work for Beginners | Write the report and check every claim (hands-on project, every click, free tool plans only) | `101-ai-at-work/05-aw-write-report` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1506 | Paid beginners: AI at Work for Beginners | Clean and analyse a spreadsheet with AI (hands-on project, every click, free tool plans only) | `101-ai-at-work/06-aw-spreadsheet` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1507 | Paid beginners: AI at Work for Beginners | Charts and a one-page summary for your manager (hands-on project, every click, free tool plans only) | `101-ai-at-work/07-aw-charts-summary` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1508 | Paid beginners: AI at Work for Beginners | A slide deck from your report (hands-on project, every click, free tool plans only) | `101-ai-at-work/08-aw-slides` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1509 | Paid beginners: AI at Work for Beginners | Speaker notes and rehearsing out loud with AI (hands-on project, every click, free tool plans only) | `101-ai-at-work/09-aw-rehearse` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1510 | Paid beginners: AI at Work for Beginners | Meeting notes to an action plan (hands-on project, every click, free tool plans only) | `101-ai-at-work/10-aw-meetings` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1511 | Paid beginners: AI at Work for Beginners | A week of email: replies, follow-ups and difficult messages (hands-on project, every click, free tool plans only) | `101-ai-at-work/11-aw-email-week` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1512 | Paid beginners: AI at Work for Beginners | Your prompt and template library (hands-on project, every click, free tool plans only) | `101-ai-at-work/12-aw-template-library` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1513 | Paid beginners: AI at Work for Beginners | A weekly AI routine that saves hours (hands-on project, every click, free tool plans only) | `101-ai-at-work/13-aw-weekly-routine` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1514 | Paid beginners: AI at Work for Beginners | Final project: a complete briefing pack (hands-on project, every click, free tool plans only) | `101-ai-at-work/14-aw-final-project` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1515 | Paid beginners: AI at Work for Beginners | Continue learning: where to go next (closing lesson, names the full course / published next steps) | `101-ai-at-work/99-aw-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1516 | Paid beginners: Private AI for Beginners | Welcome: private AI you control (intro, public preview, unique to this course, made last (rule 36)) | `102-private-ai/00-pai-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1517 | Paid beginners: Private AI for Beginners | Your private AI lab: hardware check and installs (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/01-pai-lab-setup` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1518 | Paid beginners: Private AI for Beginners | Choose models by testing them yourself (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/02-pai-compare-models` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1519 | Paid beginners: Private AI for Beginners | Prompts and system prompts for local models (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/03-pai-system-prompts` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1520 | Paid beginners: Private AI for Beginners | A private document assistant in LM Studio (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/04-pai-document-assistant` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1521 | Paid beginners: Private AI for Beginners | Build your own document Q&A with Python and the local API (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/05-pai-python-qa` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1522 | Paid beginners: Private AI for Beginners | A small web app that talks to your local model (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/06-pai-web-app` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1523 | Paid beginners: Private AI for Beginners | Run it in Docker (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/07-pai-docker` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1524 | Paid beginners: Private AI for Beginners | Share it on your home or office network safely (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/08-pai-share-network` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1525 | Paid beginners: Private AI for Beginners | Customise a model: parameters and model files (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/09-pai-customise` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1526 | Paid beginners: Private AI for Beginners | Vision and speech models on your computer (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/10-pai-vision-speech` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1527 | Paid beginners: Private AI for Beginners | Test quality with a small evaluation set (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/11-pai-evaluate` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1528 | Paid beginners: Private AI for Beginners | Licences, security and updates (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/12-pai-licences-security` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1529 | Paid beginners: Private AI for Beginners | Final project: a private assistant for a small team (hands-on lab, lab ZIP with README + COMMANDS.md) | `102-private-ai/13-pai-final-project` | new | 10 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1530 | Paid beginners: Private AI for Beginners | Continue learning: from your computer to the cloud (closing lesson, names the full course / published next steps) | `102-private-ai/99-pai-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1531 | Paid beginners: AI for Small Business for Beginners | Welcome: what you will make for your business (intro, public preview, unique to this course, made last (rule 36)) | `103-ai-small-business/00-asb-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1532 | Paid beginners: AI for Small Business for Beginners | Your business on one page, with AI (hands-on project, every click, free tool plans only) | `103-ai-small-business/01-asb-one-page-plan` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1533 | Paid beginners: AI for Small Business for Beginners | A simple brand kit: colours, fonts and your voice (hands-on project, every click, free tool plans only) | `103-ai-small-business/02-asb-brand-kit` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1534 | Paid beginners: AI for Small Business for Beginners | A month of social posts in one afternoon (hands-on project, every click, free tool plans only) | `103-ai-small-business/03-asb-month-of-posts` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1535 | Paid beginners: AI for Small Business for Beginners | Flyers, menus and price lists (hands-on project, every click, free tool plans only) | `103-ai-small-business/04-asb-flyers-menus` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1536 | Paid beginners: AI for Small Business for Beginners | Product photos and descriptions that sell (hands-on project, every click, free tool plans only) | `103-ai-small-business/05-asb-product-photos` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1537 | Paid beginners: AI for Small Business for Beginners | A short promo video or slides (hands-on project, every click, free tool plans only) | `103-ai-small-business/06-asb-promo-slides` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1538 | Paid beginners: AI for Small Business for Beginners | Customer replies: WhatsApp, email and reviews (hands-on project, every click, free tool plans only) | `103-ai-small-business/07-asb-customer-replies` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1539 | Paid beginners: AI for Small Business for Beginners | An FAQ and a ready-made answer bank (hands-on project, every click, free tool plans only) | `103-ai-small-business/08-asb-faq-answer-bank` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1540 | Paid beginners: AI for Small Business for Beginners | Quotes, invoices and polite payment reminders (hands-on project, every click, free tool plans only) | `103-ai-small-business/09-asb-quotes-reminders` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1541 | Paid beginners: AI for Small Business for Beginners | Text for your web page or online shop (hands-on project, every click, free tool plans only) | `103-ai-small-business/10-asb-website-text` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1542 | Paid beginners: AI for Small Business for Beginners | Automate one task safely: scheduled posts (hands-on project, every click, free tool plans only) | `103-ai-small-business/11-asb-automate-one-task` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1543 | Paid beginners: AI for Small Business for Beginners | What to pay for and what to keep free (hands-on project, every click, free tool plans only) | `103-ai-small-business/12-asb-pay-or-free` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1544 | Paid beginners: AI for Small Business for Beginners | Final project: your business launch kit (hands-on project, every click, free tool plans only) | `103-ai-small-business/13-asb-launch-kit` | new | 8 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1545 | Paid beginners: AI for Small Business for Beginners | Continue learning: where to go next (closing lesson, names the full course / published next steps) | `103-ai-small-business/99-asb-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner approved 2026-12-08: "create those with cover") |
| CR-1546 | Paid beginners: DevSecOps on AWS for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/devsecops-aws/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner 2026-12-08: "go with recommendations", DevSecOps beginners added) |
| CR-1547 | Paid beginners: DevSecOps on AWS for Beginners | Continue learning: AI-Powered DevSecOps on AWS: From Beginner to Advanced (closing lesson, names the full course) | `100-beginner-courses/devsecops-aws/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner 2026-12-08: "go with recommendations", DevSecOps beginners added) |
| CR-1548 | Paid beginners: DevSecOps on Azure for Beginners | Welcome: what you'll be able to do (intro, public preview, unique to this course, made last (rule 36)) | `100-beginner-courses/devsecops-azure/00-welcome` | new | 3 | GEN | 2026-12-08 | requested (owner 2026-12-08: "go with recommendations", DevSecOps beginners added) |
| CR-1549 | Paid beginners: DevSecOps on Azure for Beginners | Continue learning: AI-Powered DevSecOps on Azure: From Beginner to Advanced (closing lesson, names the full course) | `100-beginner-courses/devsecops-azure/99-continue-learning` | new | 2 | GEN | 2026-12-08 | requested (owner 2026-12-08: "go with recommendations", DevSecOps beginners added) |
| CR-1550 | VS Code Masterclass (free, live) | Install VS Code on Windows, macOS and Linux: official download, first launch, settings sync off/on, the `code` command in the terminal, verify the version (hands-on, every click; goes in "Install and set up" before the interface tour; added to the live course only after QA PASS) | `22-vscode/03a-vsc-03a-install-vscode` | new | 8 | GEN | 2026-12-09 | requested (QA gap: the intro lists "VS Code installed" as a prerequisite but no lesson teaches it; standing go-with-recommendations) |
| CR-1551 | New AI: AI Security: Protect LLM Apps and AI Agents | Welcome: the attacks you will stop and the app you will secure: Animated: a support assistant and its agent under attack, and the defences you will build around them. (intro, made last) | `101-ai-security/00-sec-welcome` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1552 | New AI: AI Security: Protect LLM Apps and AI Agents | Set up the course lab: the support assistant and its agent: Every command: clone, start with Docker Compose, open the app, run the first security test. (lesson) | `101-ai-security/01-sec-lab-setup` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1553 | New AI: AI Security: Protect LLM Apps and AI Agents | Rules of engagement: test only what you own: Defensive only, isolated lab, synthetic data, and why that matters legally and ethically. (lesson) | `101-ai-security/02-sec-rules-of-engagement` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1554 | New AI: AI Security: Protect LLM Apps and AI Agents | The attack surface of an LLM app, animated: Where untrusted text enters: users, documents, web pages, tools and memory. (lesson) | `101-ai-security/03-sec-attack-surface` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1555 | New AI: AI Security: Protect LLM Apps and AI Agents | OWASP Top 10 for LLM Applications (2026): Each risk with a real example, and what changed from the 2025 list. (lesson) | `101-ai-security/04-sec-owasp-llm-2026` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1556 | New AI: AI Security: Protect LLM Apps and AI Agents | OWASP Agentic Top 10: risks unique to agents: Goal hijacking, tool misuse, memory poisoning and identity abuse, explained with the lab agent. (lesson) | `101-ai-security/05-sec-owasp-agentic` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1557 | New AI: AI Security: Protect LLM Apps and AI Agents | MITRE ATLAS: how real attackers work: Tactics and techniques against AI systems, and how to use ATLAS in a threat model. (lesson) | `101-ai-security/06-sec-mitre-atlas` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1558 | New AI: AI Security: Protect LLM Apps and AI Agents | Threat model the course app: A data-flow diagram, trust boundaries and a ranked list of threats you will fix. (lesson) | `101-ai-security/07-sec-threat-model` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1559 | New AI: AI Security: Protect LLM Apps and AI Agents | Direct prompt injection: watch it happen: Attack your own assistant, see why instructions and data mix, and measure success. (lesson) | `101-ai-security/08-sec-direct-injection` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1560 | New AI: AI Security: Protect LLM Apps and AI Agents | Indirect injection through documents and web pages: A poisoned PDF and web page take over the assistant; trace the path. (lesson) | `101-ai-security/09-sec-indirect-injection` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1561 | New AI: AI Security: Protect LLM Apps and AI Agents | Defences that hold: separation, least privilege, output checks: Layer the defences and re-run the attacks; what each layer stops. (lesson) | `101-ai-security/10-sec-injection-defences` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1562 | New AI: AI Security: Protect LLM Apps and AI Agents | Turn the attacks into repeatable tests: Save every attack as a test so a fix can't silently break. (lesson) | `101-ai-security/11-sec-injection-tests` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1563 | New AI: AI Security: Protect LLM Apps and AI Agents | Hidden context exposure: system prompts and secrets: Why the system prompt is not a secret store, and moving secrets out. (lesson) | `101-ai-security/12-sec-hidden-context` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1564 | New AI: AI Security: Protect LLM Apps and AI Agents | RAG access control: each user sees only their documents: Filter retrieval by user and prove another user's data never appears. (lesson) | `101-ai-security/13-sec-rag-access` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1565 | New AI: AI Security: Protect LLM Apps and AI Agents | Output filtering: personal data and sensitive answers: Detect and mask personal data in answers and logs. (lesson) | `101-ai-security/14-sec-output-filtering` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1566 | New AI: AI Security: Protect LLM Apps and AI Agents | Poisoned knowledge bases and supply chain: Tampered documents, models and packages: verify what goes in. (lesson) | `101-ai-security/15-sec-poisoned-knowledge` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1567 | New AI: AI Security: Protect LLM Apps and AI Agents | Excessive agency: when an agent can do too much: The lab agent deletes, emails and pays when it shouldn't; find why. (lesson) | `101-ai-security/16-sec-excessive-agency` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1568 | New AI: AI Security: Protect LLM Apps and AI Agents | Scoped identities and tool permissions: Give each tool the smallest permission and a separate identity. (lesson) | `101-ai-security/17-sec-scoped-identities` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1569 | New AI: AI Security: Protect LLM Apps and AI Agents | Human approval for risky actions: Add an approval step for money, deletion and outside messages. (lesson) | `101-ai-security/18-sec-human-approval` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1570 | New AI: AI Security: Protect LLM Apps and AI Agents | Securing tool servers and MCP connections: Trusted servers only, pinned versions, and what a malicious tool can do. (lesson) | `101-ai-security/19-sec-mcp-security` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1571 | New AI: AI Security: Protect LLM Apps and AI Agents | Rate, cost and loop limits for agents: Stop runaway loops and surprise bills with hard limits. (lesson) | `101-ai-security/20-sec-agent-limits` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1572 | New AI: AI Security: Protect LLM Apps and AI Agents | What guardrails can and can't stop: Input checks, output checks and policies, and the attacks that get around them. (lesson) | `101-ai-security/21-sec-guardrails-explained` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1573 | New AI: AI Security: Protect LLM Apps and AI Agents | NeMo Guardrails in the course app: Install, write rails for topics and jailbreaks, and test them. (lesson) | `101-ai-security/22-sec-nemo-guardrails` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1574 | New AI: AI Security: Protect LLM Apps and AI Agents | Prompt and content classifiers: Add a prompt-attack classifier and a content classifier; licences and EU limits explained. (lesson) | `101-ai-security/23-sec-classifiers` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1575 | New AI: AI Security: Protect LLM Apps and AI Agents | Test your guardrails like any other code: False positives, false negatives and a test suite that keeps both low. (lesson) | `101-ai-security/24-sec-guardrail-tests` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1576 | New AI: AI Security: Protect LLM Apps and AI Agents | Plan a red-team exercise: Scope, goals, success criteria and how to report findings. (lesson) | `101-ai-security/25-sec-red-team-plan` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1577 | New AI: AI Security: Protect LLM Apps and AI Agents | garak: scan your model and app: Run garak probes against the lab and read the report. (lesson) | `101-ai-security/26-sec-garak` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1578 | New AI: AI Security: Protect LLM Apps and AI Agents | promptfoo: red-team and regression tests: Generate attacks, write assertions and compare before and after a fix. (lesson) | `101-ai-security/27-sec-promptfoo` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1579 | New AI: AI Security: Protect LLM Apps and AI Agents | PyRIT: multi-turn attack scenarios: Automate a multi-step attack conversation and score the results. (lesson) | `101-ai-security/28-sec-pyrit` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1580 | New AI: AI Security: Protect LLM Apps and AI Agents | Red-team tests in the CI pipeline: A GitHub Actions gate that fails the build when an attack succeeds. (lesson) | `101-ai-security/29-sec-ci-gate` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1581 | New AI: AI Security: Protect LLM Apps and AI Agents | Security logging for LLM apps: What to log, what never to log, and tracing an attack end to end. (lesson) | `101-ai-security/30-sec-logging` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1582 | New AI: AI Security: Protect LLM Apps and AI Agents | Monitoring and alerts for attacks and abuse: Dashboards and alerts for injection attempts, leaks and cost spikes. (lesson) | `101-ai-security/31-sec-monitoring` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1583 | New AI: AI Security: Protect LLM Apps and AI Agents | Incident response for an AI app: A playbook: contain, investigate, fix, and tell the people affected. (lesson) | `101-ai-security/32-sec-incident-response` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1584 | New AI: AI Security: Protect LLM Apps and AI Agents | Mapping your controls to NIST AI RMF: Show auditors and managers what you have in place. (lesson) | `101-ai-security/33-sec-nist-ai-rmf` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1585 | New AI: AI Security: Protect LLM Apps and AI Agents | Capstone: the AI security scorecard: Re-run every attack, fill the scorecard and fix what's left. (lesson) | `101-ai-security/34-sec-scorecard` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1586 | New AI: AI Security: Protect LLM Apps and AI Agents | Present a security review: Write the one-page review a team lead or auditor expects. (lesson) | `101-ai-security/35-sec-security-review` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1587 | New AI: AI Security: Protect LLM Apps and AI Agents | Continue learning: from securing AI to building it: A recap, then the next step: AI for DevOps on AWS or Azure. (closing lesson, names published courses only) | `101-ai-security/99-sec-continue-learning` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1588 | New AI: Python for AI from Zero | Welcome: from zero to your first AI script: Animated: the script you will write, reading your files and asking an AI model about them. (intro, made last) | `102-python-for-ai/00-pya-welcome` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1589 | New AI: Python for AI from Zero | What Python is and why AI uses it: Programs, instructions and why Python became the language of AI, with no jargon. (lesson) | `102-python-for-ai/01-pya-what-python-is` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1590 | New AI: Python for AI from Zero | Google Colab: your first cell: Every click: open Colab, create a notebook, run print, save to Drive. (lesson) | `102-python-for-ai/02-pya-colab-first-cell` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1591 | New AI: Python for AI from Zero | Use AI as your tutor, the right way: Ask Gemini in Colab to explain an error, without letting it do your learning. (lesson) | `102-python-for-ai/03-pya-ai-tutor` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1592 | New AI: Python for AI from Zero | Values and variables: Text, numbers and true/false, stored and reused. (lesson) | `102-python-for-ai/04-pya-values-variables` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1593 | New AI: Python for AI from Zero | Working with text: Joining, splitting, searching and formatting text. (lesson) | `102-python-for-ai/05-pya-text` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1594 | New AI: Python for AI from Zero | Lists: many values in order: Add, remove, sort and pick items from a list. (lesson) | `102-python-for-ai/06-pya-lists` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1595 | New AI: Python for AI from Zero | Dictionaries: values with names: Keys and values, the shape AI APIs answer in. (lesson) | `102-python-for-ai/07-pya-dictionaries` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1596 | New AI: Python for AI from Zero | Decisions with if: Make the program choose, with real examples. (lesson) | `102-python-for-ai/08-pya-decisions` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1597 | New AI: Python for AI from Zero | Loops: repeat without repeating yourself: for and while loops over lists and files. (lesson) | `102-python-for-ai/09-pya-loops` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1598 | New AI: Python for AI from Zero | Functions: name a job and reuse it: Write, call and test your own functions. (lesson) | `102-python-for-ai/10-pya-functions` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1599 | New AI: Python for AI from Zero | Reading errors without fear: The five errors beginners meet most and how to fix each. (lesson) | `102-python-for-ai/11-pya-errors` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1600 | New AI: Python for AI from Zero | Read and write files: Text and CSV files from Drive, read line by line. (lesson) | `102-python-for-ai/12-pya-files` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1601 | New AI: Python for AI from Zero | pandas: tables in Python: Load a CSV, look at it, pick columns and rows. (lesson) | `102-python-for-ai/13-pya-pandas` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1602 | New AI: Python for AI from Zero | Clean messy data: Missing values, wrong types and duplicates. (lesson) | `102-python-for-ai/14-pya-clean-data` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1603 | New AI: Python for AI from Zero | Summaries and groups: Totals, averages and counts by group. (lesson) | `102-python-for-ai/15-pya-summaries` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1604 | New AI: Python for AI from Zero | Your first chart: Bar and line charts that answer a question. (lesson) | `102-python-for-ai/16-pya-first-chart` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1605 | New AI: Python for AI from Zero | How AI APIs work, animated: Your program sends a message, the model answers: requests, keys and limits. (lesson) | `102-python-for-ai/17-pya-how-apis-work` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1606 | New AI: Python for AI from Zero | Get a free Gemini API key and keep it secret: Every click in Google AI Studio, then Colab secrets so the key never appears in code. (lesson) | `102-python-for-ai/18-pya-api-key` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1607 | New AI: Python for AI from Zero | Your first AI call from Python: Send a prompt, read the answer, handle an error. (lesson) | `102-python-for-ai/19-pya-first-ai-call` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1608 | New AI: Python for AI from Zero | Prompts in code: templates and variables: Reuse one prompt for many inputs. (lesson) | `102-python-for-ai/20-pya-prompts-in-code` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1609 | New AI: Python for AI from Zero | Get structured answers (JSON): Ask for JSON and turn it into a dictionary you can use. (lesson) | `102-python-for-ai/21-pya-json-answers` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1610 | New AI: Python for AI from Zero | Limits, costs and privacy: Free-tier limits, why free prompts may be used to improve products, and what never to send. (lesson) | `102-python-for-ai/22-pya-costs-privacy` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1611 | New AI: Python for AI from Zero | Project 1: summarise a folder of documents: Read every file, summarise each, save a report. (lesson) | `102-python-for-ai/23-pya-summariser` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1612 | New AI: Python for AI from Zero | Project 2: sort customer feedback: Classify comments by topic and mood into a table and a chart. (lesson) | `102-python-for-ai/24-pya-feedback-sorter` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1613 | New AI: Python for AI from Zero | Project 3: a chat assistant that remembers: A loop that keeps the conversation and answers questions. (lesson) | `102-python-for-ai/25-pya-chat-assistant` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1614 | New AI: Python for AI from Zero | Check what the AI gives back: Test the answers against known examples before trusting them. (lesson) | `102-python-for-ai/26-pya-check-ai-output` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1615 | New AI: Python for AI from Zero | Python and VS Code on your own computer: Install Python and VS Code on Windows or Mac and run your notebook there. (lesson) | `102-python-for-ai/27-pya-local-setup` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1616 | New AI: Python for AI from Zero | Save and share your code: Download, organise and share your projects. (lesson) | `102-python-for-ai/28-pya-share-code` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1617 | New AI: Python for AI from Zero | Continue learning: where Python takes you: A recap, then the next step: Introduction to AI for DevOps. (closing lesson, names published courses only) | `102-python-for-ai/99-pya-continue-learning` | new | — | GEN | 2026-12-09 | requested (owner 2026-12-09: "create the 8 new AI courses"; first wave by recommendation) |
| CR-1618 | AIOps on AWS | A Bedrock quota alarm and a throttling drill: CloudWatch alarm at 80% in the console, throttling drill (fails without retries, succeeds with them), console clean-up, then the same alarm with Terraform (optional, rule 68) and destroy; same lab ZIP as CR-1044, stands alone (split from CR-1044, which stays about 9–10 min) | `44-aiops-aws/01a-aia-quota-alarm-drill` | new | 9 | GEN | 2026-12-09 | requested (split recommended by the video team; standing go-with-recommendations) |
| CR-1619 | Prep: AWS Certified AI Practitioner (AIF-C01) (shared lesson, also AI services courses) | AWS services map: outdated products. Amazon Q Developer IDE/CLI → Kiro (00:02:23, recap 00:07:54, quiz asm-q06); Amazon Q Business → Amazon Quick (00:02:23); Amazon Kendra closed to new customers → Bedrock Knowledge Bases (00:03:45, 00:04:18, 00:05:29, asm-q08 explanation); Amazon DevOps Guru closed to new customers since 2026-10-29 (00:00:50, 00:02:34, 00:08:08, asm-q07 key, asm-q02 option); recap and asm-q03 "Amazon Q" → "AWS assistant". Sources: aws.amazon.com/q/business, /kendra, /devops-guru; docs amazonq upgrade-to-kiro | `17-cloud-ai/01-aws-ai-services-map` | fix (targeted lines + quiz.json, ids kept) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1620 | Prep: AWS Certified AI Practitioner (AIF-C01) | Domain practice sets 1–5 (follow-up of CR-1128, never delivered; lesson 02 at 00:03:40 already promises them): 15–30 original questions each, AI-901 format (kind module-assessment, module 1–5, objective-tagged, every option explained), no question shared with mocks 1–4 or pool.json; include the v1.2 services (Kiro, Strands, Quick, Nova, AgentCore Identity / Policy in AgentCore). Marketplace adds assessmentsDir on delivery | `46-prep-aif-c01/assessments/module-<n>-assessment.json` | assessment | — | GEN writes, UPLOAD validates | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1621 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mocks: poisoning vs prompt injection contradiction. aif-m3-q31 and aif-p-q071 describe hidden INSTRUCTIONS (indirect prompt injection) but key "Poisoning"; aif-m4-q46 explanation says poisoning is training data only. Fix: m3-q31/p-q071 plant a false FACT in the source (keep key), explanation "planting false content in a data source the model relies on (training data or a RAG source) is poisoning"; m4-q46 opt 2 explanation "Poisoning plants false or malicious data in training data or knowledge sources; this email carries an instruction, which is prompt injection". Source: docs bedrock guardrails-prompt-attack | `46-prep-aif-c01/mock-exams/mock-3.json, mock-4.json, pool.json` | quiz fix (ids kept) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1622 | Prep: AWS Certified AI Practitioner (AIF-C01) | Mocks refresh (ids kept): rewrite one question of each near-duplicate group (QUALITY_REVIEW F10 and reviewer lists: few-shot m1-q37/m2-q33/m4-q44/p-q050, Model Cards m1-q56/m2-q52/p-q079, AgentCore m3-q16/p-q043, BLEU m3-q37/m4-q33/p-q058, 300-page handbook m3-q23/m4-q19, …); replace absurd distractors with neighbouring AWS services in ~15 items per mock; key Kiro, Strands Agents, Amazon Quick, Amazon Nova, AgentCore Identity / Policy in AgentCore, prompt caching, LLM-as-a-judge and BERTScore at least once per mock; fix m1-q27 option 0 ("whole year" → "6-month commitment"), m3-q19 / m4-q29 explanations (PT billed hourly, optional 1- or 6-month term), p-q013 (Data Wrangler now in SageMaker Canvas), m1-q54 (Model Monitor closed to new customers; key Clarify bias metrics rerun on production data); stem clues m2-q07, m1-q11, m2-q18, m1-q60, m1-q63, p-q041, m3-q24, m3-q33, m3-q48, p-q054, m4-q23 | `46-prep-aif-c01/mock-exams/` | quiz fix (ids kept) | — | GEN writes, UPLOAD validates | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1623 | Prep: AWS Certified AI Practitioner (AIF-C01) | NEW lesson "Generative AI strengths and limits": 2.2.1 advantages (adaptability, responsiveness, conversational capabilities, content generation) and 2.2.2 limits (hallucination recap, inaccuracy, nondeterminism: same prompt different answers, low temperature reduces but doesn't remove it; interpretability: hard to explain why an LLM answered), animated (rule 50), drills + quiz.json; insert after 02-ai-foundations/05-tm5-answer-quality | `46-prep-aif-c01/10a-paif-genai-strengths-limits` | new | 6 | GEN | 2026-12-09 | requested (quality review 2026-12-09; new lesson for an uncovered v1.2 objective, COURSE_STANDARD §4b item 2; owner standing 'go with recommendations') |
| CR-1624 | Prep: AWS Certified AI Practitioner (AIF-C01) | NEW lesson "Agentic AI patterns on AWS": 2.1.6 multi-agent system patterns (supervisor/orchestrator vs peer collaboration), multi-agent communication (message queues, shared memory, agent-to-agent protocols), memory management (short vs long term, AgentCore Memory), tool usage, workflow orchestration (deterministic workflow e.g. Step Functions vs agent-decided steps); Strands Agents + AgentCore as the AWS build/run pair (2.3.1). Source: docs prescriptive-guidance agentic-ai-patterns. Insert after 20-mcp/01-m1-what-is-mcp | `46-prep-aif-c01/09a-paif-agentic-patterns` | new | 7 | GEN | 2026-12-09 | requested (quality review 2026-12-09; new lesson for an uncovered v1.2 objective, COURSE_STANDARD §4b item 2; owner standing 'go with recommendations') |
| CR-1625 | Prep: AWS Certified AI Practitioner (AIF-C01) | NEW lesson "Where foundation models come from and how you run them on AWS": 1.3.2 sources (provider models through Bedrock, open-source pre-trained models via SageMaker JumpStart / Bedrock, fine-tuning, training your own in SageMaker AI), 1.3.3 on AWS (Bedrock = managed API; SageMaker AI endpoint or EC2 = self-hosted; Bedrock model makers never see prompts), 1.1.2 card placing agentic AI next to AI/ML/DL/GenAI; insert after 08-ai-production/21-r8-managed-or-self-hosted | `46-prep-aif-c01/05a-paif-fm-sources-hosting` | new | 5 | GEN | 2026-12-09 | requested (quality review 2026-12-09; new lesson for an uncovered v1.2 objective, COURSE_STANDARD §4b item 2; owner standing 'go with recommendations') |
| CR-1626 | Prep: AWS Certified AI Practitioner (AIF-C01) | Customization costs: 00:02:15–00:02:33 and 00:04:02 "a fully fine-tuned model is hosted on Provisioned Throughput" → "stored monthly, and served either on demand (per token, for supported base models such as Nova) or on Provisioned Throughput (hourly)"; 00:03:09 / 00:04:07 / 00:06:57 distillation "you pay once for the training job" → "you pay once to build it: the teacher's answers, billed per token, and the student's training job". Sources: docs bedrock model-customization-use, deploy-custom-model-on-demand, model-distillation | `46-prep-aif-c01/14-paif-customization-costs` | fix (targeted lines) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1627 | Prep: AWS Certified AI Practitioner (AIF-C01) | AWS GenAI services/cost: 00:05:16 "a fully fine-tuned custom model must run on Provisioned Throughput; some lighter custom models can run on demand" → "a custom model usually runs on Provisioned Throughput; for some base models, such as Amazon Nova, it can also be deployed for on-demand use"; pas-q10 stem "…which hosting option is always available…", option A explanation updated; 00:05:38 add the Reserved tier (reserved tokens-per-minute, 1 or 3 months) since in-video Q3 uses it as a distractor; add one recap card for 2.3.2 (accessibility, lower barrier to entry, efficiency, cost-effectiveness, speed to market, business objectives). Sources: docs bedrock service-tiers-inference, deploy-custom-model-on-demand | `46-prep-aif-c01/11-paif-aws-genai-services-cost` | fix (targeted lines + quiz) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1628 | Prep: AWS Certified AI Practitioner (AIF-C01) (shared lesson) | Bedrock explained: 00:03:28 and bex-q06 "per thousand input and output tokens" → "per token, quoted per million"; 00:03:07 / 00:05:38 model access → "most models are enabled on first use; some, like older Anthropic models, first need a short use-case form"; 00:01:29 Converse "every model" → "every chat model"; in-video question 06:51 option B "THAT model (and model access)" gives the answer away: neutral wording + plausible distractors. Sources: aws.amazon.com/bedrock/pricing; docs bedrock model-access, conversation-inference | `17-cloud-ai/04-amazon-bedrock-explained` | fix (targeted lines + quiz) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1629 | Prep: AWS Certified AI Practitioner (AIF-C01) | Business value: guide 2.2.4 lists ACCURACY among GenAI business-value metrics, but 00:03:46 says "accuracy is a technical metric… ROI, conversion and lifetime value are business metrics" (contradicts the guide and the lesson's own 07:28 recap) → "the guide counts accuracy as a value metric too, but accuracy alone says the model is right; ROI, conversion and lifetime value say whether the project pays"; pbv-q07 why reworded; in-video Q3 stem → "Which one measures a financial business result rather than answer quality?"; 03:13 "extra profit" → "extra gain" | `46-prep-aif-c01/10-paif-genai-business-value` | fix (targeted lines + quiz) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1630 | Prep: AWS Certified AI Practitioner (AIF-C01) | Closed services vs guide v1.2 (v1.2 names none of Clarify, A2I, Model Monitor; all closed to new customers): 21 at 00:00:00 "the AWS tools the exam names: Guardrails, Clarify, A2I and Model Cards" → "Guardrails and SageMaker Model Cards, which the guide names, plus SageMaker Clarify and Amazon Augmented AI…", 00:02:55 "The exam guide may still name it" → "The guide doesn't name it, but questions may still use it"; 20a 00:02:44 / 00:14:16 "the exam still asks" → "it can still appear in exam questions, so know what it does"; 06 00:02:17 and in-video Q1 add "Model Monitor is closed to new customers; new teams use CloudWatch and open-source monitoring, but the idea of model monitoring is on the exam"; 20a quiz pcb-q03 opt 0 / pcb-q04 opt 1 remove the give-away words. Sources: docs sagemaker clarify-configure-processing-jobs, a2i-use-augmented-ai-a2i-human-review-loops, model-monitor-availability-change | `46-prep-aif-c01/21-paif-responsible-ai-tools`, `20a-paif-clarify-bias-lab`, `06-paif-ml-pipeline-mlops` | fix (targeted lines + quiz) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1631 | Prep: AWS Certified AI Practitioner (AIF-C01) | Lab objective ids: 16a first line "objectives 3.2.1 and 3.2.3" → "3.2.2 and 3.2.5" (Prompt Management is 3.2.5) and the lab README "Why this matters"; 21a first line "4.1.2, 4.1.7 and 5.1.1" → "4.1.2, 5.1.1 and 5.1.4" and README; while there, confirm console labels (16a 00:02:16 encryption default wording, 00:05:49 "Replace original prompt" / "Exit comparison") match today's console | `46-prep-aif-c01/16a-paif-prompt-management-lab`, `21a-paif-guardrails-lab` | fix (first line + README) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1632 | Prep: AWS Certified AI Practitioner (AIF-C01) | Small wording fixes: 13 00:02:52 + pvs-q07 MemoryDB "Valkey- and Redis OSS-compatible"; tm7 00:01:22 + tm7-q03 + arl-q08 Titan Text Embeddings V2 "1,024 by default (also 512, 256)"; 06 00:01:42 "Data Wrangler, now part of SageMaker Canvas"; 09 00:03:38 cache writes may cost more than input; 17 00:05:28 + pft-q10 RFT billed per training hour; r8 00:01:12 "on Bedrock the model makers never see your prompts" + one line naming the AWS form (Bedrock managed API vs SageMaker AI endpoint / EC2); 03 00:02:08 "ids come straight from the guide" → task ids from the guide, objective numbers are our count; 26 in-video Q2 00:06:10 stem gives "pre-trained" away; praf-q03 option "Robustness to odd input" → "Robustness"; pef-q09 distractor → "Ask the same model to rate its own answer, with no reference"; 19-agent-vs-chatbot lab ZIP add COMMANDS.md (rule 48); welcome/promo "every lesson starts from a real-life story" → "realistic example" at the next remake only | several (see QUALITY_REVIEW F12) | fix (targeted) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1633 | Prep: AWS Certified AI Practitioner (AIF-C01) | In-video quiz pause (rule 53): 20a, 21a and 27 leave ~1 s of silence after the "Pause the video…" line (20a Q2, 27 Q1/Q3): hold ≥ 5 s (or a visible countdown) before "The answer is". Lessons 19–26 and tm4/tm5/tm10 are already in quizfix.txt: make sure that fix also yields ≥ 5 s of silence and options visible, nothing highlighted | `46-prep-aif-c01/20a-…`, `21a-…`, `27-paif-readiness-review` | fix (scene hold) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1634 | Prep: AWS Certified AI Practitioner (AIF-C01) | Pronunciation (rule 64): add "AIF-C01" to engine/pronounce.json (32 paif sources map it to "A I F, C zero one", lone capital A → "uh"); listening checks: ROUGE, BLEU, BERTScore, RLHF (17, 18), pgvector, k-NN (13), AUC/ROC (07), Kiro (06, 11), "AWSMCP Server" and "O Auth" (20-mcp 00:03:22, 00:03:34), {{customer_name}} / $customer_name$ (16 Q4), {EMAIL} (21a Q2), "q_a − q_d" (20a 00:13:46), "e.g." / "40–49" (24 00:06:28, 00:06:40), Ollama (r8), AGI (tm1); lessons not in pronfix.txt/quizfix.txt: 02, 12a, 16a, 21a | `46-prep-aif-c01/*` | fix (re-voice lines) | — | GEN | 2026-12-09 | requested (quality review 2026-12-09, courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md; targeted correction, pre-approved rule 55; live version stays until QA PASS) |
| CR-1635 | Prep: AWS Certified AI Practitioner (AIF-C01) | Targeted correction: `46-prep-aif-c01/12a-*` s07 narration and quiz say temperature 0 gives "the same answer, word for word"; reword to "reduces variation; identical answers are likely but not guaranteed" (consistent with new lesson 10a, CR-1623) and fix the matching quiz item (ids kept). Flagged by the video team 2026-12-09 | GEN | 2026-12-09 | requested (pre-approved, rule 55) | — | AWS Bedrock playground |
