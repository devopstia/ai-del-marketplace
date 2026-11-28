# AI operations masterclasses: LLMOps, AgentOps and AIOps on AWS / on Azure

Owner 2026-11-28: "Do you want us to have a pay course for MLOps, LLMOps, AIOps and AgentOps" → recommendation: one paid deep-dive
(LLMOps + AgentOps + AIOps core, MLOps essentials as a module) → owner: "Can we have it for AWS and Azure?". **PLANNING ONLY**
until the owner approves (no recording, no cloud, nothing on sale). AGENTS rule 43.

## The courses
| Course | Level | Price (proposed) | Lessons | Length |
|---|---|---|---|---|
| AI-Powered LLMOps, AgentOps and AIOps on AWS: Run AI Systems in Production | technical beginner → advanced (§1a) | $99.99 | 99 | 16 h 18 min |
| AI-Powered LLMOps, AgentOps and AIOps on Azure: Run AI Systems in Production | technical beginner → advanced | $99.99 | 99 | 16 h 23 min |

- Shared curriculum: 70 lessons, 11 h 21 min (~70% of each course), recorded once.
- Per course: 17 existing lessons reused as they are, 11 from the requested LLMOps strand (CR-062…074, shared with the AI for DevOps masterclasses), 3 shared with DevSecOps, 68 new (AWS); Azure 68 new.
- Each course is complete on its own (intro, account safety, cloud modules, capstone, final, certificate); neither needs the other cloud.
- Price: $99.99 recommended (same as the AI for DevOps and DevSecOps masterclasses); $79.99 launch price is the alternative.

## Hands-on project
AssistOps (PROJECT_ARCHITECTURE.md): a RAG help assistant + an on-call ops agent, taken from laptop demo to production, with a
production-readiness scorecard driven from red to green at the capstone.

## Teaching order
- AWS: A00 Course introduction and your training account → S00 Welcome and your AI operations lab → S01 From DevOps to AI operations → S02 LLMOps: from demo to production → S03 Evaluation: prove quality before users see it → A01 LLMOps on Amazon Bedrock → S04 RAG in production → S05 Observability for AI systems → S06 Cost, capacity and reliability (FinOps for tokens) → S07 Guardrails and safety → S08 Delivery: CI/CD, canaries and rollback for AI → A05 Run AssistOps on EKS → S09 AgentOps: running AI agents safely → S10 AgentOps in production → A02 Agents on AWS → S11 AIOps: AI for IT operations → A03 AIOps on AWS → S12 MLOps essentials for DevOps engineers → A04 MLOps essentials on AWS → S13 Governance and responsible AI operations → A09 AWS capstone: AssistOps in production → A10 Final assessment and next steps
- Azure: Z00 Course introduction and your training account → S00 Welcome and your AI operations lab → S01 From DevOps to AI operations → S02 LLMOps: from demo to production → S03 Evaluation: prove quality before users see it → Z01 LLMOps on Microsoft Foundry → S04 RAG in production → S05 Observability for AI systems → S06 Cost, capacity and reliability (FinOps for tokens) → S07 Guardrails and safety → S08 Delivery: CI/CD, canaries and rollback for AI → Z05 Run AssistOps on AKS → S09 AgentOps: running AI agents safely → S10 AgentOps in production → Z02 Agents on Azure → S11 AIOps: AI for IT operations → Z03 AIOps on Azure → S12 MLOps essentials for DevOps engineers → Z04 MLOps essentials on Azure → S13 Governance and responsible AI operations → Z09 Azure capstone: AssistOps in production → Z10 Final assessment and next steps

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


## Owner approval (2026-11-28)
Owner: "this looks good … price: $99.99" (review page https://claude.ai/artifact/2jkR4jty6YPWx7qWH8HcCt). Both courses
approved as planned at **$99.99** each. Category: `cloud-ai` for now (the owner didn't ask for a new one). Covers: rendered
in the approved night-blueprint style for the owner to see. Production follows the plan's waves; both courses go on the site
as Coming soon.
