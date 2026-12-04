"""Builds the four AI Engineering Coming soon plans (owner-approved path, 2026-12-02).

Every lesson is `planned: true` until its video is delivered; folders are reserved under the video root (60–63).
Run: python3 courses/ai-engineering/build_plans.py  (writes courses/<slug>/plan.json)
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
SRC = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
STD = "Hands-on: complete on-screen demo, PROMPTS.md and COMMANDS.md where commands are used, slides PDF and a quiz."

def slug(t):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", t.lower())).strip("-")[:48]

COURSES = [
 dict(slug="ai-prompt-engineering", folder="60-ai-prompt", prefix="ape", cover="blueprint-ai-prompt", share="ai-prompt", headline="Prompts that ship working infrastructure",
  title="Prompt Engineering Masterclass for DevOps: From Beginner to Advanced",
  subtitle="Prompt AI for real DevOps work: scripts, IaC, pipelines, logs, incidents and runbooks, with every answer verified before it reaches production",
  level="beginner", price=4999,
  description="Learn to prompt AI for the work DevOps engineers actually do, and to prove every answer before you trust it. Every lesson compares a weak prompt with an improved one in a fresh chat, shows the real output and checks it with the tool that matters: a linter, terraform plan, a dry run, a test or the logs.\n\nYou start with how models read instructions and why they invent flags and APIs, then build prompts with the right context (versions, cloud, constraints), examples, output formats a pipeline can read and safety rules that forbid destructive commands. You work with long logs and configs, screenshots of consoles and architecture diagrams, and you break big changes into planned, checked steps.\n\nThe last modules turn prompts into team tools: templates in Git, test cases, a rubric, regression checks in CI and protection against prompt injection hidden in logs, tickets and web pages. Every lab works in a free chat tier or a local model. Three projects: an incident-response prompt kit, requirements to tested infrastructure, and a versioned team prompt library.",
  objectives=["Explain how a language model reads an ops request and why it invents commands, flags and APIs", "Write prompts with the context DevOps answers depend on: versions, cloud, constraints and conventions", "Get output a pipeline can use: JSON and YAML that validate, runbooks and tables that paste cleanly", "Generate scripts, Dockerfiles, Terraform, manifests and pipelines, and verify them with plan, lint, dry runs and tests", "Summarise long logs, postmortems and runbooks with quoted evidence", "Build a versioned team prompt library with test cases, a rubric and regression checks in CI", "Recognise prompt injection through logs, tickets and web pages, and keep secrets out of prompts"],
  requirements=["Basic command line and Git", "A free account on an AI chat service, or a local model (shown in the course)", "Docker for the hands-on labs; cloud steps use free tiers or plan-only checks"],
  related=[("intro-ai-for-devops", "The AI vocabulary behind the prompts"), ("ai-for-devops-aws", "Prompts for DevOps work on AWS")],
  modules=[
   ("How AI models read your requests", ["What a language model really does, and why it invents CLI flags", "Chat apps, APIs and coding agents: why answers change", "How a model reads an ops request: literal, ambiguous, missing context", "Your first measured comparison: one Bash task asked three ways"]),
   ("Anatomy of a good DevOps prompt", ["The building blocks: role, goal, environment, constraints, output, checks", "Seven common mistakes in DevOps prompts, fixed live", "Rewriting a weak prompt step by step", "When a one-line prompt is enough"]),
   ("Context: give the model your system", ["Role prompting for SRE, security and platform work: when it helps", "Context that matters: versions, cloud, limits and conventions", "Separate instructions from logs and data, and why it is a safety issue", "Let the model ask clarifying questions before it writes code"]),
   ("Examples and few-shot", ["Zero-shot vs few-shot on a log-classification task", "Choosing examples: real alerts, edge cases, what not to copy", "Examples that enforce your team's naming, tags and labels"]),
   ("Output formats for automation", ["Length, tone and audience: one incident update for engineers and for managers", "Markdown runbooks and tables that paste cleanly", "JSON and YAML a pipeline can read, validated", "Saying what not to do: no destructive commands, no secrets"]),
   ("Iterate and refine", ["Read an answer critically: wrong flags, invented resources, missing steps", "Follow-up prompts that fix one thing at a time", "Start fresh or continue the chat", "Keep a prompt log next to your code"]),
   ("Break big changes into checked steps", ["Plan first: a migration plan before any code", "Chaining: plan, then Terraform, then review", "Checkpoints: validate, plan and test before the next step"]),
   ("Structured prompts, system instructions and templates", ["Sections and delimiters for logs, configs and diffs", "System and custom instructions for your team", "Reusable templates with variables: environment, region, service", "A team prompt library in Git"]),
   ("Long inputs: logs, configs and documents", ["Tokens and context windows, with real log files", "Summarise, extract and cite from runbooks and postmortems", "Too big for the context: split logs and ask the right part"]),
   ("Hallucinations and verification", ["Why models invent commands and APIs, shown live", "Ask for documentation links, then check them", "Ground answers in your own files, and allow \"I don't know\"", "A verification routine: lint, plan, dry run, test"]),
   ("Screenshots and diagrams", ["Console and dashboard screenshots: describe and extract", "Architecture diagrams: what the model reads reliably", "Diagrams as code with Mermaid, checked"]),
   ("Prompts for operations", ["Incident updates, timelines and postmortems", "Runbooks and on-call notes", "Change requests and release notes", "Cost and usage reports you verify"]),
   ("Prompts for code, IaC and pipelines", ["Dockerfiles and Compose, reviewed line by line", "Terraform from requirements, checked with plan", "Kubernetes manifests and Helm values, validated", "CI/CD pipelines that pass on the first real run", "Troubleshooting from logs: evidence, hypotheses, tests"]),
   ("Evaluate and secure prompts", ["Test cases and a simple rubric", "Regression testing prompts in CI", "Prompt injection through logs, tickets and web pages", "What never goes in a prompt: secrets, keys and customer data"]),
   ("Projects", ["Project: an incident-response prompt kit", "Project: requirements to tested infrastructure", "Project: a versioned team prompt library"]),
  ]),
 dict(slug="ai-agent-productivity-masterclass", folder="61-ai-tools", prefix="atp", cover="blueprint-ai-tools", share="ai-tools", headline="Give your AI agent real tools",
  title="AI Agent Productivity Masterclass: Plugins, MCP Servers, Skills & Developer Tools",
  subtitle="Connect your AI coding agent to documentation, the browser, Git, Docker and the cloud, safely, and turn repeated work into reusable skills",
  level="intermediate", price=3999,
  description="An AI agent is only as useful as the tools it can use. This course shows how agents are extended with plugins, MCP servers, skills and ordinary command-line tools, how to set each one up safely, and when each kind is the right choice.\n\nYou connect an agent to current documentation, a codebase index, a real browser for testing and debugging, GitHub, Docker and read-only cloud and Kubernetes labs, then turn your repeated work into reusable skills. Every integration is verified against its official documentation before recording, and nothing is presented as a feature a tool doesn't have.\n\nThree projects: build and test a website with browser evidence, a DevOps delivery with review gates, and an SRE troubleshooting report from synthetic data.",
  objectives=["Explain plugins, MCP servers, skills and CLI tools and when to use each", "Install and scope integrations with least privilege and approvals", "Use current documentation and codebase tools to get grounded answers", "Test and debug web pages through Playwright and Chrome DevTools", "Connect GitHub, Docker and read-only cloud and Kubernetes labs", "Write reusable skills for your own repeated tasks"],
  requirements=["Comfortable with a terminal and Git basics", "One AI coding agent installed (the AI Agents & CLI Masterclass covers this)", "Docker installed; cloud labs use free tiers or local alternatives"],
  related=[("vscode-masterclass", "The editor your agents work in"), ("n8n-automation", "Automate workflows around your agents")],
  modules=[
   ("How agents are extended", ["Plugins, MCP servers, skills and CLI tools compared", "What each kind can and cannot do", "Choosing the right extension for a task"]),
   ("Set up integrations safely", ["Install and register an integration", "Scopes, permissions and approvals", "Keys and secrets the right way", "Remove and audit integrations"]),
   ("Reusable and custom skills", ["Anatomy of a skill", "Write a skill for a task you repeat", "Test, version and share skills", "Build a custom MCP server for your tool"]),
   ("Current documentation: Context7 and DeepWiki", ["Why agents need current documentation", "Grounded answers with Context7", "Explore a repository with DeepWiki"]),
   ("Understand a codebase: Serena", ["Index a codebase for an agent", "Navigate and change code with symbols", "Check the change before you accept it"]),
   ("Browser testing: Playwright CLI and MCP", ["Drive a real browser from your agent", "Write and run end-to-end tests", "Visual checks and accessibility evidence", "Playwright CLI or MCP: which to use"]),
   ("Debug with Chrome DevTools", ["Console, network and performance from an agent", "Find and fix a front-end bug with evidence"]),
   ("GitHub integrations", ["Issues and pull requests from the agent", "Reviews and checks with human approval"]),
   ("Docker MCP Toolkit", ["Run tools in containers", "Build and inspect images safely"]),
   ("Kubernetes, Terraform, AWS and Azure: read-only labs", ["Read-only cluster diagnostics", "Plan-only Terraform reviews", "Query AWS and Azure without write access", "When to let an agent change infrastructure, and when not"]),
   ("Monitoring and research data", ["Grafana dashboards and queries from an agent", "Research tools with sources you can check"]),
   ("Workflow automation and several agents", ["Hand work to n8n workflows", "Several agents with separate tools", "Measure the time you really save"]),
   ("Projects", ["Project: build and test a website", "Project: DevOps delivery with review gates", "Project: SRE troubleshooting report"]),
  ]),
 dict(slug="ai-agent-engineering-and-orchestration", folder="62-ai-orchestration", prefix="aeo", cover="blueprint-ai-orchestration", share="ai-orchestration", headline="Run a team of AI agents you can trust",
  title="AI Agent Engineering & Orchestration: From Beginner to Production Expert",
  subtitle="Design agents that remember, hand over, recover from failure and work as a coordinated team, with state, queues, approvals and a control center",
  level="advanced", price=5999,
  description="Go beyond using one agent: design agent systems that keep working across sessions, providers and failures. You learn how agents run, how instruction files and memory are loaded, how work is handed over and recorded, and how to start, stop, restart and recover an agent without losing or repeating work.\n\nThen you build a team: a lead agent that plans and delegates to specialists with bounded permissions, agents that communicate through tasks and queues, state in PostgreSQL and Redis, isolation with Git worktrees and containers, hooks, MCP permissions and human approval for anything risky. Frameworks and SDKs are covered only where their support is verified.\n\nThree projects: a software team with independent QA, a DevOps and SRE team in an isolated lab, and a capstone Agent Control Center with persistent orchestration and recovery tests.",
  objectives=["Explain the agent loop, context, memory and instruction loading across providers", "Design memory, task, status, handover and decision files that agents keep current", "Start, stop, restart and recover agents from checkpoints without repeating work", "Build a lead agent with specialised agents that have bounded permissions", "Coordinate agents with queues, locks and state in PostgreSQL and Redis", "Run agents safely: worktrees, containers, hooks, approvals, monitoring and cost"],
  requirements=["The AI Agents & CLI Masterclass or equivalent experience with AI coding agents", "Comfortable with Git, Docker and a programming language", "A computer that runs Docker; labs use local models or free tiers where possible"],
  related=[("ai-for-devops-aws", "Agents with guardrails on AWS"), ("n8n-automation", "Workflows your agents can hand work to")],
  modules=[
   ("How agents work", ["The agent loop: plan, act, observe", "Tools, context and memory", "Sessions and what an agent forgets"]),
   ("Instruction files and their hierarchy", ["Native instruction files per provider", "Shared standards vs provider adapters", "Loading order and conflicts"]),
   ("Persistent memory, tasks and status", ["Memory that stays true", "Tasks with owners and dependencies", "Status an agent and a person can read"]),
   ("Handover and decision records", ["Handover notes that work", "Decision records and lessons learned"]),
   ("Lifecycle: startup, shutdown, restart", ["A startup routine", "A clean shutdown", "Restart from verified state"]),
   ("Context compaction, checkpoints and recovery", ["Context compaction without losing facts", "Checkpoints and idempotent retries", "Recover from a corrupted checkpoint"]),
   ("Skills", ["Skill anatomy", "Reusable engineering skills", "Versioning and sharing skills"]),
   ("Hooks and lifecycle events", ["Hooks before and after tool calls", "Guardrails with hooks"]),
   ("MCP permissions and human approval", ["Scoped tool access", "Approval gates for risky actions", "Audit what agents did"]),
   ("A lead agent and specialised agents", ["The lead agent: plan and delegate", "Specialists with bounded permissions", "An agent registry"]),
   ("Agent communication", ["Messages and shared files", "Sequential and parallel work", "Resolving conflicts between agents"]),
   ("Queues, locks and state", ["Task queues in Redis", "State and history in PostgreSQL", "Locks, leases and retries"]),
   ("Working across providers", ["Hand work between different AI tools", "Keep one source of truth"]),
   ("Agent SDKs and frameworks", ["Build an agent with an SDK", "Graph-based orchestration", "Choosing an SDK or framework"]),
   ("Isolation: Git worktrees and containers", ["One worktree per agent", "Containerised agents with limited access"]),
   ("Run it like production", ["Monitoring agents and their cost", "Security review of an agent system"]),
   ("Projects", ["Project: a software team with independent QA", "Project: a DevOps and SRE agent team", "Capstone: the Agent Control Center"]),
  ]),
 dict(slug="ai-powered-full-stack-development-for-devops-engineers", folder="63-ai-fullstack", prefix="afs", cover="blueprint-ai-fullstack", share="ai-fullstack", headline="Build and ship full-stack apps with AI",
  title="AI-Powered Full-Stack Development: For DevOps Engineers, Beginner to Production",
  subtitle="Build real web applications with AI as your partner, from a static page to a deployed subscription SaaS, and understand every layer you ship",
  level="beginner", price=5999,
  description="DevOps engineers deploy applications every day; this course teaches you to build them, with AI as a development partner and you in charge of the requirements, architecture, verification and security. You learn how web applications work layer by layer, then build them in one modern stack: Next.js and TypeScript with PostgreSQL.\n\nYou add accounts with roles and MFA, payments and subscriptions in sandbox mode only, email and webhooks, uploads, tests and proper credentials handling, then decide when (and when not) to split a monolith. Deployment links to our Docker, Kubernetes, CI/CD and Cloud Engineering masterclasses instead of repeating them.\n\nFive projects: a portfolio site, a blog CMS, a shop with sandbox payments, an AI chatbot, and a capstone subscription SaaS deployed with CI/CD.",
  objectives=["Explain how browsers, DNS, frontends, APIs and databases work together", "Build a full-stack app with Next.js, TypeScript and PostgreSQL with AI as a partner", "Add accounts, roles, MFA, sandbox payments, email, webhooks and uploads safely", "Test the application and handle credentials without leaking them", "Decide when to split a monolith into services", "Deploy, monitor and back up the application"],
  requirements=["Comfortable with a terminal and Git basics", "No previous web development needed", "A computer that runs Docker and Node.js; payments use sandbox mode only"],
  related=[("vscode-masterclass", "Set up the editor for full-stack work"), ("ai-for-devops-aws", "Add AI features on AWS")],
  modules=[
   ("Building software with AI as a partner", ["What AI does well and badly in development", "You own requirements, review and security", "Your first app with an AI partner"]),
   ("How web apps work", ["Frontend, backend and database", "HTTP, HTTPS, DNS and ports", "Follow one request end to end"]),
   ("Workspace, Git and code review", ["The development workspace", "Branches and pull requests", "Code review with and of AI"]),
   ("From a static site to React", ["A static site that works", "Components and state in React"]),
   ("Next.js full stack", ["Pages, routes and server rendering", "Server actions and API routes"]),
   ("UI, accessibility and themes", ["Design that users trust", "Responsive and accessible pages", "Light and dark themes"]),
   ("REST APIs", ["Design a REST API", "Validation and error handling", "Document an API with OpenAPI"]),
   ("PostgreSQL, migrations and caching", ["Model your data", "Migrations you can roll back", "Caching with Redis"]),
   ("Accounts: sign-up, sign-in, roles, OAuth and MFA", ["Sign-up and sign-in done safely", "Roles and permissions", "Sign in with Google and GitHub", "Two-step sign-in"]),
   ("Payments and subscriptions in sandbox mode", ["One-time payments in sandbox mode", "Verify signed payment events", "Subscriptions and access"]),
   ("Email, notifications and webhooks", ["Transactional email with a local inbox", "Incoming and outgoing webhooks"]),
   ("Uploads and storage", ["Upload files safely", "Object storage and signed links"]),
   ("Testing", ["Unit and API tests", "End-to-end tests in a browser"]),
   ("Credentials and security", ["Public config vs secrets", "Secrets in CI, Docker and Kubernetes", "Common web vulnerabilities and fixes"]),
   ("Working with AI coding teams", ["Several agents on one codebase", "Keep quality high when AI writes code"]),
   ("Monolith or microservices", ["Start with a monolith", "When to split, and how", "Events, queues and retries"]),
   ("Containers and self-hosting", ["Containerise the app", "A VM with a reverse proxy", "Domains and TLS certificates"]),
   ("Deploy to AWS or Azure", ["Deploy to AWS", "Deploy to Azure"]),
   ("Kubernetes, CI/CD and GitOps", ["Deploy to Kubernetes", "Build once, promote everywhere"]),
   ("Operate it", ["Monitoring and logs", "Backups and restore", "Multi-tenant SaaS"]),
   ("Projects", ["Project: a portfolio site", "Project: a blog CMS", "Project: a shop with sandbox payments", "Project: an AI chatbot", "Capstone: a subscription SaaS"]),
  ]),
]

for c in COURSES:
    sections, n = [], 0
    intro = {"folder": f"{c['folder']}/00-{c['prefix']}-welcome", "title": "Welcome: what you will build and how the course works", "summary": "In-course welcome (rule 36, §4a): the roadmap, the projects and how labs and quizzes work.", "short": "Welcome", "planned": True, "role": "intro", "preview": True}
    for mi, (mt, lessons) in enumerate(c["modules"]):
        ls = [intro] if mi == 0 else []
        for li, lt in enumerate(lessons):
            n += 1
            ls.append({"folder": f"{c['folder']}/{n:02d}-{c['prefix']}-{slug(lt)}", "title": lt, "summary": STD, "short": lt[:60], "planned": True, **({"preview": True} if n in (1, 6) else {})})
        sections.append({"title": mt, "lessons": ls})
    plan = {
        "environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api", "provider": "DevOps Easy Learning",
        "instructorName": "DevOps Easy Learning", "sourceDir": SRC,
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": True, "promoFolder": f"{c['folder']}/promo-trailer"},
        "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": c["price"]}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": c["price"]}},
        "course": {"title": c["title"], "subtitle": c["subtitle"], "description": "**Coming soon.** You can read the full plan below and press Notify me to hear when it opens.\n\n" + c["description"],
                   "level": c["level"], "language": "en", "categorySlug": "ai-engineering", "cover": c["cover"], "share": {"template": c["share"], "headline": c["headline"]},
                   "quizzes": "from-captions", "objectives": c["objectives"], "requirements": c["requirements"], "priceCents": c["price"], "comingSoon": True},
        "sections": sections,
        "related": [{"course": s, "reason": r} for s, r in c["related"]],
        "notes": ["AI Engineering path, approved by the owner 2026-12-02 (courses/ai-engineering/AI_ENGINEERING_PLAN.md). Coming soon until every lesson is delivered and approved.", f"Lessons: {n} + welcome. Folders reserved under {c['folder']}/."],
        "watchGroups": [c["folder"]],
    }
    out = ROOT / c["slug"]
    prev = out / "plan.json"
    if prev.exists():  # keep reserved folders (and lesson ids) by position when titles change
        old = [l["folder"] for s_ in json.loads(prev.read_text())["sections"] for l in s_["lessons"]]
        new = [l for s_ in sections for l in s_["lessons"]]
        if len(old) == len(new):
            for l, f in zip(new, old): l["folder"] = f
    out.mkdir(exist_ok=True)
    (out / "plan.json").write_text(json.dumps(plan, indent=2, ensure_ascii=False) + "\n")
    print(c["slug"], "modules", len(sections), "lessons", n)
