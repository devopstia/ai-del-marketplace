# Course introduction videos: register and approvals

Standard: `docs/COURSE_STANDARD.md` §4a (owner 2026-11-28). Every course's intro is scored here before it is published.
Minimum 90/100; inaccurate claims, broken demos, poor audio, misleading descriptions or unlicensed assets fail regardless.

Weights: coverage 20 · visual/animation 20 · marketing 15 · projects 15 · narration/audio 10 · engagement 10 · branding 5 · CTA 5.

**From 2026-12-08 (owner; AGENTS rule 52, §4a "Visual standard for new introductions"), for newly planned intros and trailers only:**
visual/animation scores 0 for a screenshot-led video, and any cut-off or unreadable screenshot, visuals out of sync with the
words, or a mispronounced term (AI, AWS, product names) fails the intro regardless of the total. **Owner 2026-12-08: existing intros
are replaced too** (25 published welcomes and trailers in 17 live courses; list in courses/VIDEO_IMPROVEMENT_PLAN.md track 2).

## Audit 2026-11-28 (frames sampled across each video, captions read against the curriculum)

| Course | Current intro | Length | Score | Verdict | Main gaps |
|---|---|---|---|---|---|
| AI-Powered DevOps Automation with n8n | `18-automation-n8n/00-n0-n8n-course-intro` (live, CR-001) | 3:39 | 58 | replace | Slide-style scenes with a lot of empty space; small screenshots; roadmap is four module titles; no real workflow footage (PR → AI review → Mattermost); no materials shown; no enrol CTA. Target 5–8 min |
| AI for DevOps on AWS | `24-ai-devops-aws/00-intro-ai-for-devops-aws` (CR-015, held, not published) | 2:26 | 60 | replaced by CR-300 (92, approved) | Clean and accurate but static: small app screenshots, a 4-item roadmap, no prompt engineering / LLMOps / websites / n8n project footage, no CTA. Target 8–12 min |
| AI for DevOps on Azure | `25-ai-devops-azure/00-intro-ai-for-devops-azure` (CR-016, held) | 2:22 | 60 | replace | Same as AWS on Foundry. Target 8–12 min |
| Introduction to AI for DevOps (free) | `23-intro-ai-devops/00-intro-ai-for-devops` (CR-014, held) | 2:05 | 62 | replace | Good hook (83 vs 16 minutes) but short; must show the real demos and the path to the masterclasses. Target 4–6 min |
| VS Code Masterclass (free) | `22-vscode/00-vsc-00-course-intro` (CR-017, held) | 2:03 | 60 | replace | Static; must show shortcuts, remote development, Git and AI assistants in action. Target 3–5 min |
| Terraform on AWS / Azure (planned) | none yet | – | – | new | Planned in `courses/terraform/`; intro recorded last, once the modules exist |

The held intros stay out of the plans until their premium version passes; nothing is published below the bar.

## Requests
CR-300–CR-305 in `courses/CONTENT_REQUESTS.md`.
CR-1218 (2026-12-02, owner "ask for it"): AWS Certified AI Practitioner (AIF-C01) prep trailer, 3–5 min, `46-prep-aif-c01/00a-paif-course-trailer`; first lesson of module 0; launch waits for it (≥90/100).
CR-1223 (2026-12-02, owner): AI-901 prep trailer, 3–5 min, `47-prep-ai-901/00a-p901-course-trailer`, same brief.
CR-700 (Security Fundamentals intro) and CR-1228 (Use AI Safely intro, `33-aie-2-safety/00-intro-use-ai-safely`): priority 2026-12-02 for same-day launch.

## Approved

### AI for DevOps on AWS: CR-300, `24-ai-devops-aws/00-intro-ai-for-devops-aws`, 8:13: **92/100, approved 2026-11-28**
Reviewed: 24 frames across the video plus section boundaries, full captions (1,176 words), the CTA frame, loudness/peaks from GEN's validate.

