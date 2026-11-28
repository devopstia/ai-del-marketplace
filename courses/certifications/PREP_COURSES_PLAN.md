# Certification preparation courses: plan (owner 2026-11-28)

Owner: the recommended prep courses "look great"; each must open with videos that walk through the **official** certification pages, and the curriculum must cover **every** published objective. Standard: docs/COURSE_STANDARD.md §4b, AGENTS rule 44.

Objectives extracted from the official pages on 2026-11-28 (see OBJECTIVE_MAP_<exam>.md). Status legend: covered = a recorded lesson, partly = a recorded lesson missing part of the objective, planned = an approved planned lesson, gap = nothing yet.

## Prepare for the AWS Certified AI Practitioner (AIF-C01) Exam

- Slug `prep-aif-c01`, folder group `46-prep-aif-c01/`, price $29.99, level beginner.
- Official: https://aws.amazon.com/certification/certified-ai-practitioner/ · guide: https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
- Exam facts (2026-11-28): 90 minutes · 65 questions (50 scored, 15 unscored) · multiple choice and multiple response · scaled score 100–1,000, pass 700 · 100 USD.
- 69 objectives: 16 covered, 24 partly, 12 planned, 17 gaps before this course; after it, all 69 are taught.
- 46 video lessons: 28 new, 13 reused (13 recorded, 0 from approved plans).
- **Mock exams:** 4 distinct full-length timed mocks of 65 questions / 90 min, domain mix {1: 13, 2: 16, 3: 18, 4: 9, 5: 9} (by official weight), pass mark 700 on 100-1000 (estimated scaled score), plus a 100-question practice pool for a random 5th exam. Bank: 260 + 100 = 360 original questions. Source: Official exam guide: 65 questions (50 scored + 15 unscored), 90 minutes, scaled 100–1,000, pass 700; domain weights from the guide.
- Also: a practice set after each domain (module assessment) and an objective checklist PDF.

