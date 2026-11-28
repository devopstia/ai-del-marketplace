# Research register (checked 2026-11-28)

| Tool | Source | What was checked |
|---|---|---|
| Claude Code | https://docs.anthropic.com/en/docs/claude-code ; https://github.com/anthropics/claude-code/releases | version v2.1.332 (GitHub releases, 2026-11-25), licence, status; features per matrix |
| OpenAI Codex CLI | https://developers.openai.com/codex ; https://github.com/openai/codex/releases | version rust-v0.172.0 (GitHub releases, 2026-11-24), licence, status; features per matrix |
| Gemini CLI | https://geminicli.com/docs ; https://geminicli.com/docs/cli/gemini-md/ ; https://geminicli.com/docs/cli/skills/ ; https://github.com/google-gemini/gemini-cli/releases | version v0.71.1 (GitHub releases, 2026-11-24), licence, status; features per matrix |
| GitHub Copilot CLI | https://docs.github.com/en/copilot/how-tos/copilot-cli ; https://github.com/github/copilot-cli/releases | version v1.0.117 (GitHub releases, 2026-11-27), licence, status; features per matrix |
| Kiro CLI (successor of Amazon Q Developer CLI) | https://kiro.dev/docs/cli/migrating-from-q/ ; https://github.com/aws/amazon-q-developer-cli | version q CLI v1.19.7 (last OSS release 2025-11-17); Kiro CLI is closed source (version at recording), licence, status; features per matrix |
| OpenCode | https://opencode.ai/docs ; https://github.com/anomalyco/opencode/releases | version v1.19.6 (GitHub releases, 2026-11-17), licence, status; features per matrix |
| Aider | https://aider.chat/docs ; https://github.com/Aider-AI/aider/releases | version v0.86.0 (GitHub releases, 2025-08-09), licence, status; features per matrix |
| Ollama | https://github.com/ollama/ollama ; https://ollama.com | version v0.40.19 (GitHub releases, 2026-11-26), licence, status; features per matrix |
| Microsoft tooling | https://code.visualstudio.com/docs/copilot ; https://github.com/microsoft/vscode/releases | version VS Code 1.148.0 (GitHub releases, 2026-11-25), licence, status; features per matrix |

Findings that change the brief:
- **Amazon Q Developer CLI is now Kiro CLI** (Nov 2025; closed source; `q` still works; the open-source repo only gets critical fixes). The course teaches Kiro CLI.
- **OpenCode moved** from sst/opencode to anomalyco/opencode (MIT).
- **Aider** releases slowed (last v0.86.0, Aug 2025): taught as one option, maintenance pace stated.
- **Gemini CLI reads GEMINI.md by default; AGENTS.md only via `context.fileName`.** Codex reads AGENTS.md. Claude Code reads CLAUDE.md (AGENTS.md via import). Copilot: copilot-instructions.md and AGENTS.md (VERIFY). This is why lesson P17 teaches one AGENTS.md plus thin per-tool files.
- **Ollama is a model runtime, not an agent.**
- Free options for the free course: Gemini CLI free tier, Copilot CLI with Copilot Free (both VERIFY eligibility, age and limits at recording).
- Not verified (no WebFetch in this run): exact skill/sub-agent paths for Codex, Copilot, Kiro, OpenCode; pricing pages. Marked VERIFY in the matrix.
