# Single source for the AI Operations masterclasses (owner 2026-11-28: "Do you want us to have a pay course for MLOps,
# LLMOps, AIOps and AgentOps" → "Can we have it for AWS and Azure?"). PLANNING ONLY. Run: python3 aiops_gen.py
# Lesson tuple: (slug, title, minutes, kind, objective, demonstration)   kind: concept | lab | intro | assess | reuse
import json, os, html, re
REPO = "/home/tia/work/ai-del-marketplace"
OUT = f"{REPO}/courses/aiops"
VIDEOS = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
PAGE = "/tmp/claude-1000/-home-tia-work-ai-del-marketplace/13359087-cdf5-448c-b2c5-2b736e62e64f/scratchpad/aiops/aiops-plan.html"
CHECKED = "2026-11-28"
PRICE = 9999
os.makedirs(OUT, exist_ok=True); os.makedirs(os.path.dirname(PAGE), exist_ok=True)

TOOLS = {  # checked on CHECKED from GitHub releases / PyPI / npm (version, licence, source, status)
 "Langfuse": ("v4.88.0 (server), SDK 5.2.0", "MIT core; files under ee/ need a commercial licence", "langfuse/langfuse", "active"),
 "OpenTelemetry Collector": ("v0.166.0", "Apache-2.0", "open-telemetry/opentelemetry-collector-releases", "active"),
 "OpenLLMetry": ("0.63.1", "Apache-2.0", "traceloop/openllmetry", "active"),
 "promptfoo": ("0.126.0 (npm)", "MIT", "promptfoo/promptfoo", "active"),
 "Ragas": ("0.4.4 (PyPI)", "Apache-2.0", "vibrantlabsai/ragas (moved from explodinggradients/ragas)", "active"),
 "DeepEval": ("4.2.4", "Apache-2.0", "confident-ai/deepeval", "active"),
 "LiteLLM": ("1.111.0", "MIT core; enterprise/ folder commercial", "BerriAI/litellm", "active"),
 "NeMo Guardrails": ("0.25.0 (PyPI)", "Apache-2.0", "NVIDIA-NeMo/Guardrails (moved from NVIDIA/NeMo-Guardrails)", "active"),
 "Guardrails AI": ("0.11.0", "Apache-2.0", "guardrails-ai/guardrails", "active"),
 "Arize Phoenix": ("22.1.0", "Elastic License 2.0 (source-available, not OSI open source)", "Arize-ai/phoenix", "active; shown as an alternative only"),
 "MLflow": ("3.18.0", "Apache-2.0", "mlflow/mlflow", "active"),
 "Evidently": ("0.7.23", "Apache-2.0", "evidentlyai/evidently", "active"),
 "KServe": ("0.21.0", "Apache-2.0", "kserve/kserve", "active"),
 "Prometheus": ("3.16.0", "Apache-2.0", "prometheus/prometheus", "active"),
 "Grafana": ("13.3.2", "AGPL-3.0 (fine for self-hosted labs; note for redistribution)", "grafana/grafana", "active"),
 "Qdrant": ("1.20.2", "Apache-2.0", "qdrant/qdrant", "active"),
 "Ollama": ("0.40.19", "MIT", "ollama/ollama", "active"),
 "n8n": ("2.49.8", "Sustainable Use License (fair-code, not OSI open source)", "n8n-io/n8n", "active"),
 "Argo CD": ("3.6.3", "Apache-2.0", "argoproj/argo-cd", "active"),
 "Terraform": ("1.17.2", "BUSL-1.1 (source-available)", "hashicorp/terraform", "active"),
}
CLOUD = [  # (cloud, service, how the course uses it, cost note) — names checked against official docs; prices NOT fetched
 ("AWS", "Amazon Bedrock (models, Guardrails, Prompt management, Evaluations)", "model calls, guardrails, prompt versions, evaluation jobs", "pay per token / per evaluation; cents per lab with short prompts"),
 ("AWS", "Amazon Bedrock AgentCore (Runtime, Identity, Memory, Gateway, Observability)", "hosting and observing the ops agent", "usage-based; verify region availability and price at recording"),
 ("AWS", "Amazon CloudWatch (metrics, logs, anomaly detection, composite alarms, Application Signals)", "LLM metrics, alarms, AIOps", "per metric/alarm/GB; free tier covers most of a lab"),
 ("AWS", "Amazon SageMaker AI (Pipelines, Model Registry, Model Monitor)", "MLOps essentials overview + one small registry lab", "notebook/processing per second; stop everything at the end of the lab"),
 ("AWS", "Amazon EKS / ECS", "deploying the AI system", "EKS control plane per hour + nodes; destroy after each session"),
 ("Azure", "Microsoft Foundry (model deployments, evaluations, Agent Service, tracing)", "model calls, evaluations, the ops agent", "pay per token; Agent Service usage-based; verify at recording"),
 ("Azure", "Azure AI Content Safety (incl. Prompt Shields)", "guardrails", "per 1,000 text records; free tier for labs"),
 ("Azure", "Azure Monitor / Application Insights / Log Analytics (dynamic thresholds, smart detection)", "LLM telemetry and AIOps", "per GB ingested; small workspace, deleted after"),
 ("Azure", "Azure Machine Learning (registry, pipelines, model monitoring)", "MLOps essentials overview + one small registry lab", "compute per minute; stop compute instances at the end"),
 ("Azure", "AKS", "deploying the AI system", "free-tier control plane + nodes; destroy after each session"),
 ("Both", "Local stack (Docker, kind, Ollama, Langfuse, Prometheus/Grafana, Qdrant, MLflow, n8n)", "most labs", "$0; 16 GB RAM recommended, an 8 GB profile with a smaller model"),
 ("Both", "BYO model key (OpenAI or other)", "evaluation and judge calls", "cents per lab; budget cap set in the first lesson"),
]
UNVERIFIED = [
 "All cloud prices (Bedrock tokens, AgentCore, CloudWatch, SageMaker, Foundry, Content Safety, Azure Monitor, Azure ML): not fetched; re-check the official pricing pages before each lab and show the figure with its date.",
 "Bedrock AgentCore component names and regional availability, and Foundry Agent Service features (tracing, identity): fast-moving; verify in the official docs at recording.",
 "Amazon DevOps Guru and CloudWatch investigations availability/naming for AIOps: verify before choosing which one to demonstrate.",
 "OpenTelemetry GenAI semantic conventions are still marked 'development' in parts: show the current status at recording.",
 "Ragas and NeMo Guardrails repositories moved organisations; install commands must use the current package names.",
]