| # | Section | Lesson | Folder | Objectives | Source |
|---|---|---|---|---|---|
| 0 | Inside the official exam | The certification and who it is for, on the official certification page | `46-prep-aif-c01/00-paif-cert-and-audience` | — | new |
| 1 | Inside the official exam | Objectives, domains and weights, walked through on the official exam guide | `46-prep-aif-c01/01-paif-objectives-domains` | — | new |
| 2 | Inside the official exam | Exam format, scoring, registration and the official preparation resources | `46-prep-aif-c01/02-paif-format-registration-resources` | — | new |
| 3 | Inside the official exam | How this course maps to every official objective (your checklist) | `46-prep-aif-c01/03-paif-course-map` | — | new |
| 4 | Domain 1: Fundamentals of AI and ML (20%) | AI, machine learning, deep learning and generative AI | `02-ai-foundations/01-tm1-big-words` | 1.1.1, 1.1.2, 1.2.1 | reuse (recorded) |
| 5 | Domain 1: Fundamentals of AI and ML (20%) | What machine learning is: a spam filter, step by step | `01-before-ai/04-what-is-machine-learning` | 1.2.1 | reuse (recorded) |
| 6 | Domain 1: Fundamentals of AI and ML (20%) | Learning types, data types and inference options | `46-prep-aif-c01/04-paif-learning-data-inference` | 1.1.3, 1.1.4, 1.1.5 | new |
| 7 | Domain 1: Fundamentals of AI and ML (20%) | Choosing an ML technique, and when not to use AI | `46-prep-aif-c01/05-paif-ml-techniques-use-cases` | 1.2.2, 1.2.3, 1.2.4, 1.2.6 | new |
| 8 | Domain 1: Fundamentals of AI and ML (20%) | The AWS AI services map | `17-cloud-ai/01-aws-ai-services-map` | 1.2.5 | reuse (recorded) |
| 9 | Domain 1: Fundamentals of AI and ML (20%) | Managed AI or self-hosted: Bedrock, Foundry or Ollama | `08-ai-production/21-r8-managed-or-self-hosted` | 1.3.2, 1.3.3 | reuse (recorded) |
| 10 | Domain 1: Fundamentals of AI and ML (20%) | The ML pipeline and MLOps on AWS, stage by stage | `46-prep-aif-c01/06-paif-ml-pipeline-mlops` | 1.3.1, 1.3.4, 1.3.5 | new |
| 11 | Domain 1: Fundamentals of AI and ML (20%) | Model metrics and business metrics: accuracy, precision, recall, F1 | `46-prep-aif-c01/07-paif-model-metrics` | 1.3.6 | new |
| 12 | Domain 2: Fundamentals of generative AI (24%) | Prompts, tokens, context windows and temperature | `02-ai-foundations/04-tm4-talking-to-a-model` | 2.1.1 | reuse (recorded) |
| 13 | Domain 2: Fundamentals of generative AI (24%) | Embeddings and vectors: matching meaning, not words | `02-ai-foundations/07-tm7-embeddings-vectors` | 2.1.1 | reuse (recorded) |
| 14 | Domain 2: Fundamentals of generative AI (24%) | Transformers, diffusion and multimodal models, and what GenAI is used for | `46-prep-aif-c01/08-paif-genai-concepts` | 2.1.1, 2.1.2 | new |
| 15 | Domain 2: Fundamentals of generative AI (24%) | The foundation-model lifecycle, token pricing and context engineering | `46-prep-aif-c01/09-paif-fm-lifecycle-tokens` | 2.1.3, 2.1.4, 2.1.5 | new |
| 16 | Domain 2: Fundamentals of generative AI (24%) | AI agents: tools, the agent loop, memory and guardrails | `02-ai-foundations/10-tm10-agent-words` | 2.1.6 | reuse (recorded) |
| 17 | Domain 2: Fundamentals of generative AI (24%) | What MCP is and why every platform adopted it | `20-mcp/01-m1-what-is-mcp` | 2.1.6 | reuse (recorded) |
| 18 | Domain 2: Fundamentals of generative AI (24%) | Hallucinations, grounding and judging AI answers | `02-ai-foundations/05-tm5-answer-quality` | 2.2.1, 2.2.2 | reuse (recorded) |
| 19 | Domain 2: Fundamentals of generative AI (24%) | Business value and success metrics for generative AI | `46-prep-aif-c01/10-paif-genai-business-value` | 2.2.3, 2.2.4, 3.4.5 | new |
| 20 | Domain 2: Fundamentals of generative AI (24%) | Amazon Bedrock explained | `17-cloud-ai/04-amazon-bedrock-explained` | 2.3.1, 2.3.2 | reuse (recorded) |
| 21 | Domain 2: Fundamentals of generative AI (24%) | AWS generative AI services, infrastructure and cost trade-offs | `46-prep-aif-c01/11-paif-aws-genai-services-cost` | 2.3.1, 2.3.3, 2.3.4 | new |
| 22 | Domain 3: Applications of foundation models (28%) | Choosing the right AI service on AWS or Azure | `17-cloud-ai/03-choosing-ai-service` | 3.1.1 | reuse (recorded) |
| 23 | Domain 3: Applications of foundation models (28%) | Selecting a foundation model and tuning inference parameters | `46-prep-aif-c01/12-paif-inference-parameters` | 3.1.1, 3.1.2 | new |
| 24 | Domain 3: Applications of foundation models (28%) | Build a RAG system on AWS with Bedrock Knowledge Bases | `16-cloud-labs/08-aws-rag-live` | 3.1.3 | reuse (recorded) |
| 25 | Domain 3: Applications of foundation models (28%) | Vector stores on AWS for embeddings | `46-prep-aif-c01/13-paif-aws-vector-stores` | 3.1.4 | new |
| 26 | Domain 3: Applications of foundation models (28%) | Prompting, RAG, fine-tuning or pre-training: what each costs | `46-prep-aif-c01/14-paif-customization-costs` | 3.1.5 | new |
| 27 | Domain 3: Applications of foundation models (28%) | AI chatbot versus AI agent, side by side | `05-agents-rag-ideas/19-agent-vs-chatbot` | 3.1.6 | reuse (recorded) |
| 28 | Domain 3: Applications of foundation models (28%) | Prompt engineering for the exam: constructs, techniques and best practices | `46-prep-aif-c01/15-paif-prompt-techniques` | 3.2.1, 3.2.2, 3.2.3 | new |
| 29 | Domain 3: Applications of foundation models (28%) | Prompt risks and Amazon Bedrock Prompt Management | `46-prep-aif-c01/16-paif-prompt-risks-management` | 3.2.4, 3.2.5 | new |
| 30 | Domain 3: Applications of foundation models (28%) | Training and fine-tuning foundation models, and preparing the data | `46-prep-aif-c01/17-paif-fine-tuning` | 3.3.1, 3.3.2, 3.3.3 | new |
| 31 | Domain 3: Applications of foundation models (28%) | Evaluating foundation models and FM applications: methods and metrics | `46-prep-aif-c01/18-paif-evaluating-fms` | 3.4.1, 3.4.2, 3.4.3, 3.4.4 | new |
| 32 | Domain 4: Guidelines for responsible AI (14%) | Responsible AI features, legal risks and sustainable model choices | `46-prep-aif-c01/19-paif-responsible-ai-features` | 4.1.1, 4.1.3, 4.1.4 | new |
| 33 | Domain 4: Guidelines for responsible AI (14%) | Datasets, bias and variance, overfitting and underfitting | `46-prep-aif-c01/20-paif-datasets-bias` | 4.1.5, 4.1.6 | new |
| 34 | Domain 4: Guidelines for responsible AI (14%) | Responsible AI tools on AWS: Guardrails, Clarify, A2I and model cards | `46-prep-aif-c01/21-paif-responsible-ai-tools` | 4.1.2, 4.1.7, 4.2.2 | new |
| 35 | Domain 4: Guidelines for responsible AI (14%) | Transparent and explainable models, trade-offs and human-centred design | `46-prep-aif-c01/22-paif-transparency-explainability` | 4.2.1, 4.2.3, 4.2.4 | new |
| 36 | Domain 5: Security, compliance and governance for AI (14%) | Securing AI systems on AWS: IAM, encryption, Macie and PrivateLink | `46-prep-aif-c01/23-paif-securing-ai-on-aws` | 5.1.1, 5.1.4 | new |
| 37 | Domain 5: Security, compliance and governance for AI (14%) | Data lineage, secure data engineering and grounding | `46-prep-aif-c01/24-paif-data-lineage-privacy` | 5.1.2, 5.1.3, 5.1.5 | new |
| 38 | Domain 5: Security, compliance and governance for AI (14%) | Governance and compliance on AWS: Config, Inspector, Audit Manager, Artifact, CloudTrail | `46-prep-aif-c01/25-paif-governance-services` | 5.2.1 | new |
| 39 | Domain 5: Security, compliance and governance for AI (14%) | Data governance strategies and governance protocols | `46-prep-aif-c01/26-paif-governance-protocols` | 5.2.2, 5.2.3 | new |
| 40 | Final preparation | Mock exam 1: 65 questions, 90 minutes, timed | `46-prep-aif-c01/mock-exams/mock-1` | — | reuse (planned) |
| 41 | Final preparation | Mock exam 2: 65 questions, 90 minutes, timed | `46-prep-aif-c01/mock-exams/mock-2` | — | reuse (planned) |
| 42 | Final preparation | Mock exam 3: 65 questions, 90 minutes, timed | `46-prep-aif-c01/mock-exams/mock-3` | — | reuse (planned) |
| 43 | Final preparation | Mock exam 4: 65 questions, 90 minutes, timed | `46-prep-aif-c01/mock-exams/mock-4` | — | reuse (planned) |
| 44 | Final preparation | Random practice exam from the question pool | `46-prep-aif-c01/mock-exams/random-practice` | — | reuse (planned) |
| 45 | Final preparation | Readiness review: weak domains, last-week plan and exam-day checklist | `46-prep-aif-c01/27-paif-readiness-review` | — | new |

