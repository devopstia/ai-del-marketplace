# How courses work on DevOps Easy Learning: the technical reference

For every agent that creates, uploads, publishes or maintains courses. **What** to do and the quality bar:
`docs/COURSE_STANDARD.md`. **How** (this page): where things are and how they connect. Day-to-day state:
`courses/HANDOVER.md`. Checklist before "done": `courses/QA_CHECKLIST.md`. Keep this page true when you change the code.

## 1. Who does what
| Agent | Session | Works in | Never |
|---|---|---|---|
| Course Generation Agent (GEN) | Claude Code session `ai-videos…` (`ListAgents`) | Dropbox videos root `C:\Users\tiaje\Dropbox\AI-VIDEOS\ai-devops\videos` = `/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos`, its own repo | touches the marketplace (owner: "just handle videos") |
| Course Upload and Publishing Agent (UPLOAD) | this repo's session; agent definition `.claude/agents/del-course-publisher.md`, skill `.claude/skills/del-course-publisher/SKILL.md` | `/home/tia/work/ai-del-marketplace` | regenerates content, invents quiz answers, publishes without the owner |
| Owner / Super Admin | browser | Super Admin › Review queue, AI agents, Payments | — |
Both agents act as **DEL instructors**: they own the educational quality, not just the files (standard §1).

## 2. The source folders (GEN → UPLOAD)
```
videos/<NN-course-folder>/                 e.g. 18-automation-n8n
  course.manifest.json                     GEN's structure + lesson metadata (schema courses/manifest.schema.json); a hint
  assessments/module-<n>.json, final.json  module and final assessments (q, options, correct, why)
  <NN-code-slug>/                          one lesson; 00-… = intro, 99-… = conclusion
    <name>.mp4                             exactly one video (1080p H.264/AAC)
    captions/<name>.en.srt                 English captions (also the source of the in-video quiz)
    <name>-presentation.pdf (+ .pptx)      slides: the PDF is uploaded, the PPTX never
    <name>-lab.zip                         hands-on exercise: README, .env.example only, no real secrets
    <name>-thumbnail.png, lesson.json      never uploaded / hints
```
GEN copies files as `*.part` and renames when complete; the watcher waits for that and a 10-minute quiet period.

## 3. The upload side (this repo)
| Piece | Path | What it does |
|---|---|---|
| Course plan (source of truth) | `courses/<slug>/plan.json` | title, subtitle, description (Markdown), objectives, requirements, level, category, price per environment, previews, sections → lessons (folder, title, short, summary, preview), quizzes `from-captions`, intro slot |
| State per environment | `courses/<slug>/state.<env>.json` | course, section, lesson and quiz ids, file checksums: makes every run idempotent |
| Reports | `courses/<slug>/reports/<env>-<time>.md` | per run: counts, validation, issues, skipped files |
| Publisher | `tools/mcp-server/src/publish.ts` → `node tools/mcp-server/dist/publish.js <plan> --env staging|production [--auth session] [--dry-run] [--wait N]` | creates/reuses the course, sections and lessons (never recreates), uploads video + captions + PDF + ZIP, attaches them, imports quizzes, arranges the curriculum in plan order, sets the cover, validates, reports |
| Watcher | `tools/mcp-server/src/watch.ts` → `del-watch-courses [--once] [--env] [--auth session]` | detects new/changed lesson folders; syncs planned ones; puts new ones in `courses/<slug>/inbox.json` for review |
| Sign-in for production | `scripts/del-signin.sh [site] <jar>` (owner runs it, or the owner gives password + fresh code) | session cookie jar in the scratchpad; `--logout` deletes it |
| API client | `tools/mcp-server/src/client.ts` | `DelClient` (agent key, `/api/agent/*`) and `SessionClient` (owner session acting as DEL Studio: cookie `act_as=platform`, `/api/instructor/*`) |
| MCP server for instructor agents | `tools/mcp-server/src/index.ts`, `tools.ts`; skill `.claude/skills/del-course-agent` | the same operations as tools |

