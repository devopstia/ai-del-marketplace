# DevOps masterclasses: Coming soon plans (owner 2026-12-01)

Owner: "We need to get these course ready /home/tia/work/devops-master-class. Please implement and remove what is not needed.
We should only upload these as coming soon and we should not start creating video yet until I give the go ahead."

Source specs (read-only, owner's): /home/tia/work/devops-master-class/
01 Kubernetes · 02 Docker & Container Engineering · 03 CI/CD & GitOps · 04 Monitoring, Observability & SRE ·
05 Cloud Engineering on AWS · 06 Cloud Engineering on Azure · 07 Bash & Python Automation.

## What "ready" means here
- One `courses/<slug>/plan.json` per course, in the exact format of the existing plans (model: courses/terraform-aws/plan.json,
  courses/aiops-aws/plan.json; format notes in .claude/skills/del-course-publisher and docs/COURSE_STANDARD.md §3e Coming soon).
- `course.comingSoon: true`; EVERY lesson `"planned": true` (no video exists). Intro lesson first (role "intro", preview),
  at least two free previews marked, module assessments + final assessment named in the plan the way existing plans do.
- Honest, persuasive course page per docs/COURSE_STANDARD.md §3a and AGENTS rules 30/39/40/48: title, subtitle, description
  with the standard Coming soon paragraph (copy the wording used in courses/terraform-aws/plan.json), "What you'll learn",
  "Who it's for", requirements, objectives naming the technologies, level, `related` (only real course slugs).
- Plus `courses/<slug>/CURRICULUM.md`: module list with lesson titles and one-line purpose, what was REMOVED from the
  owner's spec and why, reuse of existing lessons, environment/cost notes, open questions for the owner.
- No `priceCents` decision: set `"priceCents": null` and add an owner question (the owner sets prices). No cover/share
  decision: leave `cover`/`share` out (covers are designed separately, AGENTS rule 17/35).

## Remove what is not needed (owner's words)
The specs are long production contracts with repeated boilerplate. Keep the learning content, drop:
- the production/agent-process boilerplate (storyboards, deliverable lists, QA gates, agent roles: these already live in
  docs/COURSE_STANDARD.md and the video repo standards; don't copy them into the course);
- inflated counts (e.g. 80 demos + 80 exercises + 40 challenges per course). Size each course like our real masterclasses:
  roughly 60–110 video lessons, 6–15 min each, grouped in 12–20 modules, a learning order simple → advanced;
- generic placeholder demos ("Compare X and Y" with identical text): turn them into concrete, distinct lesson titles or drop them;
- duplicates of what our other courses already teach: reuse those lessons by their EXISTING folder instead of a new lesson
  (search courses/*/plan.json: e.g. 28-k9s for K9s, 27/29/30 Terraform, 16-cloud-labs/01-cloud-cli-setup-live for CLI setup,
  26-llmops, 19-ai-cicd, 20-mcp, 21-claude-code, 22-vscode, 40-devsecops-shared). Mark reused lessons without `planned`
  only if that folder already has a published video (check courses/media.production.json or the plan that owns it);
- anything we can't honestly deliver (certification claims, "expert" guarantees, third-party logos, exam dumps).
AI is integrated where it truly helps (AI drafts, a human/test verifies; at least one wrong AI answer caught per module), as in
the specs, but no separate "AI course".

## Folder prefixes (new, reserved; videos will be delivered there later)
52-kubernetes · 53-docker · 54-cicd-gitops · 55-observability-sre · 56-cloud-shared (lessons identical for AWS and Azure) ·
57-cloud-aws · 58-cloud-azure · 59-bash-python. Folder names: `<prefix>/<NN>-<short>-<slug>` like existing ones.

## Categories (proposed; created on the site at upload)
kubernetes (exists) · containers "Docker & Containers" · cicd-gitops "CI/CD & GitOps" · observability-sre "Observability & SRE"
· cloud-engineering "Cloud Engineering" · scripting-automation "Scripting & Automation".

## Not now
No content requests to the video team, no recordings, no uploads (the coordinator uploads after the owner's go-ahead on
prices and covers). Never touch other courses' plans. Commit only your own new files on the current branch.

## Owner decisions
- 2026-12-01 prices (owner chose "Size-based"): Kubernetes $149.99 (14999); Docker, CI/CD & GitOps, Observability & SRE,
  Cloud Engineering on AWS, Cloud Engineering on Azure $99.99 (9999) each; Bash & Python Automation $79.99 (7999).
  Applied by the coordinator after the plans are written (agents leave priceCents null).
- No videos, scripts or content requests until the owner's go-ahead (video coordinator told 2026-12-01).
- 2026-12-01 owner approved the review page https://claude.ai/artifact/WoPW1SGPerFzWCVSFvrVqT ("looks good"): covers (night-blueprint, branch feat/masterclass-covers), the five new topics, reuse of planned shared lessons (courses launch only after those are recorded), one small lab app per course, CKA/CKAD/CKS prep: not needed for now (owner 2026-12-01: "we don't need this for now").
- 2026-12-01 owner: Kubernetes Masterclass $99.99 (was $149.99).
