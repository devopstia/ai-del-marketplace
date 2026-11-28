# AWS and Azure AI certifications, and partner programs: research for DEL

Owner 2026-11-28: "do you have access to AI associate program for AWS and Azure" → "both" (exam-prep courses AND partner
programs). Research from **public official pages only** (no sign-ups, no forms, no personal data). Checked **2026-11-28**.
"Unverified" = not confirmed on an official page; check before relying on it. Coverage percentages are UPLOAD's estimates
from our curricula and lesson titles, not a measured mapping.

## Part 1: the AI certifications that exist today

| Exam | Credential | Level | Status (2026-11-28) | Format | Price | Domains (official weights) |
|---|---|---|---|---|---|---|
| **AIF-C01** | AWS Certified AI Practitioner | Foundational | Current | 90 min, 65 questions (50 scored) | 100 USD | AI/ML fundamentals 20% · GenAI fundamentals 24% · Applications of foundation models 28% · Responsible AI 14% · Security, compliance and governance for AI 14% |
| **MLA-C01 → MLA-C02** | AWS Certified Machine Learning Engineer – Associate | Associate | C01 (130 min, 65 q, 150 USD) available in English until 2026-09-28 per AWS blog; **C02 beta** open (170 min, 85 q, 75 USD beta); C02 standard GA early 2027 (AWS sources disagree on the exact date) | see left | 150 USD (C01) | C02: Data preparation for ML and AI 28% · ML model and FM development 24% · Deployment and orchestration of ML and AI workflows 24% · Operating, monitoring and securing ML and AI 24% (adds GenAI, agentic AI, Bedrock) |
| **AIP-C01** | AWS Certified Generative AI Developer – Professional | Professional | Current (new in 2026; refreshed for Bedrock AgentCore) | 180 min, 75 questions (65 scored), pass 750/1000 | 300 USD | FM integration, data management and compliance 31% · Implementation and integration 26% · AI safety, security and governance 20% · Operational efficiency and optimisation 12% · Testing, validation and troubleshooting 11% |
| ~~MLS-C01~~ | AWS Certified Machine Learning – Specialty | Specialty | **Retired** (last exam date 2026-03-31) | — | — | — |
| **AI-901** | Microsoft Certified: Azure AI Fundamentals | Fundamentals | Current; **replaced AI-900** (retired 2026-06-30); same certification name | ~45 min (unverified) | by country; ~99 USD in the US (unverified) | Identify AI concepts and capabilities 40–45% · Implement AI solutions by using Microsoft Foundry 55–60% |
| **AI-103** | Microsoft Certified: Azure AI Apps and Agents Developer Associate | Associate | Current; **replaced AI-102** (AI-102 retired 2026-06-30; AI-103 from 2026-06-19) | ~100 min (unverified) | by country; ~165 USD in the US (unverified) | Plan and manage an Azure AI solution 25–30% · Implement generative AI and agentic solutions 30–35% · Computer vision 10–15% · Text analysis 10–15% · Information extraction 10–15% |
| AB-100 | Microsoft Certified: Agentic AI Business Solutions Architect | Expert | Current | unverified | unverified | Plan 35–40% · Design 30–35% · Deploy 20–25% AI-powered business solutions (Dynamics 365 / Power Platform / Copilot focus) |

Notes: AI-102 holders' certificates stay valid one year after retirement and can't be renewed. Microsoft says more
retirements are coming ("AI-era skilling"), so re-check every exam before recording a prep course.

## Coverage of each exam by our catalogue (estimate)

| Exam | Existing lessons | Planned (approved plans) | Gap to record | Main gaps |
|---|---|---|---|---|
| AIF-C01 AI Practitioner | ~64% | ~9% | ~27% | AWS AI service catalogue at practitioner depth (Comprehend, Rekognition, Textract, Transcribe, Q), SageMaker basics, responsible AI specifics (bias, explainability, SageMaker Clarify, model cards), AWS shared responsibility for AI |
| AIP-C01 GenAI Developer Pro | ~30% | ~39% (AI Ops AWS + LLMOps 07–19) | ~31% | Bedrock Knowledge Bases/data pipelines at exam depth, prompt management/flows, model customisation (fine-tuning, distillation), AgentCore specifics, exam-style troubleshooting |
| MLA-C02 ML Engineer Associate | ~12% | ~23% | ~65% | Data prep (Glue, Data Wrangler, Feature Store), training/tuning on SageMaker, ML pipelines in depth: a different audience (ML engineers) |
| AI-901 Azure AI Fundamentals | ~62% | ~12% | ~26% | Foundry portal tour at fundamentals depth, Azure AI services overview (vision, speech, language, Document Intelligence), responsible AI principles as Microsoft states them |
| AI-103 Apps and Agents Developer | ~25% | ~22% | ~53% | Computer vision, text analysis and information extraction (Content Understanding / Document Intelligence) hands-on; resource planning, keys/identity and monitoring at exam depth |
| AB-100 Agentic AI Business Architect | <10% | — | most | Dynamics 365 / Copilot Studio business solutions: outside our DevOps audience |

