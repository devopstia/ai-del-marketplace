# AI Engineering path: reviewed plan (planning only)

Source: the owner's brief `/home/tia/work/AI Engineering Masterclasses.md` (2026-12-02, five masterclasses, 122 modules,
518 demos, 167–222 h). Owner: "add what is needed and remove what we do not want and create the plan html for review".
**Planning only**: nothing is listed, recorded, priced or provisioned until the owner approves this plan.

## 1. Verdict

Keep the five-course path and the brief's production rules (Section 00 matches our standards: complete step-by-step
demos, COMMANDS.md and PROMPTS.md, masked secrets, sandbox payments only, independent QA, staged publishing). Change the
size, the overlaps and the prices:

| | Brief | Proposed |
|---|---|---|
| Courses | 5 (course 02 restated) | 4 new + course 02 = the existing **AI Agents & CLI Masterclass** plan, unchanged |
| Modules | 122 | 62 (14 + 12 + 16 + 20, plus course 02's existing 6) |
| Guided demos | 518, each with its own templated exercise | ≈ 250 lessons; one independent exercise per **module** plus projects |
| Projects | 29 | 14 (3 + 3 + 3 + 5) |
| New video hours | 160–215 | ≈ 62–75 |
| Regular prices | $79.99–$149.99 | $39.99–$59.99 (owner's 2026-12-02 price rules) |

Why smaller: at today's production pace (first-pass QA 54–66 %, 24 Coming soon courses still being recorded) 518 demos
would take well over a year and repeat what our other courses already teach. Every learning outcome of the brief stays;
modules that teach the same skill are merged, and DevOps topics link to the masterclasses that own them.

## 2. Removed (and why)

- **Templated "independent exercise" for every demo (518)**: identical wording, low value. Replaced by one real exercise
  per module, a module assessment and the projects.
- **Duplicates of our catalogue**: Docker, Kubernetes/Helm, CI/CD/GitOps, AWS/Azure deployment and monitoring lessons in
  courses 03 and 05 become short "use it with this app" lessons that link to the Docker, Kubernetes, CI/CD, Cloud
  Engineering and SRE masterclasses. LLMOps/AgentOps monitoring in course 04 becomes one module that links to the
  AI operations masterclasses. Workspace setup and basic instruction files (course 04, module 04) are taught in course 02.
- **Course 05: 7 of 12 projects** (business site, directory, appointment booking, community, multi-vendor marketplace,
  enterprise learning marketplace, separate e-learning): same skills as the 5 kept. Module 40 "Enterprise marketplace".
- **Two back-ends in course 05** (FastAPI and Node.js): one stack, Next.js full stack in TypeScript (decision D4).
- **SkillUI** (identity unresolved) and **Strix** (security scanner) until verified; course 03 "UI design tools" and
  "Defensive security" modules (security belongs to the DevSecOps courses).
- **Course 04 "Learning content factory" project** (our own internal process; niche for learners).
- **Volume targets** ("500 tested prompts", "640+ questions", "40+ diagrams"): replaced by quality targets. Quizzes follow
  rule 37 (the lesson decides the count), not a fixed 3–5.
- **The brief's prices** ($79.99–$149.99): above the owner's 2026-12-02 price rules.

## 3. Added (what the brief was missing)

- Course levels (rule 40), Coming soon listing with the full curriculum before recording (rule 39), course trailer +
  in-course welcome (rule 36, §4a), covers in the night-blueprint family with each course's own colour and subject
  drawing and **no third-party logos** (rule 17), sharing banners (rule 35), related courses (rule 34).
- Reuse map from what exists: AI for DevOps prompt-engineering module, "agent vs chatbot", MCP lessons, skill-based
  agents, RAG lessons, n8n course, the AI Agents & CLI plan (TOOL_MATRIX.md, StatusDesk project).
- A local, no-cost path in every lab (Ollama or a free tier) so no learner must pay several AI providers.
- Tool facts re-checked on official pages before recording (rule 46: Ollama is a model runtime; Amazon Q Developer CLI is
  now Kiro CLI; never present a feature as native when a tool lacks it).
- A new category **AI Engineering** and a career path "AI Engineering for DevOps" (01 → 02 → 03 → 04 → 05).
- Membership: these four add ≈ 65–75 paid hours toward the membership threshold (pricing plan).

## 4. The courses

### 01 · Prompt Engineering Masterclass: From Beginner to Advanced AI Communication
Level technical beginner → advanced · ≈ 60 lessons · 12–15 h · proposed **$49.99** · colour violet, subject: a prompt card being refined.
1. How AI models read your words · 2. Anatomy of a good prompt and common mistakes · 3. Roles, context and instructions ·
4. Examples and few-shot · 5. Constraints and output formats · 6. Iterate and refine · 7. Break big tasks into steps and
chain prompts · 8. Structured prompts, system instructions and templates · 9. Tokens, context windows and long documents ·
10. Hallucinations and verification · 11. Multimodal prompting · 12. Prompts for work: business, research, teaching ·
13. Prompts for software, UI and DevOps (reuses the AI for DevOps module) · 14. Evaluate and secure prompts.
Projects: productivity assistant · requirements → tested web page · team prompt library with regression cases.
(Brief's modules 22–23, multi-agent instructions and tools/skills/MCP, move to courses 04 and 03.)

### 02 · AI Agents & CLI Masterclass: From Setup to Multi-Agent Automation
**Unchanged**: the approved plan in `courses/ai-agents-cli/` (30 lessons, ≈ 7 h, $29.99, free introduction kept).

### 03 · AI Agent Productivity Masterclass: Plugins, MCP Servers, Skills & Developer Tools
Level technical beginner → intermediate · ≈ 45 lessons · 10–12 h · proposed **$39.99** · colour cyan, subject: a toolbox of connectors.
1. How agents are extended: plugins, MCP servers, skills and CLI tools · 2. Set up integrations safely · 3. Reusable and
custom skills · 4. Current documentation: Context7 and DeepWiki · 5. Understand a codebase: Serena · 6. Browser testing:
Playwright CLI and MCP · 7. Debug with Chrome DevTools · 8. GitHub integrations · 9. Docker MCP Toolkit ·
10. Kubernetes, Terraform, AWS and Azure, read-only labs · 11. Monitoring and research data · 12. Workflow automation and
productivity with several agents.
Projects: build and test a website · DevOps delivery with review gates · SRE troubleshooting report.

### 04 · AI Agent Engineering & Multi-Agent Orchestration Masterclass
Level intermediate → advanced (course 02 recommended first) · ≈ 60 lessons · 15–18 h · proposed **$59.99** · colour
orange, subject: a control board of cooperating agents.
1. How agents work: loop, tools, context, memory · 2. Instruction files and their hierarchy across providers ·
3. Persistent memory, tasks and status · 4. Handover and decision records · 5. Lifecycle: startup, shutdown, restart ·
6. Context compaction, checkpoints and recovery · 7. Skills: anatomy and reusable engineering skills · 8. Hooks and
lifecycle events · 9. MCP permissions and human approval · 10. A master agent and specialised agents · 11. Agent
communication: sequential and parallel work · 12. Queues, locks and state in PostgreSQL and Redis · 13. Working across
providers · 14. Agent SDKs and frameworks (verified: Claude Agent SDK, OpenAI Agents SDK, LangGraph, CrewAI) ·
15. Isolation: Git worktrees and containerised agents · 16. Run it like production: monitoring, cost, security (links the
AI operations masterclasses).
Projects: software team with independent QA · DevOps and SRE team (isolated lab, read-only diagnostics) · capstone:
persistent orchestration + Agent Control Center (local, synthetic data).

### 05 · AI-Powered Full-Stack Development Masterclass for DevOps Engineers
Level technical beginner → advanced · ≈ 85 lessons · 25–30 h · proposed **$59.99** · colour green, subject: a browser
window over an API and database stack.
1. Building software with AI as a partner · 2. How web apps work: frontend, backend, database, HTTP, DNS ·
3. Workspace, Git, pull requests and code review · 4. From a static site to React · 5. Next.js full stack ·
6. UI/UX, responsive, accessible, light and dark · 7. REST APIs · 8. PostgreSQL, migrations and caching · 9. Accounts:
sign-up, sign-in, roles, OAuth, MFA · 10. Payments and subscriptions in sandbox mode · 11. Email, notifications and
webhooks · 12. Uploads and storage · 13. Testing · 14. Credentials and security · 15. Working with AI coding teams ·
16. Monolith or microservices: when to split · 17. Containers and self-hosting on a VM with DNS and TLS · 18. Deploy to
AWS or Azure (links Cloud Engineering) · 19. Kubernetes, CI/CD and GitOps (links the masterclasses) · 20. Operate it:
monitoring, backups, multi-tenant SaaS.
Projects: portfolio site · blog CMS · shop with sandbox payments · AI chatbot (reuses our RAG lessons) · capstone:
subscription SaaS (multi-tenant, roles, sandbox billing, deployed with CI/CD).

## 5. Order and pilots

The owner's rule: paid courses first, free last. These start **after** the current paid backlog (AI-901, Terraform,
LLMOps, DevSecOps). Within the path: **01 first** (browser only, cheapest to produce, widest audience), then 02 (already
planned), 03, 04, 05. Each course starts with two pilot lessons (one beginner, one advanced) for owner review, then
batches of 3–5 lessons. Each is listed as Coming soon with its full curriculum once its covers are approved.

## 6. Owner decisions

- D1 Scope: right-sized plan (≈ 250 lessons, 62–75 h) instead of 518 demos. Recommended.
- D2 Prices: 01 $49.99 · 03 $39.99 · 04 $59.99 · 05 $59.99 (02 stays $29.99); final price checked against real hours.
- D3 Order: after the current paid backlog, course 01 first.
- D4 Course 05 stack: one stack, Next.js full stack in TypeScript (recommended) or Python FastAPI back-end + React.
- D5 New category "AI Engineering" and the career path.
- D6 No new free course; each course has 3–5 free previews (the free Introduction to AI Agents & CLI Tools stays).

## 7. Owner approval (2026-12-02)

Owner: "look good. go with any recommendation" (plan page https://claude.ai/artifact/DZczRxpmGXAayq8bAQTH7W).
Approved: D1 right-sized scope · D2 prices 01 $49.99, 03 $39.99, 04 $59.99, 05 $59.99 (02 $29.99) · D3 after the
current paid backlog, course 01 first · D4 Next.js full stack in TypeScript for course 05 · D5 new "AI Engineering"
category and career path · D6 no new free course (3–5 previews each).

Next: (1) covers for 01, 03, 04, 05 rendered with the cover code and shown to the owner for approval (rule 17);
(2) full lesson lists and plan.json per course; (3) Coming soon listing after the covers are approved; (4) video team:
course 01 pilot lessons once the current paid backlog allows (CONTENT_REQUESTS).

## 8. Progress (night of 2026-12-02)
- Covers rendered with the cover code on branch `feat/ai-eng-covers` (del-release worktree /home/tia/work/worktrees/marketplace/del-aieng-covers,
  commit ade1396; 74 cover tests pass; not released). Review page: https://claude.ai/artifact/JcS8zfZdmM4Ama6esYbVN2.
  Shortened titles proposed for 04 ("AI Agent Engineering & Orchestration: From Beginner to Production Expert") and 05
  ("AI-Powered Full-Stack Development: For DevOps Engineers, Beginner to Production") so covers never show "…".
- Course 01 lesson list drafted: CURRICULUM_01_PROMPT_ENGINEERING.md (14 modules, 58 lessons + welcome, pilots 2.3 and 14.3).
- **Covers approved by the owner (2026-12-02):** "This looks good" (night blueprint `blueprint-ai-prompt|tools|orchestration|fullstack`,
  shortened titles for 04 and 05). Cover code on `feat/ai-eng-covers` waits for a release with the owner's OK.