## Prepare for the Microsoft Azure AI Fundamentals (AI-901) Exam

- Slug `prep-ai-901`, folder group `47-prep-ai-901/`, price $29.99, level beginner.
- Official: https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/ · guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901
- Exam facts (2026-11-28): Passing score 700 · price and length vary by country (shown on the official page) · fundamentals certifications do not expire.
- 29 objectives: 5 covered, 2 partly, 2 planned, 20 gaps before this course; after it, all 29 are taught.
- 26 video lessons: 16 new, 5 reused (5 recorded, 0 from approved plans).
- **Mock exams:** 4 distinct full-length timed mocks of 50 questions / 45 min, domain mix {1: 21, 2: 29} (by official weight), pass mark 700 on 1-1000 (estimated scaled score), plus a 80-question practice pool for a random 5th exam. Bank: 200 + 80 = 280 original questions. Source: Microsoft: passing score 700 (exam page); Fundamentals exams 45 minutes and "typically 40–60 questions" (exam duration page) → 50 questions (midpoint); domain weights = midpoints of the published ranges (40–45 %, 55–60 %).
- Also: a practice set after each domain (module assessment) and an objective checklist PDF.

| # | Section | Lesson | Folder | Objectives | Source |
|---|---|---|---|---|---|
| 0 | Inside the official exam | The certification and who it is for, on the official certification page | `47-prep-ai-901/00-p901-cert-and-audience` | — | new |
| 1 | Inside the official exam | Objectives, domains and weights, walked through on the official exam guide | `47-prep-ai-901/01-p901-objectives-domains` | — | new |
| 2 | Inside the official exam | Exam format, scoring, registration and the official preparation resources | `47-prep-ai-901/02-p901-format-registration-resources` | — | new |
| 3 | Inside the official exam | How this course maps to every official objective (your checklist) | `47-prep-ai-901/03-p901-course-map` | — | new |
| 4 | Identify AI concepts and capabilities (40–45%) | Microsoft's six responsible AI principles, with examples | `47-prep-ai-901/04-p901-responsible-ai-principles` | 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5, 1.1.6 | new |
| 5 | Identify AI concepts and capabilities (40–45%) | AI, machine learning, deep learning and generative AI | `02-ai-foundations/01-tm1-big-words` | 1.2.1 | reuse (recorded) |
| 6 | Identify AI concepts and capabilities (40–45%) | Models: parameters, training, inference and model cards | `02-ai-foundations/03-tm3-model-words` | 1.2.1, 1.2.2 | reuse (recorded) |
| 7 | Identify AI concepts and capabilities (40–45%) | Choosing the right AI service on AWS or Azure | `17-cloud-ai/03-choosing-ai-service` | 1.2.2 | reuse (recorded) |
| 8 | Identify AI concepts and capabilities (40–45%) | Deploy your first model in Microsoft Foundry | `16-cloud-labs/03-azure-foundry-model-live` | 1.2.3 | reuse (recorded) |
| 9 | Identify AI concepts and capabilities (40–45%) | AI workloads on Azure: generative and agentic AI, text, speech, vision and extraction | `47-prep-ai-901/05-p901-ai-workloads` | 1.3.1, 1.3.2, 1.3.3 | new |
| 10 | Identify AI concepts and capabilities (40–45%) | Computer vision, image generation and information extraction, explained | `47-prep-ai-901/06-p901-vision-extraction-concepts` | 1.3.4, 1.3.5 | new |
| 11 | Implement AI solutions by using Microsoft Foundry (55–60%) | Prompts, tokens, context windows and temperature | `02-ai-foundations/04-tm4-talking-to-a-model` | 2.1.1 | reuse (recorded) |
| 12 | Implement AI solutions by using Microsoft Foundry (55–60%) | System and user prompts in the Foundry portal | `47-prep-ai-901/07-p901-system-user-prompts` | 2.1.1, 2.1.2 | new |
| 13 | Implement AI solutions by using Microsoft Foundry (55–60%) | A lightweight chat client with the Foundry SDK | `47-prep-ai-901/08-p901-foundry-sdk-chat` | 2.1.3 | new |
| 14 | Implement AI solutions by using Microsoft Foundry (55–60%) | Create and test a single agent in the Foundry portal, then a client app for it | `47-prep-ai-901/09-p901-foundry-agent` | 2.1.4, 2.1.5 | new |
| 15 | Implement AI solutions by using Microsoft Foundry (55–60%) | A lightweight text analysis app | `47-prep-ai-901/10-p901-text-analysis-app` | 2.2.1 | new |
| 16 | Implement AI solutions by using Microsoft Foundry (55–60%) | Speech in Foundry: spoken prompts and Azure Speech | `47-prep-ai-901/11-p901-speech` | 2.2.2, 2.2.3 | new |
| 17 | Implement AI solutions by using Microsoft Foundry (55–60%) | Vision in Foundry: images in prompts, generating images, a vision app | `47-prep-ai-901/12-p901-vision` | 2.3.1, 2.3.2, 2.3.3 | new |
| 18 | Implement AI solutions by using Microsoft Foundry (55–60%) | Azure Content Understanding: documents, forms, images, audio and video | `47-prep-ai-901/13-p901-content-understanding` | 2.4.1, 2.4.2, 2.4.3 | new |
| 19 | Implement AI solutions by using Microsoft Foundry (55–60%) | A lightweight information extraction app | `47-prep-ai-901/14-p901-extraction-app` | 2.4.4 | new |
| 20 | Final preparation | Mock exam 1: 50 questions, 45 minutes, timed | `47-prep-ai-901/mock-exams/mock-1` | — | reuse (planned) |
| 21 | Final preparation | Mock exam 2: 50 questions, 45 minutes, timed | `47-prep-ai-901/mock-exams/mock-2` | — | reuse (planned) |
| 22 | Final preparation | Mock exam 3: 50 questions, 45 minutes, timed | `47-prep-ai-901/mock-exams/mock-3` | — | reuse (planned) |
| 23 | Final preparation | Mock exam 4: 50 questions, 45 minutes, timed | `47-prep-ai-901/mock-exams/mock-4` | — | reuse (planned) |
| 24 | Final preparation | Random practice exam from the question pool | `47-prep-ai-901/mock-exams/random-practice` | — | reuse (planned) |
| 25 | Final preparation | Readiness review: weak areas, last-week plan and exam-day checklist | `47-prep-ai-901/15-p901-readiness-review` | — | new |

