# Handover: course creation and publishing

Read this first when you pick up course work (any agent, any session). Owner 2026-11-27: nothing important may live only
in a chat or a context window.

1. **Read, in order:** `docs/COURSE_STANDARD.md` (the standard, incl. §3a presentation) →
   `docs/COURSE_PLATFORM_REFERENCE.md` (how it is built) → `courses/COURSE_STATUS.md` (where
   each course is) → `courses/CONTENT_REQUESTS.md` (open requests and who owns them) → `courses/LESSONS_LEARNED.md` → the
   course's `plan.json`. Skill: `.claude/skills/del-course-publisher/SKILL.md`.
2. **Talk to the other agent through the register.** Write or update the request in `CONTENT_REQUESTS.md` first, then send
   the other session a short message naming the request ids (Claude Code `SendMessage`; `ListAgents` shows the sessions:
   the generation agent's session is named `ai-videos…`). Record its answer in the request's Log.
3. **Production access:** see the skill's "Production upload: how it works". Never store passwords, one-time codes or
   recovery codes anywhere; ask the owner to sign in.
4. **Before "done":** every line of `courses/QA_CHECKLIST.md`. Ideas for the platform: `docs/IMPROVEMENTS.md`.
5. **Before you stop:** update `COURSE_STATUS.md`, the request statuses, `LESSONS_LEARNED.md`; commit; say in your final
   message what is waiting and on whom.

## Now (2026-12-08): new courses, and the standard for every new first video
- **New courses planned:** 7 free AI tool courses (`courses/free-ai/build_tool_plans.py`, CR-1417…1485; AI code editor parked) and
  12 paid beginner courses (`courses/beginners/build_plans.py`, CR-1486…1549; titles say "for Beginners"; the seven "<Tech> for
  Beginners" reuse their full course's lessons). All Coming soon.
- **Every NEW trailer, cover video and welcome follows AGENTS rule 52 / COURSE_STANDARD §4a "Visual standard for new
  introductions":** animation-led storytelling, never a screenshot tour, any screenshot whole and readable (never cut off),
  visuals in sync with the words, value and outcomes clear, American English with AI = A-I and AWS = A-W-S. Existing intros are
  kept unchanged. Older videos' pronunciation is being ASSESSED only (owner 2026-12-08): nothing is re-voiced until the owner
  approves the recommendations.

## Now (2026-11-28): AI for Everyone, free courses for absolute beginners
- Eight free courses (0 optional warm-up, 1–3 core path, 4–7 electives), 67 lessons, about 5.6 h; plan, folders and the
  reuse map in `courses/ai-for-everyone/AI_FOR_EVERYONE_PLAN.md`; requests CR-600–CR-682; plans `courses/aie-*/plan.json`
  (Coming soon, every lesson planned). Waves: 1 = courses 0–3, 2 = 6 and 4, 3 = 5 and 7. Level rules: COURSE_STANDARD §1a.
- Before the first upload: create the category "AI for Everyone" (`ai-for-everyone`) in production.

## Now (2026-11-28): AI operations masterclasses (planning only)
- LLMOps, AgentOps and AIOps on AWS / on Azure, MLOps essentials as a module; AssistOps hands-on system. Everything in
  `courses/aiops/` (generator in `courses/aiops/generator/aiops_gen.py`). Not to be recorded until the owner approves (AGENTS 43).
- The LLMOps strand folders `26-llmops/07…19` (CR-062…074) are proposed in AIOPS_LESSON_FOLDERS.md: GEN to confirm.

## Now (2026-11-28): DevSecOps courses (planning only)
Free Security Fundamentals + AI-Powered DevSecOps on AWS / on Azure: everything in `courses/devsecops/` (plan, curricula with
every lesson, research register, licence/cost matrix, reuse inventory, ShopStack architecture, folder table), plans
`courses/devsecops-*/plan.json` (dry-run clean), requests CR-700–CR-987, AGENTS rule 42. **Nothing is recorded, built or
created on the site until the owner approves.**

## Certification prep courses (owner 2026-11-28)
Prep courses follow COURSE_STANDARD §4b / AGENTS rule 44: module 0 walks through the official exam pages in a real browser;
every official objective is mapped (`courses/certifications/OBJECTIVE_MAP_<exam>.md`) and taught; re-verify every 6 months.
Plan: `courses/certifications/PREP_COURSES_PLAN.md`; regenerate with `courses/certifications/generator/prep_gen.py`.

## Now (2026-11-28): AI Agents & CLI courses (planning only)
- Free intro + premium masterclass; every CLI lesson closes a real StatusDesk ticket with tests and a reviewed PR. Start at `courses/ai-agents-cli/AGENTS_CLI_PLAN.md`; tool facts in TOOL_MATRIX.md (VERIFY items checked on official pages before recording; Amazon Q Developer CLI is now Kiro CLI). Owner's `models-cli/agents-cli` image is the basis of the course container (never copy `google-gemini/README.md`: it holds a credential). AGENTS rule 46.

## Course development workflow (owner 2026-11-28, permanent): plan first, Coming soon, fill progressively
New courses are created in full on the site as **Coming soon** before recording (every module and lesson, cover,
description), then each delivery fills its existing planned lesson; launch (Published) only when complete and approved.
GEN delivers into the exact lesson folders listed in the course's curriculum doc. Details: COURSE_STANDARD §3e, AGENTS 39.

## Now (2026-11-28): K9s Masterclass (free, ~87 min)
- **A K9s course, not a Kubernetes course** (AGENTS rule 38). 12 lessons, 4 modules, K9s v0.51.0 on Minikube, five
  mandatory cheat sheets/guide. Everything in `courses/k9s/K9S_CURRICULUM.md`; requests CR-500–CR-521. GEN records with the
  lab package in `courses/k9s/lab/` (UPLOAD builds and verifies it).

## Now (2026-11-28): Terraform masterclasses, Terragrunt inside (planning)
- **AI-Powered Terraform on AWS / on Azure: From Beginner to Advanced**: titles and price ($49.99 → $69.99) approved.
  **Terragrunt is part of both courses** (owner: "terragrunt should be added into AWS and Azure terraform course"): module
  16 "Terraform at scale with Terragrunt"; Kubernetes moved to module 17, the capstone to 18 (request ids unchanged).
  Now 19 modules, **104 videos, ~19 h 17 min per course**; 42 shared + 62 × 2 cloud = 166 videos to record.
  Plan, inventory, curricula and code in `courses/terraform/` (start at `TERRAFORM_MASTERCLASS_PLAN.md`).
- **Latest versions everywhere** (Terraform 1.17.x, aws ~> 6.0, azurerm ~> 5.0, Terragrunt 1.x, `use_lockfile`, HCP
  Terraform, EKS access entries); 24 of the owner's failing folders fixed in `code/owner-updated/`, all 45 fixes in
  `CONTENT_INVENTORY.md` › Fixes.
- Requests CR-129 … CR-299: CR-282 … CR-295 = module 16; superseded: CR-129/130 (premium intros, CR-300+), CR-202/203
  (old 9.4), CR-293, CR-296 … CR-299. **Not sent to GEN**: the recording order waits for the owner's OK (plan § 5, § 11).
- **Waiting on the owner:** the recording order, the training domain (lesson 11.6). Budget: estimate, log, destroy; no
  owner pause; the $100/month alarms remain.

## Earlier (2026-11-28): AI website development
- Both masterclass plans have a new module "Build and ship websites with AI" (after the cloud's AI applications
  module; the S3 help-site lab (AWS) and the Foundry full-stack chat app (Azure) moved into it with their ids) and a
  "Build websites and digital products with AI" description section. Sync AWS and Azure to production and publish
  together with the prompt-engineering and LLMOps changes (owner asked to publish updates). New sections are created;
  moved lessons keep their ids.
- Requests CR-105–CR-128 sent to the video agent. **Blocked on the owner:** the training domain (CR-111, CR-112 and the
  custom-domain parts of CR-116/117); recommended one training domain (~$12–15/yr) with a subdomain per project.
- A **global priority order** across all open CRs is proposed to the owner (see `CONTENT_REQUESTS.md` › Status) and
  not yet sent to the video agent.

## Earlier (2026-11-28): prompt engineering
- Both masterclass plans have a new module "Prompt engineering for DevOps" and a description section (commit on
  `feat/course-catalog`); sync AWS and Azure to production and publish (owner asked to publish updates). The section
  rename/insert is safe: new section, tm4 moves with its id.
- Requests CR-077–CR-104 sent to the video agent; CR-018/019 merged into them.

## Earlier (2026-11-27, night): AI for DevOps catalogue
- Four new courses are planned (`courses/COURSE_CATALOG.md`) and exist on **staging as drafts** with every lesson that
  exists today (ids in `COURSE_STATUS.md`); nothing in production yet. Production needs the categories `cloud-ai`,
  `ai-foundations` and `developer-tools` first, then a sync with the owner's sign-in, then the owner's approval.
- Paid prices ($99.99 AWS/Azure) need the owner's go-ahead before enrolment opens; the cloud courses' exclusive content is
  still thin (~45–50 min each) until CR-021–CR-041 arrive.
- GEN accepted CR-014–CR-047 (order and throughput in `CONTENT_REQUESTS.md`); VS Code follows the owner-approved 32-lesson
  curriculum in GEN's repo; CR-033 declined; CR-006 waits for the owner's GitHub token.
- Covers: plans name `blueprint-*` templates; they render once the covers release is deployed (staging reported
  "no cover template found" until then).

## Earlier (2026-11-27, evening)
- **Production** runs release `2b84e9593d77`; live purchase test passed ($4.99). The owner set the price to **$29.99**
  ($49.99 later); the production sync for price + new copy + quiz names + lab 01 needs a fresh owner sign-in (the
  owner signing in in a browser ends the upload session: ask them to stay signed out during uploads).
- **main** (local only, not pushed, not released) now also holds: Academic certificate, Corporate receipt, login logo
  (white disc), Teach page without public earnings, dashboard phase 1 (/studio). The owner's local site
  (127.0.0.1:3000) runs it. Next release needs the owner's "deploy to production".
- Dashboard phase 3 (/admin) is being built on `feat/dashboard-admin`; phase 2 (Student) waits.
- New course folders arrived: intro, GitHub PR, AWS automation (see COURSE_STATUS).
- **LLMOps (2026-11-28):** curriculum in `COURSE_CATALOG.md` › LLMOps, requests CR-056–076 with the $100/month budget rule; AWS/Azure plans have the renamed LLMOps module and description section (state files carry the section id under the new title); sync to production with a session, then publish.

## Coming soon (owner 2026-11-28, AGENTS rule 39)
Every planned course is published as **Coming soon** from its plan, labelled, until launch: set `course.comingSoon: true`
and a top-level `roadmap` (`[{ module, lessons: [titles] }]`), keep `sections` to recorded lessons only, and publish in
session mode. Never submit or approve a coming-soon course; the owner launches it (Super Admin › Coming soon › Launch now).

## Complete step-by-step videos (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Hands-on lessons are uploaded only when they pass the video repository's `docs/VIDEO_PRODUCTION_STANDARDS.md` §6 checklist and
§7 independent reproducibility test (Video QA agent, recorded in `docs/VIDEO_REVIEW_REPORT.md` there). Corrected videos replace the published ones (owner 2026-11-28) once the gate row shows §6 PASS + §7 PASS or "N/A: concept"; same lesson id, progress kept. Before uploading a hands-on lesson, confirm: QA verdict PASS with the reproducibility test,
lifecycle shown (intro → prerequisites → setup → implementation → verification → clean-up), secrets/webhooks shown masked, lab ZIP
with code + README + `.env.example`, slides, quiz.

Gate table: `/home/tia/work/ai-videos/projects/ai-devops/docs/VIDEO_REVIEW_REPORT.md` (one row per hands-on lesson: CR, folder, §6 PASS/FAIL, §7 PASS/FAIL/not run, date). Check the row before every hands-on upload. Order: CR-064, CR-156, CR-158 first, then new deliveries, then the backlog.

## Pacing (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Before uploading a hands-on lesson, confirm its gate row includes the pacing items: commands explained, typed readably, held on screen 3–5 s (5–10 s if long), output readable and explained, pauses; files and console navigation shown at readable size; `COMMANDS.md` in the lab ZIP. Expect older terminal scenes to be re-recorded for pacing; replacements follow the usual gate.

## Simple demonstrations (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Code labelled application (developers, high level) / DevOps (step by step) / shared; simplest app for the objective; simple → intermediate → advanced; simplicity checklist in the §6 gate. A published video replaced for a SIMPLIFICATION or RESTRUCTURING correction needs the owner's approval of the correction plan first; other corrections still replace once the gate passes.

## 2026-11-28: corrections paused, new production first (owner, in the video session)
Owner: "Let move on with other videos and we will correct those later." Corrections of existing (published) videos under rules 53/54/55 are paused; the video repo's VIDEO_REVIEW_REPORT.md stays the to-do list. New production: LLMOps CR-070, 066, 067, 069, 071–074; Terraform CR-140 then week T1; AI for Everyone; Security Fundamentals; the AWS/Azure CLI setup lesson then AIF-C01 prep (module 0 first); DevSecOps wave 1 (ShopStack lab, S00, S01, S24, S02, S25, S03–S06). New videos follow rules 53/54/55 and pass the QA gate before upload. Held new lessons (CR-064, CR-065, CR-142/156/158, K9s) stay held until their gate rows pass.

**Course page byline (owner 2026-12-01): no "Designed by" on any course.** Plans never set `course.taughtBy`; every course shows "Created by DevOps Easy Learning" only. Cleared on all 34 courses on production the same day.
