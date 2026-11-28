# AI operations courses: lesson delivery folders

**26-llmops/07–19 are FINAL (2026-11-28, confirmed with GEN):** these LLMOps lessons ship in the AI for DevOps masterclasses first; the folder names hold whether or not the AIOps courses are approved.

GEN delivers each NEW lesson into exactly this folder (AGENTS rule 39). Reused lessons point at existing folders (never re-delivered). LLMOps-strand lessons (26-llmops/07–19, CR-062…074) are one recording shared with the AI for DevOps masterclasses: **GEN to confirm these folder names** (they continue the delivered 26-llmops/01–06). Lessons shared with DevSecOps keep the DevSecOps folder. New groups: `43-aiops-shared/`, `44-aiops-aws/`, `45-aiops-azure/`.

| ID | Course | Folder | Title | Request |
|---|---|---|---|---|
| S00.1 | Shared | `43-aiops-shared/01-aio-meet-assistops` | Meet AssistOps: the AI system you will run in production | CR-1000 |
| S00.2 | Shared | `43-aiops-shared/02-aio-lab-setup` | Set up the lab: Docker, Ollama, Langfuse, Prometheus and Grafana | CR-1001 |
| S00.3 | Shared | `43-aiops-shared/03-aio-ops-scorecard` | The production-readiness scorecard: one page, every gap | CR-1002 |
| S00.4 | Shared | `43-aiops-shared/04-aio-working-safely` | Working safely with AI systems: data, keys, cost and people | CR-1003 |
| S01.1 | Shared | `26-llmops/01-llmops-01-five-disciplines` | DevOps, MLOps, LLMOps, AIOps and AgentOps: one story, five disciplines | reuse |
| S01.2 | Shared | `26-llmops/02-llmops-02-lifecycle` | The LLM application lifecycle: why testing becomes evaluation | reuse |
| S01.3 | Shared | `26-llmops/03-llmops-03-why-llmops` | What LLMOps is, and why your next AI app needs it | reuse |
| S01.4 | Shared | `08-ai-production/19-r1-llmops-day-to-day` | LLMOps day to day: what you manage once an AI app is live | reuse |
| S01.5 | Shared | `08-ai-production/20-r6-who-builds-who-runs` | Who builds and who runs AI applications | reuse |
| S01.6 | Shared | `43-aiops-shared/05-aio-ai-sre` | SRE for AI systems: SLIs and SLOs for quality, latency and cost | CR-1004 |
| S02.1 | Shared | `26-llmops/04-llmops-04-project1-ollama-app` | Project 1: run an LLM chatbot locally, then switch to the cloud by configuration | reuse |
| S02.2 | Shared | `26-llmops/05-llmops-05-project1b-production-ready` | Project 1b: from demo to production-ready, with an evaluation gate | reuse |
| S02.3 | Shared | `26-llmops/06-llmops-06-prompt-versions` | Prompt versions: pin, compare, promote and roll back | reuse |
| S02.4 | Shared | `43-aiops-shared/06-aio-model-versions` | Model versions, upgrades and fallbacks without surprises | CR-1005 |
| S02.5 | Shared | `43-aiops-shared/07-aio-config-secrets` | Configuration, keys and environments for AI apps | CR-1006 |
| S03.1 | Shared | `26-llmops/07-llmops-07-evaluation-promptfoo` | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | CR-062 |
| S03.2 | Shared | `26-llmops/08-llmops-08-eval-gate-github-actions` | An evaluation gate in GitHub Actions that blocks a bad prompt | CR-063 |
| S03.3 | Shared | `26-llmops/09-llmops-09-rag-evaluation-ragas` | Evaluate a RAG app: retrieval and faithfulness with Ragas | CR-064 |
| S03.4 | Shared | `43-aiops-shared/08-aio-judge-calibration` | Calibrate LLM-as-judge with human review | CR-1007 |
| S03.5 | Shared | `43-aiops-shared/09-aio-online-evals` | Online evaluation and user feedback in production | CR-1008 |
| S04.1 | Shared | `07-building-rag/20-r7-one-architecture-three-implementations` | Recap: one RAG architecture, three implementations | reuse |
| S04.2 | Shared | `43-aiops-shared/10-aio-index-pipeline` | Indexing pipelines: freshness, re-embedding and versioned indexes | CR-1009 |
| S04.3 | Shared | `43-aiops-shared/11-aio-rag-access-control` | Per-user access control in retrieval | CR-1010 |
| S04.4 | Shared | `26-llmops/19-llmops-19-project6-enterprise-rag` | Project: operate an enterprise RAG app with LLMOps | CR-074 |
| S05.1 | Shared | `26-llmops/10-llmops-10-observability-langfuse-otel` | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | CR-065 |
| S05.2 | Shared | `43-aiops-shared/12-aio-otel-genai` | OpenTelemetry GenAI conventions and the Collector | CR-1011 |
| S05.3 | Shared | `43-aiops-shared/13-aio-ai-dashboards` | Dashboards and SLOs for AI apps in Grafana | CR-1012 |
| S05.4 | Shared | `43-aiops-shared/14-aio-ai-alerting` | Alerting on quality drops, latency and cost spikes | CR-1013 |
| S06.1 | Shared | `26-llmops/15-llmops-15-cost-reliability-litellm` | Control LLM cost and keep it up: caching, rate limits, retries and fallbacks | CR-070 |
| S06.2 | Shared | `43-aiops-shared/15-aio-token-budgets` | Token budgets and cost attribution per team and feature | CR-1014 |
| S06.3 | Shared | `43-aiops-shared/16-aio-quotas-throttling` | Quotas, throttling and capacity planning | CR-1015 |
| S06.4 | Shared | `08-ai-production/21-r8-managed-or-self-hosted` | Managed or self-hosted models: the cost and control trade-off | reuse |
| S06.5 | Shared | `43-aiops-shared/17-aio-cost-review` | Monthly AI cost review: from bill to actions | CR-1016 |
| S07.1 | Shared | `02-ai-foundations/12-tm12-operating-securing` | Recap: operating and securing AI in production | reuse |
| S07.2 | Shared | `40-devsecops-shared/151-dso-owasp-llm` | The OWASP Top 10 for LLM applications | DevSecOps S22.2 |
| S07.3 | Shared | `26-llmops/13-llmops-13-secure-llm-app` | Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs | CR-068 |
| S07.4 | Shared | `43-aiops-shared/18-aio-guardrails-frameworks` | Guardrails in code: NeMo Guardrails and Guardrails AI | CR-1017 |
| S07.5 | Shared | `43-aiops-shared/19-aio-defensive-red-team` | Defensive red-teaming with promptfoo | CR-1018 |
| S08.1 | Shared | `26-llmops/14-llmops-14-cicd-llm-apps` | CI/CD for LLM apps: test, evaluate, build, deploy with approvals and rollback | CR-069 |
| S08.2 | Shared | `43-aiops-shared/20-aio-canary-shadow` | Canary and shadow releases for prompts and models | CR-1019 |
| S08.3 | Shared | `26-llmops/18-llmops-18-project4-kubernetes` | Project: LLMOps on Kubernetes with Helm and Argo CD | CR-073 |
| S08.4 | Shared | `43-aiops-shared/21-aio-rollback-drill` | Rollback drill: prompt, model and index | CR-1020 |
| S09.1 | Shared | `43-aiops-shared/22-aio-agentops-intro` | AgentOps: what changes when AI can act | CR-1021 |
| S09.2 | Shared | `05-agents-rag-ideas/20-s1-skill-based-agents` | Recap: skill-based agents, one job and clear limits | reuse |
| S09.3 | Shared | `20-mcp/01-m1-what-is-mcp` | Recap: what MCP is | reuse |
| S09.4 | Shared | `40-devsecops-shared/154-dso-agent-identity` | Agent identities, permissions and human approval | DevSecOps S22.5 |
| S09.5 | Shared | `43-aiops-shared/23-aio-tool-allowlists` | Tool and MCP server allow-lists, scopes and approvals | CR-1022 |
| S09.6 | Shared | `43-aiops-shared/24-aio-agent-tracing` | Tracing agent runs: steps, tools, tokens and decisions | CR-1023 |
| S09.7 | Shared | `43-aiops-shared/25-aio-agent-evals` | Evaluating agents: task success, trajectories and tool-call accuracy | CR-1024 |
| S09.8 | Shared | `43-aiops-shared/26-aio-runaway-limits` | Runaway loops, budgets and kill switches | CR-1025 |
| S09.9 | Shared | `16-cloud-labs/09-k8s-doctor-live` | Example: a read-only Kubernetes doctor agent | reuse |
| S10.1 | Shared | `43-aiops-shared/27-aio-multi-agent-ops` | Operating multi-agent systems: supervisors, hand-offs and limits | CR-1026 |
| S10.2 | Shared | `43-aiops-shared/28-aio-agent-state-memory` | Agent memory, state and data retention | CR-1027 |
| S10.3 | Shared | `43-aiops-shared/29-aio-agent-incident` | When an agent misbehaves: the AgentOps incident playbook | CR-1028 |
| S10.4 | Shared | `43-aiops-shared/30-aio-agent-registry` | An agent registry: owners, versions, permissions and audit | CR-1029 |
| S11.1 | Shared | `43-aiops-shared/31-aio-aiops-intro` | AIOps: what it is, what it isn't, and where it pays off | CR-1030 |
| S11.2 | Shared | `43-aiops-shared/32-aio-anomaly-detection` | Anomaly detection on metrics and logs | CR-1031 |
| S11.3 | Shared | `43-aiops-shared/33-aio-alert-correlation` | Alert correlation and noise reduction | CR-1032 |
| S11.4 | Shared | `18-automation-n8n/21-n21-n8n-intelligent-alerting-live` | Example: intelligent alerting with n8n (200 alerts into 3 messages) | reuse |
| S11.5 | Shared | `18-automation-n8n/20-n20-n8n-ai-incident-triage-live` | Example: AI incident triage with n8n and human approval | reuse |
| S11.6 | Shared | `43-aiops-shared/34-aio-root-cause-hints` | AI root-cause hints from logs, traces and deploys | CR-1033 |
| S11.7 | Shared | `43-aiops-shared/35-aio-runbook-automation` | Runbook automation with human approval | CR-1034 |
| S12.1 | Shared | `43-aiops-shared/36-aio-mlops-vs-llmops` | MLOps vs LLMOps: what carries over and what doesn't | CR-1035 |
| S12.2 | Shared | `43-aiops-shared/37-aio-mlflow-registry` | Experiment tracking and the model registry with MLflow | CR-1036 |
| S12.3 | Shared | `43-aiops-shared/38-aio-ml-pipelines` | Training pipelines and reproducibility | CR-1037 |
| S12.4 | Shared | `43-aiops-shared/39-aio-drift-evidently` | Data and prediction drift with Evidently | CR-1038 |
| S12.5 | Shared | `43-aiops-shared/40-aio-model-serving` | Serving models: KServe, managed endpoints and when to use which | CR-1039 |
| S13.1 | Shared | `43-aiops-shared/41-aio-risk-register` | AI risk register, model cards and data lineage | CR-1040 |
| S13.2 | Shared | `43-aiops-shared/42-aio-frameworks-engineers` | NIST AI RMF and the EU AI Act for engineers | CR-1041 |
| S13.3 | Shared | `43-aiops-shared/43-aio-ops-review` | The AI operations review: weekly and quarterly rituals | CR-1042 |
| A00.1 | AWS | `44-aiops-aws/00-intro-aiops-aws` | Course introduction: AI-Powered LLMOps, AgentOps and AIOps on AWS | CR-1043 |
| A00.2 | AWS | `41-devsecops-aws/01-dsa-training-account` | Your AWS training account, safely: budgets, MFA and cleanup | DevSecOps A00.2 |
| A01.1 | AWS | `16-cloud-labs/04-bedrock-chatbot-live` | Recap: Amazon Bedrock with least privilege | reuse |
| A01.2 | AWS | `44-aiops-aws/01-aia-model-access-quotas` | Amazon Bedrock model access, quotas and inference profiles | CR-1044 |
| A01.3 | AWS | `44-aiops-aws/02-aia-prompt-management` | Prompt management and evaluations in Amazon Bedrock | CR-1045 |
| A01.4 | AWS | `26-llmops/11-llmops-11-bedrock-cloudwatch` | Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost | CR-066 |
| A01.5 | AWS | `44-aiops-aws/03-aia-managed-guardrails` | Bedrock Guardrails in front of AssistOps | CR-1046 |
| A01.6 | AWS | `26-llmops/16-llmops-16-project2-bedrock` | Project: LLMOps with Amazon Bedrock, end to end | CR-071 |
| A02.1 | AWS | `44-aiops-aws/04-aia-agent-runtime` | Host the ops agent on Bedrock AgentCore Runtime | CR-1047 |
| A02.2 | AWS | `44-aiops-aws/05-aia-agent-identity-cloud` | Agent identity on AWS: AgentCore Identity and IAM | CR-1048 |
| A02.3 | AWS | `44-aiops-aws/06-aia-agent-tools-cloud` | Tools as Lambda with approval steps | CR-1049 |
| A02.4 | AWS | `44-aiops-aws/07-aia-agent-observability-cloud` | Agent tracing and memory on AWS | CR-1050 |
| A03.1 | AWS | `44-aiops-aws/08-aia-cloud-anomaly` | CloudWatch anomaly detection and composite alarms | CR-1051 |
| A03.2 | AWS | `44-aiops-aws/09-aia-cloud-investigation` | AI-assisted investigations in CloudWatch (verify availability) | CR-1052 |
| A03.3 | AWS | `44-aiops-aws/10-aia-cloud-runbooks` | EventBridge to runbooks with human approval | CR-1053 |
| A04.1 | AWS | `44-aiops-aws/11-aia-ml-platform-tour` | SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor | CR-1054 |
| A04.2 | AWS | `44-aiops-aws/12-aia-cloud-registry-lab` | Register and approve a model in SageMaker Model Registry | CR-1055 |
| A05.1 | AWS | `44-aiops-aws/13-aia-cluster-terraform` | A small EKS cluster for AI apps with Terraform | CR-1056 |
| A05.2 | AWS | `44-aiops-aws/14-aia-workload-identity-ai` | EKS Pod Identity for model access | CR-1057 |
| A05.3 | AWS | `44-aiops-aws/15-aia-deploy-gitops` | Deploy AssistOps to EKS with Argo CD and the eval gate | CR-1058 |
| A09.1 | AWS | `44-aiops-aws/16-aia-capstone-plan` | Capstone: architecture, SLOs and plan | CR-1059 |
| A09.2 | AWS | `44-aiops-aws/17-aia-capstone-llmops` | Capstone: evaluation, tracing, cost and guardrails | CR-1060 |
| A09.3 | AWS | `44-aiops-aws/18-aia-capstone-agentops` | Capstone: the ops agent with limits, approvals and evals | CR-1061 |
| A09.4 | AWS | `44-aiops-aws/19-aia-capstone-aiops` | Capstone: an incident, from anomaly to approved fix | CR-1062 |
| A09.5 | AWS | `44-aiops-aws/20-aia-capstone-scorecard` | Capstone: drive the production-readiness scorecard to green and clean up | CR-1063 |
| A10.1 | AWS | `44-aiops-aws/21-aia-final-assessment` | Final assessment | CR-1064 |
| A10.2 | AWS | `44-aiops-aws/22-aia-ops-challenge` | AI operations challenge: fix a broken AI system | CR-1065 |
| A10.3 | AWS | `44-aiops-aws/23-aia-interview-prep` | LLMOps, AgentOps and AIOps interview preparation | CR-1066 |
| A10.4 | AWS | `44-aiops-aws/24-aia-checklist-next` | Your AI operations checklist and next courses | CR-1067 |
| Z00.1 | Azure | `45-aiops-azure/00-intro-aiops-azure` | Course introduction: AI-Powered LLMOps, AgentOps and AIOps on Azure | CR-1068 |
| Z00.2 | Azure | `42-devsecops-azure/01-dsz-training-account` | Your Azure training account, safely: budgets, MFA and cleanup | DevSecOps Z00.2 |
| Z01.1 | Azure | `16-cloud-labs/03-azure-foundry-model-live` | Recap: Microsoft Foundry with least privilege | reuse |
| Z01.2 | Azure | `45-aiops-azure/01-aiz-model-access-quotas` | Microsoft Foundry model access, quotas and deployment types | CR-1069 |
| Z01.3 | Azure | `45-aiops-azure/02-aiz-prompt-management` | Prompt management and evaluations in Microsoft Foundry | CR-1070 |
| Z01.4 | Azure | `26-llmops/12-llmops-12-foundry-azure-monitor` | Monitor Foundry apps with Azure Monitor and Application Insights | CR-067 |
| Z01.5 | Azure | `45-aiops-azure/03-aiz-managed-guardrails` | Azure AI Content Safety and Prompt Shields in front of AssistOps | CR-1071 |
| Z01.6 | Azure | `26-llmops/17-llmops-17-project3-foundry` | Project: LLMOps with Microsoft Foundry, end to end | CR-072 |
| Z02.1 | Azure | `45-aiops-azure/04-aiz-agent-runtime` | Host the ops agent on Foundry Agent Service | CR-1072 |
| Z02.2 | Azure | `45-aiops-azure/05-aiz-agent-identity-cloud` | Agent identity on Azure: managed identities and Entra ID | CR-1073 |
| Z02.3 | Azure | `45-aiops-azure/06-aiz-agent-tools-cloud` | Tools as Functions with approval steps | CR-1074 |
| Z02.4 | Azure | `45-aiops-azure/07-aiz-agent-observability-cloud` | Agent tracing and memory on Azure | CR-1075 |
| Z03.1 | Azure | `45-aiops-azure/08-aiz-cloud-anomaly` | Azure Monitor dynamic thresholds and smart detection | CR-1076 |
| Z03.2 | Azure | `45-aiops-azure/09-aiz-cloud-investigation` | AI-assisted investigation in Azure Monitor (verify availability) | CR-1077 |
| Z03.3 | Azure | `45-aiops-azure/10-aiz-cloud-runbooks` | Alert processing rules and Logic Apps/n8n runbooks with approval | CR-1078 |
| Z04.1 | Azure | `45-aiops-azure/11-aiz-ml-platform-tour` | Azure Machine Learning for DevOps engineers: pipelines, registry, monitoring | CR-1079 |
| Z04.2 | Azure | `45-aiops-azure/12-aiz-cloud-registry-lab` | Register and promote a model in Azure ML | CR-1080 |
| Z05.1 | Azure | `45-aiops-azure/13-aiz-cluster-terraform` | A small AKS cluster for AI apps with Terraform | CR-1081 |
| Z05.2 | Azure | `45-aiops-azure/14-aiz-workload-identity-ai` | Workload Identity for model access | CR-1082 |
| Z05.3 | Azure | `45-aiops-azure/15-aiz-deploy-gitops` | Deploy AssistOps to AKS with Argo CD and the eval gate | CR-1083 |
| Z09.1 | Azure | `45-aiops-azure/16-aiz-capstone-plan` | Capstone: architecture, SLOs and plan | CR-1084 |
| Z09.2 | Azure | `45-aiops-azure/17-aiz-capstone-llmops` | Capstone: evaluation, tracing, cost and guardrails | CR-1085 |
| Z09.3 | Azure | `45-aiops-azure/18-aiz-capstone-agentops` | Capstone: the ops agent with limits, approvals and evals | CR-1086 |
| Z09.4 | Azure | `45-aiops-azure/19-aiz-capstone-aiops` | Capstone: an incident, from anomaly to approved fix | CR-1087 |
| Z09.5 | Azure | `45-aiops-azure/20-aiz-capstone-scorecard` | Capstone: drive the production-readiness scorecard to green and clean up | CR-1088 |
| Z10.1 | Azure | `45-aiops-azure/21-aiz-final-assessment` | Final assessment | CR-1089 |
| Z10.2 | Azure | `45-aiops-azure/22-aiz-ops-challenge` | AI operations challenge: fix a broken AI system | CR-1090 |
| Z10.3 | Azure | `45-aiops-azure/23-aiz-interview-prep` | LLMOps, AgentOps and AIOps interview preparation | CR-1091 |
| Z10.4 | Azure | `45-aiops-azure/24-aiz-checklist-next` | Your AI operations checklist and next courses | CR-1092 |