## Prepare for the AWS Certified Generative AI Developer – Professional (AIP-C01) Exam

- Slug `prep-aip-c01`, folder group `48-prep-aip-c01/`, price $49.99, level advanced.
- Official: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ · guide: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
- Exam facts (2026-11-28): 180 minutes · 75 questions (65 scored, 10 unscored) · scaled score 100–1,000, pass 750 · 300 USD.
- 98 objectives: 11 covered, 23 partly, 47 planned, 17 gaps before this course; after it, all 98 are taught.
- 41 video lessons: 27 new, 9 reused (4 recorded, 5 from approved plans).
- **Mock exams:** 4 distinct full-length timed mocks of 75 questions / 180 min, domain mix {1: 23, 2: 20, 3: 15, 4: 9, 5: 8} (by official weight), pass mark 750 on 100-1000 (estimated scaled score), plus a 100-question practice pool for a random 5th exam. Bank: 300 + 100 = 400 original questions. Source: Official exam guide: 75 questions (65 scored + 10 unscored), 180 minutes, scaled 100–1,000, pass 750; domain weights from the guide.
- Also: a practice set after each domain (module assessment) and an objective checklist PDF.

| # | Section | Lesson | Folder | Objectives | Source |
|---|---|---|---|---|---|
| 0 | Inside the official exam | The certification and who it is for, on the official certification page | `48-prep-aip-c01/00-paip-cert-and-audience` | — | new |
| 1 | Inside the official exam | Objectives, domains and weights, walked through on the official exam guide | `48-prep-aip-c01/01-paip-objectives-domains` | — | new |
| 2 | Inside the official exam | Exam format, scoring, registration and the official preparation resources | `48-prep-aip-c01/02-paip-format-registration-resources` | — | new |
| 3 | Inside the official exam | How this course maps to every official objective (your checklist) | `48-prep-aip-c01/03-paip-course-map` | — | new |
| 4 | Domain 1: FM integration, data management and compliance (31%) | Designing GenAI solutions: architecture, proof of concept and the Well-Architected GenAI Lens | `48-prep-aip-c01/04-paip-genai-architecture` | 1.1.1, 1.1.2, 1.1.3 | new |
| 5 | Domain 1: FM integration, data management and compliance (31%) | Selecting FMs, provider switching and resilient design on Bedrock | `48-prep-aip-c01/05-paip-fm-selection-resilience` | 1.2.1, 1.2.2, 1.2.3 | new |
| 6 | Domain 1: FM integration, data management and compliance (31%) | Register and approve a model in SageMaker Model Registry | `44-aiops-aws/12-aia-cloud-registry-lab` | 1.2.4 | reuse (planned) |
| 7 | Domain 1: FM integration, data management and compliance (31%) | Fine-tuned model deployment and lifecycle: LoRA, adapters, registry and rollback | `48-prep-aip-c01/06-paip-fm-customization-lifecycle` | 1.2.4 | new |
| 8 | Domain 1: FM integration, data management and compliance (31%) | Data validation and multimodal processing pipelines for FMs | `48-prep-aip-c01/07-paip-data-validation-processing` | 1.3.1, 1.3.2, 1.3.3, 1.3.4 | new |
| 9 | Domain 1: FM integration, data management and compliance (31%) | Build a RAG system on AWS with Bedrock Knowledge Bases | `16-cloud-labs/08-aws-rag-live` | 1.4.4, 1.5.1, 1.5.2, 1.5.3 | reuse (recorded) |
| 10 | Domain 1: FM integration, data management and compliance (31%) | Vector store architectures on AWS: metadata, performance and maintenance | `48-prep-aip-c01/08-paip-vector-store-design` | 1.4.1, 1.4.2, 1.4.3, 1.4.5 | new |
| 11 | Domain 1: FM integration, data management and compliance (31%) | RAG search: keyword, vector, hybrid and reranking | `02-ai-foundations/08-tm8-rag-search-answer` | 1.5.4 | reuse (recorded) |
| 12 | Domain 1: FM integration, data management and compliance (31%) | Query expansion, decomposition and consistent retrieval access (MCP, function calling) | `48-prep-aip-c01/09-paip-query-handling` | 1.5.5, 1.5.6 | new |
| 13 | Domain 1: FM integration, data management and compliance (31%) | Prompt versions: pin, compare, promote and roll back | `26-llmops/06-llmops-06-prompt-versions` | 1.6.3, 1.6.5 | reuse (recorded) |
| 14 | Domain 1: FM integration, data management and compliance (31%) | Prompt governance on Bedrock: Prompt Management, Prompt Flows and conversation state | `48-prep-aip-c01/10-paip-prompt-governance-bedrock` | 1.6.1, 1.6.2, 1.6.3, 1.6.4, 1.6.6 | new |
| 15 | Domain 2: Implementation and integration (26%) | Agentic AI on AWS: memory, ReAct, Step Functions and Strands Agents | `48-prep-aip-c01/11-paip-agentic-on-aws` | 2.1.1, 2.1.2, 2.1.3 | new |
| 16 | Domain 2: Implementation and integration (26%) | Multi-model coordination, human-in-the-loop and tool integrations | `48-prep-aip-c01/12-paip-multi-agent-human-loop` | 2.1.4, 2.1.5, 2.1.6, 2.1.7 | new |
| 17 | Domain 2: Implementation and integration (26%) | Build your first MCP server and connect real agents | `20-mcp/03-m3-first-mcp-server-live` | 2.1.6, 2.1.7 | reuse (recorded) |
| 18 | Domain 2: Implementation and integration (26%) | Deploying FMs: on-demand, provisioned throughput, SageMaker endpoints and model size | `48-prep-aip-c01/13-paip-fm-deployment` | 2.2.1, 2.2.2, 2.2.3 | new |
| 19 | Domain 2: Implementation and integration (26%) | Enterprise integration: events, APIs, secure access, data residency and CI/CD | `48-prep-aip-c01/14-paip-enterprise-integration` | 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5 | new |
| 20 | Domain 2: Implementation and integration (26%) | Bedrock APIs: synchronous, asynchronous and streaming, with retries and routing | `48-prep-aip-c01/15-paip-bedrock-apis-streaming` | 2.4.1, 2.4.2, 2.4.3, 2.4.4 | new |
| 21 | Domain 2: Implementation and integration (26%) | Application integration patterns and developer tools (API Gateway, Amplify, Amazon Q) | `48-prep-aip-c01/16-paip-app-integration-tools` | 2.5.1, 2.5.2, 2.5.3, 2.5.4, 2.5.5, 2.5.6 | new |
| 22 | Domain 3: AI safety, security and governance (20%) | Bedrock Guardrails in front of AssistOps | `44-aiops-aws/03-aia-managed-guardrails` | 3.1.1, 3.1.2 | reuse (planned) |
| 23 | Domain 3: AI safety, security and governance (20%) | Hallucination checks, defence in depth and adversarial input protection | `48-prep-aip-c01/17-paip-safety-in-depth` | 3.1.3, 3.1.4, 3.1.5 | new |
| 24 | Domain 3: AI safety, security and governance (20%) | Protected environments and privacy controls for FMs on AWS | `48-prep-aip-c01/18-paip-data-security-privacy` | 3.2.1, 3.2.2, 3.2.3 | new |
| 25 | Domain 3: AI safety, security and governance (20%) | Governance and compliance: model cards, lineage, source tracking and continuous monitoring | `48-prep-aip-c01/19-paip-governance-compliance` | 3.3.1, 3.3.2, 3.3.3, 3.3.4 | new |
| 26 | Domain 3: AI safety, security and governance (20%) | Responsible AI in practice: transparency, fairness evaluations and policy checks | `48-prep-aip-c01/20-paip-responsible-ai-practice` | 3.4.1, 3.4.2, 3.4.3 | new |
| 27 | Domain 4: Operational efficiency and optimization (12%) | Control LLM cost and keep it up: caching, rate limits, retries and fallbacks | `26-llmops/15-llmops-15-cost-reliability-litellm` | 4.1.2, 4.1.4 | reuse (planned) |
| 28 | Domain 4: Operational efficiency and optimization (12%) | Token efficiency, throughput and resource allocation on Bedrock | `48-prep-aip-c01/21-paip-cost-throughput` | 4.1.1, 4.1.3, 4.2.3, 4.2.5 | new |
| 29 | Domain 4: Operational efficiency and optimization (12%) | Latency, retrieval performance and FM tuning | `48-prep-aip-c01/22-paip-latency-performance` | 4.2.1, 4.2.2, 4.2.4, 4.2.6 | new |
| 30 | Domain 4: Operational efficiency and optimization (12%) | Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost | `26-llmops/11-llmops-11-bedrock-cloudwatch` | 4.3.1, 4.3.2, 4.3.3 | reuse (planned) |
| 31 | Domain 4: Operational efficiency and optimization (12%) | GenAI observability: tool performance, vector store operations and failure modes | `48-prep-aip-c01/23-paip-genai-observability` | 4.3.4, 4.3.5, 4.3.6 | new |
| 32 | Domain 5: Testing, validation and troubleshooting (11%) | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | `26-llmops/07-llmops-07-evaluation-promptfoo` | 5.1.1, 5.1.5 | reuse (planned) |
| 33 | Domain 5: Testing, validation and troubleshooting (11%) | Evaluation systems on AWS: Bedrock evaluations, user feedback, retrieval and agent evaluation | `48-prep-aip-c01/24-paip-evaluation-systems` | 5.1.2, 5.1.3, 5.1.4, 5.1.6, 5.1.7, 5.1.8, 5.1.9 | new |
| 34 | Domain 5: Testing, validation and troubleshooting (11%) | Troubleshooting GenAI apps: context limits, API errors, prompts and retrieval | `48-prep-aip-c01/25-paip-troubleshooting-genai` | 5.2.1, 5.2.2, 5.2.3, 5.2.4, 5.2.5 | new |
| 35 | Final preparation | Mock exam 1: 75 questions, 180 minutes, timed | `48-prep-aip-c01/mock-exams/mock-1` | — | reuse (planned) |
| 36 | Final preparation | Mock exam 2: 75 questions, 180 minutes, timed | `48-prep-aip-c01/mock-exams/mock-2` | — | reuse (planned) |
| 37 | Final preparation | Mock exam 3: 75 questions, 180 minutes, timed | `48-prep-aip-c01/mock-exams/mock-3` | — | reuse (planned) |
| 38 | Final preparation | Mock exam 4: 75 questions, 180 minutes, timed | `48-prep-aip-c01/mock-exams/mock-4` | — | reuse (planned) |
| 39 | Final preparation | Random practice exam from the question pool | `48-prep-aip-c01/mock-exams/random-practice` | — | reuse (planned) |
| 40 | Final preparation | Readiness review: weak domains, last-week plan and exam-day checklist | `48-prep-aip-c01/26-paip-readiness-review` | — | new |

