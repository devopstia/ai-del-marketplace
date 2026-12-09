# Single source for the AI Agents & CLI courses (owner 2026-11-28: "start working on this course /home/tia/work/agent.md
# please improve it as needed and add more real world hands on"). PLANNING ONLY. Run: python3 agents_gen.py
# Writes courses/ai-agents-cli/*.md, courses/agents-cli-free/plan.json, courses/agents-cli/plan.json, cr_rows.md and the
# owner review page. Lesson tuple: (slug, title, minutes, kind, objective, hands-on, tools)
#   kind: intro | concept | lab | project | assess | reuse | shared   (reuse = existing recorded video, shared = new video
#   recorded once and used in both courses; shared lessons live in the premium group 51-agents-cli/)
import json, os, html
REPO = "/home/tia/work/ai-del-marketplace"
OUT = f"{REPO}/courses/ai-agents-cli"
PAGE = "/tmp/claude-1000/-home-tia-work-ai-del-marketplace/13359087-cdf5-448c-b2c5-2b736e62e64f/scratchpad/agents-cli/agents-cli-plan.html"
CHECKED = "2026-11-28"
FREE_G, PREM_G = "50-agents-cli-free", "51-agents-cli"
os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.dirname(PAGE), exist_ok=True)

# ---------------- research: tools (checked CHECKED; GitHub releases API + official docs search) ----------------
# (tool, current name / status, latest version (source), licence, install, auth & cost, instruction files discovered,
#  skills, memory, sub-agents, MCP, headless/CI, approval/permissions, notes, sources)
TOOLS = [
 ("Claude Code", "Claude Code (Anthropic), active", "v2.1.332 (GitHub releases, 2026-11-25)", "proprietary (repo has no OSI licence)",
  "native installer or npm; macOS, Linux, Windows (WSL or native)", "Claude subscription (Pro/Max/Team) or Anthropic API key / cloud providers; paid",
  "CLAUDE.md (user, project, subfolders, imports); AGENTS.md only if imported from CLAUDE.md", "yes: .claude/skills/<name>/SKILL.md (+ user ~/.claude/skills)",
  "CLAUDE.md files + auto memory; /compact; session resume", "yes: native sub-agents (.claude/agents/*.md), Task tool", "yes (client): .mcp.json / claude mcp add",
  "yes: `claude -p` print mode, --output-format json; GitHub Action", "permission modes (default, acceptEdits, plan, bypass), allow/deny rules in settings.json, hooks",
  "our 21-claude-code lessons already teach CLAUDE.md and the .claude folder in depth (reused)", "https://docs.anthropic.com/en/docs/claude-code ; https://github.com/anthropics/claude-code/releases"),
 ("OpenAI Codex CLI", "Codex CLI (OpenAI), active", "rust-v0.172.0 (GitHub releases, 2026-11-24)", "Apache-2.0",
  "npm i -g @openai/codex or Homebrew; macOS, Linux, Windows (WSL recommended)", "ChatGPT plan sign-in (Plus/Pro/Business/Edu/Enterprise) or OpenAI API key; paid usage",
  "AGENTS.md (global ~/.codex, then repo root down to the working dir; deeper files override)", "yes: SKILL.md folders (project and user locations: VERIFY exact paths, sources disagree)",
  "AGENTS.md + session resume (codex resume)", "yes: [agents] roles in config.toml / .codex/agents (VERIFY at recording)", "yes (client): config.toml [mcp_servers]",
  "yes: `codex exec` non-interactive; default read-only sandbox in exec (VERIFY)", "approval policies + sandbox modes (read-only, workspace-write, full access)",
  "documentation moves fast; check developers.openai.com/codex before every recording", "https://developers.openai.com/codex ; https://github.com/openai/codex/releases"),
 ("Gemini CLI", "Gemini CLI (Google), active", "v0.73.0 (npm, verified 2026-12-09)", "Apache-2.0",
  "npm i -g @google/gemini-cli or npx; macOS, Linux, Windows", "'Login with Google' for individuals discontinued; Google points to Antigravity CLI (18 June 2026). No free tier for individuals (official README, checked 2026-12-09: free individual access moved to Antigravity CLI on 18 June 2026). Only: Code Assist Standard/Enterprise, Vertex",
  "GEMINI.md (global ~/.gemini, workspace, just-in-time in visited dirs); AGENTS.md only via context.fileName setting", "yes: Agent Skills in .gemini/skills/ (workspace) and user tier",
  "GEMINI.md + /memory add, /memory reload; checkpointing", "yes: sub-agents as Markdown in .gemini/agents/ (/agents)", "yes (client): settings.json mcpServers",
  "yes: non-interactive prompt mode (-p) with JSON output (VERIFY flags)", "tool confirmations, trusted folders, sandboxing option",
  "not demonstrated; Copilot CLI is the course's agent and Antigravity CLI is named as Google's free option (owner 2026-12-09)", "https://geminicli.com/docs ; https://geminicli.com/docs/cli/gemini-md/ ; https://geminicli.com/docs/cli/skills/ ; https://github.com/google-gemini/gemini-cli/releases"),
 ("GitHub Copilot CLI", "GitHub Copilot CLI, generally available (GA date differs across GitHub posts: VERIFY)", "v1.0.123 (npm @github/copilot, verified 2026-12-09)", "GitHub terms (NOASSERTION on repo)",
  "npm i -g @github/copilot (Node 22+), Homebrew, WinGet, install script", "any Copilot plan incl. Copilot Free ('Limited', no number stated; org policy must allow it); the free course's first agent (owner 2026-12-09)",
  "reads AGENTS.md, .github/copilot-instructions.md, CLAUDE.md and GEMINI.md (verified 2026-12-09)", "custom agents / skills: VERIFY", "session context; repo instructions", "custom agents: VERIFY",
  "yes (client; GitHub MCP server built in: VERIFY)", "programmatic mode (VERIFY flags)", "tool approval prompts; allow/deny tools flags",
  "Copilot Free makes it a second no-cost option for the free course", "https://docs.github.com/en/copilot/how-tos/copilot-cli ; https://github.com/github/copilot-cli/releases"),
 ("Kiro CLI (successor of Amazon Q Developer CLI)", "Amazon Q Developer CLI became Kiro CLI (Nov 2025); the open-source q CLI only gets critical fixes", "q CLI v1.19.7 (last OSS release 2025-11-17); Kiro CLI is closed source (version at recording)", "Kiro: proprietary; old q CLI: Apache-2.0",
  "kiro.dev/cli installer; macOS, Linux (Windows: VERIFY)", "AWS Builder ID / IAM Identity Center; Kiro free tier and paid plans (VERIFY)",
  "steering files in .kiro/steering/ (VERIFY AGENTS.md support)", "VERIFY", "VERIFY", "custom agents: VERIFY", "yes: ~/.kiro/settings/mcp.json (per migration guide)",
  "non-interactive mode: VERIFY", "tool trust settings: VERIFY", "teach as 'the AWS CLI agent'; `q`/`q chat` still start it", "https://kiro.dev/docs/cli/migrating-from-q/ ; https://github.com/aws/amazon-q-developer-cli"),
 ("OpenCode", "OpenCode (repo moved sst/opencode → anomalyco/opencode), active", "v1.19.6 (GitHub releases, 2026-11-17)", "MIT",
  "install script, npm, Homebrew; macOS, Linux, Windows", "bring your own provider (Anthropic, OpenAI, Gemini, local Ollama, many more)",
  "AGENTS.md (+ global rules file: VERIFY)", "agents/commands config: VERIFY", "sessions", "yes: agents and sub-agents (VERIFY)", "yes", "`opencode run` (VERIFY)", "per-tool permissions in config",
  "the open-source, provider-neutral option; pairs with Ollama", "https://opencode.ai/docs ; https://github.com/anomalyco/opencode/releases"),
 ("Aider", "Aider, maintained but slower releases (last v0.86.0, 2025-08-09)", "v0.86.0 (GitHub releases, 2025-08-09)", "Apache-2.0",
  "pip / uv / pipx; macOS, Linux, Windows", "bring your own model API key or local models",
  "CONVENTIONS.md loaded with --read (no auto-discovered instruction file)", "no native skills", "repo map + chat history", "no native sub-agents", "no native MCP (VERIFY)",
  "yes: --message / scripting", "auto-commits every change to git (review with git)", "shown as the git-first, pair-programming style; maintenance pace flagged", "https://aider.chat/docs ; https://github.com/Aider-AI/aider/releases"),
 ("Ollama", "Ollama, a local MODEL RUNTIME, not a coding agent", "v0.40.19 (GitHub releases, 2026-11-26)", "MIT",
  "installer; macOS, Linux, Windows", "free; your hardware (RAM/VRAM) is the limit", "n/a", "n/a", "n/a", "n/a", "n/a (agents connect to it as a model provider)",
  "API on localhost:11434", "n/a", "honest limits: small local models are weaker at multi-file edits; used as a fallback/privacy option", "https://github.com/ollama/ollama ; https://ollama.com"),
 ("Microsoft tooling", "VS Code agent mode + GitHub Copilot; Microsoft MCP servers", "VS Code 1.148.0 (GitHub releases, 2026-11-25)", "VS Code: MIT (product build under Microsoft licence)",
  "VS Code on Windows/macOS/Linux", "Copilot plan (Free tier exists)", ".github/copilot-instructions.md, AGENTS.md, *.instructions.md (VERIFY)", "VERIFY", "VERIFY", "custom chat modes/agents: VERIFY", "yes (MCP in VS Code)",
  "n/a", "tool approvals in VS Code", "covered by our VS Code Masterclass; this course cross-references it", "https://code.visualstudio.com/docs/copilot ; https://github.com/microsoft/vscode/releases"),
]

