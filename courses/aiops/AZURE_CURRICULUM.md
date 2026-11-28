# AI-Powered LLMOps, AgentOps and AIOps on Azure: provider-specific curriculum

29 lessons, 5 h 02 min. Full course = shared + these, in the order of AIOPS_MASTERCLASS_PLAN.md › Teaching order.

## Z00 · Course introduction and your training account (2 lessons, 19 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z00.1 | Course introduction: AI-Powered LLMOps, AgentOps and AIOps on Azure | `45-aiops-azure/00-intro-aiops-azure` | 10 | intro | See the whole curriculum, AssistOps and the capstone | Premium intro (§4a) with real footage of every module | Azure | none (intro) | yes | — | AI explains the cost guardrails you apply | — | previous module | planned |
| Z00.2 | Your Azure training account, safely: budgets, MFA and cleanup | `42-devsecops-azure/01-dsz-training-account` | 9 | lab | Set budgets, MFA and cleanup before any cloud lab | Budget alert and tagging policy | Azure | 5–8 | yes | yes | AI explains the cost guardrails you apply | shared with DevSecOps Z00.2 | Z00.1 | planned (DevSecOps, shared) |

## Z01 · LLMOps on Microsoft Foundry (6 lessons, 76 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z01.1 | Recap: Microsoft Foundry with least privilege | `16-cloud-labs/03-azure-foundry-model-live` | 16 | reuse | Recall or watch the existing lesson in this course's context | Existing lesson, unchanged | Microsoft Foundry, Azure Monitor | existing quiz.json | existing | — | Microsoft Foundry evaluations score; humans review samples | existing (Foundry deployment with scoped access) | previous module | exists (reuse) |
| Z01.2 | Microsoft Foundry model access, quotas and deployment types | `45-aiops-azure/01-aiz-model-access-quotas` | 9 | lab | Choose models and capacity correctly | Quota check, throttling handled | Microsoft Foundry, Azure Monitor | 5–8 | yes | yes | Microsoft Foundry evaluations score; humans review samples | — | Z01.1 | planned |
| Z01.3 | Prompt management and evaluations in Microsoft Foundry | `45-aiops-azure/02-aiz-prompt-management` | 11 | lab | Version prompts and run managed evaluations | Two prompt versions evaluated in the console and by API | Microsoft Foundry, Azure Monitor | 8–12 | yes | yes | Microsoft Foundry evaluations score; humans review samples | — | Z01.2 | planned |
| Z01.4 | Monitor Foundry apps with Azure Monitor and Application Insights | `26-llmops/12-llmops-12-foundry-azure-monitor` | 12 | lab | Monitor the cloud model | Dashboard and alarm on tokens and latency | Microsoft Foundry, Azure Monitor | 8–12 | yes | yes | Microsoft Foundry evaluations score; humans review samples | CR-067 (LLMOps strand, shared with AI for DevOps) | Z01.3 | planned (LLMOps strand) |
| Z01.5 | Azure AI Content Safety and Prompt Shields in front of AssistOps | `45-aiops-azure/03-aiz-managed-guardrails` | 10 | lab | Add the cloud's managed guardrails | Unsafe input blocked, logged, tested | Microsoft Foundry, Azure Monitor | 8–12 | yes | yes | Microsoft Foundry evaluations score; humans review samples | — | Z01.4 | planned |
| Z01.6 | Project: LLMOps with Microsoft Foundry, end to end | `26-llmops/17-llmops-17-project3-foundry` | 18 | lab | Run AssistOps on the cloud model end to end | Evals, tracing, guardrails, cost on the cloud | Microsoft Foundry, Azure Monitor | 8–12 | yes | yes | Microsoft Foundry evaluations score; humans review samples | CR-072 (LLMOps strand, shared with AI for DevOps) | Z01.5 | planned (LLMOps strand) |

## Z02 · Agents on Azure (4 lessons, 41 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z02.1 | Host the ops agent on Foundry Agent Service | `45-aiops-azure/04-aiz-agent-runtime` | 12 | lab | Run the agent on a managed agent platform | Agent deployed, invoked, versioned | Foundry Agent Service, Azure Functions | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | previous module | planned |
| Z02.2 | Agent identity on Azure: managed identities and Entra ID | `45-aiops-azure/05-aiz-agent-identity-cloud` | 10 | lab | Give the agent least-privilege cloud access | Agent can read logs, not change resources without approval | Foundry Agent Service, Azure Functions | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | Z02.1 | planned |
| Z02.3 | Tools as Functions with approval steps | `45-aiops-azure/06-aiz-agent-tools-cloud` | 10 | lab | Expose tools safely | Restart tool requires approval in chat | Foundry Agent Service, Azure Functions | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | Z02.2 | planned |
| Z02.4 | Agent tracing and memory on Azure | `45-aiops-azure/07-aiz-agent-observability-cloud` | 9 | lab | Observe the managed agent | Traces in Foundry tracing / Application Insights | Foundry Agent Service, Azure Functions | 5–8 | yes | yes | The agent acts only through scoped identities and approvals | — | Z02.3 | planned |