# ---------- reused recorded lessons (exist in the library) ----------
REUSE = {  # slug -> (folder, minutes, note)
 "five-disciplines": ("26-llmops/01-llmops-01-five-disciplines", 9, "CR-056, validated; the map of MLOps/LLMOps/AIOps/AgentOps"),
 "lifecycle": ("26-llmops/02-llmops-02-lifecycle", 9, "CR-058, validated; testing becomes evaluation"),
 "why-llmops": ("26-llmops/03-llmops-03-why-llmops", 5, "CR-057, validated; the four LLMOps pipelines"),
 "llmops-day-to-day": ("08-ai-production/19-r1-llmops-day-to-day", 4, "in both AI for DevOps masterclasses"),
 "who-builds-runs": ("08-ai-production/20-r6-who-builds-who-runs", 4, "roles between developers and operators"),
 "managed-self-hosted": ("08-ai-production/21-r8-managed-or-self-hosted", 4, "cost and control trade-offs"),
 "project1": ("26-llmops/04-llmops-04-project1-ollama-app", 12, "CR-059, validated; the local Ollama app"),
 "project1b": ("26-llmops/05-llmops-05-project1b-production-ready", 12, "CR-060, validated; eval gate blocks a weak model"),
 "prompt-versions": ("26-llmops/06-llmops-06-prompt-versions", 8, "CR-061, validated"),
 "rag-architecture": ("07-building-rag/20-r7-one-architecture-three-implementations", 4, "one RAG architecture, three implementations"),
 "securing-ai": ("02-ai-foundations/12-tm12-operating-securing", 5, "operating and securing AI vocabulary"),
 "what-is-mcp": ("20-mcp/01-m1-what-is-mcp", 9, "MCP before governing agent tools"),
 "skill-agents": ("05-agents-rag-ideas/20-s1-skill-based-agents", 5, "one job, clear limits"),
 "k8s-doctor": ("16-cloud-labs/09-k8s-doctor-live", 8, "read-only Kubernetes diagnosis agent"),
 "n8n-alerting": ("18-automation-n8n/21-n21-n8n-intelligent-alerting-live", 15, "200 alerts into 3 messages"),
 "n8n-triage": ("18-automation-n8n/20-n20-n8n-ai-incident-triage-live", 16, "AI incident triage with human approval"),
 "bedrock-recap": ("16-cloud-labs/04-bedrock-chatbot-live", 11, "Bedrock with a least-privilege role"),
 "foundry-recap": ("16-cloud-labs/03-azure-foundry-model-live", 16, "Foundry deployment with scoped access"),
}
# LLMOps strand lessons already requested (CR-062…074): one recording shared with the AI for DevOps masterclasses (§8d).
# Folder numbering continues the delivered 26-llmops/01–06; GEN must confirm (sent with this plan).
STRAND = {  # slug -> (folder, CR, minutes)
 "promptfoo-evals": ("26-llmops/07-llmops-07-evaluation-promptfoo", "CR-062", 12),
 "eval-gate-ci": ("26-llmops/08-llmops-08-eval-gate-github-actions", "CR-063", 12),
 "rag-eval-ragas": ("26-llmops/09-llmops-09-rag-evaluation-ragas", "CR-064", 12),
 "langfuse-otel": ("26-llmops/10-llmops-10-observability-langfuse-otel", "CR-065", 14),
 "bedrock-cloudwatch": ("26-llmops/11-llmops-11-bedrock-cloudwatch", "CR-066", 12),
 "foundry-monitor": ("26-llmops/12-llmops-12-foundry-azure-monitor", "CR-067", 12),
 "secure-llm-app": ("26-llmops/13-llmops-13-secure-llm-app", "CR-068", 14),
 "llm-cicd": ("26-llmops/14-llmops-14-cicd-llm-apps", "CR-069", 14),
 "cost-litellm": ("26-llmops/15-llmops-15-cost-reliability-litellm", "CR-070", 12),
 "project2-bedrock": ("26-llmops/16-llmops-16-project2-bedrock", "CR-071", 18),
 "project3-foundry": ("26-llmops/17-llmops-17-project3-foundry", "CR-072", 18),
 "k8s-helm-argo": ("26-llmops/18-llmops-18-project4-kubernetes", "CR-073", 16),
 "enterprise-rag": ("26-llmops/19-llmops-19-project6-enterprise-rag", "CR-074", 18),
}
# Lessons planned in the DevSecOps courses, shared here (one recording).
CROSS = {"owasp-llm": ("40-devsecops-shared/151-dso-owasp-llm", "DevSecOps S22.2", 10),
         "agent-identity-dso": ("40-devsecops-shared/154-dso-agent-identity", "DevSecOps S22.5", 10),
         "training-account-aws": ("41-devsecops-aws/01-dsa-training-account", "DevSecOps A00.2", 9),
         "training-account-azure": ("42-devsecops-azure/01-dsz-training-account", "DevSecOps Z00.2", 9)}

def R(slug, title):  # reused lesson tuple (minutes from REUSE)
    return (slug, title, REUSE[slug][1], "reuse", "Recall or watch the existing lesson in this course's context", "Existing lesson, unchanged")
def S(slug, title, obj, demo, kind="lab"):  # strand lesson
    return (slug, title, STRAND[slug][2], kind, obj, demo)
def X(slug, title, obj, demo):  # cross-course planned lesson
    return (slug, title, CROSS[slug][2], "lab", obj, demo)

