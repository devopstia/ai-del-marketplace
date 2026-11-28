# Pricing inventory (2026-11-28, planning only)

Source of truth for current prices: the live catalogue (`GET https://ai-devopseasylearning.com/api/courses`, read
2026-11-28) and the plans in `courses/*/plan.json`. Planned hours come from the approved plans; recorded hours from the
live API (`totalDurationSec`, recorded video only). Every course today is owned by the DEL platform account
(`InstructorProfile.isPlatform`, `commissionBps` 10000): there are **no independent instructor courses** in the catalogue.
Payments are **live** (`GET /api/payments/mode` → `{"mode":"live"}`). Nothing here changes a price; "Proposed" is a
recommendation awaiting the owner.

## Published (on sale or free today)

| Course | Status | Current | Prior decision / rationale | Recorded h | Proposed regular | Launch/promo | Δ | Reason | Membership |
|---|---|---:|---|---:|---:|---|---:|---|---|
| AI for DevOps on AWS: From Fundamentals to Production | published | $99.99 | $99.99 set at launch (COURSE_CATALOG) | 8.4 | **$79.99** | — | −$20 | 8–15 h band ($59.99–79.99); LLMOps lessons still being added; return to $99.99 only if it passes ~15 h with the LLMOps module complete | included |
| AI for DevOps on Azure: From Fundamentals to Production | published | $99.99 | same | 8.6 | **$79.99** | — | −$20 | keep the AWS/Azure pair equal | included |
| AI-Powered DevOps Automation with n8n | published | $29.99 | "$29.99 now, $49.99 after the AI lessons" (COURSE_CATALOG) | 6.0 | **$49.99** | — | +$20 | the AI lessons (n21–n23) are delivered; 22 lessons, 20 labs, 251 quiz questions, 4 module assessments: matches the prior plan and the 4–8 h band | included |
| Introduction to Artificial Intelligence for DevOps | published | Free | free gateway (owner) | 1.6 | Free | — | 0 | free commitment | free |
| Visual Studio Code Masterclass for DevOps and AI | published | Free | free (owner) | 1.3 | Free | — | 0 | free commitment | free |
| Computer and Internet Basics for Using AI (AIE 0) | published | Free | free path (owner) | 0.5 | Free | — | 0 | AI for Everyone is free | free |

## Coming soon (not purchasable; proposed prices shown as "launch price")

| Course | Current label | Prior decision | Planned h | Proposed regular | Launch | Reason | Membership |
|---|---:|---|---:|---:|---|---|---|
| AI-Powered Terraform on AWS: From Beginner to Advanced | $49.99 | $49.99 at launch, $69.99 once complete (owner) | ~19.3 | $69.99 when complete | $49.99 while incomplete | keep the owner's decision; at 19 h it could justify more, but the owner chose $69.99 | included |
| AI-Powered Terraform on Azure: From Beginner to Advanced | $49.99 | same | ~19.3 | $69.99 | $49.99 | pair | included |
| AI-Powered DevSecOps on AWS: From Beginner to Advanced | $99.99 | $99.99 (owner approved) | ~34.3 | $99.99 | — | comprehensive band | included |
| AI-Powered DevSecOps on Azure | $99.99 | same | ~34.5 | $99.99 | — | pair | included |
| AI-Powered LLMOps, AgentOps and AIOps on AWS | $99.99 | $99.99 (owner approved) | ~16.3 | $99.99 | — | **not in the brief**; borderline band (15–30 h), keep the approval | included |
| AI-Powered LLMOps, AgentOps and AIOps on Azure | $99.99 | same | ~16.4 | $99.99 | — | pair | included |
| AI Agents & CLI Masterclass (plan, not on the site) | — | $49.99 (+ $29.99 launch sale proposed) | ~9 | $49.99 | $29.99 sale with end date | brief says $39.99; the plan grew to 39 lessons / ~9 h | included |
| Prepare for AWS Certified AI Practitioner (AIF-C01) | $29.99 | $29.99 (owner approved) | ~7 | $29.99 | — | fundamentals | included |
| Prepare for Microsoft Azure AI Fundamentals (AI-901) | $29.99 | $29.99 (approved) | ~6 | $29.99 | — | fundamentals | included |
| Prepare for Microsoft Azure AI Apps and Agents Developer Associate (AI-103) | $49.99 | $49.99 (approved) | ~14 | $49.99 | — | associate | included |
| Prepare for AWS Certified Generative AI Developer – Professional (AIP-C01) | $49.99 | $49.99 (approved) | ~12 | $49.99 (brief: $69.99) | — | brief's "professional $69.99" contradicts the owner's approval of the same day; keep $49.99 unless the owner re-decides | included |
| K9s Masterclass | Free | free (owner) | ~1.5 | Free | — | free | free |
| Security Fundamentals for DevSecOps and AI | Free | free (owner) | ~1.2 | Free | — | free | free |
| Introduction to AI Agents & CLI Tools (plan) | — | free | ~1.5 | Free | — | free | free |
| AI for Everyone 1–7 | Free | free, revisit 6 and 7 after launch (owner) | 0.6–1 each | Free | — | free path; 0–3 and 2 free permanently | free |

## Findings

- **Only 3 paid courses are available today** (AWS, Azure, n8n: $229.97 at current prices, about 23 h). 16 courses are
  Coming soon. A $249.99 annual membership would cost more than buying everything sold today.
- **Independent instructors:** none in the catalogue, so a subscription instructor pool has nothing to pay yet.
- **Inconsistencies in the brief:** AIP-C01 is "professional" in the brief ($69.99) but approved at $49.99; the brief has
  no AI Ops courses; it lists the agents masterclass at $39.99 vs the planned $49.99; "eight beginner AI courses" are the
  AI for Everyone path (all free, approved).
- **Duplicates / shared content:** AWS/Azure pairs share 70–74% of lessons by design (separate enrolments); the free intro
  and the masterclasses share foundation videos. Pricing stays per course; a buyer of both clouds gets no discount today
  (no bundle feature) — see decisions.