## Z03 · AIOps on Azure (3 lessons, 29 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z03.1 | Azure Monitor dynamic thresholds and smart detection | `45-aiops-azure/08-aiz-cloud-anomaly` | 10 | lab | Use the cloud's built-in anomaly detection | Anomaly band alarm on latency | Azure Monitor, n8n 2.49.8 | 8–12 | yes | yes | AI groups and explains alerts; on-call approves actions | — | previous module | planned |
| Z03.2 | AI-assisted investigation in Azure Monitor (verify availability) | `45-aiops-azure/09-aiz-cloud-investigation` | 9 | lab | Use the cloud's AI investigation features critically | Suggested cause checked against traces | Azure Monitor, n8n 2.49.8 | 5–8 | yes | yes | AI groups and explains alerts; on-call approves actions | — | Z03.1 | planned |
| Z03.3 | Alert processing rules and Logic Apps/n8n runbooks with approval | `45-aiops-azure/10-aiz-cloud-runbooks` | 10 | lab | Automate a fix with approval | Approved restart, verified, audited | Azure Monitor, n8n 2.49.8 | 8–12 | yes | yes | AI groups and explains alerts; on-call approves actions | — | Z03.2 | planned |

## Z04 · MLOps essentials on Azure (2 lessons, 19 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z04.1 | Azure Machine Learning for DevOps engineers: pipelines, registry, monitoring | `45-aiops-azure/11-aiz-ml-platform-tour` | 9 | concept | Know the managed MLOps building blocks | Console tour with costs | Azure Machine Learning | 5–8 | yes | — | AI explains the monitoring report; metrics decide | — | previous module | planned |
| Z04.2 | Register and promote a model in Azure ML | `45-aiops-azure/12-aiz-cloud-registry-lab` | 10 | lab | Use the managed registry, then clean up | Model version approved; everything stopped and deleted | Azure Machine Learning | 8–12 | yes | yes | AI explains the monitoring report; metrics decide | — | Z04.1 | planned |

## Z05 · Run AssistOps on AKS (3 lessons, 30 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z05.1 | A small AKS cluster for AI apps with Terraform | `45-aiops-azure/13-aiz-cluster-terraform` | 10 | lab | Build the cluster | Cluster with logging; budget tags | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 8–12 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | previous module | planned |
| Z05.2 | Workload Identity for model access | `45-aiops-azure/14-aiz-workload-identity-ai` | 9 | lab | Call the model without keys | Pod calls the model with a scoped identity | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 5–8 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | Z05.1 | planned |
| Z05.3 | Deploy AssistOps to AKS with Argo CD and the eval gate | `45-aiops-azure/15-aiz-deploy-gitops` | 11 | lab | Ship with GitOps | Sync, canary, promotion | AKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 8–12 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | Z05.2 | planned |

## Z09 · Azure capstone: AssistOps in production (5 lessons, 57 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z09.1 | Capstone: architecture, SLOs and plan | `45-aiops-azure/16-aiz-capstone-plan` | 9 | lab | Plan production operations | Architecture and SLOs reviewed | All course tools | 5–8 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | previous module | planned |
| Z09.2 | Capstone: evaluation, tracing, cost and guardrails | `45-aiops-azure/17-aiz-capstone-llmops` | 14 | lab | Bring the LLMOps loop to production | All gates green | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | Z09.1 | planned |
| Z09.3 | Capstone: the ops agent with limits, approvals and evals | `45-aiops-azure/18-aiz-capstone-agentops` | 12 | lab | Operate the agent safely | Agent passes its scenario suite | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | Z09.2 | planned |
| Z09.4 | Capstone: an incident, from anomaly to approved fix | `45-aiops-azure/19-aiz-capstone-aiops` | 12 | lab | Run the AIOps loop | Detected, correlated, triaged, fixed, post-mortem | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | Z09.3 | planned |
| Z09.5 | Capstone: drive the production-readiness scorecard to green and clean up | `45-aiops-azure/20-aiz-capstone-scorecard` | 10 | lab | Close every gap and destroy everything | Scorecard green; cost at zero | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | Z09.4 | planned |

## Z10 · Final assessment and next steps (4 lessons, 31 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Z10.1 | Final assessment | `45-aiops-azure/21-aiz-final-assessment` | 5 | assess | Prove your knowledge | Final assessment (40–60 questions) | — | 40–60 (final) | yes | — | AI interview practice with your own answers | — | previous module | planned |
| Z10.2 | AI operations challenge: fix a broken AI system | `45-aiops-azure/22-aiz-ops-challenge` | 12 | lab | Find and fix planted problems | Eight planted issues: eval, cost, guardrail, agent limit | — | 8–12 | yes | yes | AI interview practice with your own answers | — | Z10.1 | planned |
| Z10.3 | LLMOps, AgentOps and AIOps interview preparation | `45-aiops-azure/23-aiz-interview-prep` | 8 | concept | Explain your capstone in interviews | Practice questions | — | 5–8 | yes | — | AI interview practice with your own answers | — | Z10.2 | planned |
| Z10.4 | Your AI operations checklist and next courses | `45-aiops-azure/24-aiz-checklist-next` | 6 | concept | Plan your next steps | Printable checklist; related courses | — | 5–8 | yes | — | AI interview practice with your own answers | — | Z10.3 | planned |