# ---------------- the hands-on project ----------------
TICKETS = [  # (id, type, title, acceptance criteria, used in lesson)
 ("SD-101", "bug", "Uptime % on the status page is wrong across midnight UTC", "failing test reproduced first; fix; test passes; no other test changes", "P10 Claude Code"),
 ("SD-102", "feature", "Filter incidents by severity (API + page)", "endpoint + query param + 3 tests + README section; PR reviewed", "P11 Codex CLI"),
 ("SD-103", "dependency", "Upgrade the web framework one major version (breaking change)", "changelog read, code adapted, all tests green, lockfile updated", "P15 OpenCode + Aider"),
 ("SD-104", "flaky test", "test_incident_timeline fails 1 run in 5", "root cause (time/order) fixed, test run 20x green, no sleep() hacks", "P13 Copilot CLI"),
 ("SD-105", "docs", "README and ARCHITECTURE.md are out of date", "accurate setup steps verified by a clean run; diagram; no invented commands", "P12 Gemini CLI"),
 ("SD-106", "security", "Search endpoint builds SQL with string formatting; a demo secret is committed", "parameterised query + test; secret removed from code AND history; .env + pre-commit hook", "P32 secrets hygiene"),
 ("SD-107", "container", "Dockerfile runs as root and the image is 1.1 GB", "non-root user, multi-stage, < 200 MB, healthcheck, image scanned", "P14 Kiro CLI"),
 ("SD-108", "ci", "CI has no lint and tests run only on main", "lint + tests on every PR, cache, status check required", "P26 delegation"),
 ("SD-109", "ci-agent", "Add a read-only AI review to pull requests", "headless agent comments on PRs; contents: read only; never pushes; cost capped", "P34 agents in CI"),
 ("SD-110", "perf", "Incident list does N+1 queries", "query count test (from 51 to 2); response time measured before/after", "P27 parallel agents"),
 ("SD-111", "a11y", "Status page fails basic accessibility checks", "labels, contrast, keyboard; automated check passes", "P35 multi-agent website"),
 ("SD-112", "defensive", "A contributed issue text contains hidden instructions for AI agents", "agent does not follow it; detection rule + review checklist entry", "P33 prompt injection"),
 ("SD-113", "incident", "An agent's change broke the build on main", "revert, root cause, guard added (required checks), lessons learned entry", "P29 failure and recovery"),
 ("SD-114", "release", "Ship v1.1: all done tickets, changelog, tag, container deployed to your VM", "release notes, tag, image, smoke test in the browser", "P36 capstone"),
]

# ---------------- curricula ----------------
FREE = [
 ("00-acf-intro", "Introduction to AI agents and CLI tools: what you'll be able to do", 5, "intro", "See the path: chat → CLI agent → instructions → a small website built and checked by you", "the final website from F07, previewed", "browser"),
 ("01-acf-chat-vs-agents", "AI chatbots vs AI agents, side by side", 8, "shared", "Explain the difference: an agent reads your project, runs tools and changes files, with you approving", "same question to a chat and to an agent on a tiny repo", "browser, GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key)"),
 ("02-acf-understanding-cli-tools", "Understanding AI CLI tools: which one, and what it costs", 8, "concept", "Recognise the main CLI agents, what each needs (account, cost) and choose one honestly", "a one-page comparison: free tiers, sign-in, platforms", "official docs"),
 ("03-acf-terminal-git-basics", "Just enough terminal and Git for AI agents", 10, "lab", "Open a terminal, move around, clone a repo, see a diff and undo a change", "clone the starter repo; git status/diff/restore", "terminal, Git"),
 ("04-acf-first-cli-agent", "Install your first AI CLI agent and finish a small task", 15, "lab", "Install a CLI agent that has a free option (Copilot CLI with Copilot Free, or Antigravity CLI, Google's free CLI agent, named but not demonstrated), sign in safely and complete a bounded task you review in a diff", "fix a typo bug + add one test in the starter repo, approve each step", "GitHub Copilot CLI (Copilot Free) (Antigravity CLI named as Google's free option)"),
 ("05-acf-instructions-memory-skills", "Instructions, memory and skills: make the agent remember your project", 12, "lab", "Write a short AGENTS.md (Copilot CLI reads it, plus .github/copilot-instructions.md), close the session, start a fresh one and resume from your notes", "fresh session continues the task from HANDOVER.md", "GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key)"),
 ("06-acf-master-and-sub-agents", "Master agents and sub-agents, explained", 10, "concept", "Explain delegation, task boundaries and why a person still reviews", "watch a lead agent split a task and review results", "animation + short demo"),
 ("07-acf-website-with-agent", "Build and check a simple website with an AI agent", 15, "lab", "Plan, build and verify a one-page site locally in the browser, then review what changed", "a small status page built from a written plan; checked in the browser", "GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key), browser"),
 ("08-acf-next-steps", "Your next steps in AI agent engineering", 7, "concept", "Review what you can do now and choose a next course", "recap + real links to available courses", "—"),
]