## Prepare for the Microsoft Azure AI Apps and Agents Developer Associate (AI-103) Exam

- Slug `prep-ai-103`, folder group `49-prep-ai-103/`, price $49.99, level intermediate.
- Official: https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/ · guide: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103
- Exam facts (2026-11-28): Passing score 700 · price and length vary by country (shown on the official page) · associate certifications renew yearly with a free online assessment.
- 64 objectives: 8 covered, 7 partly, 19 planned, 30 gaps before this course; after it, all 64 are taught.
- 31 video lessons: 22 new, 4 reused (4 recorded, 0 from approved plans).
- **Mock exams:** 4 distinct full-length timed mocks of 50 questions / 120 min, domain mix {1: 14, 2: 17, 3: 7, 4: 6, 5: 6} (by official weight), pass mark 700 on 1-1000 (estimated scaled score), plus a 80-question practice pool for a random 5th exam. Bank: 200 + 80 = 280 original questions. Source: Microsoft: 120 minutes (exam page), passing score 700 (study guide), "typically 40–60 questions" (exam duration page) → 50 questions (midpoint); domain weights = midpoints of the published ranges, normalised.
- Also: a practice set after each domain (module assessment) and an objective checklist PDF.

| # | Section | Lesson | Folder | Objectives | Source |
|---|---|---|---|---|---|
| 0 | Inside the official exam | The certification and who it is for, on the official certification page | `49-prep-ai-103/00-p103-cert-and-audience` | — | new |
| 1 | Inside the official exam | Objectives, domains and weights, walked through on the official exam guide | `49-prep-ai-103/01-p103-objectives-domains` | — | new |
| 2 | Inside the official exam | Exam format, scoring, registration and the official preparation resources | `49-prep-ai-103/02-p103-format-registration-resources` | — | new |
| 3 | Inside the official exam | How this course maps to every official objective (your checklist) | `49-prep-ai-103/03-p103-course-map` | — | new |
| 4 | Plan and manage an Azure AI solution (25–30%) | Microsoft Foundry explained | `17-cloud-ai/11-azure-ai-foundry-explained` | 1.1.1, 1.1.2 | reuse (recorded) |
| 5 | Plan and manage an Azure AI solution (25–30%) | Build a RAG system on Azure with Terraform | `16-cloud-labs/07-azure-rag-live` | 1.1.3, 1.2.1 | reuse (recorded) |
| 6 | Plan and manage an Azure AI solution (25–30%) | Choosing memory, tools and knowledge services for agents | `49-prep-ai-103/04-p103-agent-services-choice` | 1.1.4 | new |
| 7 | Plan and manage an Azure AI solution (25–30%) | Deployment options, model and agent deployments, and CI/CD for Foundry projects | `49-prep-ai-103/05-p103-deploy-configure` | 1.2.2, 1.2.3, 1.2.4 | new |
| 8 | Plan and manage an Azure AI solution (25–30%) | Quotas, cost, monitoring, drift and search index health | `49-prep-ai-103/06-p103-manage-monitor` | 1.3.1, 1.3.2, 1.3.3 | new |
| 9 | Plan and manage an Azure AI solution (25–30%) | Securing AI on Azure: managed identity, private networking, keyless access and roles | `49-prep-ai-103/07-p103-secure-ai` | 1.3.4 | new |
| 10 | Plan and manage an Azure AI solution (25–30%) | Responsible AI in Foundry: safety filters, evaluators, auditing and agent oversight | `49-prep-ai-103/08-p103-responsible-ai-foundry` | 1.4.1, 1.4.2, 1.4.3, 1.4.4 | new |
| 11 | Implement generative AI and agentic solutions (30–35%) | Deploy a full-stack AI chat app on Microsoft Foundry | `16-cloud-labs/05-foundry-chat-live` | 2.1.5, 2.1.6 | reuse (recorded) |
| 12 | Implement generative AI and agentic solutions (30–35%) | Generative apps in Foundry: model types, RAG, workflows and evaluation | `49-prep-ai-103/09-p103-generative-apps` | 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5 | new |
| 13 | Implement generative AI and agentic solutions (30–35%) | Build agents in Foundry: roles, tools, retrieval and memory | `49-prep-ai-103/10-p103-build-agents` | 2.2.1, 2.2.2, 2.2.3 | new |
| 14 | Implement generative AI and agentic solutions (30–35%) | Multi-agent solutions, safeguards, approvals and agent monitoring | `49-prep-ai-103/11-p103-multi-agent-safeguards` | 2.2.4, 2.2.5, 2.2.6 | new |
| 15 | Implement generative AI and agentic solutions (30–35%) | Prompt versions: pin, compare, promote and roll back | `26-llmops/06-llmops-06-prompt-versions` | 2.3.1 | reuse (recorded) |
| 16 | Implement generative AI and agentic solutions (30–35%) | Tuning, reflection loops, tracing and multi-model orchestration | `49-prep-ai-103/12-p103-optimize-operationalize` | 2.3.1, 2.3.2, 2.3.3, 2.3.4 | new |
| 17 | Implement computer vision solutions (10–15%) | Image and video generation and editing in Foundry | `49-prep-ai-103/13-p103-image-video-generation` | 3.1.1, 3.1.2, 3.1.3, 3.1.4, 3.1.5 | new |
| 18 | Implement computer vision solutions (10–15%) | Multimodal understanding: captions, alt text and visual question answering | `49-prep-ai-103/14-p103-multimodal-understanding` | 3.2.1, 3.2.2, 3.2.3, 3.2.4, 3.2.8 | new |
| 19 | Implement computer vision solutions (10–15%) | Content Understanding for images and video | `49-prep-ai-103/15-p103-content-understanding-video` | 3.2.5, 3.2.6, 3.2.7 | new |
| 20 | Implement computer vision solutions (10–15%) | Responsible AI for images: unsafe content, prompt injection in images, visual policies | `49-prep-ai-103/16-p103-responsible-multimodal` | 3.3.1, 3.3.2, 3.3.3 | new |
| 21 | Implement text analysis solutions (10–15%) | Text analysis with language models: entities, sentiment, translation and domain outputs | `49-prep-ai-103/17-p103-text-analysis` | 4.1.1, 4.1.2, 4.1.3, 4.1.4 | new |
| 22 | Implement text analysis solutions (10–15%) | Speech for agents: speech to text, text to speech, audio reasoning and translation | `49-prep-ai-103/18-p103-speech` | 4.2.1, 4.2.2, 4.2.3, 4.2.4 | new |
| 23 | Implement information extraction solutions (10–15%) | Retrieval and grounding pipelines: ingestion, OCR, enrichment and search | `49-prep-ai-103/19-p103-retrieval-pipelines` | 5.1.1, 5.1.2, 5.1.3, 5.1.4, 5.1.5 | new |
| 24 | Implement information extraction solutions (10–15%) | Extract content from documents with Content Understanding | `49-prep-ai-103/20-p103-document-extraction` | 5.2.1, 5.2.2, 5.2.3 | new |
| 25 | Final preparation | Mock exam 1: 50 questions, 120 minutes, timed | `49-prep-ai-103/mock-exams/mock-1` | — | reuse (planned) |
| 26 | Final preparation | Mock exam 2: 50 questions, 120 minutes, timed | `49-prep-ai-103/mock-exams/mock-2` | — | reuse (planned) |
| 27 | Final preparation | Mock exam 3: 50 questions, 120 minutes, timed | `49-prep-ai-103/mock-exams/mock-3` | — | reuse (planned) |
| 28 | Final preparation | Mock exam 4: 50 questions, 120 minutes, timed | `49-prep-ai-103/mock-exams/mock-4` | — | reuse (planned) |
| 29 | Final preparation | Random practice exam from the question pool | `49-prep-ai-103/mock-exams/random-practice` | — | reuse (planned) |
| 30 | Final preparation | Readiness review: weak areas, last-week plan and exam-day checklist | `49-prep-ai-103/21-p103-readiness-review` | — | new |

