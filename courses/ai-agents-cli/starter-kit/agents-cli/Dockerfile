# AI agent CLIs in one image. Based on the owner's agents-cli/Dockerfile (models-cli repo), improved for the course:
# pinned versions (a course needs repeatable commands), non-root user, version check kept, no credentials in the image.
# Versions checked 2026-11-28 from each project's releases; update them deliberately (one PR), never use @latest here.
FROM ubuntu:24.04
ARG NODE_MAJOR=22
ARG GEMINI_CLI_VERSION=0.71.1
ARG CLAUDE_CODE_VERSION=2.1.332
ARG CODEX_VERSION=0.172.0
ARG COPILOT_CLI_VERSION=1.0.117
ARG OPENCODE_VERSION=1.19.6
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends curl git ca-certificates gnupg jq bash python3 openssh-client \
    && curl -fsSL https://deb.nodesource.com/setup_${NODE_MAJOR}.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*
RUN npm install -g \
      @google/gemini-cli@${GEMINI_CLI_VERSION} \
      @anthropic-ai/claude-code@${CLAUDE_CODE_VERSION} \
      @openai/codex@${CODEX_VERSION} \
      @github/copilot@${COPILOT_CLI_VERSION} \
      opencode-ai@${OPENCODE_VERSION} \
    && npm cache clean --force
# Non-root user: agents edit your mounted project as you, not as root.
RUN useradd -m -s /bin/bash dev
USER dev
WORKDIR /workspace
# Fail the build if any CLI is missing (kept from the owner's image).
RUN gemini --version && claude --version && codex --version && copilot --version && opencode --version
CMD ["bash"]