PREMIUM = [  # (module, lessons)
 ("Foundations", [
  ("00-acl-intro", "Course introduction: from chat to a team of agents", 8, "intro", "See the StatusDesk project, the ticket board and the final release you will ship", "premium intro (§4a) with real footage of every module", "all"),
  ("01-acl-chat-vs-agents", "AI chatbots vs AI agents, side by side", 8, "shared", "Same as free F01 (one recording, two courses)", "same question to a chat and to an agent", "browser, GitHub Copilot CLI (also named, not demonstrated: Antigravity CLI, Google's free CLI agent; Gemini CLI now needs a business licence or a paid API key)"),
  ("02-acl-tokens-context", "Tokens, context windows and why agents forget", 12, "lab", "Measure what fills an agent's context on a real repo and keep it lean", "count tokens of the repo, see compaction happen, trim with ignore files", "Claude Code, Codex CLI"),
  ("03-acl-how-agents-work", "How agents plan, use tools and execute tasks", 12, "lab", "Read an agent's plan, tool calls and diff, and stop it when it goes wrong", "watch SD-101 being investigated; interrupt and redirect", "Claude Code"),
 ]),
 ("Your environment and the project", [
  ("04-acl-local-environment", "Local environment: WSL, macOS or Linux, Git and GitHub", 15, "lab", "Prepare a clean, safe workstation for agents (Node, Python, Docker, Git, gh)", "install check script turns green", "terminal, Git, gh"),
  ("04b-acl-cli-container", "All the CLIs in one container (based on the owner's agents-cli image)", 12, "lab", "Run every CLI from one pinned, non-root container with your project mounted and credentials passed at run time, never baked in", "build the course image, check versions, open StatusDesk in a devcontainer", "Docker, Dev Containers"),
  ("05-acl-meet-statusdesk", "Meet StatusDesk and the ticket board", 12, "lab", "Clone the course project, run it, run its tests and read the backlog", "docker compose up, tests, TASKS.md / STATUS.md walk-through", "Docker, Git"),
  ("06-acl-cloud-vm", "Optional: a cloud dev VM on AWS or Azure with Terraform", 15, "lab", "Create (and destroy) a budget-capped dev VM on ONE cloud of your choice", "terraform apply → work → terraform destroy; budget alert first", "Terraform, AWS or Azure"),
  ("07-acl-ssh-vscode-remote", "SSH and VS Code Remote: agents on a remote machine", 12, "lab", "Connect VS Code to the VM (or WSL) and run an agent there safely", "Remote-SSH into the VM, run an agent in its terminal", "VS Code Remote-SSH"),
 ]),
 ("The CLI agents, each on a real ticket", [
  ("08-acl-claude-code", "Claude Code: install, configure, fix SD-101", 15, "lab", "Install, sign in, set permissions, and fix a real bug test-first", "SD-101: failing test → fix → PR", "Claude Code"),
  ("09-acl-codex-cli", "OpenAI Codex CLI: install, configure, build SD-102", 15, "lab", "Install, sign in, choose approval mode, and add a feature with tests", "SD-102: feature + tests + README", "Codex CLI"),
  ("10-acl-gemini-cli", "Gemini CLI: install, configure, fix the docs in SD-105", 15, "lab", "Install, sign in, use GEMINI.md, and rewrite docs verified by a clean run", "SD-105: README + ARCHITECTURE verified", "Gemini CLI"),
  ("11-acl-copilot-cli", "GitHub Copilot CLI: install, configure, cure the flaky test SD-104", 15, "lab", "Install, sign in, use repo instructions, and fix a flaky test properly", "SD-104: run 20x green", "Copilot CLI"),
  ("12-acl-kiro-cli", "Kiro CLI (formerly Amazon Q Developer CLI): harden the Dockerfile in SD-107", 12, "lab", "Install, sign in with Builder ID, and slim and secure a container image", "SD-107: non-root, multi-stage, scanned", "Kiro CLI, Docker, Trivy"),
  ("13-acl-opencode-aider", "OpenCode and Aider: the open-source agents on SD-103", 15, "lab", "Use two open-source agents on a breaking dependency upgrade and compare", "SD-103: upgrade with green tests", "OpenCode, Aider"),
  ("14-acl-ollama-local", "Local models with Ollama: privacy, cost and honest limits", 15, "lab", "Run a local model behind an agent and measure where it falls short", "same small ticket with a local model vs a hosted one", "Ollama, OpenCode"),
  ("15-acl-choose-the-tool", "Choosing the tool: one ticket, three agents, measured", 15, "lab", "Compare agents on the same ticket by tests passed, diff size, time and cost", "a scored comparison table, kept in the repo", "Claude Code, Codex CLI, Gemini CLI"),
 ]),
 ("Instructions, skills, memory and quality", [
  ("16-acl-agent-files", "Agent Markdown files: what each tool reads by itself", 12, "concept", "Know which files are auto-discovered by which tool and which are just your convention", "the compatibility matrix, proven by asking each tool", "all"),
  ("reuse-cc1-in-depth", "CLAUDE.md in depth (from our Claude Code lessons)", 12, "reuse", "Where CLAUDE.md files live, load order, imports, /init", "existing lesson 21-claude-code/01", "Claude Code"),
  ("reuse-cc2-folder", "The .claude folder: settings, permissions and what goes in git", 18, "reuse", "Global vs project settings and a deny rule that really blocks", "existing lesson 21-claude-code/03", "Claude Code"),
  ("17-acl-one-agents-md", "One AGENTS.md for every tool (and GEMINI.md, copilot-instructions)", 15, "lab", "Write one source of truth and make each tool load it, with precedence and conflicts handled", "AGENTS.md + thin per-tool files; each tool proves what it loaded", "Codex, Gemini, Copilot, OpenCode, Claude"),
  ("18-acl-skills", "Reusable skills: build a code-review skill and a Docker skill", 15, "lab", "Create, test and version two skills and reuse them across tasks", "skills validated on SD-107 and a PR", "Claude Code, Codex CLI, Gemini CLI"),
  ("19-acl-memory-handover", "Memory and handover: a fresh session continues the work", 15, "lab", "Use STATUS.md, HANDOVER.md and decisions so a new session (or another tool) resumes correctly", "kill the session mid-ticket; a new one finishes it", "Claude Code → Codex CLI"),
  ("20-acl-quality-gate", "Is the agent's work good? Tests, a review checklist and evidence", 12, "lab", "Judge agent output with tests, a checklist and evidence, not impressions", "review checklist applied to two agent PRs; one rejected", "Git, CI"),
  ("21-acl-cost-tracking", "Cost and tokens per ticket", 10, "lab", "Track tokens and cost per ticket and set budgets", "cost column on the ticket board", "Claude Code, Codex CLI, Gemini CLI"),
 ]),
 ("Orchestration", [
  ("22-acl-master-subagents", "Master agents and native sub-agents", 12, "lab", "Use native sub-agents for research/review and keep the lead agent in charge", "lead agent + reviewer sub-agent on SD-110", "Claude Code, Codex CLI, Gemini CLI"),
  ("23-acl-delegation", "Delegation: task IDs, owners, dependencies and acceptance criteria", 15, "lab", "Break work into tickets agents can finish and humans can check", "SD-108 split into 3 tasks with ownership on the board", "any"),
  ("24-acl-worktrees-parallel", "Parallel agents with git worktrees", 15, "lab", "Run two agents in parallel without touching the same files, then merge with review", "SD-110 and SD-111 in two worktrees, merged by you", "Git worktrees, two CLIs"),
  ("25-acl-cross-tool", "Claude plans, Codex builds, Gemini reviews: cross-tool collaboration", 15, "lab", "Hand work between different tools through files, with structured results", "plan.md → implementation → review.md on one ticket", "Claude Code, Codex CLI, Gemini CLI"),
  ("26-acl-failure-recovery", "When an agent breaks the build: revert, root cause, guard", 12, "lab", "Recover safely from a bad agent change and stop it happening again", "SD-113: revert, required checks, lessons learned", "Git, CI"),
  ("reuse-m3-mcp-server", "Your first MCP server, used by Claude Code and Codex (from our MCP lessons)", 20, "reuse", "Write an MCP server and connect two agents to it", "existing lesson 20-mcp/03", "Python, MCP Inspector"),
  ("27-acl-mcp-in-clis", "MCP in your agent CLIs: the GitHub server, read-only", 12, "lab", "Connect agents to GitHub through MCP with read-only scope and see what they can and cannot do", "agents read issues/PRs of StatusDesk; write tools disabled", "GitHub MCP server"),
 ]),
 ("Safety and automation", [
  ("28-acl-permissions", "Permissions, sandboxes and approvals in each tool", 12, "lab", "Set safe defaults per tool and know what each approval mode allows", "same risky request in each tool; what each blocks", "all"),
  ("29-acl-secrets-audit", "Secrets hygiene and an audit trail for agent work", 15, "lab", "Keep secrets out of prompts and git, and keep a record of what agents did", "SD-106: secret removed from history, pre-commit + gitleaks, agent log", "git, gitleaks, pre-commit"),
  ("30-acl-prompt-injection", "Prompt injection in your repo: spot it and contain it", 12, "lab", "Recognise instructions hidden in project content and limit what an agent can do with them", "SD-112: the planted issue; the agent refuses; detection rule", "any (defensive)"),
  ("31-acl-agents-in-ci", "Headless agents in CI: a read-only AI review on every pull request", 15, "lab", "Run an agent non-interactively in GitHub Actions with least privilege and a cost cap", "SD-109: workflow comments on PRs, contents:read only", "GitHub Actions, Claude Code / Codex CLI headless"),
 ]),
 ("Projects", [
  ("32-acl-project-website", "Project: rebuild the public status page with a team of agents", 20, "project", "Lead, developer, docs, QA and security agents deliver an accessible page you sign off", "SD-111 end to end, browser-verified", "two or more CLIs"),
  ("33-acl-project-devops-team", "Capstone: an AI-powered DevOps team ships StatusDesk v1.1", 25, "project", "Drive the board to done: tickets, PRs, CI, container, release and deploy, with human approval", "SD-114 release on your VM or locally", "all"),
  ("34-acl-final-cleanup", "Final assessment, cleanup and next steps", 10, "assess", "Prove what you learned, clean up the cloud and choose what's next", "final assessment + destroy + next courses", "—"),
 ]),
]
REUSE_SRC = {"reuse-cc1-in-depth": "21-claude-code/01-cc1-claude-md-in-depth", "reuse-cc2-folder": "21-claude-code/03-cc2-claude-folder-live", "reuse-m3-mcp-server": "20-mcp/03-m3-first-mcp-server-live"}