| Criterion | Weight | Score | Notes |
|---|---|---|---|
| Coverage | 20 | 19 | All 13 modules from plan.json on an animated road, each with a real clip, LEARN/BUILD/TOOLS; "being added" said honestly for websites, CI/CD labs, LLMOps |
| Visual / animation | 20 | 17 | 2.5D windows, flows lit on the spoken word and held; v2 fixes visible. Minus: ~0.5 s empty background at section changes, one clip reused for ~20 s in "What you get", engine limited to 30 fps |
| Marketing | 15 | 13 | 3 a.m. hook, why it matters, six concrete outcomes, no career or income promises |
| Projects | 15 | 15 | Real footage: Bedrock least privilege, RAG with sources, Kubernetes agent, 83 vs 16 min outage, n8n + Mattermost, MCP, 21-container RAG platform |
| Narration / audio | 10 | 9 | −14.1 LUFS, −1.9 dBTP, speech match 0.976; music-free (owner's choice) |
| Engagement | 10 | 9 | Pace keeps moving; materials shown for real (lab ZIP, slides, quiz, destroy) |
| Branding | 5 | 5 | DEL mark, palette, sample certificate clearly labelled fictional |
| CTA | 5 | 5 | Course name, Enroll now, site address |

Placement: first lesson of the AWS course (role intro, free preview, promo video); publishes at the next sign-in.

### n8n: CR-302, `18-automation-n8n/00-n0-n8n-course-intro`, 5:27: **92/100, approved 2026-11-28** (after one fix round)
Quality ≈ 92 (light workflow-canvas identity, real footage, no empty frames, honest AI-drafts message), but two facts were
wrong: "21 lessons" (spoken ~1:02, roadmap header ~2:10, stats card ~4:15) — the course has 22 lessons after the intro —
and "19 hands-on labs" — 20 lessons have a lab. Correct as delivered: 251 quiz questions, 4 module assessments, 42-question
final, 3 scenarios. Re-check on redelivery; numbers must come from the plan and folders at build time.
Redelivered with "22 lessons" in the narration, roadmap header and stats card (checked in captions and frames). Scores:
coverage 19 · visual 18 · marketing 13 · projects 15 · audio 9 · engagement 9 · branding 5 · CTA 4 = 92. Replaces the live
intro in place (same lesson id) at the next sign-in. GEN now derives every count from the plans at build time
(`course-facts.mjs`, build fails on a mismatch); it already caught "eleven module assessments" in the Azure draft (10).

### Introduction to AI for DevOps: CR-303, `23-intro-ai-devops/00-intro-ai-for-devops`, 4:05: **91/100, approved 2026-11-28** (after a layout fix)
Content accurate (counts match the plan; "no cloud account" true via BYOK; audience statement fits a technical-beginner
course). ≈ 88: three text collisions: title/subtitle touching at ~1:00, kicker covered by the floating window at ~1:40 and
~2:30. Re-check on redelivery.
Redelivered with the three collisions fixed (checked frames ~1:00, ~1:40, ~2:30). Scores: coverage 18 · visual 18 · marketing
14 · projects 14 · audio 9 · engagement 9 · branding 5 · CTA 4 = 91. GEN added a layout check (kicker band reserved,
windows placed below it, overlap fails the build). Note: the live n8n intro (CR-302) had one kicker-under-window frame too;
GEN is re-recording it; replace at the next sign-in.

### AI for DevOps on Azure: CR-301, `25-ai-devops-azure/00-intro-ai-for-devops-azure`, 8:16: **92/100, approved 2026-11-28**
Mirrors the approved AWS intro with Azure footage and facts ("Microsoft Foundry"; 13 modules, 10 module assessments, final,
3 scenarios, all derived from the plan and checked by GEN's build); honest "being added" lines; portal footage blurred (account,
keys). Scores: coverage 19 · visual 17 · marketing 13 · projects 15 · audio 9 · engagement 9 · branding 5 · CTA 5 = 92. Note: one
quiz clip from an older Foundry lesson still shows "Azure AI Foundry" in that lesson's own frame (pre-rename); acceptable.
First lesson of the Azure plan (intro, preview, promo); publishes at the next sign-in.

**2026-11-28 layout follow-up:** GEN's extended layout check (icons must sit inside their nodes and never touch labels; kickers
never under windows) found: CR-302 n8n s07/s08 (person icon over labels) and CR-300 AWS s04, s11–s16 (kickers under windows,
from before the stage safe area). Both are being re-recorded in place (content and counts unchanged) and will replace the live
versions at the next sign-in. CR-301, CR-303 and CR-304 pass the check.