SHARED = [
 ("S00", "Welcome and your AI operations lab", ["Docker", "Ollama", "Langfuse", "Prometheus", "Grafana", "Qdrant"],
  "One AI assistant for the whole course (BYO key or local Ollama) with a spending cap",
  [("meet-assistops", "Meet AssistOps: the AI system you will run in production", 9, "lab", "Run AssistOps locally (a RAG help assistant + an on-call ops agent) and see what is missing for production", "docker compose up: assistant, agent, Qdrant, Ollama; the 'production gaps' checklist"),
   ("lab-setup", "Set up the lab: Docker, Ollama, Langfuse, Prometheus and Grafana", 12, "lab", "Install and verify the local stack on Windows (WSL2), macOS or Linux, with a VM alternative", "Every service healthy; budget cap and .env set, never committed"),
   ("ops-scorecard", "The production-readiness scorecard: one page, every gap", 8, "lab", "Run the scorecard and read the baseline", "make scorecard: evals, tracing, cost, guardrails, agent limits, alerts; baseline saved"),
   ("working-safely", "Working safely with AI systems: data, keys, cost and people", 6, "concept", "Follow the course's data, key and cost rules", "Redaction before any model call; synthetic data; human approval for actions")]),
 ("S01", "From DevOps to AI operations", ["—"], "AI explains each discipline's job with the AssistOps example",
  [R("five-disciplines", "DevOps, MLOps, LLMOps, AIOps and AgentOps: one story, five disciplines"),
   R("lifecycle", "The LLM application lifecycle: why testing becomes evaluation"),
   R("why-llmops", "What LLMOps is, and why your next AI app needs it"),
   R("llmops-day-to-day", "LLMOps day to day: what you manage once an AI app is live"),
   R("who-builds-runs", "Who builds and who runs AI applications"),
   ("ai-sre", "SRE for AI systems: SLIs and SLOs for quality, latency and cost", 10, "concept", "Define SLIs/SLOs that include answer quality and cost", "AssistOps SLO sheet: groundedness ≥ 90%, p95 latency, cost per answer")]),
 ("S02", "LLMOps: from demo to production", ["Ollama", "Docker"], "AI drafts config and tests; the evaluation gate decides",
  [R("project1", "Project 1: run an LLM chatbot locally, then switch to the cloud by configuration"),
   R("project1b", "Project 1b: from demo to production-ready, with an evaluation gate"),
   R("prompt-versions", "Prompt versions: pin, compare, promote and roll back"),
   ("model-versions", "Model versions, upgrades and fallbacks without surprises", 10, "lab", "Pin model versions, plan an upgrade and add a fallback", "Model upgrade run through the eval set before switching; fallback on timeout"),
   ("config-secrets", "Configuration, keys and environments for AI apps", 8, "lab", "Separate config per environment and keep keys out of code", "dev/stage/prod .env profiles, key from a secret store, startup validation")]),
 ("S03", "Evaluation: prove quality before users see it", ["promptfoo", "Ragas", "DeepEval"], "LLM-as-judge drafts scores; golden sets and humans calibrate them",
  [S("promptfoo-evals", "LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests", "Build an evaluation suite", "promptfoo suite over AssistOps answers"),
   S("eval-gate-ci", "An evaluation gate in GitHub Actions that blocks a bad prompt", "Block regressions in CI", "Pull request fails on a weaker prompt"),
   S("rag-eval-ragas", "Evaluate a RAG app: retrieval and faithfulness with Ragas", "Measure retrieval and faithfulness", "Ragas scores before and after a chunking fix"),
   ("judge-calibration", "Calibrate LLM-as-judge with human review", 9, "lab", "Check a judge against human labels and fix its prompt", "Judge vs 30 human labels; agreement from 70% to 90%"),
   ("online-evals", "Online evaluation and user feedback in production", 9, "lab", "Sample live traffic for scoring and collect feedback", "Langfuse scores on 5% of traces; thumbs-down triage")]),
 ("S04", "RAG in production", ["Qdrant", "Ragas"], "AI drafts chunking and metadata; retrieval metrics decide",
  [R("rag-architecture", "Recap: one RAG architecture, three implementations"),
   ("index-pipeline", "Indexing pipelines: freshness, re-embedding and versioned indexes", 12, "lab", "Keep the knowledge base fresh and reproducible", "Nightly index job, index version tag, rollback to the previous index"),
   ("rag-access-control", "Per-user access control in retrieval", 10, "lab", "Never retrieve documents a user can't see", "Metadata filters enforced; test proves a forbidden document never appears"),
   S("enterprise-rag", "Project: operate an enterprise RAG app with LLMOps", "Run the full RAG operations loop", "Freshness, evals, tracing and cost on one dashboard")]),
 ("S05", "Observability for AI systems", ["Langfuse", "OpenTelemetry Collector", "OpenLLMetry", "Prometheus", "Grafana"], "AI summarises a slow trace; the trace itself is the evidence",
  [S("langfuse-otel", "LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost", "Trace every call", "AssistOps traces with tokens and cost per request"),
   ("otel-genai", "OpenTelemetry GenAI conventions and the Collector", 10, "lab", "Send standard GenAI telemetry through a Collector", "gen_ai.* attributes; Collector routes to Langfuse and Prometheus"),
   ("ai-dashboards", "Dashboards and SLOs for AI apps in Grafana", 10, "lab", "Build the AssistOps SLO dashboard", "Quality, latency, cost and error budget panels"),
   ("ai-alerting", "Alerting on quality drops, latency and cost spikes", 9, "lab", "Alert on what users feel", "Groundedness drop pages on-call; cost spike opens a ticket")]),
 ("S06", "Cost, capacity and reliability (FinOps for tokens)", ["LiteLLM"], "AI proposes savings; the cost report proves them",
  [S("cost-litellm", "Control LLM cost and keep it up: caching, rate limits, retries and fallbacks", "Make the app cheaper and sturdier", "LiteLLM gateway: cache hits, rate limits, fallback model"),
   ("token-budgets", "Token budgets and cost attribution per team and feature", 10, "lab", "Show who spends what and cap it", "Per-key budgets; monthly report per feature"),
   ("quotas-throttling", "Quotas, throttling and capacity planning", 8, "concept", "Plan capacity against provider quotas", "429s under load; queue and back-off design"),
   R("managed-self-hosted", "Managed or self-hosted models: the cost and control trade-off"),
   ("cost-review", "Monthly AI cost review: from bill to actions", 7, "concept", "Run a cost review with engineering and finance", "Three changes that cut AssistOps cost by 40%")]),
 ("S07", "Guardrails and safety", ["NeMo Guardrails", "Guardrails AI", "promptfoo"], "AI red-team prompts are generated, then blocked and tested",
  [R("securing-ai", "Recap: operating and securing AI in production"),
   X("owasp-llm", "The OWASP Top 10 for LLM applications", "Explain the main LLM risks", "Each risk located in AssistOps"),
   S("secure-llm-app", "Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs", "Harden the app", "Injection test blocked, PII redacted, audit trail"),
   ("guardrails-frameworks", "Guardrails in code: NeMo Guardrails and Guardrails AI", 12, "lab", "Add input and output rails", "Off-topic and unsafe answers blocked, tested"),
   ("defensive-red-team", "Defensive red-teaming with promptfoo", 10, "lab", "Test your own app against known attack patterns", "Red-team report; fixes; re-run passes")]),
 ("S08", "Delivery: CI/CD, canaries and rollback for AI", ["GitHub Actions", "Argo CD", "Helm", "kind"], "AI reviews the release notes; evals and canary metrics decide",
  [S("llm-cicd", "CI/CD for LLM apps: test, evaluate, build, deploy with approvals and rollback", "Ship AI changes safely", "Pipeline with eval gate and approval"),
   ("canary-shadow", "Canary and shadow releases for prompts and models", 11, "lab", "Release a new prompt to 10% and compare", "Shadow traffic scored; canary promoted"),
   S("k8s-helm-argo", "Project: LLMOps on Kubernetes with Helm and Argo CD", "Run AssistOps on Kubernetes with GitOps", "kind cluster, Helm chart, Argo CD sync"),
   ("rollback-drill", "Rollback drill: prompt, model and index", 8, "lab", "Roll back each moving part under pressure", "Three rollbacks timed and verified")]),
 ("S09", "AgentOps: running AI agents safely", ["Langfuse", "MCP"], "AI agents act only with scoped identities, limits and human approval",
  [("agentops-intro", "AgentOps: what changes when AI can act", 9, "concept", "Explain the new risks and controls for agents", "Chatbot vs agent incidents compared"),
   R("skill-agents", "Recap: skill-based agents, one job and clear limits"),
   R("what-is-mcp", "Recap: what MCP is"),
   X("agent-identity-dso", "Agent identities, permissions and human approval", "Scope agent permissions", "Agent reads freely, needs approval to act"),
   ("tool-allowlists", "Tool and MCP server allow-lists, scopes and approvals", 10, "lab", "Control which tools an agent may call and how", "Allow-list, argument limits, approval step in chat"),
   ("agent-tracing", "Tracing agent runs: steps, tools, tokens and decisions", 10, "lab", "See every step an agent took", "Trace tree of a failed run, root cause found"),
   ("agent-evals", "Evaluating agents: task success, trajectories and tool-call accuracy", 12, "lab", "Test agents like software", "Scenario suite; a regression caught before release"),
   ("runaway-limits", "Runaway loops, budgets and kill switches", 9, "lab", "Stop agents from looping or overspending", "Step and cost caps; kill switch tested"),
   R("k8s-doctor", "Example: a read-only Kubernetes doctor agent")]),
 ("S10", "AgentOps in production", ["Langfuse", "n8n"], "AI proposes; people approve; audit records both",
  [("multi-agent-ops", "Operating multi-agent systems: supervisors, hand-offs and limits", 10, "lab", "Run a supervisor and two workers safely", "Hand-off traced; one worker denied an unsafe action"),
   ("agent-state-memory", "Agent memory, state and data retention", 8, "concept", "Decide what agents remember and for how long", "Retention policy for AssistOps' agent"),
   ("agent-incident", "When an agent misbehaves: the AgentOps incident playbook", 10, "lab", "Contain, investigate and fix an agent incident", "Kill switch, trace review, permission fix, post-mortem"),
   ("agent-registry", "An agent registry: owners, versions, permissions and audit", 8, "concept", "Govern every agent like a service", "Registry entry and quarterly review")]),
 ("S11", "AIOps: AI for IT operations", ["Prometheus", "Grafana", "n8n"], "AI correlates and drafts; humans approve every change",
  [("aiops-intro", "AIOps: what it is, what it isn't, and where it pays off", 8, "concept", "Separate real AIOps value from marketing", "Signal-to-action map for AssistOps"),
   ("anomaly-detection", "Anomaly detection on metrics and logs", 12, "lab", "Detect unusual behaviour without fixed thresholds", "Seasonal baseline flags a latency anomaly"),
   ("alert-correlation", "Alert correlation and noise reduction", 10, "lab", "Group related alerts into one incident", "40 alerts become 2 incidents"),
   R("n8n-alerting", "Example: intelligent alerting with n8n (200 alerts into 3 messages)"),
   R("n8n-triage", "Example: AI incident triage with n8n and human approval"),
   ("root-cause-hints", "AI root-cause hints from logs, traces and deploys", 11, "lab", "Get a ranked list of likely causes with evidence", "AI ranks 3 causes, quotes checked, on-call confirms"),
   ("runbook-automation", "Runbook automation with human approval", 11, "lab", "Automate the fix, keep a person in the loop", "Approval in chat, runbook runs, result verified")]),
 ("S12", "MLOps essentials for DevOps engineers", ["MLflow", "Evidently", "KServe"], "AI explains a drift report; the metrics decide retraining",
  [("mlops-vs-llmops", "MLOps vs LLMOps: what carries over and what doesn't", 8, "concept", "Know where classic ML operations still matter", "Same pipeline drawn for a classifier and a RAG app"),
   ("mlflow-registry", "Experiment tracking and the model registry with MLflow", 12, "lab", "Track runs and promote a model version", "Two runs compared, champion registered"),
   ("ml-pipelines", "Training pipelines and reproducibility", 9, "concept", "Make training repeatable and auditable", "Data version + code + params = the same model"),
   ("drift-evidently", "Data and prediction drift with Evidently", 10, "lab", "Detect drift and decide on retraining", "Drift report on shifted data, alert raised"),
   ("model-serving", "Serving models: KServe, managed endpoints and when to use which", 8, "concept", "Choose a serving option", "Decision table with cost and control")]),
 ("S13", "Governance and responsible AI operations", ["—"], "AI drafts the model card; owners review and sign",
  [("risk-register", "AI risk register, model cards and data lineage", 9, "concept", "Document AI systems for audit", "AssistOps model card and risk register"),
   ("frameworks-engineers", "NIST AI RMF and the EU AI Act for engineers", 9, "concept", "Turn regulation into engineering tasks", "Checklist mapped to AssistOps controls"),
   ("ops-review", "The AI operations review: weekly and quarterly rituals", 7, "concept", "Run reviews that keep AI systems healthy", "Weekly eval/cost/incident review agenda")]),
]