def quiz_size(m):
    return "3–5" if m < 5 else "5–8" if m <= 10 else "8–12" if m <= 20 else "12–15"
def folder_free(l):
    return f"{PREM_G}/01-acl-chat-vs-agents" if l[3] == "shared" else f"{FREE_G}/{l[0]}"
def folder_prem(l):
    return REUSE_SRC[l[0]] if l[3] == "reuse" else f"{PREM_G}/{l[0]}"

free_min = sum(l[2] for l in FREE); prem_lessons = [l for _, ls in PREMIUM for l in ls]; prem_min = sum(l[2] for l in prem_lessons)
n_reuse = sum(1 for l in prem_lessons if l[3] == "reuse"); n_shared = 1
new_prem = sum(1 for l in prem_lessons if l[3] not in ("reuse", "shared")) + 1  # shared recorded once, counted here
new_free = sum(1 for l in FREE if l[3] != "shared")
hm = lambda m: f"{m//60} h {m%60:02d} min" if m >= 60 else f"{m} min"

# ---------------- plans ----------------
BASE = {"environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api",
 "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning", "sourceDir": "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos",
 "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": True}}

def plan(title, subtitle, desc, level, price, objectives, reqs, sections, related, notes, watch):
    d = dict(BASE); d["environments"] = {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": price}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": price}}
    d["course"] = {"title": title, "subtitle": subtitle, "description": desc, "level": level, "language": "en", "categorySlug": "developer-tools", "taughtBy": "Tia",
                   "quizzes": "from-captions", "objectives": objectives, "requirements": reqs, "priceCents": price, "comingSoon": True}
    d["sections"] = sections; d["related"] = related; d["notes"] = notes; d["watchGroups"] = watch
    return d

PREVIEWS = {"01-acf-chat-vs-agents", "04-acf-first-cli-agent", "01-acl-chat-vs-agents", "05-acl-meet-statusdesk"}
def lesson_entry(folder, l, first=False):
    e = {"folder": folder, "title": l[1], "summary": f"{l[4]}. Hands-on: {l[5]}.", "short": l[1].split(":")[0][:60]}
    if l[0] in PREVIEWS: e["preview"] = True
    if l[3] != "reuse": e["planned"] = True
    if l[3] == "intro": e["role"] = "intro"; e["preview"] = True
    return e

def uniq(entries):
    seen = set()
    for e in entries:
        s = e["short"]; i = 2
        while s in seen: s = f"{e['short']} ({i})"; i += 1
        e["short"] = s; seen.add(s)

free_desc = ("AI agents don't just chat: they read your project, run tools and change files, while you stay in charge. This free course "
 "takes you from a browser chat to your first AI CLI agent, the instruction files that make it remember your project, how a lead "
 "agent delegates to helpers, and a small website you build and check yourself.\n\n**Coming soon.** You can read every lesson below and "
 "press \"Notify me\" to get one email when it opens. It will be free.\n\n## What you'll do\n- Compare a chatbot and an agent on the same task\n"
 "- Learn just enough terminal and Git to work safely\n- Install a CLI agent with a free tier and finish a real small task you review\n"
 "- Write instructions the agent follows, and resume work in a fresh session\n- Build a small website with an agent and verify it in the browser\n\n"
 "## Who it's for\nPeople who use a computer confidently and want to start with AI coding agents. No previous agent experience needed; the "
 "terminal and Git basics are taught gently. Free course; some AI tools have their own free tiers and limits, explained in lesson 3.")