## 4. The API (apps/api, NestJS)
- **Agent API** `apps/api/src/agents/agent-api.controller.ts` (`/api/agent/*`, bearer agent key, scopes `courses:read
  courses:write uploads submit`, one instructor, ≤ 30 days, revocable, audited): whoami, categories, courses
  (create/patch/detail/validation/preview/submit), sections, lectures (create/patch, quiz `PUT …/lectures/:lid/quiz`),
  curriculum `PUT …/curriculum`, covers, resources `POST …/lectures/:lid/resources`, resumable multipart uploads
  `POST /uploads` → parts → complete, captions `POST /videos/:id/captions`. Keys: Super Admin › AI agents
  (`/api/admin/agents/tokens`).
- **Studio API** (what DEL Studio and session mode use): `apps/api/src/instructor/instructor.controller.ts`,
  `media/media.controller.ts` (`instructor/uploads/video` → presigned PUT → complete; `…/captions`;
  `instructor/uploads/resource`).
- **Prices** `common/pricing.ts`: free or $4.99–$999.99. **Categories** are admin data (`POST /api/admin/categories`).
- **Published courses** change through a draft revision (`instructor/revisions.service.ts`, `course-tree.ts`); the
  owner approves it in **Super Admin › Review queue** (`/api/admin/review-queue`). Lesson ids are kept, so
  enrolments, progress and quiz results survive.
- **Storage keys** `instructors/<id>/courses/<courseId>/resources/<uuid>/<clean-name>` (`common/storage-keys.ts`);
  downloads are short-lived signed links for owners, admins and active enrolments only.
