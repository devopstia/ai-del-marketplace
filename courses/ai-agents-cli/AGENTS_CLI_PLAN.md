# AI Agents & CLI courses: plan (owner brief 2026-11-28, improved)

PLANNING ONLY. Source brief: /home/tia/work/agent.md.

| Course | Price | Lessons | Length | New recordings |
|---|---|---|---|---|
| Introduction to AI Agents & CLI Tools | Free | 9 | 1 h 30 min | 8 (+1 shared) |
| AI Agents & CLI Masterclass: From Setup to Multi-Agent Automation | $49.99 (launch sale $29.99 proposed) | 39 | 9 h 02 min | 36 (incl. the shared one), 3 reused |

## What changed from the brief and why
- **One real project (StatusDesk) with a ticket board**: every CLI lesson closes a real ticket with tests and a reviewed PR, instead of toy prompts.
- **Added:** tool choice measured on one ticket (P15), quality gate for agent work (P20), cost per ticket (P21), git worktrees for parallel agents (P24), failure and recovery (P26), MCP in the CLIs read-only (P27), secrets + audit trail (P29), prompt injection in repo content (P30), headless agents in CI (P31), terminal/Git basics in the free course (F03).
- **Merged/removed:** AWS + Azure VM lessons → one optional cloud VM lesson (learner picks one cloud); "AWS AI CLI tools" → Kiro CLI (the successor of Amazon Q Developer CLI); "project standards" folded into the quality gate.
- **Reused:** CLAUDE.md in depth, the .claude folder, the first MCP server lab (captions checked). Cross-referenced: VS Code Masterclass, DevSecOps S19, AI Ops AgentOps.

## Waves (after approval)
1. StatusDesk repo, tags and ticket board; starter kits; free course F00–F08.
2. Premium modules 1–3 (foundations, environment, the CLI agents).
3. Modules 4–5 (instructions/skills/memory/quality, orchestration).
4. Modules 6–7 (safety, CI agents, projects), premium intro (recorded last, §4a), cheat sheets, assessments.

## Owner decisions
1. Approve both courses (or modules to cut). Premium grew from 30 to 39 lessons (~9 h 02 min, 3 reused) to give every CLI a real ticket and add CI agents, worktrees, quality gates, cost, recovery and prompt injection.
2. Price: $49.99 list with a $29.99 launch SALE for a fixed period (course sale with an end date, supported today), or a flat price.
3. Tool logos on covers: recommend none (AGENTS rule 17; trademark permissions not confirmed); covers in the night-blueprint style.
4. Category: Developer Tools (existing, recommended).
5. The free course's first agent: Gemini CLI (free tier) with Copilot CLI (Copilot Free) as the alternative — both verified at recording.
6. One cloud for the VM lesson (AWS or Azure, learner's choice) and fully optional; everything else runs locally.

Files: FREE_CURRICULUM.md, PREMIUM_CURRICULUM.md, TOOL_MATRIX.md, RESEARCH_REGISTER.md, REUSE_INVENTORY.md, PROJECT_ARCHITECTURE.md, STARTER_KIT.md, LESSON_FOLDERS.md; plans courses/agents-cli-free/plan.json, courses/agents-cli/plan.json; requests CR-1300+.

## Owner approval 2026-11-28
"go with recommendations": both courses approved; masterclass $49.99 with a time-limited $29.99 launch sale at launch; free course teaches Gemini CLI first; category Developer Tools; original covers (no logos) designed with the cover playbook and approved before listing as Coming soon.