def provider(p):
    aws = p == "aws"
    C = "AWS" if aws else "Azure"; K = "EKS" if aws else "AKS"; AI = "Amazon Bedrock" if aws else "Microsoft Foundry"
    P = "A" if aws else "Z"
    return [
     (P + "00", "Course introduction and your training account", [C], "AI explains the cost guardrails you apply",
      [("intro-aiops-" + p, f"Course introduction: AI-Powered LLMOps, AgentOps and AIOps on {C}", 10, "intro", "See the whole curriculum, AssistOps and the capstone", "Premium intro (§4a) with real footage of every module"),
       X("training-account-" + p, f"Your {C} training account, safely: budgets, MFA and cleanup", "Set budgets, MFA and cleanup before any cloud lab", "Budget alert and tagging policy")]),
     (P + "01", f"LLMOps on {AI}", [AI, "CloudWatch" if aws else "Azure Monitor"], f"{AI} evaluations score; humans review samples",
      [R("bedrock-recap" if aws else "foundry-recap", f"Recap: {AI} with least privilege"),
       ("model-access-quotas", f"{AI} model access, quotas and {'inference profiles' if aws else 'deployment types'}", 9, "lab", "Choose models and capacity correctly", "Quota check, throttling handled"),
       ("prompt-management", f"Prompt management and evaluations in {AI}", 11, "lab", "Version prompts and run managed evaluations", "Two prompt versions evaluated in the console and by API"),
       S("bedrock-cloudwatch" if aws else "foundry-monitor", ("Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost" if aws else "Monitor Foundry apps with Azure Monitor and Application Insights"), "Monitor the cloud model", "Dashboard and alarm on tokens and latency"),
       ("managed-guardrails", ("Bedrock Guardrails" if aws else "Azure AI Content Safety and Prompt Shields") + " in front of AssistOps", 10, "lab", "Add the cloud's managed guardrails", "Unsafe input blocked, logged, tested"),
       S("project2-bedrock" if aws else "project3-foundry", f"Project: LLMOps with {AI}, end to end", "Run AssistOps on the cloud model end to end", "Evals, tracing, guardrails, cost on the cloud")]),
     (P + "02", f"Agents on {C}", ["Bedrock AgentCore" if aws else "Foundry Agent Service", "Lambda" if aws else "Azure Functions"], "The agent acts only through scoped identities and approvals",
      [("agent-runtime", ("Host the ops agent on Bedrock AgentCore Runtime" if aws else "Host the ops agent on Foundry Agent Service"), 12, "lab", "Run the agent on a managed agent platform", "Agent deployed, invoked, versioned"),
       ("agent-identity-cloud", f"Agent identity on {C}: {'AgentCore Identity and IAM' if aws else 'managed identities and Entra ID'}", 10, "lab", "Give the agent least-privilege cloud access", "Agent can read logs, not change resources without approval"),
       ("agent-tools-cloud", f"Tools as {'Lambda' if aws else 'Functions'} with approval steps", 10, "lab", "Expose tools safely", "Restart tool requires approval in chat"),
       ("agent-observability-cloud", f"Agent tracing and memory on {C}", 9, "lab", "Observe the managed agent", f"Traces in {'AgentCore Observability / CloudWatch' if aws else 'Foundry tracing / Application Insights'}")]),
     (P + "03", f"AIOps on {C}", ["CloudWatch" if aws else "Azure Monitor", "n8n"], "AI groups and explains alerts; on-call approves actions",
      [("cloud-anomaly", ("CloudWatch anomaly detection and composite alarms" if aws else "Azure Monitor dynamic thresholds and smart detection"), 10, "lab", "Use the cloud's built-in anomaly detection", "Anomaly band alarm on latency"),
       ("cloud-investigation", ("AI-assisted investigations in CloudWatch (verify availability)" if aws else "AI-assisted investigation in Azure Monitor (verify availability)"), 9, "lab", "Use the cloud's AI investigation features critically", "Suggested cause checked against traces"),
       ("cloud-runbooks", ("EventBridge to runbooks with human approval" if aws else "Alert processing rules and Logic Apps/n8n runbooks with approval"), 10, "lab", "Automate a fix with approval", "Approved restart, verified, audited")]),
     (P + "04", f"MLOps essentials on {C}", ["SageMaker AI" if aws else "Azure Machine Learning"], "AI explains the monitoring report; metrics decide",
      [("ml-platform-tour", ("SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor" if aws else "Azure Machine Learning for DevOps engineers: pipelines, registry, monitoring"), 9, "concept", "Know the managed MLOps building blocks", "Console tour with costs"),
       ("cloud-registry-lab", ("Register and approve a model in SageMaker Model Registry" if aws else "Register and promote a model in Azure ML"), 10, "lab", "Use the managed registry, then clean up", "Model version approved; everything stopped and deleted")]),
     (P + "05", f"Run AssistOps on {K}", [K, "Helm", "Argo CD", "Terraform"], "AI reviews the deployment; evals and SLOs gate production",
      [("cluster-terraform", f"A small {K} cluster for AI apps with Terraform", 10, "lab", "Build the cluster", "Cluster with logging; budget tags"),
       ("workload-identity-ai", f"{'EKS Pod Identity' if aws else 'Workload Identity'} for model access", 9, "lab", "Call the model without keys", "Pod calls the model with a scoped identity"),
       ("deploy-gitops", f"Deploy AssistOps to {K} with Argo CD and the eval gate", 11, "lab", "Ship with GitOps", "Sync, canary, promotion")]),
     (P + "09", f"{C} capstone: AssistOps in production", ["All course tools"], "AI writes the operations report; the scorecard is the evidence",
      [("capstone-plan", "Capstone: architecture, SLOs and plan", 9, "lab", "Plan production operations", "Architecture and SLOs reviewed"),
       ("capstone-llmops", "Capstone: evaluation, tracing, cost and guardrails", 14, "lab", "Bring the LLMOps loop to production", "All gates green"),
       ("capstone-agentops", "Capstone: the ops agent with limits, approvals and evals", 12, "lab", "Operate the agent safely", "Agent passes its scenario suite"),
       ("capstone-aiops", "Capstone: an incident, from anomaly to approved fix", 12, "lab", "Run the AIOps loop", "Detected, correlated, triaged, fixed, post-mortem"),
       ("capstone-scorecard", "Capstone: drive the production-readiness scorecard to green and clean up", 10, "lab", "Close every gap and destroy everything", "Scorecard green; cost at zero")]),
     (P + "10", "Final assessment and next steps", ["—"], "AI interview practice with your own answers",
      [("final-assessment", "Final assessment", 5, "assess", "Prove your knowledge", "Final assessment (40–60 questions)"),
       ("ops-challenge", "AI operations challenge: fix a broken AI system", 12, "lab", "Find and fix planted problems", "Eight planted issues: eval, cost, guardrail, agent limit"),
       ("interview-prep", "LLMOps, AgentOps and AIOps interview preparation", 8, "concept", "Explain your capstone in interviews", "Practice questions"),
       ("checklist-next", "Your AI operations checklist and next courses", 6, "concept", "Plan your next steps", "Printable checklist; related courses")]),
    ]