- 2026-11-28: CR-302 n8n intro redelivered (5:27, replaced in place): person icon centred in its node in the AI incident triage and AI PR review flows, labels readable (frames 2:44, 3:17 checked); layout-check now fails icons outside their node or over a label. Score stays 92; ready for the next sign-in.

- 2026-11-28: CR-300 redelivery (8:13): s04, s10–s16 fixed, "Nine live automations" now matches the plan; SENT BACK: the certificate scene (~6:40–6:51) kicker "YOUR CERTIFICATE" is still covered by the certificate image (layout-check missed media/animated elements).

- 2026-11-28: CR-304 VS Code intro (3:11, replaces CR-017 in place, same lesson id): window-map identity distinct from the other intros; counts (3 modules, 6 lessons + intro), assessments (module 3, final, 2 scenarios) and "Remote: explained, hands-on being added" verified against the plan and the live course; layout-check extended to media; no hold >8 s. Score 91/100 (short course, 3-5 min band; -4 no project footage beyond the toolbox health check, -3 roadmap shown as a list, -2 music none). Validated; uploads at the next sign-in.

- 2026-11-28: CR-300 redelivered (8:13, sha256 cedc5c8f…): certificate scene re-recorded inside the safe area, "YOUR CERTIFICATE" fully clear, sample band kept; extended layout-check covers all media. VALIDATED, score 92; uploads at the next production sign-in with CR-304 and CR-064.

- 2026-11-28: CR-500 K9s intro (3:33): hook on real lesson footage, why K9s, animated 4-module roadmap with a real clip per lesson, how lessons work, materials (lab, 5 cheat sheets, quizzes, clean-up), audience + prerequisites ("a K9s course, not a Kubernetes course"), outcomes, free CTA. Facts verified: 11 lessons + intro in 4 modules, about an hour (60.2 min total). Score 91/100 (short course band; -4 no music, -3 roadmap pace dense, -2 no learner-facing project framing). Validated; waiting for its QA gate row.

### Security Fundamentals: CR-700, `39-devsecops-foundations/00-intro-devsecops-foundations`, 3:30: **92/100, Video QA PASS 2026-12-02**
Counts on screen match the course (12 lessons, 61 quiz questions, 3 printables, sample certificate labelled). Placement: first lesson (role intro, free preview); uploads at the next sign-in, then the owner's launch.

### AWS Certified AI Practitioner (AIF-C01) prep: CR-1218, `46-prep-aif-c01/00a-paif-course-trailer`, 4:46: **91/100, Video QA PASS 2026-12-02** (video repo 183024f)
Coverage 19 · visuals 17 · marketing 14 · projects 13 · audio 9 · engagement 9 · branding 5 · CTA 5. Disclaimer spoken and on screen; no AWS logos, price or pass guarantee; mock screen labelled "Illustration". Placed first in module 0 (role intro, preview; plan `intro.folderPattern`); the official-page lesson 00 stays second, same id. Follow-up: re-record the "41 video lessons" line once labs CR-1219–1222 join (45 lessons).

### Use AI Safely: CR-1228, welcome `33-aie-2-safety/00-intro-use-ai-safely` (2:40) **91/100** + promo `33-aie-2-safety/promo-trailer` (3:12) **92/100**, Video QA PASS 2026-12-02 (video repo 73a4845)
First course delivered in the two-version standard (§4a): welcome lesson first in the course (role intro, preview), promo trailer as the course page video only (`intro.promoFolder`). Launch waits for the R-617-1 one-line fix in 02-privacy-settings.
