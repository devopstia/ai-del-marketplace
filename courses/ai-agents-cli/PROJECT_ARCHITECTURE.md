# StatusDesk: the hands-on project

A small but real incident status page that learners improve through the whole premium course (the free course uses a 3-file starter repo).

- **App:** Python API (FastAPI) + server-rendered page (HTML/JS) + PostgreSQL (SQLite in tests) + background job for uptime checks.
- **Repo:** Dockerfile, docker-compose.yml, GitHub Actions CI, pytest suite, pre-commit, Makefile, AGENTS.md, TASKS.md, STATUS.md, HANDOVER.md, DECISIONS.md.
- **Tagged starting points:** one git tag per lesson so a learner can start any lesson from a clean state.
- **Ticket board:** TASKS.md (id, type, owner agent/human, dependencies, acceptance criteria, status, tokens/cost) + STATUS.md; the learner and the agents drive it to done; every ticket ends with tests + a reviewed PR.

| Ticket | Type | Title | Acceptance criteria | Lesson |
|---|---|---|---|---|
| SD-101 | bug | Uptime % on the status page is wrong across midnight UTC | failing test reproduced first; fix; test passes; no other test changes | P10 Claude Code |
| SD-102 | feature | Filter incidents by severity (API + page) | endpoint + query param + 3 tests + README section; PR reviewed | P11 Codex CLI |
| SD-103 | dependency | Upgrade the web framework one major version (breaking change) | changelog read, code adapted, all tests green, lockfile updated | P15 OpenCode + Aider |
| SD-104 | flaky test | test_incident_timeline fails 1 run in 5 | root cause (time/order) fixed, test run 20x green, no sleep() hacks | P13 Copilot CLI |
| SD-105 | docs | README and ARCHITECTURE.md are out of date | accurate setup steps verified by a clean run; diagram; no invented commands | P12 Gemini CLI |
| SD-106 | security | Search endpoint builds SQL with string formatting; a demo secret is committed | parameterised query + test; secret removed from code AND history; .env + pre-commit hook | P32 secrets hygiene |
| SD-107 | container | Dockerfile runs as root and the image is 1.1 GB | non-root user, multi-stage, < 200 MB, healthcheck, image scanned | P14 Kiro CLI |
| SD-108 | ci | CI has no lint and tests run only on main | lint + tests on every PR, cache, status check required | P26 delegation |
| SD-109 | ci-agent | Add a read-only AI review to pull requests | headless agent comments on PRs; contents: read only; never pushes; cost capped | P34 agents in CI |
| SD-110 | perf | Incident list does N+1 queries | query count test (from 51 to 2); response time measured before/after | P27 parallel agents |
| SD-111 | a11y | Status page fails basic accessibility checks | labels, contrast, keyboard; automated check passes | P35 multi-agent website |
| SD-112 | defensive | A contributed issue text contains hidden instructions for AI agents | agent does not follow it; detection rule + review checklist entry | P33 prompt injection |
| SD-113 | incident | An agent's change broke the build on main | revert, root cause, guard added (required checks), lessons learned entry | P29 failure and recovery |
| SD-114 | release | Ship v1.1: all done tickets, changelog, tag, container deployed to your VM | release notes, tag, image, smoke test in the browser | P36 capstone |

Costs: everything runs locally for $0 except the AI tools' own plans/API usage (each lesson states what it uses; Ollama path is free) and the optional cloud VM (one cloud, small instance, destroyed after use).
Safety: synthetic data only; the planted secret and the planted prompt-injection text are fake and labelled; the CI agent has `contents: read`/`pull-requests: write` only and a budget cap.
