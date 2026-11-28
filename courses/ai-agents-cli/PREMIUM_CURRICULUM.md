# AI Agents & CLI Masterclass: curriculum
Technical beginner → advanced. 39 lessons (3 reused), 9 h 02 min. Checked 2026-11-28.

## Module: Foundations
### P00 Course introduction: from chat to a team of agents
- Folder: `51-agents-cli/00-acl-intro` · 8 min · intro
- Objective: See the StatusDesk project, the ticket board and the final release you will ship
- Hands-on: premium intro (§4a) with real footage of every module
- Tools: all
- Quiz: 5–8 questions (§8a) · PDF slides · no lab
- Reuse: new · Status: planned, awaiting approval
### P01 AI chatbots vs AI agents, side by side
- Folder: `51-agents-cli/01-acl-chat-vs-agents` · 8 min · shared
- Objective: Same as free F01 (one recording, two courses)
- Hands-on: same question to a chat and to an agent
- Tools: browser, Gemini CLI
- Quiz: 5–8 questions (§8a) · PDF slides · no lab
- Reuse: shared new recording · Status: planned, awaiting approval
### P02 Tokens, context windows and why agents forget
- Folder: `51-agents-cli/02-acl-tokens-context` · 12 min · lab
- Objective: Measure what fills an agent's context on a real repo and keep it lean
- Hands-on: count tokens of the repo, see compaction happen, trim with ignore files
- Tools: Claude Code, Codex CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P03 How agents plan, use tools and execute tasks
- Folder: `51-agents-cli/03-acl-how-agents-work` · 12 min · lab
- Objective: Read an agent's plan, tool calls and diff, and stop it when it goes wrong
- Hands-on: watch SD-101 being investigated; interrupt and redirect
- Tools: Claude Code
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: Your environment and the project
### P04 Local environment: WSL, macOS or Linux, Git and GitHub
- Folder: `51-agents-cli/04-acl-local-environment` · 15 min · lab
- Objective: Prepare a clean, safe workstation for agents (Node, Python, Docker, Git, gh)
- Hands-on: install check script turns green
- Tools: terminal, Git, gh
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P05 All the CLIs in one container (based on the owner's agents-cli image)
- Folder: `51-agents-cli/04b-acl-cli-container` · 12 min · lab
- Objective: Run every CLI from one pinned, non-root container with your project mounted and credentials passed at run time, never baked in
- Hands-on: build the course image, check versions, open StatusDesk in a devcontainer
- Tools: Docker, Dev Containers
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P06 Meet StatusDesk and the ticket board
- Folder: `51-agents-cli/05-acl-meet-statusdesk` · 12 min · lab
- Objective: Clone the course project, run it, run its tests and read the backlog
- Hands-on: docker compose up, tests, TASKS.md / STATUS.md walk-through
- Tools: Docker, Git
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P07 Optional: a cloud dev VM on AWS or Azure with Terraform
- Folder: `51-agents-cli/06-acl-cloud-vm` · 15 min · lab
- Objective: Create (and destroy) a budget-capped dev VM on ONE cloud of your choice
- Hands-on: terraform apply → work → terraform destroy; budget alert first
- Tools: Terraform, AWS or Azure
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P08 SSH and VS Code Remote: agents on a remote machine
- Folder: `51-agents-cli/07-acl-ssh-vscode-remote` · 12 min · lab
- Objective: Connect VS Code to the VM (or WSL) and run an agent there safely
- Hands-on: Remote-SSH into the VM, run an agent in its terminal
- Tools: VS Code Remote-SSH
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: The CLI agents, each on a real ticket
### P09 Claude Code: install, configure, fix SD-101
- Folder: `51-agents-cli/08-acl-claude-code` · 15 min · lab
- Objective: Install, sign in, set permissions, and fix a real bug test-first
- Hands-on: SD-101: failing test → fix → PR
- Tools: Claude Code
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P10 OpenAI Codex CLI: install, configure, build SD-102
- Folder: `51-agents-cli/09-acl-codex-cli` · 15 min · lab
- Objective: Install, sign in, choose approval mode, and add a feature with tests
- Hands-on: SD-102: feature + tests + README
- Tools: Codex CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P11 Gemini CLI: install, configure, fix the docs in SD-105
- Folder: `51-agents-cli/10-acl-gemini-cli` · 15 min · lab
- Objective: Install, sign in, use GEMINI.md, and rewrite docs verified by a clean run
- Hands-on: SD-105: README + ARCHITECTURE verified
- Tools: Gemini CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P12 GitHub Copilot CLI: install, configure, cure the flaky test SD-104
- Folder: `51-agents-cli/11-acl-copilot-cli` · 15 min · lab
- Objective: Install, sign in, use repo instructions, and fix a flaky test properly
- Hands-on: SD-104: run 20x green
- Tools: Copilot CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P13 Kiro CLI (formerly Amazon Q Developer CLI): harden the Dockerfile in SD-107
- Folder: `51-agents-cli/12-acl-kiro-cli` · 12 min · lab
- Objective: Install, sign in with Builder ID, and slim and secure a container image
- Hands-on: SD-107: non-root, multi-stage, scanned
- Tools: Kiro CLI, Docker, Trivy
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P14 OpenCode and Aider: the open-source agents on SD-103
- Folder: `51-agents-cli/13-acl-opencode-aider` · 15 min · lab
- Objective: Use two open-source agents on a breaking dependency upgrade and compare
- Hands-on: SD-103: upgrade with green tests
- Tools: OpenCode, Aider
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P15 Local models with Ollama: privacy, cost and honest limits
- Folder: `51-agents-cli/14-acl-ollama-local` · 15 min · lab
- Objective: Run a local model behind an agent and measure where it falls short
- Hands-on: same small ticket with a local model vs a hosted one
- Tools: Ollama, OpenCode
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P16 Choosing the tool: one ticket, three agents, measured
- Folder: `51-agents-cli/15-acl-choose-the-tool` · 15 min · lab
- Objective: Compare agents on the same ticket by tests passed, diff size, time and cost
- Hands-on: a scored comparison table, kept in the repo
- Tools: Claude Code, Codex CLI, Gemini CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: Instructions, skills, memory and quality
### P17 Agent Markdown files: what each tool reads by itself
- Folder: `51-agents-cli/16-acl-agent-files` · 12 min · concept
- Objective: Know which files are auto-discovered by which tool and which are just your convention
- Hands-on: the compatibility matrix, proven by asking each tool
- Tools: all
- Quiz: 8–12 questions (§8a) · PDF slides · no lab
- Reuse: new · Status: planned, awaiting approval
### P18 CLAUDE.md in depth (from our Claude Code lessons)
- Folder: `21-claude-code/01-cc1-claude-md-in-depth` · 12 min · reuse
- Objective: Where CLAUDE.md files live, load order, imports, /init
- Hands-on: existing lesson 21-claude-code/01
- Tools: Claude Code
- Quiz: 8–12 questions (§8a) · PDF slides · no lab
- Reuse: existing video (captions checked) · Status: recorded
### P19 The .claude folder: settings, permissions and what goes in git
- Folder: `21-claude-code/03-cc2-claude-folder-live` · 18 min · reuse
- Objective: Global vs project settings and a deny rule that really blocks
- Hands-on: existing lesson 21-claude-code/03
- Tools: Claude Code
- Quiz: 8–12 questions (§8a) · PDF slides · no lab
- Reuse: existing video (captions checked) · Status: recorded
### P20 One AGENTS.md for every tool (and GEMINI.md, copilot-instructions)
- Folder: `51-agents-cli/17-acl-one-agents-md` · 15 min · lab
- Objective: Write one source of truth and make each tool load it, with precedence and conflicts handled
- Hands-on: AGENTS.md + thin per-tool files; each tool proves what it loaded
- Tools: Codex, Gemini, Copilot, OpenCode, Claude
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P21 Reusable skills: build a code-review skill and a Docker skill
- Folder: `51-agents-cli/18-acl-skills` · 15 min · lab
- Objective: Create, test and version two skills and reuse them across tasks
- Hands-on: skills validated on SD-107 and a PR
- Tools: Claude Code, Codex CLI, Gemini CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P22 Memory and handover: a fresh session continues the work
- Folder: `51-agents-cli/19-acl-memory-handover` · 15 min · lab
- Objective: Use STATUS.md, HANDOVER.md and decisions so a new session (or another tool) resumes correctly
- Hands-on: kill the session mid-ticket; a new one finishes it
- Tools: Claude Code → Codex CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P23 Is the agent's work good? Tests, a review checklist and evidence
- Folder: `51-agents-cli/20-acl-quality-gate` · 12 min · lab
- Objective: Judge agent output with tests, a checklist and evidence, not impressions
- Hands-on: review checklist applied to two agent PRs; one rejected
- Tools: Git, CI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P24 Cost and tokens per ticket
- Folder: `51-agents-cli/21-acl-cost-tracking` · 10 min · lab
- Objective: Track tokens and cost per ticket and set budgets
- Hands-on: cost column on the ticket board
- Tools: Claude Code, Codex CLI, Gemini CLI
- Quiz: 5–8 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: Orchestration
### P25 Master agents and native sub-agents
- Folder: `51-agents-cli/22-acl-master-subagents` · 12 min · lab
- Objective: Use native sub-agents for research/review and keep the lead agent in charge
- Hands-on: lead agent + reviewer sub-agent on SD-110
- Tools: Claude Code, Codex CLI, Gemini CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P26 Delegation: task IDs, owners, dependencies and acceptance criteria
- Folder: `51-agents-cli/23-acl-delegation` · 15 min · lab
- Objective: Break work into tickets agents can finish and humans can check
- Hands-on: SD-108 split into 3 tasks with ownership on the board
- Tools: any
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P27 Parallel agents with git worktrees
- Folder: `51-agents-cli/24-acl-worktrees-parallel` · 15 min · lab
- Objective: Run two agents in parallel without touching the same files, then merge with review
- Hands-on: SD-110 and SD-111 in two worktrees, merged by you
- Tools: Git worktrees, two CLIs
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P28 Claude plans, Codex builds, Gemini reviews: cross-tool collaboration
- Folder: `51-agents-cli/25-acl-cross-tool` · 15 min · lab
- Objective: Hand work between different tools through files, with structured results
- Hands-on: plan.md → implementation → review.md on one ticket
- Tools: Claude Code, Codex CLI, Gemini CLI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P29 When an agent breaks the build: revert, root cause, guard
- Folder: `51-agents-cli/26-acl-failure-recovery` · 12 min · lab
- Objective: Recover safely from a bad agent change and stop it happening again
- Hands-on: SD-113: revert, required checks, lessons learned
- Tools: Git, CI
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P30 Your first MCP server, used by Claude Code and Codex (from our MCP lessons)
- Folder: `20-mcp/03-m3-first-mcp-server-live` · 20 min · reuse
- Objective: Write an MCP server and connect two agents to it
- Hands-on: existing lesson 20-mcp/03
- Tools: Python, MCP Inspector
- Quiz: 8–12 questions (§8a) · PDF slides · no lab
- Reuse: existing video (captions checked) · Status: recorded
### P31 MCP in your agent CLIs: the GitHub server, read-only
- Folder: `51-agents-cli/27-acl-mcp-in-clis` · 12 min · lab
- Objective: Connect agents to GitHub through MCP with read-only scope and see what they can and cannot do
- Hands-on: agents read issues/PRs of StatusDesk; write tools disabled
- Tools: GitHub MCP server
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: Safety and automation
### P32 Permissions, sandboxes and approvals in each tool
- Folder: `51-agents-cli/28-acl-permissions` · 12 min · lab
- Objective: Set safe defaults per tool and know what each approval mode allows
- Hands-on: same risky request in each tool; what each blocks
- Tools: all
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P33 Secrets hygiene and an audit trail for agent work
- Folder: `51-agents-cli/29-acl-secrets-audit` · 15 min · lab
- Objective: Keep secrets out of prompts and git, and keep a record of what agents did
- Hands-on: SD-106: secret removed from history, pre-commit + gitleaks, agent log
- Tools: git, gitleaks, pre-commit
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P34 Prompt injection in your repo: spot it and contain it
- Folder: `51-agents-cli/30-acl-prompt-injection` · 12 min · lab
- Objective: Recognise instructions hidden in project content and limit what an agent can do with them
- Hands-on: SD-112: the planted issue; the agent refuses; detection rule
- Tools: any (defensive)
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P35 Headless agents in CI: a read-only AI review on every pull request
- Folder: `51-agents-cli/31-acl-agents-in-ci` · 15 min · lab
- Objective: Run an agent non-interactively in GitHub Actions with least privilege and a cost cap
- Hands-on: SD-109: workflow comments on PRs, contents:read only
- Tools: GitHub Actions, Claude Code / Codex CLI headless
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval

## Module: Projects
### P36 Project: rebuild the public status page with a team of agents
- Folder: `51-agents-cli/32-acl-project-website` · 20 min · project
- Objective: Lead, developer, docs, QA and security agents deliver an accessible page you sign off
- Hands-on: SD-111 end to end, browser-verified
- Tools: two or more CLIs
- Quiz: 8–12 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P37 Capstone: an AI-powered DevOps team ships StatusDesk v1.1
- Folder: `51-agents-cli/33-acl-project-devops-team` · 25 min · project
- Objective: Drive the board to done: tickets, PRs, CI, container, release and deploy, with human approval
- Hands-on: SD-114 release on your VM or locally
- Tools: all
- Quiz: 12–15 questions (§8a) · PDF slides · lab ZIP (StatusDesk at the right commit)
- Reuse: new · Status: planned, awaiting approval
### P38 Final assessment, cleanup and next steps
- Folder: `51-agents-cli/34-acl-final-cleanup` · 10 min · assess
- Objective: Prove what you learned, clean up the cloud and choose what's next
- Hands-on: final assessment + destroy + next courses
- Tools: —
- Quiz: 5–8 questions (§8a) · PDF slides · no lab
- Reuse: new · Status: planned, awaiting approval

Assessments: one module assessment per module (15–20 questions), a final assessment (40 questions) and two scenario assessments ("an agent's PR you must accept or reject", "an agent asks for production credentials").
