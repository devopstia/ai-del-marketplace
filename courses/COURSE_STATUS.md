# Course status

One row per course, kept current by the Course Upload Agent after every sync (owner 2026-11-27). Details per course:
`courses/<slug>/plan.json` (the source of truth), `state.<env>.json` (ids), `reports/` (each run). Open requests:
`courses/CONTENT_REQUESTS.md`. How to continue: `courses/HANDOVER.md`.

## AI-Powered DevOps Automation with n8n (`courses/n8n-automation`, source `18-automation-n8n`)
| | Staging | Production |
|---|---|---|
| Course id | `cc53b627-6390-44e1-97c6-577eaa88fd9d` | `bd30f93e-293d-42b4-89b8-121f1826531c` |
| URL | https://staging.ai-devopseasylearning.com/courses/ (draft revision pending) | https://ai-devopseasylearning.com/courses/ai-powered-devops-automation-with-n8n |
| Status | published; update (new title, lesson 18, quizzes) waiting as a draft revision | **published** 2026-11-27 (owner approved) |
| Price | $15 | **$29.99** (owner 2026-11-27, after the live test at $4.99); plan: **$49.99** once the new AI lessons (CR-001, CR-004–CR-010) are in and there are ~10 good reviews |
| Content | 4 modules, 15 video lessons (3 h 53 min), 12 quizzes (48 questions), 15 slide PDFs, 12 labs, captions on all | same |
| Previews | 01 and 06 | same |
| Last sync | 2026-11-27 02:06 UTC | 2026-11-27 02:53 UTC |
| Waiting | lesson 01 lab (CR-002); new course copy (merged to main 2026-11-27) | "Designed by Tia" and the description fix are live (release 2b84e9593d77); the new copy, Quiz names and lab 01 need a production sync (owner sign-in) → draft revision → owner approves |
| Live payments | — | **Live purchase test passed 2026-11-27**: $4.99 order paid, enrolment created (source purchase), DEL keeps 100% (Stripe fee $0.44, net $4.55, instructor share $0). Checkout now turns off Stripe Managed Payments per session (release 2b84e9593d77). Receipt email unconfirmed: SES still in sandbox (IMPROVEMENTS #1) |

Gaps and new content: CR-001 … CR-013 in `CONTENT_REQUESTS.md`. New folders in the source (2026-11-27): the intro
`00-n0-n8n-course-intro`, `09-n7-n8n-github-pr-live` and `11-n11-n8n-aws-automation-live` (the last two still without
labs): to be reviewed, added to the plan in their place, synced to staging, then production.

Production update **submitted 2026-11-27 05:59 UTC** (draft revision f2088294, in the Review queue): price $4.99 → **$29.99**,
rewritten course page, module renames, lesson renames and summaries, re-recorded 01–03 videos with 12 new quiz
questions (15 quizzes, 60 questions), lesson 01's lab, previews 01 + 17. Goes live when the owner approves.

# AI for DevOps catalogue (owner brief 2026-11-27)
Catalog: `COURSE_CATALOG.md`; source inventory: `INVENTORY.md`. Shared videos are uploaded once per environment (`media.<env>.json`).

## AI for DevOps on AWS: From Fundamentals to Production (`courses/ai-for-devops-aws`)
| | Staging | Production |
|---|---|---|
| Course id | `f26f445e-5f71-48ff-b68d-92d8b6db5a71` | not created |
| Studio | https://staging.ai-devopseasylearning.com/studio/courses/f26f445e-5f71-48ff-b68d-92d8b6db5a71 | — |
| Status | **draft** (not submitted) | — |
| Price | $99.99 (planned; paid enrolment only after the owner approves) | same |
| Content now | 31 lessons from the source groups (see `COURSE_CATALOG.md`); planned lessons in `CONTENT_REQUESTS.md` | — |
| Cover | `blueprint-aws` (template arrives with the covers release) | — |
| Waiting | owner preview; the CRs listed in the catalog; production categories | owner sign-in, categories, approval |

## AI for DevOps on Azure: From Fundamentals to Production (`courses/ai-for-devops-azure`)
| | Staging | Production |
|---|---|---|
| Course id | `6324aab5-2d84-4d12-b32d-74ba1bd85d0f` | not created |
| Studio | https://staging.ai-devopseasylearning.com/studio/courses/6324aab5-2d84-4d12-b32d-74ba1bd85d0f | — |
| Status | **draft** (not submitted) | — |
| Price | $99.99 (same) | same |
| Content now | 30 lessons from the source groups (see `COURSE_CATALOG.md`); planned lessons in `CONTENT_REQUESTS.md` | — |
| Cover | `blueprint-azure` (template arrives with the covers release) | — |
| Waiting | owner preview; the CRs listed in the catalog; production categories | owner sign-in, categories, approval |

## Introduction to Artificial Intelligence for DevOps (`courses/intro-ai-for-devops`)
| | Staging | Production |
|---|---|---|
| Course id | `5b3a97b2-344c-4bc8-bc50-9afad66f4383` | not created |
| Studio | https://staging.ai-devopseasylearning.com/studio/courses/5b3a97b2-344c-4bc8-bc50-9afad66f4383 | — |
| Status | **draft** (not submitted) | — |
| Price | Free | same |
| Content now | 23 lessons from the source groups (see `COURSE_CATALOG.md`); planned lessons in `CONTENT_REQUESTS.md` | — |
| Cover | `blueprint-ai` (template arrives with the covers release) | — |
| Waiting | owner preview; the CRs listed in the catalog; production categories | owner sign-in, categories, approval |

## Visual Studio Code Masterclass for DevOps and AI (`courses/vscode-masterclass`)
| | Staging | Production |
|---|---|---|
| Course id | `c773897e-e8e8-4c11-a4e3-c75ece5f69dd` | not created |
| Studio | https://staging.ai-devopseasylearning.com/studio/courses/c773897e-e8e8-4c11-a4e3-c75ece5f69dd | — |
| Status | **draft** (not submitted) | — |
| Price | Free | same |
| Content now | 6 lessons from the source groups (see `COURSE_CATALOG.md`); planned lessons in `CONTENT_REQUESTS.md` | — |
| Cover | `blueprint-vscode` (template arrives with the covers release) | — |
| Waiting | owner preview; the CRs listed in the catalog; production categories | owner sign-in, categories, approval |

## Gateway restructure (2026-11-27, branch feat/intro-gateway)
- Free **Introduction to AI for DevOps**: 12 videos (1.4 h) in 3 modules + the text lesson "Your next step" linking to
  both masterclasses. Production currently holds the earlier 23-lesson draft: re-sync with `--prune` (draft only) after
  this branch is merged; the article is written once the AWS and Azure courses have production ids.
- **AWS** and **Azure** masterclasses: 40 videos each (5.0 h / 5.2 h), self-contained foundations, module "Automate it
  with n8n" (06, 12, 17). Re-sync production after merge (no prune needed: lessons are only added and re-ordered).
- n8n: CR-001 intro added to the plan (first lesson, preview, promo); sync after the pending revision is decided.

## LLMOps (owner 2026-11-28)
Both masterclasses' last module is now **"LLMOps: run AI applications in production"** (available: LLMOps day to day, who builds and who runs, managed or self-hosted, operating and securing) and their descriptions have an LLMOps section (available now / coming next). 21 LLMOps videos requested (CR-056–076), training cloud budget $100/month. Plan changes need a production sync (session) to go live.

## Prompt engineering (owner 2026-11-28)
Module "Prompt engineering for DevOps" added to both masterclass plans (after the vocabulary, before the cloud
services): available now tm4 plus the three instruction-file lessons from 21-claude-code (shared with VS Code); a
"Prompt engineering" section with available-now and coming-next added to both descriptions. Not yet synced to
production. Planned lessons CR-077–CR-104 (28), with the free-intro teasers CR-101/102 and the n8n lesson CR-100.

## AI website development (owner 2026-11-28)
Module "Build and ship websites with AI" added to both masterclass plans (available: the S3 help-site lab on AWS, the
Foundry full-stack chat app on Azure) and a description section (available now / coming next). 24 videos requested
(CR-105–CR-128) including a 10-template library; CR-111/112 blocked on the owner's training-domain choice. Plan
changes need a production sync (session) to go live.

## Terraform on AWS and on Azure: planning (owner 2026-11-28)
| | AI-Powered Terraform on AWS: From Beginner to Advanced | AI-Powered Terraform on Azure: From Beginner to Advanced |
|---|---|---|
| Status | **planning**; title, size and price **approved** (owner 2026-11-28) | same (full mirror of AWS) |
| Plan | `courses/terraform/TERRAFORM_AWS_CURRICULUM.md` | `courses/terraform/TERRAFORM_AZURE_CURRICULUM.md` |
| Size | 19 modules, 104 videos, ~19 h 17 min (Terragrunt = module 16, owner 2026-11-28) | same; 42 videos shared with AWS |
| Price | $49.99 at launch, $69.99 once complete and reviewed | same |
| Versions | Terraform 1.17.x, aws ~> 6.0, Terragrunt 1.x, `use_lockfile`, HCP Terraform, EKS access entries | Terraform 1.17.x, azurerm ~> 5.0 |
| Requests | CR-129 … CR-299 (Terragrunt module 16 = CR-282 … CR-295; CR-129/130, CR-202/203, CR-293, CR-296 … CR-299 superseded); not yet sent to GEN | same |
| Code | 11 lesson folders in `courses/terraform/code/` + 24 updated owner folders in `code/owner-updated/` + `code/terragrunt/aws` | 6 in `code/azure/` + `code/terragrunt/azure` |
| Waiting | owner: recording order, training domain (11.6) | same |

## K9s Masterclass (owner 2026-11-28)
**LAUNCHED on production 2026-11-29 (owner "Launch K9s now")**: published, free, 12 lessons + quizzes, 63 min of video, 3 previews, captions, lab fbb72304. Follow-ups: description still shows the old "Coming soon" paragraph on the live page (fixed in plan.json; re-sync at the next production sign-in); minor fixes R-K9S-SYS-1/SYS-4, R-505-1, R-507-1, R-500-1/2 replace videos in place when QA passes.
Free, ~87 min, 12 lessons in 4 modules, K9s v0.51.0 on Minikube. **A K9s course, not a Kubernetes course** (scope rules in
`courses/k9s/K9S_CURRICULUM.md`). Status: planning done; CR-500–CR-518 sent to GEN; lab package, covers and the course
page in progress (UPLOAD). Nothing published.

## AI for Everyone (owner 2026-11-28): free courses for absolute beginners
Approved: 8 free courses, 67 lessons (60 new, 7 re-cuts of existing videos), about 5.6 h. Plans written as Coming soon
(`courses/aie-0-computer-basics` … `courses/aie-7-small-business`), dry runs clean; requests CR-600–CR-682 sent to GEN
(wave 1 = courses 0–3). Pricing: all free; revisit courses 6 and 7 after launch with data. Not on the site yet: the
`ai-for-everyone` category must be created first.

## DevSecOps (owner 2026-11-28): planning only
| Course | Level | Price | Lessons | Length | Status |
|---|---|---|---|---|---|
| Security Fundamentals for DevSecOps and AI | absolute beginner | Free | 13 | ~1 h 20 min | Coming soon on production: 11/13 videos live (63 min); F11 + F12 delivered, waiting for QA; intro F00 (CR-700) not started (first next week). Launch checklist below |
| AI-Powered DevSecOps on AWS | technical beginner → advanced | $99.99 | 217 (161 shared) | ~34 h | planned, awaiting approval |
| AI-Powered DevSecOps on Azure | technical beginner → advanced | $99.99 | 217 (161 shared) | ~34 h | planned, awaiting approval |
Plan: `courses/devsecops/DEVSECOPS_MASTERCLASS_PLAN.md`; requests CR-700–CR-987; not on the site yet.

- 2026-11-28: **AI for Everyone course 0 (Computer and Internet Basics) complete**: all 6 lessons validated (CR-600–605), printable cards attached; publishes into its planned lessons at the next sign-in, then the course can launch on the owner's OK.

## AI operations masterclasses (owner 2026-11-28)
Planned: AI-Powered LLMOps, AgentOps and AIOps on AWS / on Azure (99 lessons each, ~16 h). Planning only; plans `courses/aiops-aws|aiops-azure/plan.json` dry-run clean; CR-1000…1097. Nothing recorded or published.

## Certification preparation (owner 2026-11-28)
Four prep courses planned with every official objective mapped (AIF-C01 69, AI-901 29, AIP-C01 98, AI-103 64): `courses/certifications/PREP_COURSES_PLAN.md`. Module 0 = official-page walkthroughs (§4b). Plans `courses/prep-*/plan.json` (Coming soon, not on the site yet). Waiting: owner approval, category, timed-mock feature.

- 2026-11-28: **AI for Everyone course 0 LAUNCHED** (Coming soon → Published, free, 6 lessons + quizzes, owner approved). Its plan now has `comingSoon: false`. Certification Prep category created; the four prep courses are Coming soon.

## AI Agents & CLI courses (owner 2026-11-28): planning only
Free "Introduction to AI Agents & CLI Tools" (9 lessons, 1 h 30) and premium "AI Agents & CLI Masterclass" (39 lessons, ~9 h, 3 reused) built around StatusDesk and a 14-ticket board; owner's models-cli agents-cli image used and improved for the container lesson and kit. Plan `courses/ai-agents-cli/AGENTS_CLI_PLAN.md`; CR-1300–CR-1349; waiting for the owner's approval.

## Complete step-by-step videos (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Hands-on lessons are uploaded only when they pass the video repository's `docs/VIDEO_PRODUCTION_STANDARDS.md` §6 checklist and
§7 independent reproducibility test (Video QA agent, recorded in `docs/VIDEO_REVIEW_REPORT.md` there). Corrected videos replace the published ones (owner 2026-11-28) once the gate row shows §6 PASS + §7 PASS or "N/A: concept"; same lesson id, progress kept. Before uploading a hands-on lesson, confirm: QA verdict PASS with the reproducibility test,
lifecycle shown (intro → prerequisites → setup → implementation → verification → clean-up), secrets/webhooks shown masked, lab ZIP
with code + README + `.env.example`, slides, quiz.

### Security Fundamentals launch checklist (prepared 2026-12-01)
Checked now: page text matches the curriculum (all 7 "What you'll learn" points have a lesson; glossary PDF in F01, checklist PDF in F12, HTTPS card in F06; "about 80 minutes" = 63 min live + F11 6:41 + F12 6:04 + ~3 min intro); 3 free previews; 3 related courses; sharing banner set; F11 captions free of links to unreleased AIE lessons.
At launch (only after the owner's OK): F11 + F12 + intro pass QA and are uploaded; intro scored ≥90/100 (INTRO_VIDEOS.md); remove the "**Coming soon.** …" paragraph from the description and set `course.comingSoon: false`; sync; submit + approve; check the page, a preview and the sharing card as a visitor; "Notify me" sends one launch email.


## Free AI tool courses (owner approved 2026-12-08): 7 courses, 69 planned lessons, CR-1417 … CR-1485
| Course | Plan | Wave | Lessons | Status |
|---|---|---|---|---|
| Gemini Notebook for Beginners (formerly NotebookLM) | `courses/free-gemini-notebook` | 1 | 10 | planned; requested from the video team |
| Perplexity Explained: AI Search You Can Check | `courses/free-perplexity` | 1 | 9 | planned; requested |
| Microsoft Copilot for Beginners | `courses/free-copilot` | 1 | 10 | planned; requested |
| Canva AI for Beginners | `courses/free-canva-ai` | 2 | 10 | planned; requested |
| Claude for Everyday Work (18+) | `courses/free-claude` | 2 | 10 | planned; requested |
| Meta Muse Explained | `courses/free-meta-muse` | 2 | 10 | planned; requested |
| Run AI on Your Own Computer (technical beginner) | `courses/free-local-ai` | 3 | 10 | planned; requested |
AI code editor course: PARKED (owner 2026-12-08). Covers: branch `feat/free-tool-covers` (not yet released); the courses are
created on production as Coming soon after the covers are released.

## Paid beginner courses (owner approved 2026-12-08; Coming soon): plans `courses/beginners/build_plans.py`
| Course | Price | Lessons | Ready | Reuses |
|---|---|---|---|---|
| AI for DevOps on AWS for Beginners | $19.99 | 19 | 17 | AI for DevOps on AWS, modules 1–5 |
| AI for DevOps on Azure for Beginners | $19.99 | 19 | 17 | AI for DevOps on Azure, modules 1–5 |
| Docker for Beginners | $19.99 | 24 | 0 | Docker masterclass, modules 1–5 |
| Kubernetes for Beginners | $19.99 | 27 | 2 | Kubernetes masterclass, modules 1–3, 5–6 |
| Terraform on AWS for Beginners | $14.99 | 24 | 10 | Terraform on AWS, modules 1–4, 6 |
| Terraform on Azure for Beginners | $14.99 | 24 | 11 | Terraform on Azure, modules 1–4, 6 |
| LLMOps for Beginners | $19.99 | 28 | 12 | AIOps on AWS, modules 2–6 |
| AI at Work for Beginners | $49.99 | 16 | 0 | new |
| Private AI for Beginners | $49.99 | 15 | 0 | new |
| AI for Small Business for Beginners | $39.99 | 15 | 0 | new |
DevSecOps on AWS and on Azure for Beginners added later the same day ($19.99; 30 lessons, 23 ready; modules 2–5 and 7). Launch offers later via campaigns; upgrade credit not built (needs pricing approval).
