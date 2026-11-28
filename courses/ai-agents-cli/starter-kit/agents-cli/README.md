# AI agent CLIs: course container (improved from the owner's agents-cli image)

`docker compose build` then, from the project folder, `PROJECT_DIR=$PWD docker compose run --rm agents`.
Or open the project in VS Code and "Reopen in Container" (`.devcontainer/`).

- Versions are pinned (see the ARGs in the Dockerfile, checked 2026-11-28); change them on purpose, test, then update the course notes.
- Credentials: sign in inside the container (/login in each CLI) or put API keys in your own `.env` (from `.env.example`). Never in the image, never in git.
- In-session commands used in the course: `/resume`, `/login`, `@file`, `!command`, `copilot -p "…"`.
- Local install instead of Docker: see each CLI lesson; commands are cross-checked against the official docs at recording
  (from the owner's table: Homebrew `claude-code` and `codex` casks, `copilot-cli`, `anomalyco/tap/opencode`; WinGet `Anthropic.ClaudeCode`, `GitHub.Copilot`; npm packages as in the Dockerfile).
