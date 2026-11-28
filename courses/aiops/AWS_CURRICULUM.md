# AI-Powered LLMOps, AgentOps and AIOps on AWS: provider-specific curriculum

29 lessons, 4 h 57 min. Full course = shared + these, in the order of AIOPS_MASTERCLASS_PLAN.md › Teaching order.

## A00 · Course introduction and your training account (2 lessons, 19 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A00.1 | Course introduction: AI-Powered LLMOps, AgentOps and AIOps on AWS | `44-aiops-aws/00-intro-aiops-aws` | 10 | intro | See the whole curriculum, AssistOps and the capstone | Premium intro (§4a) with real footage of every module | AWS | none (intro) | yes | — | AI explains the cost guardrails you apply | — | previous module | planned |
| A00.2 | Your AWS training account, safely: budgets, MFA and cleanup | `41-devsecops-aws/01-dsa-training-account` | 9 | lab | Set budgets, MFA and cleanup before any cloud lab | Budget alert and tagging policy | AWS | 5–8 | yes | yes | AI explains the cost guardrails you apply | shared with DevSecOps A00.2 | A00.1 | planned (DevSecOps, shared) |

## A01 · LLMOps on Amazon Bedrock (6 lessons, 71 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A01.1 | Recap: Amazon Bedrock with least privilege | `16-cloud-labs/04-bedrock-chatbot-live` | 11 | reuse | Recall or watch the existing lesson in this course's context | Existing lesson, unchanged | Amazon Bedrock, CloudWatch | existing quiz.json | existing | — | Amazon Bedrock evaluations score; humans review samples | existing (Bedrock with a least-privilege role) | previous module | exists (reuse) |
| A01.2 | Amazon Bedrock model access, quotas and inference profiles | `44-aiops-aws/01-aia-model-access-quotas` | 9 | lab | Choose models and capacity correctly | Quota check, throttling handled | Amazon Bedrock, CloudWatch | 5–8 | yes | yes | Amazon Bedrock evaluations score; humans review samples | — | A01.1 | planned |
| A01.3 | Prompt management and evaluations in Amazon Bedrock | `44-aiops-aws/02-aia-prompt-management` | 11 | lab | Version prompts and run managed evaluations | Two prompt versions evaluated in the console and by API | Amazon Bedrock, CloudWatch | 8–12 | yes | yes | Amazon Bedrock evaluations score; humans review samples | — | A01.2 | planned |
| A01.4 | Monitor Bedrock apps with CloudWatch: invocations, tokens, latency, alarms and cost | `26-llmops/11-llmops-11-bedrock-cloudwatch` | 12 | lab | Monitor the cloud model | Dashboard and alarm on tokens and latency | Amazon Bedrock, CloudWatch | 8–12 | yes | yes | Amazon Bedrock evaluations score; humans review samples | CR-066 (LLMOps strand, shared with AI for DevOps) | A01.3 | planned (LLMOps strand) |
| A01.5 | Bedrock Guardrails in front of AssistOps | `44-aiops-aws/03-aia-managed-guardrails` | 10 | lab | Add the cloud's managed guardrails | Unsafe input blocked, logged, tested | Amazon Bedrock, CloudWatch | 8–12 | yes | yes | Amazon Bedrock evaluations score; humans review samples | — | A01.4 | planned |
| A01.6 | Project: LLMOps with Amazon Bedrock, end to end | `26-llmops/16-llmops-16-project2-bedrock` | 18 | lab | Run AssistOps on the cloud model end to end | Evals, tracing, guardrails, cost on the cloud | Amazon Bedrock, CloudWatch | 8–12 | yes | yes | Amazon Bedrock evaluations score; humans review samples | CR-071 (LLMOps strand, shared with AI for DevOps) | A01.5 | planned (LLMOps strand) |

## A02 · Agents on AWS (4 lessons, 41 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A02.1 | Host the ops agent on Bedrock AgentCore Runtime | `44-aiops-aws/04-aia-agent-runtime` | 12 | lab | Run the agent on a managed agent platform | Agent deployed, invoked, versioned | Bedrock AgentCore, Lambda | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | previous module | planned |
| A02.2 | Agent identity on AWS: AgentCore Identity and IAM | `44-aiops-aws/05-aia-agent-identity-cloud` | 10 | lab | Give the agent least-privilege cloud access | Agent can read logs, not change resources without approval | Bedrock AgentCore, Lambda | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | A02.1 | planned |
| A02.3 | Tools as Lambda with approval steps | `44-aiops-aws/06-aia-agent-tools-cloud` | 10 | lab | Expose tools safely | Restart tool requires approval in chat | Bedrock AgentCore, Lambda | 8–12 | yes | yes | The agent acts only through scoped identities and approvals | — | A02.2 | planned |
| A02.4 | Agent tracing and memory on AWS | `44-aiops-aws/07-aia-agent-observability-cloud` | 9 | lab | Observe the managed agent | Traces in AgentCore Observability / CloudWatch | Bedrock AgentCore, Lambda | 5–8 | yes | yes | The agent acts only through scoped identities and approvals | — | A02.3 | planned |