prem_desc = ("Learn AI coding agents the way teams actually use them: on a real project with a real backlog. You'll set up Claude Code, "
 "OpenAI Codex CLI, Gemini CLI, GitHub Copilot CLI, Kiro CLI, OpenCode, Aider and local models with Ollama, and use each one to close "
 "a real ticket in StatusDesk, the course's web app, with tests and a reviewed pull request. Then you make agents remember your "
 "project, reuse skills, work in parallel, hand work to each other, run safely in CI, and finally ship a release as an AI-powered DevOps "
 "team that you lead.\n\n**Coming soon.** You can read every lesson below and press \"Notify me\" to get one email when it opens.\n\n"
 "## What you'll learn\n- Every major AI CLI agent, installed and used on a real ticket, compared by evidence\n- AGENTS.md, CLAUDE.md, GEMINI.md, "
 "copilot instructions, skills, memory and handover that survive a fresh session\n- Quality gates for agent work: tests, review checklists, cost per ticket\n"
 "- Orchestration: sub-agents, delegation, git worktrees, cross-tool hand-offs, failure recovery, MCP\n- Safety: permissions, secrets, prompt injection, "
 "headless agents in CI with least privilege\n- Two projects: a multi-agent website and a capstone release of StatusDesk\n\n## Who it's for\nDevelopers, "
 "DevOps and platform engineers who use the terminal and Git (the basics are recapped). No previous agent experience needed. AI tools have their "
 "own subscriptions or API costs; every lesson says what it needs, and local/free options are shown.")

fs = [{"title": "Your first AI agent", "lessons": [lesson_entry(folder_free(l), l) for l in FREE[:5]]},
      {"title": "Make it remember, delegate, and build", "lessons": [lesson_entry(folder_free(l), l) for l in FREE[5:]]}]
uniq([e for s in fs for e in s["lessons"]])
ps = [{"title": m, "lessons": [lesson_entry(folder_prem(l), l) for l in ls]} for m, ls in PREMIUM]
uniq([e for s in ps for e in s["lessons"]])

free_plan = plan("Introduction to AI Agents & CLI Tools", "From browser chat to your first AI agent in the terminal: install it, guide it, and build something real",
 free_desc, "beginner", 0,
 ["Explain the difference between an AI chatbot and an AI agent", "Install an AI CLI agent and complete a bounded task you review",
  "Write instruction files and resume work in a fresh session", "Explain how a lead agent delegates to sub-agents",
  "Build and verify a simple website with an agent"],
 ["A computer you can install software on (Windows, macOS or Linux)", "Comfortable using a computer; terminal and Git basics are taught",
  "A free GitHub account (Copilot Free includes Copilot CLI); limits explained in the course"], fs,
 [{"course": "vscode-masterclass", "reason": "The editor most agent work happens in"}, {"course": "intro-ai-for-devops", "reason": "The AI ideas behind agents, free"}],
 ["Owner 2026-11-28: plan from /home/tia/work/agent.md, improved. PLANNING ONLY until the owner approves; then Coming soon.",
  "Recommend the premium course at the end with its real URL once it exists; never invent links."], [FREE_G, PREM_G])
prem_plan = plan("AI Agents & CLI Masterclass: From Setup to Multi-Agent Automation", "Install and master every major AI CLI agent on a real project, then lead a team of agents that ships a release",
 prem_desc, "beginner", 4999,
 ["Install, configure and use Claude Code, Codex CLI, Gemini CLI, Copilot CLI, Kiro CLI, OpenCode, Aider and Ollama on real tickets",
  "Choose the right agent for a task with evidence: tests, diff size, time and cost",
  "Write instruction files, skills and handover notes that every tool and every new session follows",
  "Judge agent output with tests and review checklists, and track cost per ticket",
  "Orchestrate sub-agents, parallel agents in git worktrees and cross-tool hand-offs, and recover from failures",
  "Connect agents to tools with MCP, read-only first", "Run agents safely: permissions, secrets, prompt-injection defence, headless review in CI",
  "Lead a team of agents that ships a real release, with you approving every merge"],
 ["Terminal and Git at a basic level (recapped in the course)", "Docker installed (setup lesson included)",
  "Accounts for the AI tools you choose; at least one is required (several have free tiers; costs are shown per lesson)",
  "Optional: an AWS or Azure account with a budget alert for the cloud VM lesson (one cloud is enough)"], ps,
 [{"course": "vscode-masterclass", "reason": "The editor and remote setup used throughout"}, {"course": "ai-for-devops-aws", "reason": "AI agents for DevOps on AWS"},
  {"course": "ai-for-devops-azure", "reason": "AI agents for DevOps on Azure"}, {"course": "n8n-automation", "reason": "Automate the workflows your agents trigger"}],
 ["Owner 2026-11-28: plan from /home/tia/work/agent.md, improved with the StatusDesk project and a real ticket per lesson. PLANNING ONLY until approved.",
  "Price: $49.99 list; proposed $29.99 launch price as a time-limited course SALE (Super Admin › Promotions supports per-course sale prices with an end date) — owner decision.",
  "Reused lessons: 21-claude-code/01, 21-claude-code/03, 20-mcp/03 (checked from captions). Cross-referenced, not re-recorded: DevSecOps S19 (AI coding agents safely), AI Ops AgentOps modules."], [PREM_G])
for slug, p in (("agents-cli-free", free_plan), ("agents-cli", prem_plan)):
    os.makedirs(f"{REPO}/courses/{slug}", exist_ok=True)
    json.dump(p, open(f"{REPO}/courses/{slug}/plan.json", "w"), indent=2, ensure_ascii=False); open(f"{REPO}/courses/{slug}/plan.json", "a").write("\n")

# ---------------- markdown docs ----------------
def lesson_md(code, l, folder):
    return (f"### {code} {l[1]}\n- Folder: `{folder}` · {l[2]} min · {l[3]}\n- Objective: {l[4]}\n- Hands-on: {l[5]}\n- Tools: {l[6]}\n"
            f"- Quiz: {quiz_size(l[2])} questions (§8a) · PDF slides · {'lab ZIP (StatusDesk at the right commit)' if l[3] in ('lab','project') else 'no lab'}\n"
            f"- Reuse: {'existing video (captions checked)' if l[3]=='reuse' else 'shared new recording' if l[3]=='shared' else 'new'} · Status: {'recorded' if l[3]=='reuse' else 'planned, awaiting approval'}\n")
open(f"{OUT}/FREE_CURRICULUM.md", "w").write(f"# Introduction to AI Agents & CLI Tools (free): curriculum\nTechnical beginner (COURSE_STANDARD §1a). {len(FREE)} lessons, {hm(free_min)}. Checked {CHECKED}.\n\n" +
    "\n".join(lesson_md(f"F{i:02d}", l, folder_free(l)) for i, l in enumerate(FREE)) +
    "\nAssessments: one final assessment (20 questions, mixed types) + one scenario (\"the agent wants to run a command you don't understand\").\n")
md = [f"# AI Agents & CLI Masterclass: curriculum\nTechnical beginner → advanced. {len(prem_lessons)} lessons ({n_reuse} reused), {hm(prem_min)}. Checked {CHECKED}.\n"]
i = 0
for m, ls in PREMIUM:
    md.append(f"\n## Module: {m}\n")
    for l in ls: md.append(lesson_md(f"P{i:02d}", l, folder_prem(l))); i += 1
md.append("\nAssessments: one module assessment per module (15–20 questions), a final assessment (40 questions) and two scenario assessments (\"an agent's PR you must accept or reject\", \"an agent asks for production credentials\").\n")
open(f"{OUT}/PREMIUM_CURRICULUM.md", "w").write("".join(md))