ORDER = {"00": "START", "01": "S03", "02": "S10", "03": "S11", "04": "S12", "05": "S08"}

# ---------- build records ----------
def quiz(m, kind):
    if kind == "intro": return "none (intro)"
    if kind == "assess": return "40–60 (final)"
    if kind == "reuse": return "existing quiz.json"
    return "3–5" if m < 5 else "5–8" if m < 10 else "8–12"

def folder_and_status(track, l, group, pre, n):
    slug = l[0]
    if slug in REUSE: return REUSE[slug][0], "reuse", f"existing ({REUSE[slug][2]})", n
    if slug in STRAND: return STRAND[slug][0], "strand", f"{STRAND[slug][1]} (LLMOps strand, shared with AI for DevOps)", n
    if slug in CROSS: return CROSS[slug][0], "cross", f"shared with {CROSS[slug][1]}", n
    if l[3] == "intro": return f"{group}/00-{slug}", "new", "—", n
    return f"{group}/{n:02d}-{pre}-{slug}", "new", "—", n + 1

def build(mods, track, group, pre, tools_fn=lambda t: t):
    out, n = [], 1
    for mid, mt, tools, ai, ls in mods:
        for i, l in enumerate(ls, 1):
            folder, st, src, n = folder_and_status(track, l, group, pre, n)
            out.append(dict(id=f"{mid}.{i}", module=mid, mtitle=mt, track=track, slug=l[0], title=l[1], min=l[2], kind=l[3], obj=l[4], demo=l[5],
                            tools=", ".join(f"{t} {TOOLS[t][0]}" if t in TOOLS else t for t in tools), ai=ai, folder=folder, st=st, src=src,
                            quiz=quiz(l[2], l[3]), pdf="existing" if st == "reuse" else "yes", zip="yes" if l[3] == "lab" else "—",
                            planned=st != "reuse", deps=(f"{mid}.{i-1}" if i > 1 else "previous module")))
    return out
shared = build(SHARED, "Shared", "43-aiops-shared", "aio")
aws = build(provider("aws"), "AWS", "44-aiops-aws", "aia")
azure = build(provider("azure"), "Azure", "45-aiops-azure", "aiz")

def mods_of(rs):
    o = {}
    for r in rs: o.setdefault(r["module"], []).append(r)
    return o
def course_order(p):
    pm = mods_of(aws if p == "aws" else azure); sm = mods_of(shared); P = "A" if p == "aws" else "Z"
    order = [P + "00"]
    for mid, *_ in SHARED:
        order.append(mid)
        for k, a in ORDER.items():
            if a == mid: order.append(P + k)
    order += [P + "09", P + "10"]
    allm = {**sm, **pm}
    return [(m, allm[m]) for m in order]
mins = lambda rs: sum(r["min"] for r in rs)
hm = lambda m: f"{m//60} h {m%60:02d} min"

# unique short names per course (quiz titles must never collide)
def shorts(order):
    seen = {}
    for _, rs in order:
        for r in rs:
            base = re.split(r"[:(]", r["title"].replace("Recap: ", "").replace("Example: ", "").replace("Project: ", "Project "))[0].strip().rstrip(",")
            base = base[:1].upper() + base[1:]
            base = " ".join(base.split()[:6])[:48]
            s = base; k = 2
            while s.lower() in seen: s = f"{base} ({r['module']})" if k == 2 else f"{base} {k}"; k += 1
            seen[s.lower()] = 1; r.setdefault("short", {})[order[0][0][0]] = s
    return seen

# ---------- docs ----------
COLS = ["ID", "Lesson", "Folder", "Min", "Type", "Objective", "Demonstration", f"Tools (checked {CHECKED})", "Quiz (§8a)", "PDF", "ZIP", "AI integration", "Source", "Depends on", "Status"]
def table(rs):
    rows = ["| " + " | ".join(COLS) + " |", "|" + "---|" * len(COLS)]
    for r in rs:
        rows.append("| " + " | ".join(str(x).replace("|", "/") for x in [r["id"], r["title"], f"`{r['folder']}`", r["min"], r["kind"], r["obj"], r["demo"], r["tools"], r["quiz"], r["pdf"], r["zip"], r["ai"], r["src"], r["deps"], {"reuse": "exists (reuse)", "strand": "planned (LLMOps strand)", "cross": "planned (DevSecOps, shared)", "new": "planned"}[r["st"]]]) + " |")
    return "\n".join(rows)
def curr(name, title, intro, groups):
    body = [f"# {title}", "", intro, ""]
    for mid, rs in groups: body += [f"## {mid} · {rs[0]['mtitle']} ({len(rs)} lessons, {mins(rs)} min)", "", table(rs), ""]
    open(f"{OUT}/{name}", "w").write("\n".join(body))
curr("SHARED_CURRICULUM.md", "AI operations shared curriculum (one recording, used by both masterclasses)",
     f"{len(shared)} lessons ({sum(1 for r in shared if r['st']=='reuse')} reused as they are, {sum(1 for r in shared if r['st']=='strand')} from the requested LLMOps strand, {sum(1 for r in shared if r['st']=='cross')} shared with DevSecOps), {hm(mins(shared))}. Local labs at $0 on the AssistOps system (PROJECT_ARCHITECTURE.md).", list(mods_of(shared).items()))
curr("AWS_CURRICULUM.md", "AI-Powered LLMOps, AgentOps and AIOps on AWS: provider-specific curriculum", f"{len(aws)} lessons, {hm(mins(aws))}. Full course = shared + these, in the order of AIOPS_MASTERCLASS_PLAN.md › Teaching order.", list(mods_of(aws).items()))
curr("AZURE_CURRICULUM.md", "AI-Powered LLMOps, AgentOps and AIOps on Azure: provider-specific curriculum", f"{len(azure)} lessons, {hm(mins(azure))}. Full course = shared + these, in the order of AIOPS_MASTERCLASS_PLAN.md › Teaching order.", list(mods_of(azure).items()))

# folder table + CRs (new lessons only; strand/cross keep their own requests)
cr = 1000; crmap = {}
for r in shared + aws + azure:
    if r["st"] == "new" and (r["track"], r["folder"]) not in crmap: crmap[(r["track"], r["folder"])] = f"CR-{cr}"; cr += 1
ft = ["# AI operations courses: lesson delivery folders", "", "GEN delivers each NEW lesson into exactly this folder (AGENTS rule 39). Reused lessons point at existing folders (never re-delivered). LLMOps-strand lessons (26-llmops/07–19, CR-062…074) are one recording shared with the AI for DevOps masterclasses: **GEN to confirm these folder names** (they continue the delivered 26-llmops/01–06). Lessons shared with DevSecOps keep the DevSecOps folder. New groups: `43-aiops-shared/`, `44-aiops-aws/`, `45-aiops-azure/`.", "", "| ID | Course | Folder | Title | Request |", "|---|---|---|---|---|"]
for r in shared + aws + azure:
    req = crmap.get((r["track"], r["folder"])) or (STRAND[r["slug"]][1] if r["st"] == "strand" else CROSS[r["slug"]][1] if r["st"] == "cross" else "reuse")
    ft.append(f"| {r['id']} | {r['track']} | `{r['folder']}` | {r['title']} | {req} |")
