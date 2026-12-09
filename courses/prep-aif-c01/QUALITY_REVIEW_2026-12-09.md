# Quality review: Prepare for the AWS Certified AI Practitioner (AIF-C01) Exam

Date: 2026-12-09. Course live at https://ai-devopseasylearning.com/courses/prepare-for-the-aws-certified-ai-practitioner-aif-c01-exam
(id `22949dd4-…`, $19.99, 7 sections / 96 items: 46 videos, 45 lesson quizzes, 4 timed mocks + 1 random practice exam).
Context: a student passed the real exam with this course this morning, and the owner will promote it heavily.

**Scope:** all 46 video lessons (captions), 45 quiz.json files (about 350 questions), mocks 1–4 and the pool (360 questions),
6 lab ZIPs, the course page, the share banner, the cover and the intro.

**Method:**
- The official exam guide was compared objective by objective.
- Captions and quizzes were read in full: five domain groups, by four reviewers plus this author.
- Mocks were checked by script (structure, domain mix, answer positions, duplicates) and read in full by two reviewers.
- Every factual finding was checked against an AWS page fetched today.
- No delivered file was modified: the video team owns them.

## 1. Official exam: what is current (captured 2026-12-09)

| Item | Official (exam guide **version 1.2, published 2026-10-29**) | Course |
|---|---|---|
| Domains / weights | D1 20 %, D2 24 %, D3 28 %, D4 14 %, D5 14 % of scored content | same (module titles, lesson 01, mocks 13/16/18/9/9) |
| Objectives | 5 domains, 14 task statements, 69 objectives | `objectives.json`: **all 69 objective texts identical to v1.2** (diffed by script) |
| Question types | multiple choice (1 of 4) and multiple response (2+ of 5+); no ordering, matching or case study in v1.2 | mocks: 4-option single + 5-option "Select TWO/THREE" multiple response; correct |
| Count / time / score | 65 questions (50 scored + 15 unscored), 90 min, scaled 100–1,000, pass 700, compensatory | same everywhere (lessons 00, 02, 27, mocks, description) |
| Price / delivery | 100 USD; Pearson VUE test centre or online proctored | same |
| Changes | Revisions page: 1.0 (2026-03-26), 1.1 (2026-04-30), 1.2 (2026-10-29). Italian and German versions retired after 2026-10-15. No newer version and no retirement of the exam. | lesson 01 shows the revisions page and 1.2; lesson 00 mentions the IT/DE retirement |
| Policies | retake after 14 days, no attempt limit, no retake for 2 years after a pass; valid 3 years, recertify by the latest exam or MLA-C01 | same (lessons 00, 02) |
| In-scope services | includes Amazon Quick, Kiro, Strands Agents, Bedrock AgentCore, Amazon Nova, AWS Transform. **Does not name** Amazon Q, Kendra, SageMaker Clarify, Amazon A2I, Model Monitor or Audit Manager | see findings F1 and F6 |

Sources:
- https://aws.amazon.com/certification/certified-ai-practitioner/
- https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html (and its domain pages)
- https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-in-scope-services.html
- https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html
- https://aws.amazon.com/certification/policies/after-testing/
- https://aws.amazon.com/certification/policies/before-testing/

### Objective coverage (69)

- **Covered: 62.** Every objective not listed below is taught by the lesson in `courses/certifications/OBJECTIVE_MAP_AIF-C01.md`, and the content was checked as accurate.
- **Partly covered: 6.**
  - **1.1.2:** agentic AI is not placed next to AI/ML/GenAI in Domain 1; it is taught only in tm10, in Domain 2.
  - **1.3.2:** sources of FMs (open-source pre-trained models vs training a custom model) are never taught side by side.
  - **1.3.3:** taught with Microsoft Foundry and Ollama; the AWS form is never said: Bedrock is the managed API, a SageMaker AI endpoint or EC2 is self-hosted.
  - **2.1.6:** MCP, tools and memory are taught; multi-agent patterns, communication patterns and workflow orchestration get one sentence (tm10 00:02:05).
  - **2.2.2:** hallucination and inaccuracy are taught; **nondeterminism** is only named (01 00:02:49); **interpretability** of GenAI is not taught.
  - **2.3.2:** the guide's advantage words (accessibility, lower barrier to entry, speed to market…) are never taught as such.