## A03 · AIOps on AWS (3 lessons, 29 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A03.1 | CloudWatch anomaly detection and composite alarms | `44-aiops-aws/08-aia-cloud-anomaly` | 10 | lab | Use the cloud's built-in anomaly detection | Anomaly band alarm on latency | CloudWatch, n8n 2.49.8 | 8–12 | yes | yes | AI groups and explains alerts; on-call approves actions | — | previous module | planned |
| A03.2 | AI-assisted investigations in CloudWatch (verify availability) | `44-aiops-aws/09-aia-cloud-investigation` | 9 | lab | Use the cloud's AI investigation features critically | Suggested cause checked against traces | CloudWatch, n8n 2.49.8 | 5–8 | yes | yes | AI groups and explains alerts; on-call approves actions | — | A03.1 | planned |
| A03.3 | EventBridge to runbooks with human approval | `44-aiops-aws/10-aia-cloud-runbooks` | 10 | lab | Automate a fix with approval | Approved restart, verified, audited | CloudWatch, n8n 2.49.8 | 8–12 | yes | yes | AI groups and explains alerts; on-call approves actions | — | A03.2 | planned |

## A04 · MLOps essentials on AWS (2 lessons, 19 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A04.1 | SageMaker AI for DevOps engineers: pipelines, registry, Model Monitor | `44-aiops-aws/11-aia-ml-platform-tour` | 9 | concept | Know the managed MLOps building blocks | Console tour with costs | SageMaker AI | 5–8 | yes | — | AI explains the monitoring report; metrics decide | — | previous module | planned |
| A04.2 | Register and approve a model in SageMaker Model Registry | `44-aiops-aws/12-aia-cloud-registry-lab` | 10 | lab | Use the managed registry, then clean up | Model version approved; everything stopped and deleted | SageMaker AI | 8–12 | yes | yes | AI explains the monitoring report; metrics decide | — | A04.1 | planned |

## A05 · Run AssistOps on EKS (3 lessons, 30 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A05.1 | A small EKS cluster for AI apps with Terraform | `44-aiops-aws/13-aia-cluster-terraform` | 10 | lab | Build the cluster | Cluster with logging; budget tags | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 8–12 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | previous module | planned |
| A05.2 | EKS Pod Identity for model access | `44-aiops-aws/14-aia-workload-identity-ai` | 9 | lab | Call the model without keys | Pod calls the model with a scoped identity | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 5–8 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | A05.1 | planned |
| A05.3 | Deploy AssistOps to EKS with Argo CD and the eval gate | `44-aiops-aws/15-aia-deploy-gitops` | 11 | lab | Ship with GitOps | Sync, canary, promotion | EKS, Helm, Argo CD 3.6.3, Terraform 1.17.2 | 8–12 | yes | yes | AI reviews the deployment; evals and SLOs gate production | — | A05.2 | planned |

## A09 · AWS capstone: AssistOps in production (5 lessons, 57 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A09.1 | Capstone: architecture, SLOs and plan | `44-aiops-aws/16-aia-capstone-plan` | 9 | lab | Plan production operations | Architecture and SLOs reviewed | All course tools | 5–8 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | previous module | planned |
| A09.2 | Capstone: evaluation, tracing, cost and guardrails | `44-aiops-aws/17-aia-capstone-llmops` | 14 | lab | Bring the LLMOps loop to production | All gates green | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | A09.1 | planned |
| A09.3 | Capstone: the ops agent with limits, approvals and evals | `44-aiops-aws/18-aia-capstone-agentops` | 12 | lab | Operate the agent safely | Agent passes its scenario suite | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | A09.2 | planned |
| A09.4 | Capstone: an incident, from anomaly to approved fix | `44-aiops-aws/19-aia-capstone-aiops` | 12 | lab | Run the AIOps loop | Detected, correlated, triaged, fixed, post-mortem | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | A09.3 | planned |
| A09.5 | Capstone: drive the production-readiness scorecard to green and clean up | `44-aiops-aws/20-aia-capstone-scorecard` | 10 | lab | Close every gap and destroy everything | Scorecard green; cost at zero | All course tools | 8–12 | yes | yes | AI writes the operations report; the scorecard is the evidence | — | A09.4 | planned |

## A10 · Final assessment and next steps (4 lessons, 31 min)

| ID | Lesson | Folder | Min | Type | Objective | Demonstration | Tools (checked 2026-11-28) | Quiz (§8a) | PDF | ZIP | AI integration | Source | Depends on | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A10.1 | Final assessment | `44-aiops-aws/21-aia-final-assessment` | 5 | assess | Prove your knowledge | Final assessment (40–60 questions) | — | 40–60 (final) | yes | — | AI interview practice with your own answers | — | previous module | planned |
| A10.2 | AI operations challenge: fix a broken AI system | `44-aiops-aws/22-aia-ops-challenge` | 12 | lab | Find and fix planted problems | Eight planted issues: eval, cost, guardrail, agent limit | — | 8–12 | yes | yes | AI interview practice with your own answers | — | A10.1 | planned |
| A10.3 | LLMOps, AgentOps and AIOps interview preparation | `44-aiops-aws/23-aia-interview-prep` | 8 | concept | Explain your capstone in interviews | Practice questions | — | 5–8 | yes | — | AI interview practice with your own answers | — | A10.2 | planned |
| A10.4 | Your AI operations checklist and next courses | `44-aiops-aws/24-aia-checklist-next` | 6 | concept | Plan your next steps | Printable checklist; related courses | — | 5–8 | yes | — | AI interview practice with your own answers | — | A10.3 | planned |
