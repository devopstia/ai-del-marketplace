# Starter kits

Built on the owner's own material in `/home/tia/work/devops-work/ai/models-cli/agents-cli/` (Dockerfile with Gemini CLI, Claude Code, Codex CLI, Copilot CLI and OpenCode, and an install table for macOS/Windows/Linux). Used and improved, never replaced: the improved files are in `courses/ai-agents-cli/starter-kit/agents-cli/` (pinned versions instead of @latest, non-root user, version check kept, project mounted, credentials passed at run time and never baked in, compose file, devcontainer.json). The owner's in-session commands (/resume, /login, @file, !shell, `copilot -p`) are taught in each CLI lesson and on the cheat sheets.

## Premium kit (ZIP)
- StatusDesk repo with per-lesson tags; README; AGENTS.md; CLAUDE.md, GEMINI.md, .github/copilot-instructions.md (thin, pointing to AGENTS.md); MEMORY.md, HANDOVER.md, TASKS.md, STATUS.md, AGENDA.md, ARCHITECTURE.md, LESSONS_LEARNED.md
- Skills: code-review, docker, terraform, kubernetes, git, testing, documentation (SKILL.md each, in each tool's verified location)
- Agent role templates: lead, developer, docs, QA, security reviewer, DevOps
- Prompts: ticket prompt, review prompt, handover prompt, release prompt
- .env.example (placeholders only), pre-commit config with gitleaks, GitHub Actions: CI + read-only AI review workflow
- Terraform: AWS and Azure dev VM (budget, tags, destroy script)
- Cheat sheets (PDF): one per CLI, instruction files, memory and context, skills, orchestration, MCP, security, prompting

## Free kit
- 3-file starter repo, a starter AGENTS.md/GEMINI.md, HANDOVER.md template, the first-agent cheat sheet, the website plan template.

No real credentials anywhere; every command checked against the tested versions.