## Mock exams: rules (owner 2026-11-28)
- At the end of every prep course, 4 different full-length mocks (at least 3–5), plus lesson quizzes and domain practice sets.
- Original questions only, each tagged with its official domain and objective id (from OBJECTIVE_MAP_<exam>.md); never exam content or recalled questions.
- Count, duration, difficulty and domain mix match the official structure (above, with sources). Microsoft publishes question counts only as "typically 40–60": we use 50 and say so.
- Exam mode: timer, flag for review, no answers until submitted; randomised question and option order; review incorrect answers; retake.
- Types: single answer, multiple response, scenario-based. Ordering / matching / interactive labs: future (when the platform supports them).
- Every option explained (why right / why wrong) and a takeaway.
- Results: per-domain breakdown against the passing score, scaled score shown as an **estimate**, and the lessons to revisit per weak objective (from the objective map).
- Each mock is a distinct set: no question appears in two mocks; the pool feeds the random 5th exam only.
- Who: GEN writes the banks; UPLOAD validates every question against the objective map (domain, objective id, distribution, no overlaps, explanations) before publishing.

### Mock exam JSON (read by the platform exam mode)
```json
{"kind": "mock-exam", "exam": "AIF-C01", "title": "Mock exam 1", "durationMin": 90, "passingScore": 700, "scale": "100-1000",
 "domainMix": {"D1": 13, "D2": 16, "D3": 18, "D4": 9, "D5": 9}, "randomizeQuestions": true, "randomizeOptions": true,
 "questions": [{"id": "aif-m1-q001", "domain": "D1", "objective": "1.2.3", "type": "single",
   "scenario": null, "q": "…", "options": ["…", "…", "…", "…"], "correct": 1,
   "why": "…", "explanations": ["why A is wrong", "why B is right", "…", "…"], "takeaway": "…", "difficulty": "medium"}]}
```
`type` is `single` (correct = index), `multiple` (correct = array of indices) or `scenario` (a `scenario` text shared by one or more questions). Schema: `courses/certifications/mock-exam.schema.json`.