- **Covers** `apps/api/src/covers/` (templates per topic; rule 17). Two approved catalog families (owner 2026-11-27):
  **Night blueprint** (default: layout `night-blueprint`, templates `blueprint-aws|azure|ai|vscode|n8n`, `sort` 1–5) and
  **Light editorial** (the alternative: layout `light-editorial`, paper ground, the accent block on the right third with
  the symbol in an ink circle, ink title, topic label in the accent darkened to 4.5:1 by `readableAccent`; templates
  `editorial-aws|azure|ai|vscode|n8n`, `sort` 6–10, offered right after the blueprint one in the cover picker). Both use
  original symbols only (no third-party logos without
  the owner's confirmed permission), one accent per technology. Category → template: `BLUEPRINT_TOPICS` in
  `cover-templates.ts` (aws: `ai-cloud-aws`, azure: `ai-cloud-azure`, ai: `ai-fundamentals`/`ai-foundations`, vscode:
  `developer-tools`, n8n: `automation-n8n`; adjust when the categories are created). New technology: add a palette in
  `PALETTES` (same ink ground, accent `a` and light `b`), a motif case in `cover-render.ts` drawn in ±100 units scaled by
  `u / 266`, a `blueprint-<tech>` template (sort 1–5 range) and an `editorial-<tech>` one right after it, then `npx jest src/covers` (set `COVER_SAMPLES_DIR` to save
  PNGs) and look at them. A course that already has a template keeps it; switch it in the studio's cover picker. **Previews** `lectures.isPreview` →
  `catalogue.service.ts previewPlayback`. **Quizzes** `quizzes` per quiz lecture: `questions` (1–60; `id`, `q`, 2–6 `options`, `correct`, `why`, and since 2026-11-28 `explanations` per option, `takeaway`, `difficulty`, `type`, `topic`, `timestamp`, `code`, `fixedOrder`) and `settings` (`kind` lesson/module/final/scenario, `scenario`, `sampleSize`, `pool`). `quiz_attempts.answers` is a number array (old) or `{ v: 2, mode, items: [{ id, chosen, correct }] }`; `quiz_bookmarks` per student. Model and checks: `apps/api/src/learning/quiz-model.ts`.

## 5. What students see (apps/web, Next.js)
| Place | Component | Notes |
|---|---|---|
| Course page | `app/(site)/courses/[slug]/page.tsx` | header (title, subtitle, "Created by … · Designed by Tia"), What you'll learn (objectives), Course content (curriculum, Preview links), Requirements, About this course (`components/Markdown.tsx`: `##`, lists, bold), Course designer/instructor, FAQ |
| Buy box | `components/PurchaseCard.tsx` | cover with "Preview this course" (first preview), price, cart/buy, what's included (video hours, captions, quizzes, files) |
| Player | `components/learn/LearnPlayer.tsx` | video, Previous/Next, autoplay countdown; tabs; **Overview tab → "Files for this lesson"** (`ResourcesPanel`): the lesson's slides PDF and lab ZIP directly under the video, one Download button each; only shown when the lesson has files (owner approved this placement 2026-11-27) |
| Quiz | `components/learn/QuizPanel.tsx` | quiz lessons ("Quiz: …") and assessments: questions and options shuffled per attempt (graded by id), progress bar, explanation of the chosen and the right option, takeaway, per-topic summary, "Watch this part" (seeks the lesson video), retry missed questions (practice, not recorded), bookmarks |
| Studio | `components/studio/*` (CurriculumStep, DetailsStep, PricingStep) | what instructors (and DEL Studio) edit by hand |
Resource titles the publisher uses: **"Slides (PDF)"** and **"Hands-on lab (ZIP)"**; download names
`<lesson-title>-slides.pdf`, `<lesson-title>-lab.zip`.

## 5a. Certificates
Automatic on completion of every lesson; one official template for every course (Academic Excellence). Renderer
`apps/api/src/certificates/certificate-render.ts` → `GET /api/certificates/:code/certificate.svg|.png|.pdf?paper=letter|a4`;
public check `GET /api/certificates/:code` and the page `/certificates/<ID>` (QR target) or `/certificates/verify`;
Student Studio › Learning progress lists them; Super Admin › Certificates revokes/restores. Full details:
`docs/CERTIFICATES.md`. Course agents never create or sign certificates; they make sure a course can be completed
(every lesson completable) and check the certificate once per new course.
Receipts for course purchases: `docs/RECEIPTS.md` (private; `/student/purchases/<order id>`, PDF from `apps/api/src/receipts`).

## 5b. Recommendations (owner 2026-11-28; design B "Learning path")
One engine (`apps/api/src/recommendations/`) decides every recommendation on the platform; one web component
(`apps/web/src/components/Recommendations.tsx`) shows them. Hybrid: **manual relations first**, then **automatic
matches**, only published courses, never the current one, nothing irrelevant just to fill space.

**Manual relations** (table `course_related`: course, related course, position, `reason` ≤ 200 characters, `label`; at
most 6). Not course content: set directly (no revision review), audited (`course.related_set`). Set them in:
- Super Admin › **Course Recommendations** › Relations (any course; drag or arrows to reorder; label; reason), also linked
  from Super Admin › Courses › a course › "Recommendations";
- DEL Studio / instructor studio › course › Details › "Related courses" (own courses);
- a course plan: `"related": [{ "course": "<plan folder>", "label": "other-cloud", "reason": "…" }]` (publisher;
  courses not uploaded yet in that environment are skipped and reported);
- the agent API `GET|PUT /api/agent/courses/:id/related`.

Labels (the step text on each card): `next` "Next step" · `other-cloud` "Also on Azure/AWS" · `warm-up` "(Free) warm-up" ·
`tools` "Tool skills" · `complements` "Pairs well" · `explore` "Explore this topic further"; empty = worked out
automatically.

**Automatic matches** (`recommend-score.ts`, pure, unit-tested; no AI service): technologies recognised in title,
subtitle and objectives (+2 each shared, max 8; clouds kept apart), same category (+3), similar topic words (+0–3), the same
course on another cloud (+6, label `other-cloud`), a free course leading to a paid one on the same subject (+3, `next`),
the next level (+2, `next`), a free course at the same or a lower level (+1, `warm-up`), tool courses (`tools`), and
published career paths (the following step +4 `next`, the previous +2 `warm-up`). Only scores ≥ the minimum (Settings,
default 5) are shown. New courses are matched as soon as they are published: no code change.

**Rules** (enforced in the API): only published, non-archived courses; never the course being viewed; no duplicates;
excluded courses never (Settings); an owned course is never offered for sale (course page: last, "Continue learning";
every other place: left out); courses in the cart (account cart, or the guest cart sent as `cart=`) are left out; real
current prices and sales from `SalePricingService`; ratings only when reviews exist; the section is hidden when nothing
is left.

**Places** (heading · max by default; each can be switched off and its maximum changed in Settings):
| Location | Where | Heading |
|---|---|---|
| `course` | bottom of the public course page (server-rendered first, refined in the browser with the guest cart) · 4 | You may also like |
| `cart` | under the cart · 3 (adding one reloads the cart; never added automatically) | Complement your learning |
| `confirmation` | purchase confirmation page, once paid · 3 | Continue your learning journey |
| `student` | Student Studio home side panel, from the student's courses (DEL program note when empty) · 3 | Recommended for you |
| `completion` | player Overview tab, final lesson only · 3 | What to learn next |
| `module` | player Overview tab when a finished module's videos come mostly from another published course · 1 | Explore this topic further |
One block per screen (completion wins over module); never inside the video, never a pop-up, never in checkout steps.

**Caching:** the ranking per course is cached in the API and rebuilt when a fingerprint changes (published courses'
count and latest `updatedAt`, relations, published career-path steps, settings), so publishing, unpublishing,
category or price changes and relation edits apply at once. Ownership, cart and prices are applied per request.

**Analytics** (privacy-conscious; Super Admin › Course Recommendations › Performance): `recommendation_events`
(impression once per page view, click, add-to-cart; location, source course, recommended course, manual/auto, label;
the user id or an HMAC of a random per-browser id, nothing else; never during support sessions or agent requests;
`POST /api/recommendations/events` max 20 per call, 60 calls a minute). Purchases: after fulfilment
`RecommendationsService.attributeOrder` credits each order line to the learner's last recommendation click on that
course within the window (Settings, default 7 days; same account, or the same browser before signing in) in
`recommendation_attributions` (unique per order line: never double counted). It only reads the order: payments,
commissions, receipts and finance reports never use it. Enrolments = enrolments created within the window after a click.

**API:** public `GET /api/recommendations?location=…&courseId=…|courseIds=a,b&cart=…&sectionId=…` (student,
completion and module need a signed-in learner), `GET /api/courses/:slug` → `related` (= location `course`),
`GET /api/me/related-courses` (= location `student`). Super Admin: `GET|PUT /api/admin/recommendations`,
`POST /api/admin/recommendations/restore-defaults`, `GET /api/admin/recommendations/courses`,
`GET /api/admin/recommendations/preview/:courseId` (what a visitor sees + every candidate's score and reasons),
`GET /api/admin/recommendations/performance?range=…` (with the previous period), `GET|PUT /api/admin/courses/:id/recommendations`.
Settings are the `PlatformSetting` `recommendations`; changes are audited (`recommendations.settings_updated|_restored`).

**Tests:** `npx jest src/recommendations src/catalogue/related-courses` (scoring with the live catalogue's texts),
`test/recommendations.e2e-spec.ts` (rules, owned/cart/guest, cache, settings permissions, module, events rate limit,
attribution), Playwright `e2e/recommendations.spec.ts`.

**For every new course** (agents and instructors): a category, an honest subtitle and objectives that name its
technologies (the automatic matching reads them), its manual relations with labels (plan `related`), and a check in
Super Admin › Course Recommendations › Preview that it recommends and is recommended sensibly.

## 6. Environments
Staging https://staging.ai-devopseasylearning.com (no sign-in codes; seed admin from SSM), production
https://ai-devopseasylearning.com (owner's sign-in with authenticator; no agent keys unless the owner says so). Code
releases: `scripts/deploy-aws.sh` (build → staging → verify → RDS snapshot → production), only on the owner's
"deploy to production". Course content: staging first, then production, through the publisher.

## Quiz banks and assessments (owner 2026-11-28)
- **Counts follow the lesson**, not a fixed four (standard §8a; owner's table by video length). Audit and status: `courses/QUIZ_AUDIT.md`.
- **Lesson quiz**: GEN delivers `quiz.json` in the lesson folder (schema `courses/quiz.schema.json`): every option explained,
  takeaway, difficulty, type, topic, timestamp. It wins over the spoken questions in the captions (the caption parser stays the fallback).
- **Assessments**: plan field `course.assessmentsDir` (or top-level `assessments`; relative to `sourceDir`, e.g. `"assessments"`)
  with GEN's `module-<n>-assessment.json` (closes module n), `final-assessment.json` (closes the last module, before its closing
  article) and `scenario-<name>.json` (closes the module in its `module` field). Top level: `version, kind, course, title, module,
  lessons, scenario, code`; each question also names its `lesson` folder (its `timestamp` points into that video) and optional
  `related[{lesson, timestamp}]`. The publisher turns lesson folders into the lesson ids on the site (`lessonId`, `related[].lessonId`)
  and `scenario`/`code` into the quiz settings (`scenario`, `scenarioCode`). Optional `settings`: `sampleSize` (questions per attempt)
  and `pool` (`module`/`course`: also draw from those lesson quizzes).
- **Publisher** (`tools/mcp-server/src/quizfile.ts`): blocks on a wrong answer index, a missing explanation per option, repeated
  questions/ids, a timestamp past the video's end or an answer given away by the question; warns when the count is outside the range
  for the video's length. A changed file replaces the quiz in place (checksum in `state.<env>.json` › `quizFiles`), same quiz lesson,
  so students' results stay. **Switch**: full banks and assessments need the quiz-bank API release; until `"quizBanks": true` is set
  in `courses/publisher.config.json` (or `DEL_QUIZ_BANKS=1`), `quiz.json` is folded into today's format (`quizFromFile`: why +
  takeaway + why the others are wrong) and assessments are not uploaded.
- **Grading**: by question id with a signed draw (a sampled assessment is graded on exactly what was handed out); retry-missed is
  practice only; best and latest scores from full attempts; instructor insights count misses by question id.

## Coming soon (owner 2026-11-28; docs/COMING_SOON.md, AGENTS rule 39)
Every planned course is public as **Coming soon · being recorded** from its plan: `course.comingSoon: true` plus a
top-level `roadmap` `[{ module, lessons: [titles] }]`; `sections` list only recorded lessons (zero is fine). Publish in
session mode; the publisher switches the course to `coming_soon` once and keeps the roadmap in sync, and never launches it.
Launch = Super Admin › Courses › the course › Coming soon › Launch now (the waitlist gets one email).
Covers: free courses carry the FREE COURSE tag (owner 2026-11-28). Categories: `infrastructure-as-code` (Terraform
covers `editorial-terraform-aws/-azure`, set per course), `kubernetes` (K9s: cover `blueprint-k9s-orange`, banner
`k9s-orange`, also the default banner of that category while it holds only K9s).
Planned lessons (owner 2026-11-28): plan lessons `{ folder, title, summary, planned: true }` are created as real lessons
before their folder exists; the run that finds the video attaches it, with its materials, to the same lesson id. Launch
needs every lesson's video.


## Cover design playbook (owner 2026-11-28)
The approved look for new courses and series is the K9s / AI for Everyone night-blueprint style (AGENTS rule 17, "How to
design covers"). Templates to copy from: `blueprint-k9s-orange` (colour-led), `blueprint-k9s` (glow), `blueprint-aie-0…7`
(a series of eight, each with its own palette `aie-<n>`, subject drawing and chips). Light editorial (`editorial-terraform-*`)
is the alternative. A series never shares one cover. Show the owner a rendered HTML grid of the whole series before release.