- **Missing: 1.**
  - **2.2.1:** the advantages of GenAI (adaptability, responsiveness, conversational capabilities, content generation). No lesson teaches them; a grep of all 46 caption files finds "adaptability" nowhere.

## 2. Scores per area

| Area | Score | Why |
|---|---|---|
| Alignment with the current guide (v1.2) | **8.5 / 10** | Objectives identical to v1.2, module 0 shows v1.2 live; 1 missing + 6 partial objectives (above) |
| Accuracy of content | **8 / 10** | The 32 prep-specific lessons are accurate (a few outdated cost details). The reused services-map lesson teaches 4 retired/closed products as current (F1) |
| Video presentation, animations, explanations | **8.5 / 10** | Every prep lesson passed Video QA with animated, story-led explanations and face-down drills (VIDEO_REVIEW_REPORT CR-1100…1127); reused lessons are older style |
| Pronunciation | **7 / 10** | Known systemic "lone A" problem (AI → "uh-eye", AIF-C01 → "uh-I-F") in older sources; already queued by the video team (pronfix/quizfix queues); listening checks below |
| Practice questions and mocks | **7.5 / 10** | 0 wrong keys in ~710 questions; exact blueprint. But: one internal contradiction (poisoning), many near-duplicates across mocks, distractors easier than the real exam, v1.2 services under-tested |
| Explanations for right and wrong answers | **9 / 10** | Every option explained in every quiz and mock, plus takeaways; a few explanations carry outdated details (F4) |
| Hands-on demos and materials | **8.5 / 10** | 4 console-only labs with README, COMMANDS.md, least-privilege policy, cost and clean-up; PDF slides for every lesson; checklist PDF (A4 + Letter). Two labs announce the wrong objective ids (F9) |
| Intro and course presentation | **9 / 10** | Welcome remake 91/100 (rule 52, QA PASS 12-08); disclaimer spoken and written, no AWS logos, no pass promise. Subtitle and description promised "domain practice sets" that don't exist (fixed, F2) |
| Student journey (enrolment → certificate) | **7.5 / 10** | Clear order: official exam → 5 domains → mocks → readiness review; certificate. Gaps: no domain practice sets (CR-1128 never delivered), mocks repeat scenarios, quiz pauses short in some lessons |
| **Overall** | **8.2 / 10** | Strong, accurate exam prep. Fix F1–F3 before heavy promotion |

## 3. Findings, ranked

Each finding names its evidence: a lesson folder plus a caption timestamp, or a question id, and an official source.

### High

**F1. The reused AWS services map teaches retired or closed products as current.**
Lesson `17-cloud-ai/01-aws-ai-services-map`, mapped to 1.2.5.
- **Amazon Q Developer (00:02:23, recap 00:07:54; quiz asm-q06):** taught as "Amazon Q writes and explains code in your IDE and on the command line". The Q Developer CLI has been rebranded Kiro, and Kiro is in scope for v1.2 (objective 1.3.4).
  Source: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/upgrade-to-kiro.html
- **Amazon Q Business (00:02:23):** "no longer available to new customers"; AWS Quick is its "next evolution".
  Source: https://aws.amazon.com/q/business/
- **Amazon Kendra (00:03:45, 00:04:18, 00:05:29; asm-q07 option, asm-q08 explanation):** "no longer open to new customers".
  Source: https://aws.amazon.com/kendra/
- **Amazon DevOps Guru (00:00:50, 00:02:34, recap 00:08:08; asm-q07 keyed, asm-q02):** "no longer available to new customers as of October 29, 2026"; it ends 2027-09-30.
  Source: https://aws.amazon.com/devops-guru/