open(f"{OUT}/AIOPS_LESSON_FOLDERS.md", "w").write("\n".join(ft) + "\n")
lesson_cr_last = cr - 1
extras = [("Shared", "Cheat sheets (branded PDFs): LLMOps lifecycle, evaluation (promptfoo/Ragas), OpenTelemetry GenAI + Langfuse, token FinOps, guardrails, AgentOps controls, AIOps loop, MLOps essentials, AI SLOs"),
          ("Shared", "AssistOps lab repository + per-module ZIPs, production-readiness scorecard script, VM alternative README"),
          ("Shared", "quiz.json per lesson + module assessments (15–30) + 3 scenario assessments (quality regression, agent overspend, alert storm)"),
          ("AWS", "Cheat sheet: Bedrock/AgentCore/CloudWatch for AI ops; final assessment (40–60) + AI operations challenge"),
          ("Azure", "Cheat sheet: Foundry/Agent Service/Azure Monitor for AI ops; final assessment (40–60) + AI operations challenge")]
crs = [f"\n## AI operations masterclasses: LLMOps, AgentOps and AIOps on AWS / on Azure (owner 2026-11-28, planning only): CR-1000 … CR-{cr + len(extras) - 1}\n",
       "Plan: `courses/aiops/AIOPS_MASTERCLASS_PLAN.md`; folders: `courses/aiops/AIOPS_LESSON_FOLDERS.md`; AGENTS rule 43. **Status: planning, NOT to be recorded until the owner approves.** LLMOps-strand lessons keep CR-062…074; DevSecOps-shared lessons keep their DevSecOps requests.\n",
       "| ID | Course | Item | Owner | Date | Status | Delivered | Notes |", "|---|---|---|---|---|---|---|---|"]
for r in shared + aws + azure:
    if (r["track"], r["folder"]) in crmap:
        crs.append(f"| {crmap[(r['track'], r['folder'])]} | AI operations {r['track']} | {r['id']} `{r['folder']}`: {r['title']}, ~{r['min']} min ({r['kind']}) | GEN | 2026-11-28 | planned (awaiting approval) | — | {r['tools'][:60]} |")
for t, d in extras:
    crs.append(f"| CR-{cr} | AI operations {t} | {d} | GEN | 2026-11-28 | planned (awaiting approval) | — | |"); cr += 1
open(f"{OUT}/_cr_section.md", "w").write("\n".join(crs) + "\n")

# research, licensing, reuse, architecture docs
rr = ["# Research register (AI operations courses)", "", f"Checked {CHECKED}. Open-source versions from GitHub releases / PyPI / npm; cloud services named from official documentation; **prices not fetched** (see Unverified).", "", "| Tool | Version | Licence | Source | Status |", "|---|---|---|---|---|"]
rr += [f"| {k} | {v[0]} | {v[1]} | {v[2]} | {v[3]} |" for k, v in TOOLS.items()]
rr += ["", "## Cloud services", "", "| Cloud | Service | Use in the course | Cost note |", "|---|---|---|---|"] + [f"| {a} | {b} | {c} | {d} |" for a, b, c, d in CLOUD]
rr += ["", "## Unverified (check at recording)", ""] + [f"- {u}" for u in UNVERIFIED]
open(f"{OUT}/RESEARCH_REGISTER.md", "w").write("\n".join(rr) + "\n")
lm = ["# Licensing and cost matrix", "", "## Licences that need care", "", "- **Langfuse**: MIT core; `ee/` features need a commercial licence: labs use the MIT core only.", "- **LiteLLM**: MIT core; `enterprise/` is commercial: labs use the open proxy only.", "- **Arize Phoenix**: Elastic License 2.0 (source-available): mentioned as an alternative, not the lab tool.", "- **Grafana**: AGPL-3.0: fine for self-hosted labs; we don't redistribute modified Grafana.", "- **n8n**: Sustainable Use License (fair-code): self-hosted internal use in labs.", "- **Terraform**: BUSL-1.1: free for this use; OpenTofu mentioned as the open-source alternative.", "", "## Cost per lab", "", "| Cloud | Service | Cost note |", "|---|---|---|"] + [f"| {a} | {b} | {d} |" for a, b, c, d in CLOUD]
open(f"{OUT}/LICENSING_COST_MATRIX.md", "w").write("\n".join(lm) + "\n")
ri = ["# Reuse inventory", "", "Classified from captions and the validation notes (not titles). One recording, many courses (§8d); progress, quizzes and certificates stay per course.", "", "| Folder | Minutes | Used as | Note |", "|---|---|---|---|"]
ri += [f"| `{f}` | {m} | reuse as is | {n} |" for f, m, n in REUSE.values()]
ri += [f"| `{f}` | ~{m} | planned, shared ({c}) | LLMOps strand, recorded once for AI for DevOps and these courses |" for f, c, m in STRAND.values()]
ri += [f"| `{f}` | ~{m} | planned, shared ({c}) | one recording with DevSecOps |" for f, c, m in CROSS.values()]
ri += ["", "## Not used as lessons", "", "- `05-agents-rag-ideas/19-agent-vs-chatbot` (19 min): linked as further viewing; S09.1 covers the operations view in 9 min.", "- `21-claude-code/*`: coding-agent configuration; recommended course, not an AI operations lesson.", "- `16-cloud-labs/06–08` RAG builds: AssistOps uses its own RAG; recommended for builders.", "- `28-k9s/*`: recommended for cluster navigation during the Kubernetes labs."]
open(f"{OUT}/REUSE_INVENTORY.md", "w").write("\n".join(ri) + "\n")
open(f"{OUT}/PROJECT_ARCHITECTURE.md", "w").write("""# AssistOps: the hands-on system

One realistic AI system, taken from demo to production across both masterclasses.

- **Help assistant (RAG):** a FastAPI service answering questions from a shop's help documents (Qdrant vector store, nightly index job, per-user document permissions).
- **Ops agent:** an on-call agent that reads metrics, logs and deploy history through MCP tools (read-only by default; restart/rollback tools require human approval in chat).
- **Models:** local Ollama for $0 labs; BYO key, Amazon Bedrock or Microsoft Foundry by configuration only (Project 1 pattern).
- **Around it, added module by module:** evaluation suite and CI gate (promptfoo, Ragas), tracing (OpenTelemetry → Langfuse), dashboards and SLOs (Prometheus/Grafana), LiteLLM gateway (cache, budgets, fallbacks), guardrails (NeMo Guardrails / Guardrails AI; Bedrock Guardrails / Azure AI Content Safety), AgentOps controls (allow-lists, step/cost caps, kill switch, agent evals), AIOps loop (anomaly detection, alert correlation, AI root-cause hints, approved runbooks with n8n), MLOps side lab (a small classifier tracked in MLflow, drift with Evidently).
- **Production-readiness scorecard** (`make scorecard`): evals, tracing, cost caps, guardrails, agent limits, alerts, rollback; red at the start, green at the capstone.
- **Environments:** Docker Compose → kind (local, $0) → the student's own EKS or AKS (Terraform, Argo CD), with budgets and cleanup scripts.
- **Data:** synthetic help documents, synthetic incidents; no real customer data; redaction before every model call.
""")

# plans
def lesson_json(r, P):
    j = {"folder": r["folder"], "title": r["title"], "summary": f"{r['obj']}. {r['demo']}.", "short": r["short"][P]}
    if r["planned"]: j["planned"] = True
    if r["kind"] == "intro": j["role"] = "intro"; j["preview"] = True
    return j