## Timed mock exams (platform feature)
Assessments have no time limit today. The mocks need a per-assessment time limit (start time stored server-side, auto-submit at the end, remaining time shown, accessible extra-time setting). Small feature; build before the first prep course launches.

## Waves
1. AIF-C01 and AI-901 (most reuse, beginner demand).
2. AIP-C01 (shares planned LLMOps / AI Ops lessons; record those first).
3. AI-103 (most new vision, text, speech and extraction lessons).

## Keeping it current
Re-check every objective on the official pages before recording, every 6 months, and whenever AWS or Microsoft announce a change (new version, retirement, weights, format, price). On a change: re-record the affected module-0 walkthroughs, update the objective map and the affected lessons (template row "official exam update" in CONTENT_REQUESTS).

## Owner decisions
- Category: new `certification-prep` or keep `cloud-ai`.
- Approve the four courses (and prices $29.99 / $29.99 / $49.99 / $49.99).
- Build the timed-mock feature.


## Owner approval (2026-11-28)
Owner: "all approved": the four prep courses at $29.99 (AIF-C01), $29.99 (AI-901), $49.99 (AIP-C01), $49.99 (AI-103), their
covers (blueprint-prep-*) and banners (prep-*), and a new category **Certification Prep** (`certification-prep`). Module 0
browser walkthroughs and four full-length mock exams per course are standard (COURSE_STANDARD §4b, AGENTS rule 44). The
courses go on the site as Coming soon; production follows the waves.
