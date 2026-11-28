# Objective map: AI-103 (Microsoft Azure AI Apps and Agents Developer Associate (AI-103))

Official sources (checked 2026-11-28; objectives quoted briefly for mapping only, read the full guide on the official site):
- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103

**64 official objectives.** Against DEL's existing content: 8 covered by recorded lessons, 7 partly covered, 19 covered by approved planned lessons, 30 gaps. The prep course teaches every one (last column).

| Domain | Weight | Objectives | Covered | Partly | Planned | Gap |
|---|---|---|---|---|---|---|
| D1 Plan and manage an Azure AI solution | 25–30% | 16 | 4 | 2 | 10 | 0 |
| D2 Implement generative AI and agentic solutions | 30–35% | 16 | 3 | 4 | 8 | 1 |
| D3 Implement computer vision solutions | 10–15% | 16 | 0 | 0 | 0 | 16 |
| D4 Implement text analysis solutions | 10–15% | 8 | 0 | 0 | 0 | 8 |
| D5 Implement information extraction solutions | 10–15% | 8 | 1 | 1 | 1 | 5 |

| Id | Official objective (short quote) | Status | Existing / planned lessons | What is missing | Taught in the prep course by |
|---|---|---|---|---|---|
| 1.1.1 | Choose an appropriate model for each task, including large language models (LLMs), small language models, multimodal models, and Foundry Tools | covered (recorded) | `17-cloud-ai/03-choosing-ai-service`<br>`17-cloud-ai/11-azure-ai-foundry-explained` | — | `17-cloud-ai/11-azure-ai-foundry-explained` |
| 1.1.2 | Choose the appropriate Foundry services for generative tasks, grounding, vector search, agent workflows, or multimodal processing | covered (recorded) | `17-cloud-ai/11-azure-ai-foundry-explained`<br>`17-cloud-ai/02-azure-ai-services-map` | — | `17-cloud-ai/11-azure-ai-foundry-explained` |
| 1.1.3 | Choose an appropriate method for retrieval and indexing | covered (recorded) | `16-cloud-labs/07-azure-rag-live`<br>`02-ai-foundations/08-tm8-rag-search-answer` | — | `16-cloud-labs/07-azure-rag-live` |
| 1.1.4 | Choose appropriate memory, tool, and knowledge integration services for agent solutions | covered by a planned lesson | `45-aiops-azure/04-aiz-agent-runtime`<br>`45-aiops-azure/07-aiz-agent-observability-cloud` | — | `49-prep-ai-103/04-p103-agent-services-choice` |
| 1.2.1 | Design Azure infrastructure for AI apps and agent-based solutions | partly covered | `16-cloud-labs/07-azure-rag-live`<br>`16-cloud-labs/05-foundry-chat-live` | infrastructure for agents | `16-cloud-labs/07-azure-rag-live` |
| 1.2.2 | Choose appropriate deployment options | covered (recorded) | `16-cloud-labs/03-azure-foundry-model-live` | — | `49-prep-ai-103/05-p103-deploy-configure` |
| 1.2.3 | Configure model and agent deployments | partly covered | `16-cloud-labs/03-azure-foundry-model-live` | agent deployments (aiz04 planned) | `49-prep-ai-103/05-p103-deploy-configure` |
| 1.2.4 | Integrate Foundry projects with continuous integration and continuous deployment (CI/CD) pipelines | covered by a planned lesson | `26-llmops/14-llmops-14-cicd-llm-apps`<br>`45-aiops-azure/15-aiz-deploy-gitops` | — | `49-prep-ai-103/05-p103-deploy-configure` |
| 1.3.1 | Manage quotas, scaling, rate limits, and cost footprints for model and agent workloads | covered by a planned lesson | `45-aiops-azure/01-aiz-model-access-quotas`<br>`43-aiops-shared/16-aio-quotas-throttling`<br>`43-aiops-shared/15-aio-token-budgets` | — | `49-prep-ai-103/06-p103-manage-monitor` |
| 1.3.2 | Monitor model performance, drift, safety events, and grounding quality | covered by a planned lesson | `26-llmops/12-llmops-12-foundry-azure-monitor` | — | `49-prep-ai-103/06-p103-manage-monitor` |
| 1.3.3 | Monitor data ingestion quality, search index health, and relevance performance | covered by a planned lesson | `43-aiops-shared/10-aio-index-pipeline`<br>`26-llmops/09-llmops-09-rag-evaluation-ragas` | — | `49-prep-ai-103/06-p103-manage-monitor` |
| 1.3.4 | Configure security, including managed identity, private networking, keyless credentials, and role policies | covered by a planned lesson | `45-aiops-azure/05-aiz-agent-identity-cloud`<br>`45-aiops-azure/14-aiz-workload-identity-ai` | — | `49-prep-ai-103/07-p103-secure-ai` |
| 1.4.1 | Configure safety filters, guardrails, risk detection, and content moderation | covered by a planned lesson | `45-aiops-azure/03-aiz-managed-guardrails` | — | `49-prep-ai-103/08-p103-responsible-ai-foundry` |
| 1.4.2 | Apply responsible AI instrumentation, including evaluators, safety evaluations, and explanation tooling | covered by a planned lesson | `45-aiops-azure/02-aiz-prompt-management` | — | `49-prep-ai-103/08-p103-responsible-ai-foundry` |
| 1.4.3 | Implement auditing through trace logging, provenance metadata, and approval workflows | covered by a planned lesson | `43-aiops-shared/24-aio-agent-tracing`<br>`43-aiops-shared/41-aio-risk-register` | — | `49-prep-ai-103/08-p103-responsible-ai-foundry` |
| 1.4.4 | Govern agent behavior with oversight modes, constraints, and tool-access controls | covered by a planned lesson | `43-aiops-shared/23-aio-tool-allowlists`<br>`45-aiops-azure/06-aiz-agent-tools-cloud` | — | `49-prep-ai-103/08-p103-responsible-ai-foundry` |
| 2.1.1 | Deploy and consume LLMs, small models, code models, and multimodal models | partly covered | `16-cloud-labs/03-azure-foundry-model-live` | small, code and multimodal models | `49-prep-ai-103/09-p103-generative-apps` |
| 2.1.2 | Implement retrieval-augmented generation (RAG) in an application | covered (recorded) | `16-cloud-labs/07-azure-rag-live` | — | `49-prep-ai-103/09-p103-generative-apps` |
| 2.1.3 | Design workflows, tool-augmented flows, and multistep reasoning pipelines | partly covered | `05-agents-rag-ideas/19-agent-vs-chatbot`<br>`18-automation-n8n/19-n19-n8n-ai-agent-live` | Foundry workflows | `49-prep-ai-103/09-p103-generative-apps` |
| 2.1.4 | Evaluate models and apps, including detecting fabrications, relevance, quality, and safety | covered by a planned lesson | `26-llmops/07-llmops-07-evaluation-promptfoo`<br>`45-aiops-azure/02-aiz-prompt-management` | — | `49-prep-ai-103/09-p103-generative-apps` |
| 2.1.5 | Integrate generative workflows into applications by using Foundry SDKs and connectors | partly covered | `16-cloud-labs/05-foundry-chat-live` | Foundry SDKs and connectors | `16-cloud-labs/05-foundry-chat-live`<br>`49-prep-ai-103/09-p103-generative-apps` |
| 2.1.6 | Configure an application to connect to a Foundry project | covered (recorded) | `16-cloud-labs/05-foundry-chat-live` | — | `16-cloud-labs/05-foundry-chat-live` |
| 2.2.1 | Define agent roles, goals, conversation-tracking approach, and tool schemas | partly covered | `02-ai-foundations/10-tm10-agent-words`<br>`20-mcp/02-m2-inside-mcp` | tool schemas in Foundry | `49-prep-ai-103/10-p103-build-agents` |
| 2.2.2 | Build agents that integrate retrieval, function-calling, and conversation memory | covered by a planned lesson | `45-aiops-azure/04-aiz-agent-runtime`<br>`45-aiops-azure/07-aiz-agent-observability-cloud` | — | `49-prep-ai-103/10-p103-build-agents` |
| 2.2.3 | Integrate agent tools, including APIs, knowledge stores, search, content understanding, and custom functions | covered by a planned lesson | `45-aiops-azure/06-aiz-agent-tools-cloud` | — | `49-prep-ai-103/10-p103-build-agents` |
| 2.2.4 | Implement orchestrated multi-agent solutions | covered by a planned lesson | `43-aiops-shared/27-aio-multi-agent-ops` | — | `49-prep-ai-103/11-p103-multi-agent-safeguards` |
| 2.2.5 | Build autonomous or semiautonomous workflows with safeguards and approval flow controls | covered by a planned lesson | `45-aiops-azure/06-aiz-agent-tools-cloud`<br>`43-aiops-shared/26-aio-runaway-limits` | — | `49-prep-ai-103/11-p103-multi-agent-safeguards` |
| 2.2.6 | Integrate monitoring into deployed agents, evaluate agent behavior, and perform error analysis | covered by a planned lesson | `45-aiops-azure/07-aiz-agent-observability-cloud`<br>`43-aiops-shared/25-aio-agent-evals` | — | `49-prep-ai-103/11-p103-multi-agent-safeguards` |
| 2.3.1 | Tune generation behavior, such as prompt engineering and adjusting model parameters | covered (recorded) | `02-ai-foundations/04-tm4-talking-to-a-model`<br>`26-llmops/06-llmops-06-prompt-versions` | — | `26-llmops/06-llmops-06-prompt-versions`<br>`49-prep-ai-103/12-p103-optimize-operationalize` |
| 2.3.2 | Implement model reflection, chain-of-thought evaluations, and self-critique loops | gap | — | reflection and self-critique loops | `49-prep-ai-103/12-p103-optimize-operationalize` |
| 2.3.3 | Set up observability by implementing tracing, token analytics, safety signals, and latency breakdowns | covered by a planned lesson | `26-llmops/12-llmops-12-foundry-azure-monitor`<br>`26-llmops/10-llmops-10-observability-langfuse-otel` | — | `49-prep-ai-103/12-p103-optimize-operationalize` |
| 2.3.4 | Orchestrate multiple models, flows, or hybrid LLM and rules engines | covered by a planned lesson | `26-llmops/15-llmops-15-cost-reliability-litellm` | — | `49-prep-ai-103/12-p103-optimize-operationalize` |
| 3.1.1 | Implement a solution that generates images from text prompts and reference media | gap | — | image and video generation and editing | `49-prep-ai-103/13-p103-image-video-generation` |
| 3.1.2 | Implement a solution that generates videos from text prompts and reference media | gap | — | image and video generation and editing | `49-prep-ai-103/13-p103-image-video-generation` |
| 3.1.3 | Configure image-editing workflows, including inpainting, mask‑based edits, and prompt‑driven modifications | gap | — | image and video generation and editing | `49-prep-ai-103/13-p103-image-video-generation` |
| 3.1.4 | Implement workflows to edit generated videos | gap | — | image and video generation and editing | `49-prep-ai-103/13-p103-image-video-generation` |
| 3.1.5 | Select and apply appropriate generation and editing controls provided by the platform | gap | — | image and video generation and editing | `49-prep-ai-103/13-p103-image-video-generation` |
| 3.2.1 | Build a solution that analyzes visual context by using multimodal models | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/14-p103-multimodal-understanding` |
| 3.2.2 | Configure apps to produce concise or detailed captions for single or multiple images | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/14-p103-multimodal-understanding` |
| 3.2.3 | Implement a solution that enables question‑answering grounded in visual evidence | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/14-p103-multimodal-understanding` |
| 3.2.4 | Configure generation of alt‑text and extended image descriptions aligned to accessibility guidelines | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/14-p103-multimodal-understanding` |
| 3.2.5 | Implement visual understanding by configuring Azure Content Understanding in Foundry Tools to extract visual characteristics | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/15-p103-content-understanding-video` |
| 3.2.6 | Implement video analysis workflows to process and interpret video segments | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/15-p103-content-understanding-video` |
| 3.2.7 | Configure single‑task and pro‑mode Content Understanding pipelines | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/15-p103-content-understanding-video` |
| 3.2.8 | Implement solutions that identify objects, components, or regions within images or video | gap | — | multimodal understanding and Content Understanding | `49-prep-ai-103/14-p103-multimodal-understanding` |
| 3.3.1 | Implement filters to classify unsafe or disallowed visual content | gap | — | unsafe visual content filters | `49-prep-ai-103/16-p103-responsible-multimodal` |
| 3.3.2 | Detect and mitigate indirect prompt injection by using embedded text in images | gap | — | indirect prompt injection in images | `49-prep-ai-103/16-p103-responsible-multimodal` |
| 3.3.3 | Enforce visual policy rules, such as applying watermarks, flagging prohibited symbols, upholding brand usage requirements, and detecting potentially … | gap | — | visual policy rules | `49-prep-ai-103/16-p103-responsible-multimodal` |
| 4.1.1 | Implement solutions to extract entities, topics, summaries, and structured JSON outputs by using generative prompting and Foundry Tools | gap | — | language text analysis | `49-prep-ai-103/17-p103-text-analysis` |
| 4.1.2 | Configure detection of sentiment, tone, safety issues, and sensitive content | gap | — | language text analysis | `49-prep-ai-103/17-p103-text-analysis` |
| 4.1.3 | Build solutions that translate text by using Azure Translator in Foundry Tools or LLM‑powered translation flows | gap | — | language text analysis | `49-prep-ai-103/17-p103-text-analysis` |
| 4.1.4 | Customize language model outputs for domain tasks, such as compliance summarization and domain extraction | gap | — | language text analysis | `49-prep-ai-103/17-p103-text-analysis` |
| 4.2.1 | Implement workflows to convert speech to text and text to speech for agentic interactions | gap | — | speech | `49-prep-ai-103/18-p103-speech` |
| 4.2.2 | Integrate speech as an agent modality, including custom speech models | gap | — | speech | `49-prep-ai-103/18-p103-speech` |
| 4.2.3 | Enable multimodal reasoning from audio inputs | gap | — | speech | `49-prep-ai-103/18-p103-speech` |
| 4.2.4 | Translate speech into other languages by using language models and Foundry Tools | gap | — | speech | `49-prep-ai-103/18-p103-speech` |
| 5.1.1 | Ingest and index content, such as documents, images, audio, and video | partly covered | `16-cloud-labs/07-azure-rag-live` | images, audio and video ingestion | `49-prep-ai-103/19-p103-retrieval-pipelines` |
| 5.1.2 | Configure semantic search, hybrid search, and vector search for grounding | covered (recorded) | `16-cloud-labs/07-azure-rag-live`<br>`02-ai-foundations/08-tm8-rag-search-answer` | — | `49-prep-ai-103/19-p103-retrieval-pipelines` |
| 5.1.3 | Implement enrichment by using custom or built-in skills for text, images, and layout | gap | — | enrichment skills | `49-prep-ai-103/19-p103-retrieval-pipelines` |
| 5.1.4 | Configure RAG ingestion flow, including documents and using optical character recognition (OCR) | gap | — | OCR ingestion | `49-prep-ai-103/19-p103-retrieval-pipelines` |
| 5.1.5 | Connect retrieval pipelines directly to workflows and agent tools | covered by a planned lesson | `45-aiops-azure/04-aiz-agent-runtime` | — | `49-prep-ai-103/19-p103-retrieval-pipelines` |
| 5.2.1 | Extract information by using multimodal pipelines that combine OCR, layout analysis, and field extraction | gap | — | OCR, layout and field extraction | `49-prep-ai-103/20-p103-document-extraction` |
| 5.2.2 | Produce clean, grounded representations to use with agents and RAG by using Content Understanding | gap | — | Content Understanding outputs for agents and RAG | `49-prep-ai-103/20-p103-document-extraction` |
| 5.2.3 | Implement analyzers for generating structured or markdown outputs for downstream reasoning by using Content Understanding | gap | — | analyzers for structured or markdown outputs | `49-prep-ai-103/20-p103-document-extraction` |