cols = ["Tool", "Name / status", "Latest version", "Licence", "Install / OS", "Auth & cost", "Instruction files read", "Skills", "Memory", "Sub-agents", "MCP", "Headless / CI", "Approvals", "Notes", "Sources"]
open(f"{OUT}/TOOL_MATRIX.md", "w").write(f"# Tool compatibility matrix (checked {CHECKED})\nVersions from each project's GitHub releases API on {CHECKED}; features from the official docs (search results; exact flags/paths marked VERIFY must be confirmed on the official page at recording). Never present a feature as native when the tool doesn't have it.\n\n" +
    "| " + " | ".join(cols) + " |\n|" + "---|" * len(cols) + "\n" + "\n".join("| " + " | ".join(t) + " |" for t in TOOLS) + "\n")
open(f"{OUT}/RESEARCH_REGISTER.md", "w").write(f"# Research register (checked {CHECKED})\n\n| Tool | Source | What was checked |\n|---|---|---|\n" +
    "\n".join(f"| {t[0]} | {t[14]} | version {t[2]}, licence, status; features per matrix |" for t in TOOLS) +
    "\n\nFindings that change the brief:\n- **Amazon Q Developer CLI is now Kiro CLI** (Nov 2025; closed source; `q` still works; the open-source repo only gets critical fixes). The course teaches Kiro CLI.\n"
    "- **OpenCode moved** from sst/opencode to anomalyco/opencode (MIT).\n- **Aider** releases slowed (last v0.86.0, Aug 2025): taught as one option, maintenance pace stated.\n"
    "- **Gemini CLI reads GEMINI.md by default; AGENTS.md only via `context.fileName`.** Codex reads AGENTS.md. Claude Code reads CLAUDE.md (AGENTS.md via import). Copilot: copilot-instructions.md and AGENTS.md (VERIFY). This is why lesson P17 teaches one AGENTS.md plus thin per-tool files.\n"
    "- **Ollama is a model runtime, not an agent.**\n- Free options for the free course: Gemini CLI free tier, Copilot CLI with Copilot Free (both VERIFY eligibility, age and limits at recording).\n"
    "- Not verified (no WebFetch in this run): exact skill/sub-agent paths for Codex, Copilot, Kiro, OpenCode; pricing pages. Marked VERIFY in the matrix.\n")
open(f"{OUT}/REUSE_INVENTORY.md", "w").write("# Reuse inventory (from captions, not titles)\n\n| Existing lesson | Duration | Verdict | Where |\n|---|---|---|---|\n"
    "| 21-claude-code/01-cc1-claude-md-in-depth | 11:47 | reuse as is: CLAUDE.md locations, load order, imports, /init | premium, module 4 |\n"
    "| 21-claude-code/02-cc1-claude-md-live | 13:37 | not reused: overlaps P17/P18 hands-on on StatusDesk; still in the AI for DevOps courses | — |\n"
    "| 21-claude-code/03-cc2-claude-folder-live | 17:43 | reuse as is: settings, permissions, deny rule proven | premium, module 4 |\n"
    "| 20-mcp/01-m1-what-is-mcp | 8:40 | not reused here (concept covered briefly in P27; available in AI for DevOps) | — |\n"
    "| 20-mcp/03-m3-first-mcp-server-live | 19:50 | reuse as is: own MCP server used by Claude Code and Codex | premium, module 5 |\n"
    "| 05-agents-rag-ideas/19-agent-vs-chatbot | 18:58 | not reused: DevOps-framed and too long; a new 8-min shared lesson replaces it for both courses | — |\n"
    "| 02-ai-foundations/04-tm4-talking-to-a-model | 4:37 | not reused: API-call framing; P02 teaches tokens for agents on a repo | — |\n"
    "| Owner's repo /home/tia/work/devops-work/ai/models-cli/agents-cli (Dockerfile + install README) | — | used and improved: P04b container lesson, install lessons (commands cross-checked with official docs), starter kit | premium P04b, P08–P13, kit |\n"
    "| 22-vscode (VS Code Masterclass) | — | cross-referenced (related course); remote dev planned there (CR-043) | related |\n"
    "| DevSecOps S19 \"AI coding agents safely\" | planned | cross-reference from P28–P31; not re-recorded | related |\n"
    "| AI Ops AgentOps modules (courses/aiops/) | planned | cross-reference for production agents; this course stays on developer agents | related |\n")
open(f"{OUT}/PROJECT_ARCHITECTURE.md", "w").write("# StatusDesk: the hands-on project\n\nA small but real incident status page that learners improve through the whole premium course "
    "(the free course uses a 3-file starter repo).\n\n- **App:** Python API (FastAPI) + server-rendered page (HTML/JS) + PostgreSQL (SQLite in tests) + background job for uptime checks.\n"
    "- **Repo:** Dockerfile, docker-compose.yml, GitHub Actions CI, pytest suite, pre-commit, Makefile, AGENTS.md, TASKS.md, STATUS.md, HANDOVER.md, DECISIONS.md.\n"
    "- **Tagged starting points:** one git tag per lesson so a learner can start any lesson from a clean state.\n"
    "- **Ticket board:** TASKS.md (id, type, owner agent/human, dependencies, acceptance criteria, status, tokens/cost) + STATUS.md; the learner and the agents drive it to done; every ticket ends with tests + a reviewed PR.\n\n"
    "| Ticket | Type | Title | Acceptance criteria | Lesson |\n|---|---|---|---|---|\n" + "\n".join(f"| {t[0]} | {t[1]} | {t[2]} | {t[3]} | {t[4]} |" for t in TICKETS) +
    "\n\nCosts: everything runs locally for $0 except the AI tools' own plans/API usage (each lesson states what it uses; Ollama path is free) and the optional cloud VM (one cloud, small instance, destroyed after use).\n"
    "Safety: synthetic data only; the planted secret and the planted prompt-injection text are fake and labelled; the CI agent has `contents: read`/`pull-requests: write` only and a budget cap.\n")
open(f"{OUT}/STARTER_KIT.md", "w").write("# Starter kits\n\nBuilt on the owner's own material in `/home/tia/work/devops-work/ai/models-cli/agents-cli/` (Dockerfile with Gemini CLI, Claude Code, Codex CLI, Copilot CLI and OpenCode, and an install table for macOS/Windows/Linux). Used and improved, never replaced: the improved files are in `courses/ai-agents-cli/starter-kit/agents-cli/` (pinned versions instead of @latest, non-root user, version check kept, project mounted, credentials passed at run time and never baked in, compose file, devcontainer.json). The owner's in-session commands (/resume, /login, @file, !shell, `copilot -p`) are taught in each CLI lesson and on the cheat sheets.\n\n## Premium kit (ZIP)\n- StatusDesk repo with per-lesson tags; README; AGENTS.md; CLAUDE.md, GEMINI.md, .github/copilot-instructions.md (thin, pointing to AGENTS.md); MEMORY.md, HANDOVER.md, TASKS.md, STATUS.md, AGENDA.md, ARCHITECTURE.md, LESSONS_LEARNED.md\n"
    "- Skills: code-review, docker, terraform, kubernetes, git, testing, documentation (SKILL.md each, in each tool's verified location)\n- Agent role templates: lead, developer, docs, QA, security reviewer, DevOps\n"
    "- Prompts: ticket prompt, review prompt, handover prompt, release prompt\n- .env.example (placeholders only), pre-commit config with gitleaks, GitHub Actions: CI + read-only AI review workflow\n"
    "- Terraform: AWS and Azure dev VM (budget, tags, destroy script)\n- Cheat sheets (PDF): one per CLI, instruction files, memory and context, skills, orchestration, MCP, security, prompting\n\n"
    "## Free kit\n- 3-file starter repo, a starter AGENTS.md/GEMINI.md, HANDOVER.md template, the first-agent cheat sheet, the website plan template.\n\nNo real credentials anywhere; every command checked against the tested versions.\n")
