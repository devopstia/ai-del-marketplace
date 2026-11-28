# Licensing and cost matrix

## Licences that need care

- **Langfuse**: MIT core; `ee/` features need a commercial licence: labs use the MIT core only.
- **LiteLLM**: MIT core; `enterprise/` is commercial: labs use the open proxy only.
- **Arize Phoenix**: Elastic License 2.0 (source-available): mentioned as an alternative, not the lab tool.
- **Grafana**: AGPL-3.0: fine for self-hosted labs; we don't redistribute modified Grafana.
- **n8n**: Sustainable Use License (fair-code): self-hosted internal use in labs.
- **Terraform**: BUSL-1.1: free for this use; OpenTofu mentioned as the open-source alternative.

## Cost per lab

| Cloud | Service | Cost note |
|---|---|---|
| AWS | Amazon Bedrock (models, Guardrails, Prompt management, Evaluations) | pay per token / per evaluation; cents per lab with short prompts |
| AWS | Amazon Bedrock AgentCore (Runtime, Identity, Memory, Gateway, Observability) | usage-based; verify region availability and price at recording |
| AWS | Amazon CloudWatch (metrics, logs, anomaly detection, composite alarms, Application Signals) | per metric/alarm/GB; free tier covers most of a lab |
| AWS | Amazon SageMaker AI (Pipelines, Model Registry, Model Monitor) | notebook/processing per second; stop everything at the end of the lab |
| AWS | Amazon EKS / ECS | EKS control plane per hour + nodes; destroy after each session |
| Azure | Microsoft Foundry (model deployments, evaluations, Agent Service, tracing) | pay per token; Agent Service usage-based; verify at recording |
| Azure | Azure AI Content Safety (incl. Prompt Shields) | per 1,000 text records; free tier for labs |
| Azure | Azure Monitor / Application Insights / Log Analytics (dynamic thresholds, smart detection) | per GB ingested; small workspace, deleted after |
| Azure | Azure Machine Learning (registry, pipelines, model monitoring) | compute per minute; stop compute instances at the end |
| Azure | AKS | free-tier control plane + nodes; destroy after each session |
| Both | Local stack (Docker, kind, Ollama, Langfuse, Prometheus/Grafana, Qdrant, MLflow, n8n) | $0; 16 GB RAM recommended, an 8 GB profile with a smaller model |
| Both | BYO model key (OpenAI or other) | cents per lab; budget cap set in the first lesson |