SOON = "**Coming soon: this course is being planned and recorded.** You can read the full curriculum below and press \"Notify me\" to get one email when it opens. Until then it can't be bought and nothing is charged."
def desc(C, AI, K):
    return (f"Building an AI demo is easy. Running AI systems in production, with quality you can prove, costs you control, agents that can't go rogue and incidents handled fast, is the job DevOps teams now get. In this course you take one realistic AI system, AssistOps (a RAG help assistant and an on-call ops agent), from a laptop demo to a monitored, evaluated, guarded deployment on {AI} and {K}.\n\n{SOON}\n\n"
            "## What you'll learn\n"
            "- **LLMOps:** prompt and model versioning, evaluation suites and CI gates, RAG operations, canary releases and rollback.\n"
            "- **Observability and FinOps for AI:** OpenTelemetry and Langfuse traces, SLOs for quality, latency and cost, token budgets, caching and fallbacks.\n"
            "- **Guardrails and safety:** the OWASP Top 10 for LLM apps, open-source guardrails and " + ("Bedrock Guardrails" if C == "AWS" else "Azure AI Content Safety") + ", defensive red-teaming.\n"
            "- **AgentOps:** agent identities and least privilege, tool allow-lists and human approval, agent tracing and evaluation, loop and cost limits, incident playbooks.\n"
            "- **AIOps:** anomaly detection, alert correlation, AI root-cause hints and runbook automation with a person approving.\n"
            f"- **MLOps essentials:** experiment tracking and model registry (MLflow and {'SageMaker AI' if C == 'AWS' else 'Azure Machine Learning'}), drift monitoring and serving options.\n"
            f"- **On {C}:** {AI}, {'AgentCore' if C == 'AWS' else 'Foundry Agent Service'}, {'CloudWatch' if C == 'AWS' else 'Azure Monitor'}, {K} with GitOps.\n\n"
            f"## Who it's for\nDevOps, SRE and platform engineers who know Docker, Git and the command line, and have used an AI assistant. No machine learning background needed. You don't need the other cloud's course or account.\n\n"
            "## How you learn\nReal terminals, VS Code and browsers; labs run locally for free, then on your own cloud account with budgets and cleanup; downloadable code, slides and cheat sheets; quizzes, module and scenario assessments, a capstone and a certificate.")
def plan(p):
    C, AI, K = ("AWS", "Amazon Bedrock", "EKS") if p == "aws" else ("Azure", "Microsoft Foundry", "AKS")
    P = "A" if p == "aws" else "Z"
    order = course_order(p); shorts(order)
    secs = []
    for mid, rs in order: secs.append({"title": rs[0]["mtitle"], "lessons": [lesson_json(r, P) for r in rs]})
    cnt = 0
    for s in secs:
        for l in s["lessons"]:
            if cnt < 2 and l.get("role") != "intro": l["preview"] = True; cnt += 1
    return {"environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api",
            "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": PRICE},
                             "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": PRICE}},
            "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning", "sourceDir": VIDEOS,
            "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": True},
            "course": {"title": f"AI-Powered LLMOps, AgentOps and AIOps on {C}: Run AI Systems in Production",
                       "subtitle": f"Take a real AI system from demo to production on {C}: evaluations, tracing, cost control, guardrails, safe agents and AI-assisted operations.",
                       "description": desc(C, AI, K), "level": "intermediate", "language": "en", "categorySlug": "cloud-ai", "taughtBy": "Tia", "quizzes": "from-captions",
                       "objectives": ["Version prompts and models and release them with evaluation gates, canaries and rollback", "Evaluate LLM and RAG quality with golden sets, judges and human review", "Trace, monitor and set SLOs for AI systems with OpenTelemetry, Langfuse and Grafana", "Control token cost and reliability with budgets, caching, rate limits and fallbacks", "Add guardrails and test them with defensive red-teaming", "Run AI agents safely: identities, tool allow-lists, approvals, tracing, evals and kill switches", "Use AIOps for anomaly detection, alert correlation, root-cause hints and approved runbooks", f"Operate all of it on {C} with {AI} and {K}"],
                       "requirements": ["Docker, Git and the Linux command line at a working level", "Some experience with an AI assistant or API (the course recaps what it uses)", "Kubernetes basics help for the deployment modules", "A computer with 16 GB RAM for the full local lab (8 GB profile available)", "Your own cloud account for the cloud modules, with a budget alert (set up in the first lesson)"],
                       "priceCents": PRICE, "comingSoon": True},
            "sections": secs,
            "related": [{"course": f"ai-for-devops-{p}", "reason": f"The AI foundations on {C} this course builds on"}, {"course": "n8n-automation", "reason": "The automation behind the alerting and runbook labs"}, {"course": f"devsecops-{p}", "reason": "Security for AI apps and agents in depth"}, {"course": "k9s", "reason": "Navigate the clusters you run AI systems on"}],
            "notes": ["Owner 2026-11-28: one paid deep-dive per cloud (LLMOps + AgentOps + AIOps core, MLOps essentials module). PLANNING ONLY: created as Coming soon only after the owner approves.", "Category: `cloud-ai` (exists) or a new `ai-operations` (owner decision). Cover: not chosen yet (AGENTS rule 17 'How to design covers').", "Shared lessons are one recording used by several courses (§8d); progress, quizzes and certificates stay per course. Every lesson has a unique `short` so quiz titles never collide."],
            "watchGroups": ["43-aiops-shared", f"4{4 if p == 'aws' else 5}-aiops-{p}", "26-llmops"]}
for p in ("aws", "azure"):
    os.makedirs(f"{REPO}/courses/aiops-{p}", exist_ok=True)
    json.dump(plan(p), open(f"{REPO}/courses/aiops-{p}/plan.json", "w"), indent=2, ensure_ascii=False)

summ = {}
for p in ("aws", "azure"):
    rs = [r for _, x in course_order(p) for r in x]
    summ[p] = dict(n=len(rs), m=mins(rs), reuse=sum(1 for r in rs if r["st"] == "reuse"), strand=sum(1 for r in rs if r["st"] == "strand"), cross=sum(1 for r in rs if r["st"] == "cross"), new=sum(1 for r in rs if r["st"] == "new"))
share_pct = round(100 * mins(shared) / summ["aws"]["m"])

# plan doc
def order_txt(p):
    return " → ".join(f"{m} {rs[0]['mtitle']}" for m, rs in course_order(p))
open(f"{OUT}/AIOPS_MASTERCLASS_PLAN.md", "w").write(f"""# AI operations masterclasses: LLMOps, AgentOps and AIOps on AWS / on Azure

Owner 2026-11-28: "Do you want us to have a pay course for MLOps, LLMOps, AIOps and AgentOps" → recommendation: one paid deep-dive
(LLMOps + AgentOps + AIOps core, MLOps essentials as a module) → owner: "Can we have it for AWS and Azure?". **PLANNING ONLY**
until the owner approves (no recording, no cloud, nothing on sale). AGENTS rule 43.

## The courses
| Course | Level | Price (proposed) | Lessons | Length |
|---|---|---|---|---|
| AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production | technical beginner → advanced (§1a) | $99.99 | {summ['aws']['n']} | {hm(summ['aws']['m'])} |
| AI-Powered LLMOps, AgentOps and AIOps on Azure: Run AI Systems in Production | technical beginner → advanced | $99.99 | {summ['azure']['n']} | {hm(summ['azure']['m'])} |

- Shared curriculum: {len(shared)} lessons, {hm(mins(shared))} (~{share_pct}% of each course), recorded once.
- Per course: {summ['aws']['reuse']} existing lessons reused as they are, {summ['aws']['strand']} from the requested LLMOps strand (CR-062…074, shared with the AI for DevOps masterclasses), {summ['aws']['cross']} shared with DevSecOps, {summ['aws']['new']} new (AWS); Azure {summ['azure']['new']} new.
- Each course is complete on its own (intro, account safety, cloud modules, capstone, final, certificate); neither needs the other cloud.
- Price: $99.99 recommended (same as the AI for DevOps and DevSecOps masterclasses); $79.99 launch price is the alternative.

## Hands-on project
AssistOps (PROJECT_ARCHITECTURE.md): a RAG help assistant + an on-call ops agent, taken from laptop demo to production, with a
production-readiness scorecard driven from red to green at the capstone.

## Teaching order
- AWS: {order_txt('aws')}
- Azure: {order_txt('azure')}

## Relationship to existing courses
- The AI for DevOps masterclasses keep their short LLMOps module (CR-056…076); this course is the deep-dive and reuses the same recordings.
- DevSecOps S22 (security for AI apps/agents): two lessons shared (OWASP LLM Top 10, agent identities); the training-account lessons are shared too.
- n8n: alerting and triage lessons reused as AIOps examples; the n8n course is recommended for the automation in depth.

## Production waves (after approval)
1. S00–S03 and the LLMOps strand already queued (CR-062…065): evaluation and observability first.
2. S04–S08 (RAG, observability, FinOps, guardrails, delivery).
3. S09–S11 (AgentOps, AIOps) and S12–S13 (MLOps essentials, governance).
4. AWS modules, AWS capstone and intro. 5. Azure modules, Azure capstone and intro.

## Owner decisions
1. Approve the plan (or modules to cut); titles and price ($99.99 vs $79.99).
2. Category: existing **Cloud AI** or a new **AI Operations** category.
3. Covers in the approved style (AGENTS rule 17), rendered after approval.
4. GEN to confirm the 26-llmops/07–19 folder names for the LLMOps strand.
""")

