# Pronunciation sweep: published / uploaded marketplace videos (2026-12-08)

Read-only. Phoneme method (engine/media.py `pron_line`, exactly what the rule-64 gate runs, transcribe off) on each video's built `.work/<id>/script.json` with the say map recorded at build time; every flagged line's `voice/<key>.sig` was re-derived and matches that text + say map (895/895), so the check describes the audio that was really synthesized. 129 of 133 affected videos: the local mp4 is byte-identical (sha256) to the file on production (`courses/media.production.json`); 4 were rebuilt locally after upload (marked †).

Severity: **wrong** = not articulated as letters (lone capital A read as the article 'uh', or a bare acronym read as a word). **style** = RAG spelled R-A-G where the dictionary wants the word 'rag'. Strict-regex false positives (RBAC 'R back', LLMOps/MLOps 'L L M Ops', CI/CD 'C I C D', JSON) were re-checked with spacing ignored and dropped.

Totals (unique videos, wrong only): 120 videos, 807 narration lines, 1004 occurrences. Videos in LIVE courses: 78; in Coming-soon courses: 42 (a shared video can be in both).

## By term (unique videos)

| Term | Voiced as | Correct | Severity | Videos | Lines | Occurrences |
|---|---|---|---|---|---|---|
| AI | uh-eye | A-I | wrong | 78 | 626 | 797 |
| API | uh-P-I | A-P-I | wrong | 21 | 70 | 78 |
| RAG | R-A-G spelled (dictionary: the word 'rag') | rag | style | 15 | 43 | 46 |
| IAM | I-uh-M | I-A-M | wrong | 11 | 30 | 30 |
| AWS | awz (word) | A-W-S | wrong | 16 | 27 | 27 |
| AWS | uh-W-S | A-W-S | wrong | 4 | 13 | 14 |
| CA | C-uh | C-A | wrong | 2 | 10 | 11 |
| OpenAI | Open uh-eye | Open A-I | wrong | 4 | 9 | 9 |
| AIOps | uh-eye Ops | A-I Ops | wrong | 1 | 9 | 9 |
| AKS | uh-K-S | A-K-S | wrong | 5 | 8 | 8 |
| CLI | cly (word) | C-L-I | wrong | 2 | 4 | 4 |
| IaC | I-uh-C | I-A-C | wrong | 1 | 3 | 3 |
| SCA | S-C-uh | S-C-A | wrong | 1 | 3 | 3 |
| CAA | C-uh-uh | C-A-A | wrong | 1 | 3 | 3 |
| CIA | C-I-uh | C-I-A | wrong | 1 | 2 | 2 |
| IAM | I-um ('I'm') | I-A-M | wrong | 2 | 2 | 2 |
| GPUs | G-P-us | G-P-U's | wrong | 1 | 1 | 1 |
| YAML | yay-mel | yamel | minor | 1 | 1 | 1 |
| IAM | ee-um (word) | I-A-M | wrong | 1 | 1 | 1 |
| CI | sigh (word) | C-I | wrong | 1 | 1 | 1 |
| APIs | uh-P-iz | A-P-I's | wrong | 1 | 1 | 1 |

## Per course (timestamps = caption cue start of the line; ~ = approximate)

### AI for DevOps on AWS: From Fundamentals to Production (`ai-for-devops-aws`, LIVE)

14 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 17-cloud-ai/03-choosing-ai-service | Choosing the right AI service on AWS or Azure | GPUs | G-P-us → G-P-U's | 1 | 2:42 |
| 16-cloud-labs/04-bedrock-chatbot-live † | Build an AI chatbot on Amazon Bedrock, the DevOps way | AWS | awz (word) → A-W-S | 2 | 0:19 13:58 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 2:02 2:43 9:11 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | AWS | awz (word) → A-W-S | 2 | 0:19 6:53 |
| 18-automation-n8n/22-n22-n8n-ai-cicd-live | AI in CI/CD: explain a failed pipeline and suggest the fix | OpenAI | Open uh-eye → Open A-I | 3 | 5:41 7:17 13:27 |
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live | Review pull requests with AI, a human still decides | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 08-ai-production/19-r1-llmops-day-to-day † | LLMOps day to day: what you manage once an AI app is live | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 1:51 |
| 02-ai-foundations/02-tm2-practice-architecture-application | DevOps, MLOps, LLMOps, RAG and agentic AI, sorted | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 13 | 0:34 0:50 2:20 2:32 3:00 3:19 3:38 3:45 4:35 4:41 … |
| 02-ai-foundations/03-tm3-model-words | Models: parameters, training, inference and model cards | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 3:35 |
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |
| 17-cloud-ai/04-amazon-bedrock-explained | Amazon Bedrock explained | IAM | I-uh-M → I-A-M | 9 | 0:30 1:04 1:29 2:32 3:55 6:04 6:51 7:08 7:19 |
| 04-by-hand-vs-ai/01-devops-with-ai | The same outage, fixed with an AI helper on Amazon Bedrock | IAM | I-uh-M → I-A-M | 2 | 5:13 6:04 |
| 16-cloud-labs/02-s3-help-site-live | Publish an AI assistant's help site on Amazon S3 | AWS | uh-W-S → A-W-S | 8 | 0:00 0:27 0:54 1:07 2:40 5:15 6:39 |
| 16-cloud-labs/02-s3-help-site-live | Publish an AI assistant's help site on Amazon S3 | CLI | cly (word) → C-L-I | 1 | 3:18 |
| 02-ai-foundations/06-tm6-rag-words-preparing | Preparing knowledge for RAG: parsing, chunks and indexing | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:00 4:43 |
| 02-ai-foundations/08-tm8-rag-search-answer | RAG search: keyword, vector, hybrid and reranking | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:29 2:43 3:51 4:38 |
| 02-ai-foundations/09-tm9-where-data-lives | Where RAG data lives: object storage and vector databases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 0:00 1:39 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:24 3:48 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | AWS | awz (word) → A-W-S | 2 | 0:22 2:26 |
| 16-cloud-labs/06-rag-stack-live | Run a production-style RAG chatbot with Docker Compose | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 0:58 8:09 |
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |
| 08-ai-production/20-r6-who-builds-who-runs | Who builds a RAG system, and who runs it | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | ~0:00 ~0:16  |
| 02-ai-foundations/12-tm12-operating-securing | Operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |
| 26-llmops/05-llmops-05-project1b-production-ready | Project 1b: from demo to production-ready, with an evaluation gate | AI | uh-eye → A-I | 1 | 11:24 |
| 26-llmops/07-llmops-07-evaluation-promptfoo | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | YAML | yay-mel → yamel | 1 | 2:43 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | API | uh-P-I → A-P-I | 2 | 1:50 2:51 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 6:58 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 24-ai-devops-aws/00-intro-ai-for-devops-aws | Welcome: what you'll build in AI for DevOps on AWS | AI | uh-eye → A-I | 12 | 0:14 0:18 0:37 0:48 0:56 1:12 1:32 2:26 3:16 4:32 … |
| 24-ai-devops-aws/00-intro-ai-for-devops-aws | Welcome: what you'll build in AI for DevOps on AWS | AWS | uh-W-S → A-W-S | 4 | 0:18 0:48 1:46 4:21 |
| 24-ai-devops-aws/00-intro-ai-for-devops-aws | Welcome: what you'll build in AI for DevOps on AWS | IAM | I-uh-M → I-A-M | 1 | 1:32 |

### AI for DevOps on Azure: From Fundamentals to Production (`ai-for-devops-azure`, LIVE)

11 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 17-cloud-ai/02-azure-ai-services-map | The Azure AI services map | AWS | awz (word) → A-W-S | 1 | 2:38 |
| 17-cloud-ai/03-choosing-ai-service | Choosing the right AI service on AWS or Azure | GPUs | G-P-us → G-P-U's | 1 | 2:42 |
| 16-cloud-labs/07-azure-rag-live | Build a RAG system on Azure with Terraform | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 1:42 2:12 5:33 |
| 18-automation-n8n/22-n22-n8n-ai-cicd-live | AI in CI/CD: explain a failed pipeline and suggest the fix | OpenAI | Open uh-eye → Open A-I | 3 | 5:41 7:17 13:27 |
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live | Review pull requests with AI, a human still decides | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 08-ai-production/19-r1-llmops-day-to-day † | LLMOps day to day: what you manage once an AI app is live | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 1:51 |
| 02-ai-foundations/02-tm2-practice-architecture-application | DevOps, MLOps, LLMOps, RAG and agentic AI, sorted | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 13 | 0:34 0:50 2:20 2:32 3:00 3:19 3:38 3:45 4:35 4:41 … |
| 02-ai-foundations/03-tm3-model-words | Models: parameters, training, inference and model cards | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 3:35 |
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |
| 04-by-hand-vs-ai/01-devops-with-ai | The same outage, fixed with an AI helper on Amazon Bedrock | IAM | I-uh-M → I-A-M | 2 | 5:13 6:04 |
| 02-ai-foundations/06-tm6-rag-words-preparing | Preparing knowledge for RAG: parsing, chunks and indexing | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:00 4:43 |
| 02-ai-foundations/08-tm8-rag-search-answer | RAG search: keyword, vector, hybrid and reranking | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:29 2:43 3:51 4:38 |
| 02-ai-foundations/09-tm9-where-data-lives | Where RAG data lives: object storage and vector databases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 0:00 1:39 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:24 3:48 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | AWS | awz (word) → A-W-S | 2 | 0:22 2:26 |
| 16-cloud-labs/06-rag-stack-live | Run a production-style RAG chatbot with Docker Compose | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 0:58 8:09 |
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |
| 08-ai-production/20-r6-who-builds-who-runs | Who builds a RAG system, and who runs it | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | ~0:00 ~0:16  |
| 02-ai-foundations/12-tm12-operating-securing | Operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |
| 26-llmops/05-llmops-05-project1b-production-ready | Project 1b: from demo to production-ready, with an evaluation gate | AI | uh-eye → A-I | 1 | 11:24 |
| 26-llmops/07-llmops-07-evaluation-promptfoo | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | YAML | yay-mel → yamel | 1 | 2:43 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | API | uh-P-I → A-P-I | 2 | 1:50 2:51 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 6:58 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 25-ai-devops-azure/00-intro-ai-for-devops-azure | Welcome: what you'll build in AI for DevOps on Azure | AI | uh-eye → A-I | 11 | 0:14 0:18 0:37 0:48 0:56 1:12 2:08 3:57 4:28 4:34 … |
| 25-ai-devops-azure/00-intro-ai-for-devops-azure | Welcome: what you'll build in AI for DevOps on Azure | API | uh-P-I → A-P-I | 1 | 2:50 |

### Computer and Internet Basics for Using AI (`aie-0-computer-basics`, LIVE)

3 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 31-aie-0-computer-basics/03-phone-or-computer | Phone or computer? Taking these courses on either | AI | uh-eye → A-I | 1 | 0:29 |
| 31-aie-0-computer-basics/04-accounts-safe-passwords | Accounts and safe passwords, and the code on your phone | AI | uh-eye → A-I | 2 | 0:10 0:15 |
| 31-aie-0-computer-basics/06-downloads-and-files | Downloads and files: where they go and how to open a PDF | AI | uh-eye → A-I | 1 | 0:08 |

### AI for Absolute Beginners: What AI Is and Your First Conversation (`aie-1-first-conversation`, LIVE)

10 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 32-aie-1-first-conversation/01-ai-in-your-day | AI is already in your day: phone, maps, spam filters, recommendations | AI | uh-eye → A-I | 17 | 0:00 0:07 0:13 0:25 0:42 0:51 0:57 1:15 1:30 1:58 … |
| 32-aie-1-first-conversation/04-short-history | From rules to chat assistants: a short history | AI | uh-eye → A-I | 21 | 0:00 0:22 0:31 1:26 1:32 1:46 2:05 2:30 2:41 2:46 … |
| 32-aie-1-first-conversation/02-before-ai | How computers worked before AI | AI | uh-eye → A-I | 4 | 0:00 2:45 2:50 4:27 |
| 32-aie-1-first-conversation/03-how-a-machine-learns | How a machine learns: the child who learns "dog" | AI | uh-eye → A-I | 1 | 0:00 |
| 32-aie-1-first-conversation/05-ai-words | The AI words you'll hear, in plain language | AI | uh-eye → A-I | 34 | 0:00 0:06 0:37 0:43 0:53 1:21 1:30 1:39 2:05 2:22 … |
| 32-aie-1-first-conversation/09-assistant-or-agent | Chat assistant or AI agent? The info desk and the travel agent | AI | uh-eye → A-I | 9 | 0:00 0:56 1:09 1:18 5:02 5:22 5:35 |
| 32-aie-1-first-conversation/07-what-ai-doesnt-know | What AI doesn't know: the student in the library | AI | uh-eye → A-I | 12 | 0:00 0:14 0:49 1:10 1:20 2:50 3:19 3:35 3:43 4:11 |
| 32-aie-1-first-conversation/06-first-conversation | Your first conversation with an AI assistant: ask, follow up, start a new chat | AI | uh-eye → A-I | 7 | 0:00 0:19 0:43 4:58 5:54 7:44 7:55 |
| 32-aie-1-first-conversation/08-confidently-wrong | When AI is confidently wrong: check before you trust | AI | uh-eye → A-I | 9 | 0:00 0:41 1:02 1:12 2:35 2:51 3:54 |
| 32-aie-1-first-conversation/00-welcome | Welcome: what you'll be able to do | AI | uh-eye → A-I | 17 | 0:03 0:12 0:20 0:28 0:34 0:49 0:53 0:59 1:04 1:08 … |

### Use AI Safely: Privacy, Scams and Checking Answers (`aie-2-safety`, LIVE)

8 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 33-aie-2-safety/01-never-type-this | What never to type into an AI: ID numbers, passwords, bank and health details | AI | uh-eye → A-I | 14 | 0:00 0:15 0:28 0:41 1:34 1:58 2:16 2:45 2:58 3:05 … |
| 33-aie-2-safety/03-checking-answers | Checking an answer when you're not an expert | AI | uh-eye → A-I | 9 | 0:00 0:14 0:27 0:52 1:31 1:55 2:04 2:20 3:14 |
| 33-aie-2-safety/04-fake-voices-videos | Fake voices and videos: how to spot them, and a family code word | AI | uh-eye → A-I | 7 | 0:00 0:17 0:28 3:01 3:17 3:51 |
| 33-aie-2-safety/05-ai-scams | AI scams: "investment bots", fake support, urgent messages | AI | uh-eye → A-I | 8 | 0:00 0:24 0:40 1:03 3:08 5:03 |
| 33-aie-2-safety/06-honest-use | Using AI honestly at school and at work | AI | uh-eye → A-I | 23 | 0:00 0:15 0:33 1:05 1:17 1:25 1:46 1:51 1:58 2:02 … |
| 33-aie-2-safety/07-family-rules | Children and family: a few simple rules | AI | uh-eye → A-I | 10 | 0:00 0:16 0:35 1:18 1:40 1:50 1:55 1:59 2:28 2:53 |
| 33-aie-2-safety/02-privacy-settings | Privacy settings in the free assistants, step by step | AI | uh-eye → A-I | 11 | 0:00 0:38 1:20 2:14 3:59 4:12 4:35 4:52 5:20 6:34 … |
| 33-aie-2-safety/00-intro-use-ai-safely | Welcome: how to stay safe with AI, and how this course works | AI | uh-eye → A-I | 9 | 0:00 0:15 0:24 0:33 0:55 1:02 1:44 2:08 2:25 |

### Security Fundamentals for DevSecOps and AI (`devsecops-foundations`, LIVE)

10 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 39-devsecops-foundations/07-dsf-secrets-keys | Passwords, secret keys and tokens: why they must never be shared | API | uh-P-I → A-P-I | 1 | 0:17 |
| 39-devsecops-foundations/07-dsf-secrets-keys | Passwords, secret keys and tokens: why they must never be shared | AI | uh-eye → A-I | 1 | 1:57 |
| 39-devsecops-foundations/11-dsf-ai-security-safe-use | AI for security, and using AI safely | AI | uh-eye → A-I | 19 | 0:00 0:20 1:15 1:48 1:56 2:07 2:16 2:35 3:22 3:47 … |
| 39-devsecops-foundations/12-dsf-checklist-next-steps | Your everyday security checklist, final quiz and next steps | AI | uh-eye → A-I | 2 | 2:13 5:19 |
| 39-devsecops-foundations/12-dsf-checklist-next-steps | Your everyday security checklist, final quiz and next steps | AWS | uh-W-S → A-W-S | 1 | 5:29 |
| 39-devsecops-foundations/13-dsf-ai-data-flow | Where your words go when you chat with AI: data, storage and who can see it | AI | uh-eye → A-I | 16 | 0:00 0:34 1:29 2:54 3:05 3:51 5:11 5:21 5:44 7:06 … |
| 39-devsecops-foundations/14-dsf-prompt-injection-basics | Prompt injection in plain words: hidden instructions in a page or an email | AI | uh-eye → A-I | 34 | 0:00 0:21 0:38 0:44 1:06 1:12 1:18 1:25 1:47 2:10 … |
| 39-devsecops-foundations/15-dsf-ai-check-message | Ask AI about a suspicious message, safely: what it can tell you and how you verify | AI | uh-eye → A-I | 15 | 0:00 1:26 1:47 1:56 2:03 3:41 4:22 4:42 5:30 5:51 … |
| 39-devsecops-foundations/16-dsf-ai-at-work | AI at work: approved tools, company rules and "shadow AI" | AI | uh-eye → A-I | 34 | 0:00 0:10 0:20 0:32 0:42 0:52 1:15 1:49 2:09 2:20 … |
| 39-devsecops-foundations/17-dsf-ai-agents-permissions | When AI can act for you: agents, permissions and saying no | AI | uh-eye → A-I | 7 | 0:00 0:11 0:34 1:57 4:12 6:32 |
| 39-devsecops-foundations/18-dsf-ai-written-code | AI that writes code: why it can be insecure, and how teams check it | AI | uh-eye → A-I | 24 | 0:00 0:08 0:29 0:47 0:58 1:10 1:43 1:53 2:06 3:57 … |
| 39-devsecops-foundations/00-intro-devsecops-foundations | Welcome: what security is about, and what you'll be able to do | AI | uh-eye → A-I | 8 | 0:18 0:44 0:53 1:54 3:25 |

### AI Agents & MCP Explained: How AI Agents Think, Act and Use Tools (`free-agents-mcp`, LIVE)

0 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |

### AI in Production: The Big Picture (`free-ai-in-production`, LIVE)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 26-llmops/03-llmops-03-why-llmops | What LLMOps is, and why your next AI app needs it | AI | uh-eye → A-I | 8 | 0:00 0:48 2:56 3:17 4:31 4:57 |
| 08-ai-production/19-r1-llmops-day-to-day † | LLMOps day to day: what you manage once an AI app is live | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 1:51 |
| 02-ai-foundations/12-tm12-operating-securing | Operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 43-aiops-shared/31-aio-aiops-intro | AIOps: what it is, what it isn't, and where it pays off | AIOps | uh-eye Ops → A-I Ops | 9 | 0:07 0:42 1:17 3:08 3:34 4:02 4:26 4:38 6:15 |

### How AI Works: Models, Tokens and Context (`free-how-ai-works`, LIVE)

0 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/03-tm3-model-words | Models: parameters, training, inference and model cards | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 3:35 |
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |

### RAG Explained: How AI Uses Your Own Documents (`free-rag-explained`, LIVE)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |
| 02-ai-foundations/06-tm6-rag-words-preparing | Preparing knowledge for RAG: parsing, chunks and indexing | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:00 4:43 |
| 02-ai-foundations/08-tm8-rag-search-answer | RAG search: keyword, vector, hybrid and reranking | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:29 2:43 3:51 4:38 |
| 02-ai-foundations/09-tm9-where-data-lives | Where RAG data lives: object storage and vector databases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 0:00 1:39 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:24 3:48 |
| 07-building-rag/20-r7-one-architecture-three-implementations | One RAG architecture, three implementations | AWS | awz (word) → A-W-S | 2 | 0:22 2:26 |
| 08-ai-production/20-r6-who-builds-who-runs | Who builds a RAG system, and who runs it | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | ~0:00 ~0:16  |

### Introduction to Artificial Intelligence for DevOps (`intro-ai-for-devops`, LIVE)

4 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 04-by-hand-vs-ai/01-devops-with-ai | The same outage, fixed with an AI helper on Amazon Bedrock | IAM | I-uh-M → I-A-M | 2 | 5:13 6:04 |
| 02-ai-foundations/03-tm3-model-words | Models: parameters, training, inference and model cards | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 3:35 |
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |
| 26-llmops/03-llmops-03-why-llmops | What LLMOps is, and why your next AI app needs it | AI | uh-eye → A-I | 8 | 0:00 0:48 2:56 3:17 4:31 4:57 |
| 23-intro-ai-devops/00-intro-ai-for-devops † | Welcome: what you'll learn in Introduction to AI for DevOps | AI | uh-eye → A-I | 13 | 0:11 0:14 0:19 0:27 0:43 0:54 1:39 1:46 2:06 2:16 … |
| 02-ai-foundations/02-tm2-practice-architecture-application |  | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 13 | 0:34 0:50 2:20 2:32 3:00 3:19 3:38 3:45 4:35 4:41 … |
| 02-ai-foundations/06-tm6-rag-words-preparing |  | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:00 4:43 |
| 02-ai-foundations/08-tm8-rag-search-answer |  | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:29 2:43 3:51 4:38 |
| 02-ai-foundations/09-tm9-where-data-lives |  | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 0:00 1:39 |
| 17-cloud-ai/03-choosing-ai-service |  | GPUs | G-P-us → G-P-U's | 1 | 2:42 |
| 02-ai-foundations/12-tm12-operating-securing |  | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |

### K9s Masterclass: Master Kubernetes Navigation and Troubleshooting (`k9s`, LIVE)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 28-k9s/10-k9s-10-daily-workflow | A day with K9s, and the same steps in kubectl | CI | sigh (word) → C-I | 1 | 2:25 |

### AI-Powered DevOps Automation with n8n (`n8n-automation`, LIVE)

5 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 18-n18-n8n-cloud-vm-live | Run the lab on an AWS VM with Terraform | AWS | awz (word) → A-W-S | 1 | 5:12 |
| 22-n22-n8n-ai-cicd-live | AI in CI/CD: explain a failed pipeline and suggest the fix | OpenAI | Open uh-eye → Open A-I | 3 | 5:41 7:17 13:27 |
| 11-n11-n8n-aws-automation-live | Bring AWS alarms and S3 events into your team chat | AWS | awz (word) → A-W-S | 3 | 0:18 6:50 7:33 |
| 11-n11-n8n-aws-automation-live | Bring AWS alarms and S3 events into your team chat | IAM | I-uh-M → I-A-M | 5 | 1:21 2:46 3:20 17:08 17:29 |
| 23-n23-n8n-ai-pr-review-live | Review pull requests with AI, a human still decides | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 00-n0-n8n-course-intro | Welcome: what you'll build in this course | AI | uh-eye → A-I | 9 | 0:13 0:18 1:08 1:16 1:24 1:53 2:11 2:45 3:09 |
| 00-n0-n8n-course-intro | Welcome: what you'll build in this course | AWS | uh-W-S → A-W-S | 1 | 0:52 |
| 00-n0-n8n-course-intro | Welcome: what you'll build in this course | API | uh-P-I → A-P-I | 2 | 1:53 2:45 |
| 00-n0-n8n-course-intro | Welcome: what you'll build in this course | OpenAI | Open uh-eye → Open A-I | 2 | 1:53 2:45 |
| 18-automation-n8n/18-n18-n8n-cloud-vm-live |  | AWS | awz (word) → A-W-S | 1 | 5:12 |
| 18-automation-n8n/22-n22-n8n-ai-cicd-live |  | OpenAI | Open uh-eye → Open A-I | 3 | 5:41 7:17 13:27 |
| 18-automation-n8n/11-n11-n8n-aws-automation-live |  | AWS | awz (word) → A-W-S | 3 | 0:18 6:50 7:33 |
| 18-automation-n8n/11-n11-n8n-aws-automation-live |  | IAM | I-uh-M → I-A-M | 5 | 1:21 2:46 3:20 17:08 17:29 |
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live |  | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 18-automation-n8n/00-n0-n8n-course-intro |  | AI | uh-eye → A-I | 9 | 0:13 0:18 1:08 1:16 1:24 1:53 2:11 2:45 3:09 |
| 18-automation-n8n/00-n0-n8n-course-intro |  | AWS | uh-W-S → A-W-S | 1 | 0:52 |
| 18-automation-n8n/00-n0-n8n-course-intro |  | API | uh-P-I → A-P-I | 2 | 1:53 2:45 |
| 18-automation-n8n/00-n0-n8n-course-intro |  | OpenAI | Open uh-eye → Open A-I | 2 | 1:53 2:45 |

### Prepare for the Microsoft Azure AI Fundamentals (AI-901) Exam (`prep-ai-901`, LIVE)

8 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/03-tm3-model-words | Models: parameters, training, inference and model cards | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 3:35 |
| 17-cloud-ai/03-choosing-ai-service | Choosing the right AI service on AWS or Azure | GPUs | G-P-us → G-P-U's | 1 | 2:42 |
| 47-prep-ai-901/02-p901-format-registration-resources | Exam format, scoring, registration and the official preparation resources | AI | uh-eye → A-I | 4 | 0:37 2:02 2:48 3:46 |
| 47-prep-ai-901/00-p901-cert-and-audience | The certification and who it is for, on the official certification page | AI | uh-eye → A-I | 18 | 0:00 0:38 0:52 1:59 2:07 2:22 3:08 3:37 3:51 5:07 … |
| 47-prep-ai-901/03-p901-course-map | How this course maps to every official objective (your checklist) | AI | uh-eye → A-I | 6 | 0:31 1:18 2:01 |
| 47-prep-ai-901/01-p901-objectives-domains | Objectives, domains and weights, walked through on the official exam guide | AI | uh-eye → A-I | 17 | 0:22 1:11 1:30 1:55 2:12 2:26 2:54 4:15 4:36 4:52 |
| 47-prep-ai-901/04-p901-responsible-ai-principles | Microsoft's six responsible AI principles, with examples | AI | uh-eye → A-I | 11 | 0:00 0:16 2:16 2:22 3:10 3:18 3:47 5:06 5:24 5:51 |
| 47-prep-ai-901/05-p901-ai-workloads | AI workloads on Azure: generative and agentic AI, text, speech, vision and extraction | AI | uh-eye → A-I | 8 | 0:00 0:16 3:01 4:09 4:35 |
| 47-prep-ai-901/15-p901-readiness-review | Readiness review: weak areas, last-week plan and exam-day checklist | AI | uh-eye → A-I | 1 | 0:16 |

### Prepare for the AWS Certified AI Practitioner (AIF-C01) Exam (`prep-aif-c01`, LIVE)

25 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |
| 02-ai-foundations/05-tm5-answer-quality | Hallucinations, grounding and judging AI answers | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 1:26 |
| 17-cloud-ai/04-amazon-bedrock-explained | Amazon Bedrock explained | IAM | I-uh-M → I-A-M | 9 | 0:30 1:04 1:29 2:32 3:55 6:04 6:51 7:08 7:19 |
| 17-cloud-ai/03-choosing-ai-service | Choosing the right AI service on AWS or Azure | GPUs | G-P-us → G-P-U's | 1 | 2:42 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 2:02 2:43 9:11 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | AWS | awz (word) → A-W-S | 2 | 0:19 6:53 |
| 46-prep-aif-c01/00-paif-cert-and-audience | The certification and who it is for, on the official certification page | AI | uh-eye → A-I | 38 | 0:00 0:40 1:00 1:34 1:51 2:24 2:47 3:07 3:35 3:56 … |
| 46-prep-aif-c01/00-paif-cert-and-audience | The certification and who it is for, on the official certification page | AWS | awz (word) → A-W-S | 1 | 1:34 |
| 46-prep-aif-c01/00-paif-cert-and-audience | The certification and who it is for, on the official certification page | IAM | I-uh-M → I-A-M | 1 | 4:30 |
| 46-prep-aif-c01/01-paif-objectives-domains | Objectives, domains and weights, walked through on the official exam guide | AI | uh-eye → A-I | 22 | 0:40 0:59 1:42 1:52 2:11 2:30 2:49 3:45 4:14 5:39 |
| 46-prep-aif-c01/01-paif-objectives-domains | Objectives, domains and weights, walked through on the official exam guide | IAM | I-uh-M → I-A-M | 1 | 4:14 |
| 46-prep-aif-c01/03-paif-course-map | How this course maps to every official objective (your checklist) | AI | uh-eye → A-I | 6 | 0:33 1:21 |
| 46-prep-aif-c01/04-paif-learning-data-inference | Learning types, data types and inference options | AI | uh-eye → A-I | 2 | 2:34 3:19 |
| 46-prep-aif-c01/05-paif-ml-techniques-use-cases | Choosing an ML technique, and when not to use AI | AI | uh-eye → A-I | 12 | 0:00 0:20 1:01 2:34 3:06 3:21 4:27 4:49 5:56 6:15 |
| 46-prep-aif-c01/06-paif-ml-pipeline-mlops | The ML pipeline and MLOps on AWS, stage by stage | AI | uh-eye → A-I | 8 | 0:20 1:25 3:11 3:22 3:30 5:34 7:09 |
| 46-prep-aif-c01/06-paif-ml-pipeline-mlops | The ML pipeline and MLOps on AWS, stage by stage | AWS | awz (word) → A-W-S | 1 | 1:25 |
| 46-prep-aif-c01/08-paif-genai-concepts | Transformers, diffusion and multimodal models, and what GenAI is used for | AI | uh-eye → A-I | 8 | 0:00 0:42 1:24 4:40 5:07 7:29 8:22 |
| 46-prep-aif-c01/09-paif-fm-lifecycle-tokens | The foundation-model lifecycle, token pricing and context engineering | API | uh-P-I → A-P-I | 1 | 1:47 |
| 46-prep-aif-c01/09-paif-fm-lifecycle-tokens | The foundation-model lifecycle, token pricing and context engineering | AI | uh-eye → A-I | 1 | 2:19 |
| 46-prep-aif-c01/10-paif-genai-business-value | Business value and success metrics for generative AI | AI | uh-eye → A-I | 3 | 0:00 2:12 |
| 46-prep-aif-c01/11-paif-aws-genai-services-cost | AWS generative AI services, infrastructure and cost trade-offs | AI | uh-eye → A-I | 12 | 0:00 0:47 1:18 1:31 1:44 2:05 2:19 3:13 7:01 7:16 … |
| 46-prep-aif-c01/11-paif-aws-genai-services-cost | AWS generative AI services, infrastructure and cost trade-offs | API | uh-P-I → A-P-I | 3 | 0:57 7:16 7:35 |
| 46-prep-aif-c01/11-paif-aws-genai-services-cost | AWS generative AI services, infrastructure and cost trade-offs | APIs | uh-P-iz → A-P-I's | 1 | 2:32 |
| 46-prep-aif-c01/11-paif-aws-genai-services-cost | AWS generative AI services, infrastructure and cost trade-offs | IAM | I-uh-M → I-A-M | 2 | 3:24 8:38 |
| 46-prep-aif-c01/17-paif-fine-tuning | Training and fine-tuning foundation models, and preparing the data | AI | uh-eye → A-I | 1 | 5:17 |
| 46-prep-aif-c01/19-paif-responsible-ai-features | Responsible AI features, legal risks and sustainable model choices | AI | uh-eye → A-I | 5 | 0:00 0:19 1:30 1:47 |
| 46-prep-aif-c01/20-paif-datasets-bias | Datasets, bias and variance, overfitting and underfitting | AI | uh-eye → A-I | 1 | 0:00 |
| 46-prep-aif-c01/20-paif-datasets-bias | Datasets, bias and variance, overfitting and underfitting | AWS | awz (word) → A-W-S | 1 | 3:58 |
| 46-prep-aif-c01/21-paif-responsible-ai-tools | Responsible AI tools on AWS: Guardrails, Clarify, A2I and model cards | AI | uh-eye → A-I | 5 | 0:00 3:43 4:54 |
| 46-prep-aif-c01/22-paif-transparency-explainability | Transparent and explainable models, trade-offs and human-centred design | AI | uh-eye → A-I | 8 | 0:00 2:48 2:57 3:52 5:28 5:40 5:58 |
| 46-prep-aif-c01/23-paif-securing-ai-on-aws | Securing AI systems on AWS: IAM, encryption, Macie and PrivateLink | AI | uh-eye → A-I | 9 | 0:00 0:42 2:34 2:47 3:28 4:33 5:06 7:06 7:56 |
| 46-prep-aif-c01/23-paif-securing-ai-on-aws | Securing AI systems on AWS: IAM, encryption, Macie and PrivateLink | IAM | I-uh-M → I-A-M | 3 | 1:18 5:59 7:43 |
| 46-prep-aif-c01/23-paif-securing-ai-on-aws | Securing AI systems on AWS: IAM, encryption, Macie and PrivateLink | AWS | awz (word) → A-W-S | 3 | 5:43 6:10 6:28 |
| 46-prep-aif-c01/24-paif-data-lineage-privacy | Data lineage, secure data engineering and grounding | AI | uh-eye → A-I | 4 | 0:00 0:16 0:40 3:28 |
| 46-prep-aif-c01/24-paif-data-lineage-privacy | Data lineage, secure data engineering and grounding | AWS | awz (word) → A-W-S | 1 | 1:25 |
| 46-prep-aif-c01/24-paif-data-lineage-privacy | Data lineage, secure data engineering and grounding | IAM | I-uh-M → I-A-M | 1 | 2:30 |
| 46-prep-aif-c01/25-paif-governance-services | Governance and compliance on AWS: Config, Inspector, Artifact and CloudTrail | AI | uh-eye → A-I | 1 | 0:17 |
| 46-prep-aif-c01/26-paif-governance-protocols | Data governance strategies and governance protocols | AI | uh-eye → A-I | 21 | 0:00 0:18 0:36 0:57 1:33 2:57 3:36 4:33 4:46 4:57 … |
| 46-prep-aif-c01/20a-paif-clarify-bias-lab | Hands-on: measure dataset bias with the metrics SageMaker Clarify reports (CI and DPL) | AI | uh-eye → A-I | 3 | 1:16 2:19 12:40 |
| 46-prep-aif-c01/00a-paif-course-trailer | Welcome: what this course covers and how it gets you ready for AIF-C01 | AI | uh-eye → A-I | 4 | 0:23 0:57 1:07 1:27 |
| 46-prep-aif-c01/promo-paif-trailer |  | AI | uh-eye → A-I | 14 | 0:23 0:30 0:41 1:35 1:44 2:04 4:09 4:14 4:18 4:28 |

### Visual Studio Code Masterclass for DevOps and AI (`vscode-masterclass`, LIVE)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 22-vscode/00-vsc-00-course-intro † | Welcome: what you'll learn in the VS Code Masterclass | AI | uh-eye → A-I | 4 | 0:11 0:15 1:40 2:48 |

### AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production (`aiops-aws`, Coming soon)

10 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 26-llmops/03-llmops-03-why-llmops | What LLMOps is, and why your next AI app needs it | AI | uh-eye → A-I | 8 | 0:00 0:48 2:56 3:17 4:31 4:57 |
| 08-ai-production/19-r1-llmops-day-to-day † | LLMOps day to day: what you manage once an AI app is live | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 1:51 |
| 08-ai-production/20-r6-who-builds-who-runs | Who builds and who runs AI applications | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | ~0:00 ~0:16  |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally, then switch to the cloud by configuration | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally, then switch to the cloud by configuration | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |
| 26-llmops/05-llmops-05-project1b-production-ready | Project 1b: from demo to production-ready, with an evaluation gate | AI | uh-eye → A-I | 1 | 11:24 |
| 16-cloud-labs/04-bedrock-chatbot-live † | Recap: Amazon Bedrock with least privilege | AWS | awz (word) → A-W-S | 2 | 0:19 13:58 |
| 07-building-rag/20-r7-one-architecture-three-implementations | Recap: one RAG architecture, three implementations | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:24 3:48 |
| 07-building-rag/20-r7-one-architecture-three-implementations | Recap: one RAG architecture, three implementations | AWS | awz (word) → A-W-S | 2 | 0:22 2:26 |
| 02-ai-foundations/12-tm12-operating-securing | Recap: operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 26-llmops/07-llmops-07-evaluation-promptfoo | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | YAML | yay-mel → yamel | 1 | 2:43 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | API | uh-P-I → A-P-I | 2 | 1:50 2:51 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 6:58 |
| 26-llmops/13-llmops-13-secure-llm-app | Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs | API | uh-P-I → A-P-I | 1 | 10:42 |
| 43-aiops-shared/04-aio-working-safely | Working safely with AI systems: data, keys, cost and people | API | uh-P-I → A-P-I | 2 | 1:45 4:44 |
| 43-aiops-shared/31-aio-aiops-intro | AIOps: what it is, what it isn't, and where it pays off | AIOps | uh-eye Ops → A-I Ops | 9 | 0:07 0:42 1:17 3:08 3:34 4:02 4:26 4:38 6:15 |
| 44-aiops-aws/11-aia-ml-platform-tour | SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor | API | uh-P-I → A-P-I | 1 | 0:57 |
| 44-aiops-aws/11-aia-ml-platform-tour | SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor | IAM | I-uh-M → I-A-M | 1 | 1:26 |

### AI-Powered LLMOps, AgentOps and AIOps on Azure: Run AI Systems in Production (`aiops-azure`, Coming soon)

8 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 26-llmops/03-llmops-03-why-llmops | What LLMOps is, and why your next AI app needs it | AI | uh-eye → A-I | 8 | 0:00 0:48 2:56 3:17 4:31 4:57 |
| 08-ai-production/19-r1-llmops-day-to-day † | LLMOps day to day: what you manage once an AI app is live | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 2 | 1:51 |
| 08-ai-production/20-r6-who-builds-who-runs | Who builds and who runs AI applications | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | ~0:00 ~0:16  |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally, then switch to the cloud by configuration | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally, then switch to the cloud by configuration | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |
| 26-llmops/05-llmops-05-project1b-production-ready | Project 1b: from demo to production-ready, with an evaluation gate | AI | uh-eye → A-I | 1 | 11:24 |
| 07-building-rag/20-r7-one-architecture-three-implementations | Recap: one RAG architecture, three implementations | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 1:24 3:48 |
| 07-building-rag/20-r7-one-architecture-three-implementations | Recap: one RAG architecture, three implementations | AWS | awz (word) → A-W-S | 2 | 0:22 2:26 |
| 02-ai-foundations/12-tm12-operating-securing | Recap: operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 26-llmops/07-llmops-07-evaluation-promptfoo | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | YAML | yay-mel → yamel | 1 | 2:43 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | API | uh-P-I → A-P-I | 2 | 1:50 2:51 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: traces, tokens, latency and cost | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 6:58 |
| 26-llmops/13-llmops-13-secure-llm-app | Secure an LLM application: secrets, least privilege, prompt injection, PII and audit logs | API | uh-P-I → A-P-I | 1 | 10:42 |
| 43-aiops-shared/04-aio-working-safely | Working safely with AI systems: data, keys, cost and people | API | uh-P-I → A-P-I | 2 | 1:45 4:44 |
| 43-aiops-shared/31-aio-aiops-intro | AIOps: what it is, what it isn't, and where it pays off | AIOps | uh-eye Ops → A-I Ops | 9 | 0:07 0:42 1:17 3:08 3:34 4:02 4:26 4:38 6:15 |

### AI-Powered DevOps Automation with Bash and Python (`bash-python-automation-masterclass`, Coming soon)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |

### AI-Powered CI/CD and GitOps: From Beginner to Advanced (`cicd-gitops-masterclass`, Coming soon)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 18-automation-n8n/22-n22-n8n-ai-cicd-live | AI in CI/CD: explain a failed pipeline and suggest the fix | OpenAI | Open uh-eye → Open A-I | 3 | 5:41 7:17 13:27 |
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live | Review pull requests with AI, a human still decides | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |

### AI-Powered Cloud Engineering on AWS: From Beginner to Production (`cloud-engineering-aws`, Coming soon)

6 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 27-terraform-shared/03-tf-iac-tools-compared | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi | AWS | awz (word) → A-W-S | 1 | 6:46 |
| 17-cloud-ai/04-amazon-bedrock-explained | Amazon Bedrock explained | IAM | I-uh-M → I-A-M | 9 | 0:30 1:04 1:29 2:32 3:55 6:04 6:51 7:08 7:19 |
| 16-cloud-labs/04-bedrock-chatbot-live † | Build an AI chatbot on Amazon Bedrock, the DevOps way | AWS | awz (word) → A-W-S | 2 | 0:19 13:58 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 2:02 2:43 9:11 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | AWS | awz (word) → A-W-S | 2 | 0:19 6:53 |
| 41-devsecops-aws/12-dsa-sm-vs-ps | Secrets Manager vs Parameter Store | AWS | awz (word) → A-W-S | 1 | 0:53 |

### AI-Powered Cloud Engineering on Azure: From Beginner to Production (`cloud-engineering-azure`, Coming soon)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 27-terraform-shared/03-tf-iac-tools-compared | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi | AWS | awz (word) → A-W-S | 1 | 6:46 |
| 16-cloud-labs/07-azure-rag-live | Build a RAG system on Azure with Terraform | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 1:42 2:12 5:33 |

### AI-Powered DevSecOps on AWS: From Beginner to Advanced (`devsecops-aws`, Coming soon)

31 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live | AI pull request review with n8n | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 16-cloud-labs/04-bedrock-chatbot-live † | Recap: Amazon Bedrock with least privilege | AWS | awz (word) → A-W-S | 2 | 0:19 13:58 |
| 02-ai-foundations/12-tm12-operating-securing | Recap: operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 40-devsecops-shared/01-dso-meet-shopstack | Meet ShopStack: the insecure app you will secure | API | uh-P-I → A-P-I | 14 | 1:08 2:14 4:24 6:03 6:48 8:01 8:18 10:00 10:22 10:52 … |
| 40-devsecops-shared/01-dso-meet-shopstack | Meet ShopStack: the insecure app you will secure | AI | uh-eye → A-I | 2 | 3:38 4:42 |
| 40-devsecops-shared/03-dso-scoreboard | The security debt scoreboard: every scanner, one number | API | uh-P-I → A-P-I | 2 | 3:58 6:25 |
| 40-devsecops-shared/31-dso-sast-explained | SAST explained, and SonarQube editions compared | AI | uh-eye → A-I | 1 | 2:08 |
| 40-devsecops-shared/05-dso-devops-vs-devsecops | DevOps and DevSecOps: what changes and why | AI | uh-eye → A-I | 2 | 3:34 |
| 40-devsecops-shared/07-dso-cia-defense-zero-trust | CIA, defence in depth and Zero Trust in a real system | CIA | C-I-uh → C-I-A | 2 | 0:00 3:18 |
| 40-devsecops-shared/10-dso-threat-modeling-intro | Threat modeling: thinking like an attacker, defensively | API | uh-P-I → A-P-I | 1 | 1:51 |
| 40-devsecops-shared/13-dso-threats-to-backlog | From threats to backlog: security requirements and abuse cases | AI | uh-eye → A-I | 2 | 2:39 |
| 40-devsecops-shared/14-dso-cve-cwe-cvss-epss | CVE, CWE, CVSS, EPSS and KEV: prioritising what matters | AI | uh-eye → A-I | 4 | 3:27 4:16 7:56 |
| 40-devsecops-shared/15-dso-scanner-map | SAST, DAST, SCA, IaC and secret scanning: which finds what | IaC | I-uh-C → I-A-C | 3 | 0:00 2:09 4:49 |
| 40-devsecops-shared/15-dso-scanner-map | SAST, DAST, SCA, IaC and secret scanning: which finds what | SCA | S-C-uh → S-C-A | 3 | 2:09 2:54 4:44 |
| 40-devsecops-shared/19-dso-owasp-top10-tour | The OWASP Top 10, found in ShopStack | API | uh-P-I → A-P-I | 3 | 0:42 2:14 2:59 |
| 40-devsecops-shared/04-dso-working-safely | Working safely: authorized labs, synthetic data and AI with sanitized input | AI | uh-eye → A-I | 12 | 0:06 1:21 1:46 1:55 2:06 3:15 3:40 3:54 5:48 6:11 … |
| 40-devsecops-shared/51-dso-central-short-lived | Central storage, short-lived credentials and rotation | IAM | I-um ('I'm') → I-A-M | 1 | 4:43 |
| 40-devsecops-shared/64-dso-production-architecture | Production architecture: HA, auto-unseal and Kubernetes auth | AWS | awz (word) → A-W-S | 1 | 2:19 |
| 40-devsecops-shared/64-dso-production-architecture | Production architecture: HA, auto-unseal and Kubernetes auth | IAM | I-um ('I'm') → I-A-M | 1 | 2:33 |
| 40-devsecops-shared/70-dso-public-private-ca | Public vs private CAs and self-signed certificates | CA | C-uh → C-A | 7 | 1:05 1:45 5:38 5:59 6:35 6:42 |
| 40-devsecops-shared/81-dso-audit-upgrades | Audit logging, node and control-plane security, upgrades | AKS | uh-K-S → A-K-S | 2 | 1:03 2:59 |
| 40-devsecops-shared/09-dso-ai-teammate | AI as a security teammate: what it can and can't do | AI | uh-eye → A-I | 28 | 0:00 0:08 0:33 0:40 1:03 1:15 1:32 1:42 2:48 3:21 … |
| 40-devsecops-shared/66-dso-pki-architecture | PKI: root and intermediate CAs, chains, CSRs and SANs | CA | C-uh → C-A | 4 | 1:01 2:49 3:51 5:35 |
| 40-devsecops-shared/85-dso-dns-ingress | DNS and ingress security | CAA | C-uh-uh → C-A-A | 3 | 4:17 6:31 7:25 |
| 40-devsecops-shared/101-dso-posture-vs-benchmarks | Posture, benchmarks and vulnerability scanning compared | AKS | uh-K-S → A-K-S | 1 | 1:58 |
| 40-devsecops-shared/11-dso-data-flow-diagram | Draw ShopStack's data flows and trust boundaries | API | uh-P-I → A-P-I | 10 | 1:09 1:51 2:09 2:17 3:12 7:15 10:07 10:43 11:09 |
| 41-devsecops-aws/02-dsa-shared-responsibility | Shared responsibility on AWS | IAM | I-uh-M → I-A-M | 4 | 2:04 4:13 4:54 5:10 |
| 41-devsecops-aws/02-dsa-shared-responsibility | Shared responsibility on AWS | AWS | awz (word) → A-W-S | 2 | 5:25 6:04 |
| 41-devsecops-aws/12-dsa-sm-vs-ps | Secrets Manager vs Parameter Store | AWS | awz (word) → A-W-S | 1 | 0:53 |
| 40-devsecops-shared/143-dso-ai-tools-data | Choosing AI tools for security work: cloud or local, and your data | API | uh-P-I → A-P-I | 4 | 1:44 1:54 2:13 4:47 |
| 40-devsecops-shared/143-dso-ai-tools-data | Choosing AI tools for security work: cloud or local, and your data | OpenAI | Open uh-eye → Open A-I | 1 | 2:13 |
| 41-devsecops-aws/34-dsa-what-to-enable | What to enable, when, and what it costs | API | uh-P-I → A-P-I | 1 | 4:53 |
| 40-devsecops-shared/02-dso-lab-setup | Set up your lab: Docker, VS Code, kind and your AI assistant | AI | uh-eye → A-I | 10 | 0:09 0:35 1:04 2:12 11:11 11:16 12:23 12:48 17:55 18:54 |
| 40-devsecops-shared/12-dso-stride-with-ai | STRIDE on ShopStack, with AI drafting and humans deciding | AI | uh-eye → A-I | 19 | 0:11 0:41 1:59 2:08 2:34 4:03 4:38 5:01 5:46 7:55 … |
| 40-devsecops-shared/12-dso-stride-with-ai | STRIDE on ShopStack, with AI drafting and humans deciding | API | uh-P-I → A-P-I | 3 | 1:36 5:20 6:45 |
| 40-devsecops-shared/20-dso-injection | Injection and input validation: fix it with a test | API | uh-P-I → A-P-I | 8 | 0:45 2:53 5:03 5:29 6:26 7:15 |
| 40-devsecops-shared/21-dso-access-control | Broken access control and IDOR | API | uh-P-I → A-P-I | 11 | 0:54 1:01 1:22 2:23 4:24 5:12 5:32 5:49 6:33 |
| 40-devsecops-shared/24-dso-ai-secure-code-review | AI-assisted secure code review, proved by tests | AI | uh-eye → A-I | 19 | 0:07 0:33 0:45 1:09 2:18 2:53 3:46 5:16 5:34 6:14 … |
| 40-devsecops-shared/24-dso-ai-secure-code-review | AI-assisted secure code review, proved by tests | API | uh-P-I → A-P-I | 5 | 4:18 4:40 6:03 8:19 |

### AI-Powered DevSecOps on Azure: From Beginner to Advanced (`devsecops-azure`, Coming soon)

30 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 18-automation-n8n/23-n23-n8n-ai-pr-review-live | AI pull request review with n8n | OpenAI | Open uh-eye → Open A-I | 3 | 5:20 6:50 12:34 |
| 02-ai-foundations/12-tm12-operating-securing | Recap: operating and securing AI in production | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 4:02 |
| 40-devsecops-shared/01-dso-meet-shopstack | Meet ShopStack: the insecure app you will secure | API | uh-P-I → A-P-I | 14 | 1:08 2:14 4:24 6:03 6:48 8:01 8:18 10:00 10:22 10:52 … |
| 40-devsecops-shared/01-dso-meet-shopstack | Meet ShopStack: the insecure app you will secure | AI | uh-eye → A-I | 2 | 3:38 4:42 |
| 40-devsecops-shared/03-dso-scoreboard | The security debt scoreboard: every scanner, one number | API | uh-P-I → A-P-I | 2 | 3:58 6:25 |
| 40-devsecops-shared/31-dso-sast-explained | SAST explained, and SonarQube editions compared | AI | uh-eye → A-I | 1 | 2:08 |
| 40-devsecops-shared/05-dso-devops-vs-devsecops | DevOps and DevSecOps: what changes and why | AI | uh-eye → A-I | 2 | 3:34 |
| 40-devsecops-shared/07-dso-cia-defense-zero-trust | CIA, defence in depth and Zero Trust in a real system | CIA | C-I-uh → C-I-A | 2 | 0:00 3:18 |
| 40-devsecops-shared/10-dso-threat-modeling-intro | Threat modeling: thinking like an attacker, defensively | API | uh-P-I → A-P-I | 1 | 1:51 |
| 40-devsecops-shared/13-dso-threats-to-backlog | From threats to backlog: security requirements and abuse cases | AI | uh-eye → A-I | 2 | 2:39 |
| 40-devsecops-shared/14-dso-cve-cwe-cvss-epss | CVE, CWE, CVSS, EPSS and KEV: prioritising what matters | AI | uh-eye → A-I | 4 | 3:27 4:16 7:56 |
| 40-devsecops-shared/15-dso-scanner-map | SAST, DAST, SCA, IaC and secret scanning: which finds what | IaC | I-uh-C → I-A-C | 3 | 0:00 2:09 4:49 |
| 40-devsecops-shared/15-dso-scanner-map | SAST, DAST, SCA, IaC and secret scanning: which finds what | SCA | S-C-uh → S-C-A | 3 | 2:09 2:54 4:44 |
| 40-devsecops-shared/19-dso-owasp-top10-tour | The OWASP Top 10, found in ShopStack | API | uh-P-I → A-P-I | 3 | 0:42 2:14 2:59 |
| 40-devsecops-shared/04-dso-working-safely | Working safely: authorized labs, synthetic data and AI with sanitized input | AI | uh-eye → A-I | 12 | 0:06 1:21 1:46 1:55 2:06 3:15 3:40 3:54 5:48 6:11 … |
| 40-devsecops-shared/51-dso-central-short-lived | Central storage, short-lived credentials and rotation | IAM | I-um ('I'm') → I-A-M | 1 | 4:43 |
| 40-devsecops-shared/64-dso-production-architecture | Production architecture: HA, auto-unseal and Kubernetes auth | AWS | awz (word) → A-W-S | 1 | 2:19 |
| 40-devsecops-shared/64-dso-production-architecture | Production architecture: HA, auto-unseal and Kubernetes auth | IAM | I-um ('I'm') → I-A-M | 1 | 2:33 |
| 40-devsecops-shared/70-dso-public-private-ca | Public vs private CAs and self-signed certificates | CA | C-uh → C-A | 7 | 1:05 1:45 5:38 5:59 6:35 6:42 |
| 40-devsecops-shared/81-dso-audit-upgrades | Audit logging, node and control-plane security, upgrades | AKS | uh-K-S → A-K-S | 2 | 1:03 2:59 |
| 40-devsecops-shared/09-dso-ai-teammate | AI as a security teammate: what it can and can't do | AI | uh-eye → A-I | 28 | 0:00 0:08 0:33 0:40 1:03 1:15 1:32 1:42 2:48 3:21 … |
| 40-devsecops-shared/66-dso-pki-architecture | PKI: root and intermediate CAs, chains, CSRs and SANs | CA | C-uh → C-A | 4 | 1:01 2:49 3:51 5:35 |
| 40-devsecops-shared/85-dso-dns-ingress | DNS and ingress security | CAA | C-uh-uh → C-A-A | 3 | 4:17 6:31 7:25 |
| 40-devsecops-shared/101-dso-posture-vs-benchmarks | Posture, benchmarks and vulnerability scanning compared | AKS | uh-K-S → A-K-S | 1 | 1:58 |
| 40-devsecops-shared/11-dso-data-flow-diagram | Draw ShopStack's data flows and trust boundaries | API | uh-P-I → A-P-I | 10 | 1:09 1:51 2:09 2:17 3:12 7:15 10:07 10:43 11:09 |
| 42-devsecops-azure/02-dsz-shared-responsibility | Shared responsibility on Azure | AKS | uh-K-S → A-K-S | 2 | 3:03 6:06 |
| 40-devsecops-shared/143-dso-ai-tools-data | Choosing AI tools for security work: cloud or local, and your data | API | uh-P-I → A-P-I | 4 | 1:44 1:54 2:13 4:47 |
| 40-devsecops-shared/143-dso-ai-tools-data | Choosing AI tools for security work: cloud or local, and your data | OpenAI | Open uh-eye → Open A-I | 1 | 2:13 |
| 42-devsecops-azure/34-dsz-what-to-enable | What to enable, when, and what it costs | AKS | uh-K-S → A-K-S | 1 | 2:35 |
| 42-devsecops-azure/44-dsz-ransomware-checklist | Ransomware resilience checklist | AKS | uh-K-S → A-K-S | 2 | 1:29 4:07 |
| 40-devsecops-shared/02-dso-lab-setup | Set up your lab: Docker, VS Code, kind and your AI assistant | AI | uh-eye → A-I | 10 | 0:09 0:35 1:04 2:12 11:11 11:16 12:23 12:48 17:55 18:54 |
| 40-devsecops-shared/12-dso-stride-with-ai | STRIDE on ShopStack, with AI drafting and humans deciding | AI | uh-eye → A-I | 19 | 0:11 0:41 1:59 2:08 2:34 4:03 4:38 5:01 5:46 7:55 … |
| 40-devsecops-shared/12-dso-stride-with-ai | STRIDE on ShopStack, with AI drafting and humans deciding | API | uh-P-I → A-P-I | 3 | 1:36 5:20 6:45 |
| 40-devsecops-shared/20-dso-injection | Injection and input validation: fix it with a test | API | uh-P-I → A-P-I | 8 | 0:45 2:53 5:03 5:29 6:26 7:15 |
| 40-devsecops-shared/21-dso-access-control | Broken access control and IDOR | API | uh-P-I → A-P-I | 11 | 0:54 1:01 1:22 2:23 4:24 5:12 5:32 5:49 6:33 |
| 40-devsecops-shared/24-dso-ai-secure-code-review | AI-assisted secure code review, proved by tests | AI | uh-eye → A-I | 19 | 0:07 0:33 0:45 1:09 2:18 2:53 3:46 5:16 5:34 6:14 … |
| 40-devsecops-shared/24-dso-ai-secure-code-review | AI-assisted secure code review, proved by tests | API | uh-P-I → A-P-I | 5 | 4:18 4:40 6:03 8:19 |

### AI-Powered Docker and Container Engineering: From Beginner to Production (`docker-masterclass`, Coming soon)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Project 1: run an LLM chatbot locally with Ollama, then switch to the cloud by configuration | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |
| 16-cloud-labs/06-rag-stack-live | Run a production-style RAG chatbot with Docker Compose | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 0:58 8:09 |

### AI Automation Explained: Workflows vs AI Agents (`free-ai-automation`, Coming soon)

0 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 02-ai-foundations/10-tm10-agent-words | AI agents: tools, the agent loop, memory and guardrails | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 0:55 |

### AI-Powered Kubernetes Masterclass: From Beginner to Advanced (`kubernetes-masterclass`, Coming soon)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 26-llmops/04-llmops-04-project1-ollama-app | Recap: a local LLM chatbot with Ollama, switched to the cloud by config | AI | uh-eye → A-I | 1 | 0:00 |
| 26-llmops/04-llmops-04-project1-ollama-app | Recap: a local LLM chatbot with Ollama, switched to the cloud by config | API | uh-P-I → A-P-I | 2 | 1:20 1:35 |

### AI-Powered Monitoring, Observability and SRE (`observability-sre-masterclass`, Coming soon)

2 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | CLI | cly (word) → C-L-I | 3 | 1:42 3:20 13:53 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | AWS | awz (word) → A-W-S | 4 | 1:55 3:20 13:53 23:19 |
| 16-cloud-labs/01-cloud-cli-setup-live | Set up the AWS and Azure CLI for the labs | IAM | ee-um (word) → I-A-M | 1 | 4:25 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | API | uh-P-I → A-P-I | 2 | 1:50 2:51 |
| 26-llmops/10-llmops-10-observability-langfuse-otel | LLM observability with Langfuse and OpenTelemetry: trace every answer | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 1 | 6:58 |
| 16-cloud-labs/06-rag-stack-live | Example: full observability for a production-style RAG chatbot | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 3 | 0:00 0:58 8:09 |

### Prepare for the Microsoft Azure AI Apps and Agents Developer Associate (AI-103) Exam (`prep-ai-103`, Coming soon)

0 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/07-azure-rag-live | Build a RAG system on Azure with Terraform | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 1:42 2:12 5:33 |

### Prepare for the AWS Certified Generative AI Developer – Professional (AIP-C01) Exam (`prep-aip-c01`, Coming soon)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:00 2:02 2:43 9:11 |
| 16-cloud-labs/08-aws-rag-live | Build a RAG system on AWS with Bedrock Knowledge Bases | AWS | awz (word) → A-W-S | 2 | 0:19 6:53 |
| 02-ai-foundations/08-tm8-rag-search-answer | RAG search: keyword, vector, hybrid and reranking | RAG (style) | R-A-G spelled (dictionary: the word 'rag') → rag | 4 | 0:29 2:43 3:51 4:38 |
| 26-llmops/07-llmops-07-evaluation-promptfoo | LLM evaluation explained: golden sets, LLM-as-judge and hallucination tests | YAML | yay-mel → yamel | 1 | 2:43 |

### AI-Powered Terraform on AWS: From Beginner to Advanced (`terraform-aws`, Coming soon)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 27-terraform-shared/03-tf-iac-tools-compared | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi | AWS | awz (word) → A-W-S | 1 | 6:46 |

### AI-Powered Terraform on Azure: From Beginner to Advanced (`terraform-azure`, Coming soon)

1 video(s) affected.

| Video folder | Lesson | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| 27-terraform-shared/03-tf-iac-tools-compared | IaC tools compared: Terraform, OpenTofu, CloudFormation, Bicep and Pulumi | AWS | awz (word) → A-W-S | 1 | 6:46 |

### Course trailers (promo videos on the course pages; matched by sha256 in media.production.json)

| Course | Video | Term | Voiced as → correct | Occ. | Timestamps |
|---|---|---|---|---|---|
| aie-1-first-conversation | trailer-aie-1 | AI | uh-eye → A-I | 21 | 0:03 0:12 0:20 0:26 0:39 0:44 0:50 1:05 1:09 1:15 … |
| aie-2-safety | trailer-use-ai-safely | AI | uh-eye → A-I | 12 | 0:00 0:15 0:24 0:31 0:52 1:13 1:20 1:44 2:10 2:25 … |

## Updated totals including the two trailers
122 videos, 839 lines, 1,037 "wrong" occurrences (AI 830). Videos in LIVE courses: 80.

## Method and reliability
- Uploaded set: keys of `quizzes`/`quizFiles`/`resources` in `courses/*/state.production.json`, plus `files` videos matched to the video repo by sha256 (manifest) or by the slug of the plan lesson title. Assessments and mock exams were skipped. That gave 694 course-folder rows, 323 unique built videos, and all 323 were checked.
- Check: `media.pron_line` (the same function the rule-64 gate calls) on the built `script.json` lines with the build's `say` map, phonemes only. The `.sig` hash of every flagged line was recomputed from text, voice, speed and say map, and all 895 matched, so the wav was synthesized from exactly that spoken form.
- Live = local: for 129 of the 133 flagged videos (and both trailers), the local mp4's sha256 is in `media.production.json`. Four were rebuilt locally after upload (†: r1-llmops-day-to-day, intro-ai-for-devops, bedrock-chatbot-live, vsc-00-course-intro), so their live audio is an older build that was not checked directly.
- Whisper spot check on 5 flagged lines plus 1 control (small.en): "used A I" → "used a eye"; "for A I assistants" → "for eye assistance"; "An A P I key" → "and a PI key"; "the AWS CLI" → "the OzKly"; "I A M" → "IAM" (Whisper normalises it, while phonemes show I-uh-M); the control line voiced with the dictionary was heard as "AI". The phoneme method agrees with what is heard.
- Dropped as strict-regex false positives: RBAC "R back", LLMOps/MLOps spaced letters, CI/CD "C I C D", JSON. RAG spelled R-A-G is listed only as "style". YAML "yay-mel" is listed as "minor".
- Timestamps are the caption cue starts (cue k = line k). Two videos have fewer cues than lines (r10-kagent-explained, r6-who-builds-who-runs), so their times are approximate (~).

## Cause and timeline
- The wrong forms came from per-source `voice.say` overrides such as `AI: "A I"`, `API: "A P I"`, `IAM: "I A M"` and `AWS: "A W S"` (Terraform, commit 6c0507ee, 2026-11-30). Kokoro reads a lone capital A as the article "uh". Bare `AWS`/`CLI`/`CI`/`IAM` with no override are read as words (awz, cly, sigh, ee-um).
- The speech QA hid this: `media.py` SAME equivalences treat "a i" as "ai", "a w s" as "aws", "eye" as "i" and "ws" as "w s" (commit fa2ef52a, 2026-11-17). Build-time Whisper mismatches such as "aws → a ws" were logged in status.json but did not block.
- Rule 64 and the dictionary landed 2026-12-07 12:10–12:33 (b038925b, 55c5ec98, 1b61bb8b "Eh-" forms). `newSince` is 2026-12-07T12:15-06:00. Affected videos were voiced 2026-11-23 → 2026-12-07 21:31. dso-ai-secure-code-review was re-voiced on 12-07 21:31 with the old say map (an older source, so the gate only WARNs) and uploaded 12-08 05:55.

## Fix options (no fix applied; this needs the owner's decision)
- Governance: ai-videos rule 64 says "Scope: new videos only — never modify or regenerate existing videos for this rule". Rule 57 says no correction without the owner's review. A fix needs the owner to lift that scope explicitly. On the marketplace side, rule 48 lets a corrected video replace a published one in the same lesson id, keeping progress.
- Engine path (exists, no re-recording): remove the bad say overrides, or opt the source in with `pronounce: "shared"`, then `node studio.mjs build ai-devops <id> --from script --to voice` and then `--from assemble` (plus deck and qa).
  - Caveat: each line's sig includes the whole say map, so any say-map change re-voices every line of that video, not just the flagged ones.
  - Assemble re-encodes every scene and the final mix (libx264), then a full-video Whisper QA runs.
  - The raw clips and `clips/timing.json` still exist for all 120 affected videos, so nothing has to be re-recorded.
  - Rough cost: about 1–2× the video's length in CPU time. That is about 15–30 CPU-hours for all of them (930 min of video), one at a time at nice.
- Lighter path (not in the engine; a small tool would have to be written): re-synthesize only the flagged lines with Kokoro, rebuild only the audio mix (the same adelay/amix/loudnorm from `assemble`), and mux it with the existing video stream using `-c:v copy`. Then rewrite the SRT end times. This takes minutes per video and leaves the picture untouched. There is no "revoice"/"remux" command today.
- Timing risk: line starts are fixed in `clips/timing.json`, so a longer re-voiced line overlaps the next one. The current gap after each flagged line is at least 0.5 s.
  - Estimated length change (phoneme-length proxy): "A I" → "Eh-I" is about ±0.1 s (644 of 807 lines ≈ 0); bare "AWS" → "Eh-W-S" is about +0.6 s.
  - 26 lines in 15 videos are estimated to exceed their gap: aws-rag-live, azure-ai-services-map, bedrock-chatbot-live, cloud-cli-setup-live, dsa-shared-responsibility, dsa-sm-vs-ps, dso-production-architecture, n11-n8n-aws-automation-live, n18-n8n-cloud-vm-live, paif-cert-and-audience, paif-data-lineage-privacy, paif-datasets-bias, paif-ml-pipeline-mlops, paif-securing-ai-on-aws, r7-one-architecture-three-implementations.
  - Those lines need `scene.post.at` re-timing (recorded scenes) or a re-record of slide scenes only. Never re-record the live terminal/cloud demos.
  - `@word` animation cues are timed on the written text, so they are unaffected.
- Captions: the text is unchanged (the written word); only the end times move. Regenerate the SRT and re-upload it with the video. The publisher replaces by sha in the same lesson. A shared video must be re-synced in every course that uses it.
