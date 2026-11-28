# DevSecOps reuse inventory

Reviewed 2026-11-28 from captions (security keyword density + reading the relevant parts), not titles. Reused lessons keep their folder and quiz; they appear in the DevSecOps plans as shared videos (§8d) with separate progress per course.

## Reused as is

| Source folder | Used as | Note |
|---|---|---|
| `16-cloud-labs/09-k8s-doctor-live` | k8s-doctor-recap | reusable as is: Read-only Kubernetes diagnosis agent (8:24); security context is right for S19 |
| `18-automation-n8n/23-n23-n8n-ai-pr-review-live` | pr-review-reuse | reusable as is: AI PR review with a human decision (16:03); security reviews are one of its examples |
| `18-automation-n8n/20-n20-n8n-ai-incident-triage-live` | incident-triage-reuse | reusable as is: AI incident triage with approval (16:17) |
| `02-ai-foundations/12-tm12-operating-securing` | securing-ai-recap | reusable as is (technical beginners): Operating and securing AI vocabulary (5:01) |
| `20-mcp/01-m1-what-is-mcp` | mcp-recap | reusable as is: What MCP is (8:40), before S22 secures it |
| `16-cloud-labs/04-bedrock-chatbot-live` | aws-bedrock-recap | reusable as is: Bedrock chatbot with a least-privilege IAM role (11:28) |
| `16-cloud-labs/03-azure-foundry-model-live` | azure-foundry-recap | reusable as is: Foundry model deployment with scoped access (15:54) |

## Reviewed, not reused as lessons

| Source | Classification | Reason |
|---|---|---|
| `21-claude-code/03-cc2-claude-folder-live` | revision required | Covers settings and permissions for Claude Code; S19 'coding agents safely' needs a security-framed new lesson; this one is linked as further viewing |
| `18-automation-n8n/22-n22-n8n-ai-cicd-live` | unsuitable as a lesson | Pipeline failures explained by AI; overlaps S20 but is n8n-course-centred; recommend the n8n course instead |
| `18-automation-n8n/16-n16-n8n-production-live` | unsuitable as a lesson | n8n production hardening; recommend the n8n course |
| `26-llmops/01–03` | unsuitable as lessons | LLMOps framing, not security; related course recommendation |
| `16-cloud-labs/06–08 RAG stacks` | unsuitable as lessons | RAG builds; S22 uses its own minimal RAG |
| `27-terraform-shared/01–03` | unsuitable | Terraform basics; DevSecOps assumes Terraform basics and recommends the Terraform courses |
| `28-k9s/01` | unsuitable as a lesson | K9s install; recommended course for cluster navigation |
| `All 01–05 foundations and 23-intro` | unsuitable for the free foundations | DevOps-framed (see the AI for Everyone audit); the free foundations are new recordings |

## Free foundations

No existing lesson suits absolute beginners (same finding as the AI for Everyone audit, 2026-11-28); all 13 are new. AI for Everyone course 2 (Use AI Safely) is the companion course; F11 is the only overlap and goes further into security use of AI.