- **"Amazon Q" in the console (recap 00:07:54, asm-q03):** renamed "AWS assistant". The same lesson already says so correctly at 00:02:11.

Risk: a student who learned "Amazon Q = coding assistant" can miss a Kiro or Quick question.
→ **CR-1619.**

**F2. The course promised "domain practice sets" that were never delivered.**
- The subtitle, description, objectives and share banner said "a practice set after each domain" / "domain practice sets". Lesson 02 says the same at 00:03:40.
- The live curriculum has none: CR-1128 has been "requested" since 2026-11-28, and there is no `46-prep-aif-c01/assessments/` folder. The AI-901 prep course has them.
- This breaks AGENTS.md rule 4 (never present a feature that doesn't exist) and COURSE_STANDARD §4b item 2.

→ Page copy fixed today (section 4). **CR-1620** asks for the five practice sets, which makes the lesson-02 line true again.

**F3. The mocks contradict themselves on "poisoning" vs prompt injection.**
- **aif-m3-q31:** hidden instruction in a wiki page, keyed "Poisoning".
- **aif-p-q071:** hidden FAQ instruction, keyed "Poisoning"; its explanation says "poisoning, delivered as an indirect injection".
- **aif-m4-q46:** its explanation says "Poisoning corrupts data used to train a model; this email arrives at inference time".

A student who learns one of these answers the others wrong. An instruction hidden in retrieved content is indirect prompt injection; planting false data is poisoning.
Source: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
→ **CR-1621.**

**F4. GenAI advantages (2.2.1) and limits (2.2.2) are not taught.**
No lesson teaches adaptability, responsiveness, conversational capability or content generation as advantages. Nondeterminism and GenAI interpretability are never explained. Lesson tm5, the only one mapped to these objectives, is entirely about hallucination and grounding.
Source: guide v1.2, task 2.2.
→ **CR-1623** (new short lesson).

### Medium

**F5. Agentic AI patterns (2.1.6) are thin.**
- Multi-agent patterns get one line: tm10 00:02:05.
- Communication patterns and workflow orchestration are absent.
- Sources: guide 2.1.6; https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-patterns/multi-agent-collaboration.html
- Related Domain 1 gaps:
  - **1.3.2:** FM sources are never shown side by side.
  - **1.3.3:** taught only with Foundry/Ollama: `08-ai-production/21-r8-managed-or-self-hosted` 00:00:00, 00:01:12.
  - **1.1.2:** agentic AI is not placed in Domain 1.

→ **CR-1624, CR-1625.**

**F6. Services AWS closed to new customers are presented as current, or as "named by the exam".**
- **SageMaker Clarify:** `21-paif-responsible-ai-tools` 00:00:00 ("the AWS tools the exam names: … SageMaker Clarify, Amazon Augmented AI…") and 00:02:55; `20a-paif-clarify-bias-lab` 00:02:44, 00:14:16 ("Clarify is still the answer… the exam still asks").
- **Amazon A2I:** same 21 opening line.
- **Model Monitor:** `06-paif-ml-pipeline-mlops` 00:02:17 and in-video Q1; quiz pmp item; mock m1-q54 explanation.
- Guide v1.2 names none of them. All three are "no longer open to new customers":
  - https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html
  - https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-use-augmented-ai-a2i-human-review-loops.html
  - https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
- The lessons correctly mention that Clarify and A2I are closed. The problem is the "the exam names / still asks" wording.

→ **CR-1630.**

**F7. Outdated cost statements.**

- **`14-paif-customization-costs` 00:02:15–00:02:33, 00:04:02:** "a fully fine-tuned model is hosted on Provisioned Throughput, billed by the hour". Some custom models can now be deployed for on-demand, per-token inference.
  - https://docs.aws.amazon.com/bedrock/latest/userguide/model-customization-use.html
  - https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html
- **14, 00:03:09:** "You pay once for the training job". Distillation also bills the teacher model's inference.
  - https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html
- **`11-paif-aws-genai-services-cost` 00:05:16 and pas-q10:** a "full vs lighter" fine-tune split that AWS doesn't make. The Reserved service tier is missing at 00:05:38, yet in-video Q3 uses it as a distractor.
  - https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
- **`17-cloud-ai/04-amazon-bedrock-explained` 00:03:28 and bex-q06:** "per thousand input and output tokens". The pricing page now quotes per 1M tokens.
  - https://aws.amazon.com/bedrock/pricing/
- **Same lesson, 00:03:07 and 00:05:38:** the model-access wording is dated.
  - https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
- **`17-paif-fine-tuning` 00:05:28 and pft-q10:** training is billed "tokens × epochs", but reinforcement fine-tuning is billed per training hour.
  - https://aws.amazon.com/bedrock/pricing/

→ **CR-1626, CR-1627, CR-1628, CR-1632.**

**F8. Lesson 10 contradicts the guide on accuracy.**
`10-paif-genai-business-value` 00:03:46 says "accuracy is a technical metric… ROI, conversion and lifetime value are business metrics". Quiz pbv-q07 and in-video Q3 (00:06:21) say the same. But guide 2.2.4 lists **accuracy** among "business value and metrics for GenAI applications", and the lesson's own recap at 00:07:28 lists it there too.
→ **CR-1629.**

**F9. Two labs announce the wrong objective ids.**
- **`16a-paif-prompt-management-lab` 00:00:00:** says "objectives 3.2.1 and 3.2.3". Prompt Management is 3.2.5 and templates are 3.2.2. The lab README's "Why this matters" has the same error.
- **`21a-paif-guardrails-lab` 00:00:00:** says "4.1.2, 4.1.7 and 5.1.1". 4.1.7 is about label quality, human audits and subgroup analysis; the lab really covers 4.1.2, 5.1.1 and 5.1.4.

→ **CR-1631.**

**F10. The mocks are easier than the real exam and repeat each other.**
- **Structure: all correct, by script.** 65 questions each, domain mix 13/16/18/9/9, single answers balanced A–D 13/13/13/13, explanations for every option. "Select TWO/THREE" always matches the key. No exact duplicates. All 69 objectives are tested; each mock covers 62.
- **Near-duplicates:** about 40 groups reuse the same scenario or fact across mocks and the pool, for example:
  - few-shot "three examples": m1-q37, m2-q33, m4-q44, p-q050;
  - Model Cards "intended use, training data, evaluation results, risk rating": m1-q56, m2-q52, p-q079;
  - AgentCore: m3-q16, p-q043;
  - BLEU for translation: m3-q37, m4-q33, p-q058.
- **Distractors:** about a third are non-AWS or absurd, so scores read optimistic. Examples: "colour scheme of the chat window"; Polly offered as a vector store.
- **v1.2 services:** Kiro, Strands, Quick, Nova, AgentCore Identity/Policy, prompt caching, LLM-as-a-judge and BERTScore are barely or never keyed.
- **Minor outdated details:**
  - m1-q27: "Provisioned Throughput reserved for the whole year". The terms are no commitment, 1 month or 6 months (https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html).
  - m3-q19 and m4-q29 explanations: commitment wording.
  - p-q013: Data Wrangler is now in SageMaker Canvas (https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html).
- **Stem clues:** m2-q07, m1-q11, m2-q18, m1-q60, m1-q63, p-q041, m3-q24, m3-q33, m3-q48, p-q054, m4-q23.

→ **CR-1622.**

**F11. In-video quiz pauses are too short in some lessons (rule 53).**
- **Lessons 19–27, 20a and 21a:** the "Pause the video…" line takes about 2.5 s, leaving about 1 s of silence before "The answer is". Examples: 19 Q4, 20a Q2, 23 Q3, 27 Q1/Q3.
- **tm4 (03:03→03:09), tm5 and tm10:** the options are not narrated, and the answer follows the stem by about 4–6 s.
- Nothing is revealed early. Most of these lessons are already in the video team's `quizfix.txt` queue (R-QUIZREVEAL-SYS-1). **Not in it:** 20a, 21a, 27.

→ **CR-1633.**

### Low

- **F12. Small wording fixes (CR-1632):**
  - **13 (00:02:52) and pvs-q07:** MemoryDB is "Valkey- and Redis OSS-compatible" (https://aws.amazon.com/memorydb/).
  - **tm7 (00:01:22), tm7-q03 and arl-q08:** Titan Text Embeddings V2 is 1,024 dimensions by default, with 512 and 256 also available (https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html).
  - **06 (00:01:42):** Data Wrangler is now part of SageMaker Canvas.
  - **09 (00:03:38):** cache writes can cost more than normal input (https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html).
  - **r8 (00:01:12):** "your data goes to the provider" is ambiguous for Bedrock, where model makers never see prompts (https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html).
  - **03 (00:02:08):** "the ids come straight from the official guide". The guide numbers task statements (1.1); the third digit is our own count of the bullets.
  - **Answer-revealing options:** 26 in-video Q2 (00:06:10); praf-q03; pcb-q03; pcb-q04. **Weak distractor:** pef-q09.
  - **`05-agents-rag-ideas/19-agent-vs-chatbot`:** its lab ZIP has no COMMANDS.md (rule 48).
- **F13. Fit of reused lessons.** `17-cloud-ai/03-choosing-ai-service`, `17-cloud-ai/04` and r8 spend time on Azure, and `16-cloud-labs/08-aws-rag-live` builds Terraform/Docker infrastructure. Both are out of AIF-C01 scope, though not wrong. Suggestion: label 08 as an optional deeper lab.
- **F14. Pronunciation (listening checks, CR-1634):**
  - 32 of the 34 AIF-C01 sources use the say map `"AIF-C01": "A I F, C zero one"`. Under rule 64, Kokoro reads a lone capital A before a letter as "uh", and "AIF-C01" is not in `engine/pronounce.json`.
  - Terms to listen for: ROUGE, BLEU, BERTScore, RLHF (17, 18); pgvector, k-NN (13); AUC and ROC (07); Kiro (06, 11); "AWSMCP Server" and "O Auth" (20-mcp 00:03:22, 00:03:34); `{{customer_name}}` / `$customer_name$` (16 Q4); `{EMAIL}` (21a Q2); "q_a − q_d" (20a 00:13:46); "e.g." and "40–49" (24 00:06:28, 00:06:40); Ollama (r8); AGI (tm1).
- **F15. Course page and previews.**
  - Four free previews (welcome, 00, 01, 03), but no practical demo among them (COURSE_STANDARD §5; the publisher report flags it). Fixed (section 4).
  - The disclaimer named Microsoft, which belongs to another course. Fixed.
  - "Official facts, checked 2026-11-28". Updated to v1.2 / 2026-12-09.
  - The cover and share banner have no AWS logo. The page says "12 months of access, not lifetime".

### Verified correct (the riskiest claims)

**Exam facts:** all exam facts in lessons 00–03, 27 and the welcome and promo.

**Arithmetic:**
- Lesson 07: precision 60 %, recall 75 %, F1 66.7 %, ROI 200 %.
- Lesson 10: ROI 150 %; $0.20 per interaction; 2.0 → 2.6 % = +30 %.
- Lab 20a: CI, DPL and KL computed by the docs' formulas.

**Lesson facts, against the sources the reviewers cited:**
- SageMaker AI inference options and limits.
- Bedrock batch at 50 % off; Provisioned Throughput terms; cross-Region profiles.
- Prompt Management versions and ARNs; Knowledge Bases vector stores (incl. S3 Vectors, Neptune Analytics).
- Bedrock customization methods; Bedrock evaluations incl. BERTScore and LLM-as-a-judge.
- Guardrails policy types, tiers and prices.
- AgentCore Identity and Policy in AgentCore.
- Scoping Matrix scopes 1–5; Trusted Advisor plans; Audit Manager closed; Artifact vs Audit Manager.

**Exam guide:** the exam guide's out-of-scope job tasks match lesson 00.

## 4. Fixes applied in this repository (this commit)

All fixes are in `courses/prep-aif-c01/plan.json` and take effect at the next sync by the upload agent. Lesson ids are unchanged.

1. **Subtitle:** "Every official exam objective, taught with real AWS examples, domain practice sets and four timed mock exams" became **"All 69 official exam objectives, hands-on AWS labs and four timed mock exams"**. It is honest and fits the share-banner card, where the old one was cut off ("four timed…").
2. **Description:** "a practice set after each domain" became "four hands-on console labs, a quiz after every lesson and four timed mock exams … plus a random practice exam from a separate 100-question pool". Exam facts now read "checked 2026-12-09 against exam guide version 1.2". The disclaimer now names only AWS.
3. **Objective bullet:** "Practise with domain question sets…" became "Practise with a quiz after every lesson, four timed mock exams and a random practice exam".
4. **Lab summaries for 16a and 21a:** the stale "remove with Terraform" / "from the CLI" wording now describes the console-only labs that were delivered (CR-1220/1221 console redeliveries). 21a's cost now matches its README ("a few cents at most").
5. **Free previews:** welcome + 01 (official exam-guide walkthrough) + **12a Bedrock playground lab** (the best practical demo), per COURSE_STANDARD §5. Lessons 00 and 03 are no longer previews.

When CR-1620 is delivered:
- add `"assessmentsDir": "46-prep-aif-c01/assessments"` to the plan (`assessmentModuleBase` is already 0);
- the "domain practice set" wording can return to the page.

The mocks and quiz files live in the video folder (GEN-owned), so every question fix goes through the CRs below. Question ids must be kept so past attempts are preserved.

## 5. Correction requests (added to courses/CONTENT_REQUESTS.md)

All are targeted corrections, pre-approved under rule 55 (CR-1623/1624/1625 are new lessons filling objective gaps per §4b item 2, recommended under the owner's standing "go with recommendations"):

| CR | Item | Severity |
|---|---|---|
| CR-1619 | `17-cloud-ai/01-aws-ai-services-map`: Q Developer → Kiro, Q Business → Quick, Kendra and DevOps Guru closed, recap "Amazon Q" → AWS assistant; quiz asm-q02/q03/q06/q07/q08 | high |
| CR-1620 | Domain practice sets 1–5 (follow-up of CR-1128): `46-prep-aif-c01/assessments/module-<n>-assessment.json` | high |
| CR-1621 | Mocks: poisoning vs prompt injection (m3-q31, p-q071, m4-q46) | high |
| CR-1622 | Mocks refresh: near-duplicates, plausible distractors, v1.2 services, outdated details, stem clues (ids kept) | medium |
| CR-1623 | New lesson: GenAI strengths and limits (2.2.1, 2.2.2) | high |
| CR-1624 | New lesson: agentic AI patterns on AWS (2.1.6) | medium |
| CR-1625 | New lesson: where foundation models come from and how you run them on AWS (1.3.2, 1.3.3, 1.1.2) | medium |
| CR-1626 | `14-paif-customization-costs`: custom-model hosting, distillation cost lines | medium |
| CR-1627 | `11-paif-aws-genai-services-cost`: custom-model on-demand nuance, Reserved tier, pas-q10, 2.3.2 recap card | medium |
| CR-1628 | `17-cloud-ai/04-amazon-bedrock-explained`: per-1M pricing, model access, Converse wording, in-video Q option | medium |
| CR-1629 | `10-paif-genai-business-value`: accuracy as a value metric (00:03:46, pbv-q07, in-video Q3) | medium |
| CR-1630 | Clarify / A2I / Model Monitor wording vs v1.2 (21, 20a, 06; mock m1-q54) | medium |
| CR-1631 | Objective ids in labs 16a and 21a (first line + README) | medium |
| CR-1632 | Small wording fixes (F12 list) | low |
| CR-1633 | In-video quiz pause ≥ 5 s in 20a, 21a, 27 (others already in quizfix queue) | medium |
| CR-1634 | Pronunciation: add "AIF-C01" to the shared dictionary; listening checks (F14) | low |

### Message for the video team (ready to send)

> AIF-C01 prep (live, being promoted): quality review 2026-12-09 (marketplace `courses/prep-aif-c01/QUALITY_REVIEW_2026-12-09.md`). All
> keys in ~710 quiz/mock questions are correct and the prep lessons are accurate; please make these targeted corrections (rule 55,
> pre-approved; same lesson ids, keep question ids; the live version stays until QA PASS). Priority order:
> 1. **CR-1619** `17-cloud-ai/01-aws-ai-services-map` (shared lesson): Amazon Q Developer IDE/CLI → Kiro (00:02:23, recap 00:07:54,
>    asm-q06); Q Business → Amazon Quick (00:02:23); Kendra closed to new customers → Bedrock Knowledge Bases (00:03:45, 00:04:18,
>    00:05:29, asm-q08 expl.); DevOps Guru closed since 2026-10-29 (00:00:50, 00:02:34, 00:08:08, asm-q07 key, asm-q02); recap/asm-q03
>    "Amazon Q" → "AWS assistant". Sources in the review §3 F1.
> 2. **CR-1621** mocks: m3-q31 and p-q071 describe hidden *instructions* (indirect prompt injection) but key "poisoning"; m4-q46 says
>    poisoning is training data only. Make m3-q31/p-q071 plant a false *fact* (keep the key) and widen m4-q46's explanation.
> 3. **CR-1620** domain practice sets (CR-1128, still undelivered): `46-prep-aif-c01/assessments/module-1…5-assessment.json`, 15–30
>    questions each, AI-901 format (`kind: module-assessment`, `module` 1–5), objective-tagged, no question shared with mocks/pool.
>    Lesson 02 (00:03:40) already promises them.
> 4. **CR-1623 / CR-1624 / CR-1625** new short lessons for uncovered objectives: GenAI strengths and limits (2.2.1 advantages;
>    2.2.2 nondeterminism + interpretability), agentic AI patterns on AWS (2.1.6: supervisor vs peer, queues/shared memory/A2A,
>    Step Functions vs agent-decided, AgentCore Memory, Strands), FM sources and running models on AWS (1.3.2, 1.3.3 AWS form,
>    1.1.2 agentic AI in the AI/ML/GenAI picture). Animated (rule 50), drills + quiz.json.
> 5. **CR-1626–1631** line-level fixes: 14 (custom-model on-demand hosting; distillation also bills teacher inference), 11 (05:16
>    custom-model wording, Reserved tier, pas-q10), 17-cloud-ai/04 (per 1M tokens 03:28 + bex-q06; model access 03:07/05:38),
>    10 (accuracy is in the guide's value-metric list: 03:46, pbv-q07, Q3), 21/20a/06 (Clarify, A2I and Model Monitor are closed to
>    new customers and not named in guide v1.2: don't say "the exam names / still asks"), 16a/21a first-line objective ids + README.
> 6. **CR-1622** mocks refresh (ids kept): rewrite one of each near-duplicate group (list in F10), replace absurd distractors with
>    neighbouring AWS services, key Kiro / Strands / Quick / Nova / AgentCore Identity / Policy in AgentCore / prompt caching /
>    LLM-as-a-judge / BERTScore at least once per mock, fix m1-q27 ("whole year" → 6-month), m3-q19/m4-q29 explanations, p-q013
>    (Data Wrangler in Canvas), m1-q54 (Model Monitor closed), stem clues listed in F10.
> 7. **CR-1633** in-video quiz pause ≥ 5 s after the pause line in 20a, 21a, 27 (19–26, tm4/tm5/tm10 are already in quizfix.txt;
>    please make sure their fix also gives ≥ 5 s). **CR-1632** small text fixes, **CR-1634** add "AIF-C01" to engine/pronounce.json
>    (32 paif sources say "A I F", lone-A rule 64) + listening checks list in F14.
