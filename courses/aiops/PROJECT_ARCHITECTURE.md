# AssistOps: the hands-on system

One realistic AI system, taken from demo to production across both masterclasses.

- **Help assistant (RAG):** a FastAPI service answering questions from a shop's help documents (Qdrant vector store, nightly index job, per-user document permissions).
- **Ops agent:** an on-call agent that reads metrics, logs and deploy history through MCP tools (read-only by default; restart/rollback tools require human approval in chat).
- **Models:** local Ollama for $0 labs; BYO key, Amazon Bedrock or Microsoft Foundry by configuration only (Project 1 pattern).
- **Around it, added module by module:** evaluation suite and CI gate (promptfoo, Ragas), tracing (OpenTelemetry → Langfuse), dashboards and SLOs (Prometheus/Grafana), LiteLLM gateway (cache, budgets, fallbacks), guardrails (NeMo Guardrails / Guardrails AI; Bedrock Guardrails / Azure AI Content Safety), AgentOps controls (allow-lists, step/cost caps, kill switch, agent evals), AIOps loop (anomaly detection, alert correlation, AI root-cause hints, approved runbooks with n8n), MLOps side lab (a small classifier tracked in MLflow, drift with Evidently).
- **Production-readiness scorecard** (`make scorecard`): evals, tracing, cost caps, guardrails, agent limits, alerts, rollback; red at the start, green at the capstone.
- **Environments:** Docker Compose → kind (local, $0) → the student's own EKS or AKS (Terraform, Argo CD), with budgets and cleanup scripts.
- **Data:** synthetic help documents, synthetic incidents; no real customer data; redaction before every model call.