## Proposed exam-prep courses (ranked by demand and fit for our audience)

| Rank | Course (working title, see trademark rules) | Length | Price | Reuse | New lessons |
|---|---|---|---|---|---|
| 1 | AI Practitioner Exam Prep: prepares you for the AWS Certified AI Practitioner (AIF-C01) exam | ~7 h, 6 modules (one per domain + exam strategy) | $29.99 | ~70% of video from AI for DevOps on AWS + intro | ~12 (AWS AI services tour, responsible AI, governance, exam strategy) |
| 2 | Azure AI Fundamentals Exam Prep: prepares you for the Microsoft AI-901 exam | ~6 h, 3–4 modules | $29.99 | ~70% from AI for DevOps on Azure + intro | ~10 (Foundry tour, AI services overview, responsible AI) |
| 3 | Generative AI Developer Exam Prep: prepares you for the AWS Certified Generative AI Developer – Professional (AIP-C01) exam | ~12 h, 5 domain modules + 2 mock exams | $49.99 (or bundled with AI Ops on AWS) | ~70% once AI Ops AWS + LLMOps 07–19 are recorded | ~20 |
| 4 | AI Apps and Agents Developer Exam Prep: prepares you for the Microsoft AI-103 exam | ~14 h | $49.99 | ~45% | ~30 (vision, language, information extraction labs) |
| — | MLA-C02, AB-100 | not now | — | low fit | — |

Structure for every prep course: one module per official domain (weights shown); reused lessons + short "exam lens" lessons
that map each objective to what was taught; **our own** practice questions per domain (never exam content, never "dumps",
never collected from candidates), two full-length **timed** mock exams matching the official length and time, labs for the
hands-on objectives, an exam-day guide, a last-week revision cheat sheet, and the date the exam guide was checked. Update
when the vendor changes the exam (record the exam version on the course page).

Platform gap: our assessments have no time limit today (no timer in the quiz model). Timed mock exams need a small feature
(time limit per assessment, auto-submit, results by domain). Decision for the owner.

## Trademark and certification rules (what we may and may not say)