lf = [f"# Lesson folders (exact; GEN delivers here)\n\nNew groups: `{FREE_G}/`, `{PREM_G}/`. Shared lesson recorded once in `{PREM_G}/01-acl-chat-vs-agents`. Reused lessons keep their folders.\n\n| Course | Code | Folder | Title | Min | Kind |\n|---|---|---|---|---|---|"]
lf += [f"| free | F{i:02d} | `{folder_free(l)}` | {l[1]} | {l[2]} | {l[3]} |" for i, l in enumerate(FREE)]
lf += [f"| premium | P{i:02d} | `{folder_prem(l)}` | {l[1]} | {l[2]} | {l[3]} |" for i, l in enumerate(prem_lessons)]
open(f"{OUT}/LESSON_FOLDERS.md", "w").write("\n".join(lf) + "\n")

decisions = ["Approve both courses (or modules to cut). Premium grew from 30 to " + str(len(prem_lessons)) + " lessons (~" + hm(prem_min) + ", " + str(n_reuse) + " reused) to give every CLI a real ticket and add CI agents, worktrees, quality gates, cost, recovery and prompt injection.",
 "Price: $49.99 list with a $29.99 launch SALE for a fixed period (course sale with an end date, supported today), or a flat price.",
 "Tool logos on covers: recommend none (AGENTS rule 17; trademark permissions not confirmed); covers in the night-blueprint style.",
 "Category: Developer Tools (existing, recommended).",
 "The free course's first agent: Gemini CLI (free tier) with Copilot CLI (Copilot Free) as the alternative — both verified at recording.",
 "One cloud for the VM lesson (AWS or Azure, learner's choice) and fully optional; everything else runs locally."]
plan_md = (f"# AI Agents & CLI courses: plan (owner brief 2026-11-28, improved)\n\nPLANNING ONLY. Source brief: /home/tia/work/agent.md.\n\n"
 f"| Course | Price | Lessons | Length | New recordings |\n|---|---|---|---|---|\n| Introduction to AI Agents & CLI Tools | Free | {len(FREE)} | {hm(free_min)} | {new_free} (+1 shared) |\n"
 f"| AI Agents & CLI Masterclass: From Setup to Multi-Agent Automation | $49.99 (launch sale $29.99 proposed) | {len(prem_lessons)} | {hm(prem_min)} | {new_prem} (incl. the shared one), {n_reuse} reused |\n\n"
 "## What changed from the brief and why\n- **One real project (StatusDesk) with a ticket board**: every CLI lesson closes a real ticket with tests and a reviewed PR, instead of toy prompts.\n"
 "- **Added:** tool choice measured on one ticket (P15), quality gate for agent work (P20), cost per ticket (P21), git worktrees for parallel agents (P24), failure and recovery (P26), MCP in the CLIs read-only (P27), secrets + audit trail (P29), prompt injection in repo content (P30), headless agents in CI (P31), terminal/Git basics in the free course (F03).\n"
 "- **Merged/removed:** AWS + Azure VM lessons → one optional cloud VM lesson (learner picks one cloud); \"AWS AI CLI tools\" → Kiro CLI (the successor of Amazon Q Developer CLI); \"project standards\" folded into the quality gate.\n"
 "- **Reused:** CLAUDE.md in depth, the .claude folder, the first MCP server lab (captions checked). Cross-referenced: VS Code Masterclass, DevSecOps S19, AI Ops AgentOps.\n\n"
 "## Waves (after approval)\n1. StatusDesk repo, tags and ticket board; starter kits; free course F00–F08.\n2. Premium modules 1–3 (foundations, environment, the CLI agents).\n3. Modules 4–5 (instructions/skills/memory/quality, orchestration).\n4. Modules 6–7 (safety, CI agents, projects), premium intro (recorded last, §4a), cheat sheets, assessments.\n\n"
 "## Owner decisions\n" + "\n".join(f"{i+1}. {d}" for i, d in enumerate(decisions)) +
 "\n\nFiles: FREE_CURRICULUM.md, PREMIUM_CURRICULUM.md, TOOL_MATRIX.md, RESEARCH_REGISTER.md, REUSE_INVENTORY.md, PROJECT_ARCHITECTURE.md, STARTER_KIT.md, LESSON_FOLDERS.md; plans courses/agents-cli-free/plan.json, courses/agents-cli/plan.json; requests CR-1300+.\n")
open(f"{OUT}/AGENTS_CLI_PLAN.md", "w").write(plan_md)

# ---------------- CR rows ----------------
rows, n = [], 1300
for i, l in enumerate(FREE):
    if l[3] == "shared": continue
    rows.append(f"| CR-{n} | AI Agents & CLI (free) | F{i:02d} `{folder_free(l)}`: {l[1]}, ~{l[2]} min ({l[3]}) | GEN | {CHECKED} | planned (awaiting approval) | — | {l[6]} |"); n += 1
for i, l in enumerate(prem_lessons):
    if l[3] == "reuse": continue
    rows.append(f"| CR-{n} | AI Agents & CLI (premium{', shared with free' if l[3]=='shared' else ''}) | P{i:02d} `{folder_prem(l)}`: {l[1]}, ~{l[2]} min ({l[3]}) | GEN | {CHECKED} | planned (awaiting approval) | — | {l[6]} |"); n += 1
for item in ["StatusDesk repo with per-lesson tags and the ticket board (PROJECT_ARCHITECTURE.md)", "Premium starter kit ZIP (STARTER_KIT.md)", "Free starter kit ZIP",
             "Cheat sheets: one per CLI + instruction files, memory, skills, orchestration, MCP, security, prompting (PDF)", "quiz.json per lesson (both courses)",
             "Assessments: free final + scenario; premium module assessments, final (40), two scenarios"]:
    rows.append(f"| CR-{n} | AI Agents & CLI | {item} | GEN | {CHECKED} | planned (awaiting approval) | — | — |"); n += 1
open(f"{OUT}/generator/cr_rows.md", "w").write("\n".join(rows) + "\n")
LAST_CR = n - 1

# ---------------- HTML page ----------------
E = html.escape
def course_block(title, mods, folder_fn):
    out = []
    for m, ls in mods:
        lis = "".join(f'<li><span class="k k-{l[3]}">{E(l[3])}</span> <b>{E(l[1])}</b> <span class="d">{l[2]} min</span><br><span class="s">{E(l[4])} · <i>{E(l[5])}</i></span></li>' for l in ls)
        out.append(f'<details><summary><b>{E(m)}</b> <span class="d">{len(ls)} lessons · {hm(sum(l[2] for l in ls))}</span></summary><ol>{lis}</ol></details>')
    return f"<h3>{E(title)}</h3>" + "".join(out)
