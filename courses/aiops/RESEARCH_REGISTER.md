# Research register (AI operations courses)

Checked 2026-11-28. Open-source versions from GitHub releases / PyPI / npm; cloud services named from official documentation; **prices not fetched** (see Unverified).

| Tool | Version | Licence | Source | Status |
|---|---|---|---|---|
| Langfuse | v4.88.0 (server), SDK 5.2.0 | MIT core; files under ee/ need a commercial licence | langfuse/langfuse | active |
| OpenTelemetry Collector | v0.166.0 | Apache-2.0 | open-telemetry/opentelemetry-collector-releases | active |
| OpenLLMetry | 0.63.1 | Apache-2.0 | traceloop/openllmetry | active |
| promptfoo | 0.126.0 (npm) | MIT | promptfoo/promptfoo | active |
| Ragas | 0.4.4 (PyPI) | Apache-2.0 | vibrantlabsai/ragas (moved from explodinggradients/ragas) | active |
| DeepEval | 4.2.4 | Apache-2.0 | confident-ai/deepeval | active |
| LiteLLM | 1.111.0 | MIT core; enterprise/ folder commercial | BerriAI/litellm | active |
| NeMo Guardrails | 0.25.0 (PyPI) | Apache-2.0 | NVIDIA-NeMo/Guardrails (moved from NVIDIA/NeMo-Guardrails) | active |
| Guardrails AI | 0.11.0 | Apache-2.0 | guardrails-ai/guardrails | active |
| Arize Phoenix | 22.1.0 | Elastic License 2.0 (source-available, not OSI open source) | Arize-ai/phoenix | active; shown as an alternative only |
| MLflow | 3.18.0 | Apache-2.0 | mlflow/mlflow | active |
| Evidently | 0.7.23 | Apache-2.0 | evidentlyai/evidently | active |
| KServe | 0.21.0 | Apache-2.0 | kserve/kserve | active |
| Prometheus | 3.16.0 | Apache-2.0 | prometheus/prometheus | active |
| Grafana | 13.3.2 | AGPL-3.0 (fine for self-hosted labs; note for redistribution) | grafana/grafana | active |
| Qdrant | 1.20.2 | Apache-2.0 | qdrant/qdrant | active |
| Ollama | 0.40.19 | MIT | ollama/ollama | active |
| n8n | 2.49.8 | Sustainable Use License (fair-code, not OSI open source) | n8n-io/n8n | active |
| Argo CD | 3.6.3 | Apache-2.0 | argoproj/argo-cd | active |
| Terraform | 1.17.2 | BUSL-1.1 (source-available) | hashicorp/terraform | active |

## Cloud services

| Cloud | Service | Use in the course | Cost note |
|---|---|---|---|
| AWS | Amazon Bedrock (models, Guardrails, Prompt management, Evaluations) | model calls, guardrails, prompt versions, evaluation jobs | pay per token / per evaluation; cents per lab with short prompts |
| AWS | Amazon Bedrock AgentCore (Runtime, Identity, Memory, Gateway, Observability) | hosting and observing the ops agent | usage-based; verify region availability and price at recording |
| AWS | Amazon CloudWatch (metrics, logs, anomaly detection, composite alarms, Application Signals) | LLM metrics, alarms, AIOps | per metric/alarm/GB; free tier covers most of a lab |
| AWS | Amazon SageMaker AI (Pipelines, Model Registry, Model Monitor) | MLOps essentials overview + one small registry lab | notebook/processing per second; stop everything at the end of the lab |
| AWS | Amazon EKS / ECS | deploying the AI system | EKS control plane per hour + nodes; destroy after each session |
| Azure | Microsoft Foundry (model deployments, evaluations, Agent Service, tracing) | model calls, evaluations, the ops agent | pay per token; Agent Service usage-based; verify at recording |
| Azure | Azure AI Content Safety (incl. Prompt Shields) | guardrails | per 1,000 text records; free tier for labs |
| Azure | Azure Monitor / Application Insights / Log Analytics (dynamic thresholds, smart detection) | LLM telemetry and AIOps | per GB ingested; small workspace, deleted after |
| Azure | Azure Machine Learning (registry, pipelines, model monitoring) | MLOps essentials overview + one small registry lab | compute per minute; stop compute instances at the end |
| Azure | AKS | deploying the AI system | free-tier control plane + nodes; destroy after each session |
| Both | Local stack (Docker, kind, Ollama, Langfuse, Prometheus/Grafana, Qdrant, MLflow, n8n) | most labs | $0; 16 GB RAM recommended, an 8 GB profile with a smaller model |
| Both | BYO model key (OpenAI or other) | evaluation and judge calls | cents per lab; budget cap set in the first lesson |

## Unverified (check at recording)

- All cloud prices (Bedrock tokens, AgentCore, CloudWatch, SageMaker, Foundry, Content Safety, Azure Monitor, Azure ML): not fetched; re-check the official pricing pages before each lab and show the figure with its date.
- Bedrock AgentCore component names and regional availability, and Foundry Agent Service features (tracing, identity): fast-moving; verify in the official docs at recording.
- Amazon DevOps Guru and CloudWatch investigations availability/naming for AIOps: verify before choosing which one to demonstrate.
- OpenTelemetry GenAI semantic conventions are still marked 'development' in parts: show the current status at recording.
- Ragas and NeMo Guardrails repositories moved organisations; install commands must use the current package names.