**AWS** (Trademark Guidelines, Certification Program Agreement, ATP terms):
- Allowed: plain-text, factual references to exam names and codes ("prepares you for the AWS Certified AI Practitioner
  (AIF-C01) exam"), no logos, no implied affiliation or endorsement.
- Not allowed: AWS logos or the AWS Certification Mark/badges (only certified individuals may use the mark, about themselves);
  incorporating AWS marks into the name of our organisation, products or services, or combining/hyphenating them with our
  brand ("DEL AWS Academy" ✗); implying partnership. Course titles should therefore lead with our own wording and use the
  exam name only as a factual descriptor (as in the table above).
- Never share or use real exam questions (Certification Program Agreement).

**Microsoft**: the formal trademark guidelines page was not retrieved (unverified). Microsoft Q&A guidance says only
Microsoft issues "Microsoft Certified: …" credentials and Microsoft/Microsoft Learn logos need trademark compliance. Apply
the same rules as AWS: plain-text factual exam references, no logos or badges, no "official"/"authorized" claims, our own
certificate says "certificate of completion" (never a Microsoft credential).

Every prep course page carries: "Independent preparation course. Not affiliated with, sponsored or endorsed by Amazon Web
Services or Microsoft. AWS, Azure and the exam names are trademarks of their owners." No pass guarantees.

## Part 2: partner programs for a training business

| Program | What it is | Requirements (public) | Benefits | Cost | Needed to sell our own prep courses? |
|---|---|---|---|---|---|
| AWS Partner Network (APN) | AWS's partner program; entry point for every partner path | Register a company in AWS Partner Central | Partner resources, branding kit for partners | Registration free (unverified) | No |
| AWS Training Partner (ATP) | Deliver and resell **official** AWS courses | APN member; application accepted by AWS; **AWS Authorized Instructors** (minimum AWS Certified AI Practitioner + Solutions Architect – Associate, a sponsor, ~4 weeks self-study, a 1-day authorization assessment, a minimum number of classes a year); official AWS courseware | Deliver/resell official AWS classes, listing, may resell AWS training | Program fees unverified (see the ATP Program Guide in Partner Central) | No (ATP is about official AWS courseware, not our own content) |
| Microsoft AI Cloud Partner Program | Microsoft's partner program | Company enrolment in Partner Center | Partner benefits packages | Membership tiers/fees unverified | No |
| Microsoft Training Services Partner | Deliver **official** Microsoft training | Onboarding form in Partner Center (1–2 weeks); official Microsoft courseware via Microsoft Learn; delivery by **Microsoft Certified Trainers**; an achievement code per student; Metrics that Matter surveys | Listed as a training partner; official course delivery | Courseware/MCT costs; fees unverified | No |
| — Solutions Partner designation (Training Services) | Advanced tier | 1,000 courseware points, **200 exam vouchers purchased**, survey ≥ 4.25/5 (criteria changed 2025-08-01; re-check) | Designation badge, more benefits | High (vouchers + courseware) | No |
| Microsoft Certified Trainer (MCT) | Annual membership for individual trainers | A current certification + instructional credentials; yearly agreement | MCT status, trainer resources, discounts | Annual fee unverified | No |
| Exam vouchers / affiliates | Reselling or discounting exam vouchers | No public affiliate program found for AWS or Microsoft exam vouchers (unverified); vouchers flow through each vendor's training partners and promotions | — | — | No |

**Recommendation:** don't join partner programs now. Our own prep courses need none of them (they're independent courses with
our own content and the disclaimer). Revisit AWS ATP or Microsoft Training Services Partner only if DEL wants to deliver
**official** instructor-led courses or sell to enterprises that require an authorized partner; both mean authorized
instructors, official courseware and yearly delivery commitments. Free option worth doing later: register DEL in AWS
Partner Central and Microsoft Partner Center (no commitments) once the company is ready.

## Owner decisions
1. Which prep courses (recommended order: AIF-C01, AI-901, then AIP-C01, AI-103; skip MLA and AB-100 for now).
2. Prices ($29.99 foundational, $49.99 professional/associate) and whether AIP-C01 prep is bundled with AI Ops on AWS.
3. Build timed mock exams (small platform feature) — yes/no.
4. Course titles following the trademark rules (optional legal review).
5. Partner programs: not now (recommended) / start registrations only / pursue ATP or TSP.

## Sources (checked 2026-11-28)
| Fact | URL |
|---|---|
| AIF-C01 domains | https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html |
| AIF-C01 format, price | https://aws.amazon.com/certification/certified-ai-practitioner/ |
| MLA C01/C02 format, prices | https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/ |
| MLA-C02 domains | https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html |
| MLA-C02 update, dates | https://aws.amazon.com/blogs/training-and-certification/updates-to-aws-certified-machine-learning-engineer-associate-mla-c02/ · https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ |
| AIP-C01 domains | https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html |
| AIP-C01 format, price | https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ |
| MLS-C01 retirement | https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification/ |
| AI-900/AI-102 retirement, AI-103 replacement | https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams · https://learn.microsoft.com/en-us/partner-center/announcements/2026-june |
| AI-901 skills | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901 |
| AI-103 skills | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103 |
| AB-100 skills | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100 |
| AWS trademark rules | https://aws.amazon.com/trademark-guidelines/ · https://aws.amazon.com/certification/certification-agreement/ |
| AWS ATP, AAI | https://aws.amazon.com/partners/training/terms-and-conditions/ · https://aws.amazon.com/training/aai/ |
| Microsoft Training Services Partner | https://learn.microsoft.com/en-us/partner-center/membership/mpn-benefits-map-competency-learning-option-enroll · https://learn.microsoft.com/en-us/partner-center/membership/qualification-dashboard-training-service-partner |
| MCT | https://learn.microsoft.com/en-us/credentials/certifications/mct-certification |