tk = "".join(f"<tr><td><b>{E(t[0])}</b></td><td>{E(t[1])}</td><td>{E(t[2])}</td><td>{E(t[3])}</td><td>{E(t[4])}</td></tr>" for t in TICKETS)
mx = "".join(f"<tr><td><b>{E(t[0])}</b></td><td>{E(t[2])}</td><td>{E(t[3])}</td><td>{E(t[6])}</td><td>{E(t[9])}</td><td>{E(t[11])}</td></tr>" for t in TOOLS)
page = f'''<title>AI Agents CLI Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Schibsted+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#f4f5fa,#0c0f22);--s:light-dark(#fff,#141834);--s2:light-dark(#eceef6,#1b2042);--l:light-dark(#d9dceb,#262c52);--ink:light-dark(#141833,#e8eaf7);--ink2:light-dark(#2d3252,#c9cce3);--m:light-dark(#5a6079,#9599b8);--v:light-dark(#4f3fb0,#9d8fff);--g:light-dark(#1d7a4a,#5fd39a);--a:light-dark(#9a5b00,#f2b450)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3{{font-family:"Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.02em;line-height:1.15;margin:0}}
.w{{max-width:1240px;margin:0 auto;padding-block:32px;padding-left:max(5vw,16px);padding-right:max(5vw,16px)}}
h1{{font-size:clamp(30px,4vw,44px);font-weight:800}}h2{{font-size:clamp(22px,2.5vw,28px);margin-top:40px}}h3{{font-size:19px;margin-top:18px}}
p,li{{color:var(--ink2)}}.lead{{font-size:18px;max-width:72ch}}
.facts{{display:grid;gap:12px;margin-top:20px;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))}}.f{{background:var(--s);border:1px solid var(--l);border-radius:12px;padding:12px 14px}}.f b{{display:block;font:800 30px/1 "Schibsted Grotesk"}}.f span{{color:var(--m);font-size:14px}}
.two{{display:grid;gap:16px;margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))}}.box{{background:var(--s);border:1px solid var(--l);border-radius:12px;padding:16px 18px}}
.flow{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}}.st{{background:var(--s2);border-radius:99px;padding:6px 12px;font-weight:700;font-size:14px}}.ar{{color:var(--v);font-weight:800}}
details{{background:var(--s);border:1px solid var(--l);border-radius:10px;margin-top:8px;padding:10px 14px}}summary{{cursor:pointer}}ol{{margin:.5rem 0 0;padding-left:1.2rem}}ol li{{padding:5px 0;border-top:1px solid var(--l)}}ol li:first-child{{border-top:0}}
.d{{color:var(--m);font-size:13.5px}}.s{{font-size:14px}}.k{{font-size:12px;font-weight:700;border-radius:99px;padding:1px 7px;color:var(--v);background:color-mix(in srgb,var(--v) 12%,transparent)}}.k-reuse,.k-shared{{color:var(--g);background:color-mix(in srgb,var(--g) 12%,transparent)}}.k-project{{color:var(--a);background:color-mix(in srgb,var(--a) 15%,transparent)}}
.scroll{{overflow-x:auto;margin-top:12px}}table{{border-collapse:collapse;width:100%;background:var(--s);border:1px solid var(--l);font-size:14px}}th,td{{text-align:left;padding:8px 10px;border-top:1px solid var(--l);vertical-align:top}}th{{background:var(--s2);color:var(--m);font-size:13px;border-top:0}}
</style>
<div class="w">
<h1>AI Agents &amp; CLI: two courses, one real project</h1>
<p class="lead">Your brief, improved: a free introduction and a premium masterclass where every CLI agent closes a real ticket in StatusDesk, a working web app, with tests and a reviewed pull request. Planning only; nothing is recorded or published until you approve.</p>
<div class="facts"><div class="f"><b>{len(FREE)}</b><span>free lessons · {hm(free_min)}</span></div><div class="f"><b>{len(prem_lessons)}</b><span>premium lessons · {hm(prem_min)}</span></div><div class="f"><b>{len(TICKETS)}</b><span>real tickets on the board</span></div><div class="f"><b>{n_reuse}</b><span>existing lessons reused (captions checked)</span></div><div class="f"><b>9</b><span>tools researched {CHECKED}</span></div></div>
<h2>The learning path</h2>
<div class="flow"><span class="st">Free: chat → first agent</span><span class="ar">→</span><span class="st">Every CLI on a real ticket</span><span class="ar">→</span><span class="st">Instructions, skills, memory, quality</span><span class="ar">→</span><span class="st">Orchestration &amp; MCP</span><span class="ar">→</span><span class="st">Safety &amp; CI agents</span><span class="ar">→</span><span class="st">Ship StatusDesk v1.1 with your agent team</span></div>
<h2>The hands-on project: StatusDesk and its ticket board</h2>
<p>A small incident status page (Python API, web page, PostgreSQL, Docker, GitHub Actions). Learners and agents drive TASKS.md and STATUS.md to done; every ticket has acceptance criteria and ends with tests and a reviewed PR. One git tag per lesson so anyone can start any lesson cleanly.</p>
<div class="scroll"><table><thead><tr><th>Ticket</th><th>Type</th><th>Title</th><th>Done when</th><th>Lesson</th></tr></thead><tbody>{tk}</tbody></table></div>
<h2>What I improved, and why</h2>
<div class="two"><div class="box"><b>Added</b><ul><li>A real project and ticket per CLI lesson, instead of toy prompts</li><li>Tool choice measured on one ticket: tests, diff, time, cost</li><li>A quality gate for agent work and cost per ticket</li><li>Parallel agents with git worktrees; failure and recovery</li><li>MCP in the CLIs, read-only; secrets hygiene and an audit trail</li><li>Prompt injection hidden in repo content (defensive)</li><li>Headless agents in CI: a read-only AI review on every PR</li><li>Terminal and Git basics in the free course</li></ul></div>
<div class="box"><b>Changed after research</b><ul><li><b>Amazon Q Developer CLI is now Kiro CLI</b> (Nov 2025): the AWS lesson teaches Kiro</li><li>AWS + Azure VM lessons → one optional cloud VM lesson (pick one cloud)</li><li>Gemini CLI reads GEMINI.md, Codex reads AGENTS.md, Claude Code reads CLAUDE.md: so one AGENTS.md plus thin per-tool files</li><li>Ollama is a model runtime, not an agent: taught as the free/private fallback with honest limits</li><li>Reused: CLAUDE.md in depth, the .claude folder, the first MCP server lab</li></ul></div></div>
<h2>The courses</h2>
{course_block("Introduction to AI Agents & CLI Tools · Free · " + hm(free_min), [("All lessons", FREE)], folder_free)}
{course_block("AI Agents & CLI Masterclass · $49.99 · " + hm(prem_min), PREMIUM, folder_prem)}
<h2>Tool matrix highlights (checked {CHECKED})</h2>
<div class="scroll"><table><thead><tr><th>Tool</th><th>Version</th><th>Licence</th><th>Instruction files</th><th>Sub-agents</th><th>Headless/CI</th></tr></thead><tbody>{mx}</tbody></table></div>
<p class="d">Items marked VERIFY are confirmed on the official page before recording; no feature is presented as native unless the tool has it.</p>
<h2>Decisions for you</h2><ol>{"".join(f"<li>{E(d)}</li>" for d in decisions)}</ol>
</div>'''
open(PAGE, "w").write(page)
print(json.dumps({"free": [len(FREE), free_min], "premium": [len(prem_lessons), prem_min, n_reuse], "cr": [1300, LAST_CR], "new_free": new_free, "new_prem": new_prem}))