# ---------- HTML ----------
def li(r):
    tag = {"reuse": "reuse", "strand": "strand", "cross": "shared"}.get(r["st"], r["kind"])
    return f"<li><span>{html.escape(r['title'])}</span> <span class='d'>{r['min']} min</span> <span class='tag {tag}'>{tag}</span></li>"
def block(mid, rs): return f"<details><summary><b>{mid}</b> · {html.escape(rs[0]['mtitle'])} <span class='d'>{len(rs)} lessons · {mins(rs)} min</span></summary><ol>{''.join(li(r) for r in rs)}</ol></details>"
def course(p):
    C = "AWS" if p == "aws" else "Azure"; s = summ[p]
    return f"<section class='course'><div class='ch'><h3>AI-Powered LLMOps, AgentOps and AIOps on {C}</h3><span class='price'>$99.99</span></div><p class='meta'>Technical beginner → advanced · {s['n']} lessons · {hm(s['m'])} · {s['reuse']} reused, {s['strand']} LLMOps strand, {s['cross']} shared with DevSecOps, {s['new']} new</p>{''.join(block(m, rs) for m, rs in course_order(p))}</section>"
CSS = open(f"{REPO}/courses/devsecops/generator/gen.py").read().split("<style>")[1].split("</style>")[0].replace("{{", "{").replace("}}", "}")
CSS += ".tag.strand{color:var(--az);background:color-mix(in srgb,var(--az) 13%,transparent)}.tag.shared{color:var(--aws);background:color-mix(in srgb,var(--aws) 13%,transparent)}.tag.concept{}"
tools_rows = "".join(f"<tr><td><b>{html.escape(k)}</b></td><td>{html.escape(v[0])}</td><td>{html.escape(v[1])}</td></tr>" for k, v in TOOLS.items())
cloud_rows = "".join(f"<tr><td>{a}</td><td>{html.escape(b)}</td><td>{html.escape(d)}</td></tr>" for a, b, c, d in CLOUD)
page = f"""<title>AI Operations Courses Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Schibsted+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style>
<div class="band"><div class="wrap">
<h1>LLMOps, AgentOps and AIOps: the plan</h1>
<p class="lead">Two paid masterclasses, one per cloud, teaching DevOps engineers to run AI systems in production: LLMOps, AgentOps and AIOps at the core, with an MLOps essentials module. Both are built around one AI system students take from a laptop demo to production. Planning only: nothing is recorded, built or on sale.</p>
<div class="ask"><b>What I need from you:</b> approve the plan (or cut modules), the price ($99.99 each, or $79.99), the category (Cloud AI or a new AI Operations) and the decisions at the bottom. Then I create both as Coming soon and the video agent starts with evaluation and observability, which are already queued.</div>
<div class="facts">
<div class="fact"><b>{summ['aws']['n']} lessons</b><span>AWS masterclass · {hm(summ['aws']['m'])}</span></div>
<div class="fact"><b>{summ['azure']['n']} lessons</b><span>Azure masterclass · {hm(summ['azure']['m'])}</span></div>
<div class="fact"><b>{share_pct}%</b><span>shared between the two (one recording)</span></div>
<div class="fact"><b>{summ['aws']['reuse']}</b><span>existing videos reused as they are, plus {summ['aws']['strand']} LLMOps lessons already requested</span></div>
<div class="fact"><b>{summ['aws']['new']}</b><span>new lessons per course (AWS; Azure {summ['azure']['new']}), most shared</span></div>
</div>
<div class="arch" aria-label="Course architecture">
<div class="node free"><b>Already exists or queued</b><span>LLMOps lessons 1–6 recorded · CR-062…074 requested · agent, MCP, n8n triage and alerting lessons</span></div>
<div class="node sh"><b>Shared AI operations curriculum</b><span>{len(SHARED)} modules · {len(shared)} lessons · {hm(mins(shared))} · local labs, $0</span></div>
<div class="stack"><div class="node aws"><b>AWS masterclass · $99.99</b><span>Bedrock · AgentCore · CloudWatch · SageMaker AI · EKS · capstone + certificate</span></div><div class="node az"><b>Azure masterclass · $99.99</b><span>Foundry · Agent Service · Azure Monitor · Azure ML · AKS · capstone + certificate</span></div></div>
</div>
<h2>The hands-on project: AssistOps</h2>
<p class="lead">One realistic AI system: a help assistant that answers from documents (RAG) and an on-call agent that reads metrics and logs. A production-readiness scorecard starts red and ends green at the capstone.</p>
<div class="story">
<div class="step"><b>1 · It works on a laptop</b><span>No evals, no traces, no cost limits, no guardrails, an agent that could act without asking.</span></div>
<div class="step"><b>2 · LLMOps</b><span>Versioned prompts and models, evaluation gates in CI, RAG freshness, canaries and rollback.</span></div>
<div class="step"><b>3 · See and control it</b><span>OpenTelemetry + Langfuse traces, SLOs for quality, latency and cost, token budgets, guardrails.</span></div>
<div class="step"><b>4 · Safe agents, smarter ops</b><span>Scoped agent identities, approvals, kill switches; anomaly detection, alert correlation and approved runbooks.</span></div>
</div>
<h2>The courses</h2>
{course('aws')}
{course('azure')}
<h2>Tools, licences and cost (checked {CHECKED})</h2>
<div class="scroll"><table><thead><tr><th>Tool</th><th>Version</th><th>Licence</th></tr></thead><tbody>{tools_rows}</tbody></table></div>
<div class="scroll"><table><thead><tr><th>Cloud</th><th>Service</th><th>Cost note (prices re-checked at recording)</th></tr></thead><tbody>{cloud_rows}</tbody></table></div>
<h2>Production waves (after approval)</h2>
<div class="scroll"><table><thead><tr><th>Wave</th><th>What</th></tr></thead><tbody>
<tr><td><b>1</b></td><td>Lab + AssistOps, evaluation and observability (CR-062…065 already queued)</td></tr>
<tr><td><b>2</b></td><td>RAG in production, FinOps, guardrails, delivery</td></tr>
<tr><td><b>3</b></td><td>AgentOps, AIOps, MLOps essentials, governance</td></tr>
<tr><td><b>4</b></td><td>AWS modules, capstone and intro</td></tr>
<tr><td><b>5</b></td><td>Azure modules, capstone and intro</td></tr></tbody></table></div>
<h2>Decisions for you</h2>
<div class="box"><ul>
<li><b>Approve the plan</b>, or name modules to cut (about {round(summ['aws']['m']/60)} hours per course).</li>
<li><b>Price:</b> $99.99 each (like the other masterclasses) or $79.99.</li>
<li><b>Category:</b> existing "Cloud AI" or a new "AI Operations".</li>
<li><b>Covers</b> in your approved style, rendered after approval.</li>
<li><b>Create as Coming soon</b> right after approval.</li>
</ul></div>
<p class="lead" style="font-size:15px">Full detail for agents: courses/aiops/ (plan, curricula with every lesson's objective, tools and versions, research register, licence and cost matrix, reuse inventory, project architecture, folder table).</p>
</div></div>"""
open(PAGE, "w").write(page)
print(json.dumps({"summ": summ, "shared": [len(shared), mins(shared)], "aws_only": [len(aws), mins(aws)], "azure_only": [len(azure), mins(azure)], "cr": [1000, cr - 1], "share_pct": share_pct}, indent=1))
