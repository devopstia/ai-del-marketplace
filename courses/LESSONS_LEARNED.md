# Course publishing: lessons learned

What the Course Upload and Publishing Agent learned on each course (skill: `.claude/skills/del-course-publisher`).
Read before every upload; add to it after every upload. Newest first.



## 2026-11-28 (later): updating an instructor's code to current versions; Terragrunt 1.x
- **Loose pins break silently.** Folders with `>=` or no provider pins failed as soon as Helm provider 3, azurerm 5 and
  registry module v6 shipped; `~>` pins plus a validate run per folder before recording catch this.
- **Most fixes are mechanical** (required_version, provider pins, `vpc = true` → `domain = "vpc"`, Helm `set {}` →
  `set = [...]`, azurerm `enable_*` → `*_enabled`): script them, then validate; keep a list per folder for the owner.
- **Copy with a filter.** A folder copy brought a committed SSH key along; delete keys immediately, replace them with
  variables, and scan every copy (`BEGIN … PRIVATE`, `password = "…"`, `*.pem`) before committing.
- **Validate Terragrunt without credentials:** hide `~/.aws`/`~/.azure` (a scratch `HOME`), then
  `terragrunt run --all --no-dependency-outputs -- init -backend=false` and `run --all --no-auto-init -- validate`;
  `terragrunt stack generate` before validating a stack. `hcl validate` flags unit templates that use `values` outside a
  stack: validate those through the stack.
- **Kill leftover provider processes** after stopping parallel validations: they keep files in the plugin cache busy
  ("text file busy") and make later runs fail for reasons that have nothing to do with the code.
- **A course with two cloud tracks cannot certify one-cloud students** when certificates need every lesson: plan one
  listing per cloud and share the cloud-neutral videos.
- **Ask early whether a topic is its own course.** The owner folded the planned Terragrunt course into the masterclasses
  ("part of terraform"): keep request ids stable when restructuring (renumber lessons, not requests; mark the rest
  superseded) and generate the curricula from data so a move is one edit.

## 2026-11-28: planning a course from an instructor's deck and repo (Terraform)
- **A deck can be all pictures.** The Terraform deck has a background picture on every slide, but its text boxes hold
  the titles, explanations and code: extract text with python-pptx (walk group shapes), hyperlinks per run, then
  sample pictures. LibreOffice could not open it; there is no OCR on this machine.
- **The slides' links show the real exercise map.** 704 hyperlinks pointed to repo folders (and to an old repo name
  that GitHub redirects), which mapped deck sections to code faster than reading 504 folders.
- **Validate the instructor's code in place**, on a copy of the whole repo: copying one folder breaks relative module
  paths ("Unreadable module directory"). Use a plugin cache, and a fresh `.terraform` per folder.
- **Check provider schemas, not blog posts**, for new resources: `terraform providers schema -json` on the current
  provider confirmed `aws_s3vectors_*`, `azurerm_cognitive_account_project` and `value_wo` before writing code.
- **Public teaching repos can hold real keys.** Scan for private keys and passwords; never copy them; tell the owner.
- **Two clouds, one curriculum:** cloud-neutral lessons (local/random/terraform_data providers) are shared; every lesson
  that touches a cloud gets one request per cloud. Generating both curricula and the requests from one data file keeps
  ids, quizzes and costs consistent.

## 2026-11-27: gateway course and self-contained masterclasses
- **A free course is a gateway, not a copy of the paid ones:** about 12 engaging videos (hooks, one striking live demo,
  the essential words), quizzes, and a last text lesson that introduces the paid courses with honest outcomes and
  direct links. Paid courses stay **self-contained**: they repeat every foundations video, so skipping the free course
  loses nothing. Shared videos cost nothing extra (one upload, `courses/media.<env>.json`).
- Text lessons live in the plan (`{"type": "article", …}`); links to other courses use `{{course:<plan-slug>}}`, which
  the publisher turns into the real public URL, so a course's slug is never guessed. The article waits until the linked
  courses exist.
- `--prune` removes lessons the plan dropped (with their quiz lessons) only from **draft** courses, and only in session
  mode; on a published course it refuses: students' progress would be lost, so that change needs a reviewed revision
  and the owner's explicit OK. Media is never deleted.

## 2026-11-27: production without agent keys (session mode)
- **The owner doesn't want agent tokens for production** ("Please do not use agents"). The publisher now has
  `--auth session`: the owner signs in with `! scripts/del-signin.sh <site> <jar>` (email, hidden password, authenticator
  code, nothing stored but the cookie jar) and the publisher works as DEL Studio (`act_as=platform`) through the studio
  routes. Audit entries name the real super admin. Sign out with `scripts/del-signin.sh --logout` at the end.
- **No server-side checksum de-duplication in the studio**: idempotency comes from `state.<env>.json` → `files`
  (sha256 → asset id / storage key). Keep the state file; a lesson video that the state never saw is adopted, not
  uploaded again; a changed video (new checksum) is uploaded and replaces the old one.
- **Sessions end** (inactivity, maximum lifetime, a new sign-in elsewhere): the publisher sends the heartbeat every few
  minutes, and on a 401 it stops with "sign in again"; re-running resumes. Studio video uploads are one presigned PUT per
  file (no multipart resume): an interrupted video is sent again from the start on the re-run.
- Tested end to end on the del-test stack (sign-in script with the seed admin + TOTP, upload, captions, slides,
  re-run = 0 sent, sign-out).

## 2026-11-26 (later): production profile, quizzes, monitoring
- **One plan, two environments:** `environments.staging/production` hold the API and the price (staging $15, production
  $1 for the owner's live purchase test); `--env production` refuses unless `publisher.config.json` says
  `productionAllowed: true`. Each environment has its own state file, so ids never mix.
- **Check the title against the content.** The owner asked for "AI-Powered…"; only lesson 17 is AI. The description
  says exactly what lesson 17 does, and the missing AI lessons went to GENERATION_FEEDBACK. Never advertise a topic
  that no video covers (Slack, PR reviews and AI agents weren't).
- **Quizzes come from the captions**, joined across cues. Some videos say the options in words and then in symbols
  (the cron question in 13): use the last set. "Pause and think" questions have their options only on slide images:
  skip and report them, never invent options. 48 of 60 questions were imported.
- **New folders appear without warning** (18 arrived mid-session). `del-watch-courses` finds them and writes an inbox
  for review; the folder number isn't always the right position: read the captions first.
- **Changes to PowerPoint or thumbnails never trigger an upload**; the watcher hashes files only when size or mtime moved.
- **Never recreate a lesson to move it**: `PUT curriculum` with the existing ids keeps progress, completions and quiz
  results. The arrange helper keeps unknown lessons at the end and reports them.
- Lab ZIPs for cloud lessons: check for `.tfstate`, `.terraform/`, `keys/` and `*.pem` too (lesson 18 was clean:
  `.gitignore` covers them).

## 2026-11-27: AI for DevOps catalogue (four new courses)
- **Inventory first, from the files:** 48 lessons in 12 source groups (6.3 h); captions read start and end, every lab
  unzipped and scanned (no secrets). Output: `courses/INVENTORY.md`. Two videos promise a lab that doesn't exist
  (19-ai-cicd/01, 20-mcp/02); 02-ai-foundations' quizzes are "pause and think" (no options): 76 of 156 in-video questions
  are importable.
- **Catalogue plans span several groups:** `sourceDir` = the videos root, lessons `<group>/<lesson>`; unplanned folders are
  only reported for `watchGroups` (otherwise every selected-from group floods the report).
- **Shared media:** `courses/media.<env>.json` makes a video used by three courses upload once. Playback is authorised per
  lesson/course, so sharing never opens a paid course; the course purge now keeps media other courses still use.
- **Exclusive content check:** after sharing, the paid AWS and Azure courses had only ~45–50 minutes of cloud-exclusive
  video. Count exclusive minutes before proposing a price; the gap became CR-021–CR-041.
- **Names change fast:** Bedrock Agents became "Agents Classic" (closed to new customers), Amazon Q Developer moved to
  Kiro, Azure AI Foundry became Microsoft Foundry. Check names with a search on the day you write the curriculum.
- **Check GEN's own course docs before requesting:** the owner had already approved a 32-lesson VS Code curriculum in GEN's
  repo; requests must map onto it, not duplicate it.
- Staging uploads from Dropbox under WSL are slow (minutes per lesson): run them in the background, one course at a time.
  Transcoding ~6 h of new video on staging pushed the shared server's load to ~15 (2 vCPUs) for a while: avoid large
  staging uploads while production is busy, or upload in smaller batches.
- A staging deploy in the middle of a run gives 502s; just re-run (the state and media map resume it).
- Splitting or renaming several sections at once creates the new sections and leaves the old ones empty; on a draft,
  delete the empty ones (studio DELETE section). Rename one section at a time to keep ids.

## 2026-11-27 (later): price change and sessions
- A browser sign-in by the owner ends the CLI upload session ("replaced": one session per account). `/auth/me` still
  answers 200 with `user: null`, so check `user`, not the status code. Ask the owner to stay signed out while a
  production sync runs, or use an agent key (IMPROVEMENTS #2).
- Price changes on a published course go to the draft revision like any other change; the owner approves them.

## 2026-11-27: n8n course to production
- **Owner prefers no agent tokens in production**: session mode with `scripts/del-signin.sh` (the owner signs in;
  the skill's "Production upload: how it works" has every step).
- **Production starts with no categories**: the first run stopped at `Unknown category automation-n8n`; created the
  staging category in production through the admin API with the owner's session. Check categories before uploading.
- **Price limits**: the API allows free or $4.99–$999.99. The owner asked for $1, the API refused, the owner chose
  $4.99. Don't invent a temporary price and don't change the rule without the owner (the permission check blocks both).
- The owner pasted the password into the chat: use it once, and advise changing it. Ask for `!` next time.
- Release first (production needed the captions/Taught by/quiz release), staging sync second, production third.

## 2026-11-26: DevOps Automation with n8n (first course)
- **Read captions, not file names.** Each lesson's opening and closing lines say what it teaches and what it promises
  ("download the lab"): that's how missing labs were found. Lab READMEs give the real course name ("Course: DevOps
  Automation with n8n") and the requirements (minikube/kubectl, an OpenAI key with a budget limit).
- **Labs can share one project** (02/03/04/06 are `n8n-mattermost` at different stages). Upload each lesson's own ZIP.
- **Secret scan needs judgement:** a secret-scanning exercise contains deliberate fake secrets (`Sup3rSecretDemo`,
  `not-a-real-key`). Read the hit before deciding; real-looking keys stop the upload.
- **Download names come from the uploaded file name** (`storageKey`), so the publisher uploads files under
  `<lesson-title>-slides.pdf` / `-lab.zip`. A file whose checksum was uploaded before keeps its first name.
- **Captions** needed an agent API route (`POST /api/agent/videos/:id/captions`, added 2026-11-26). Until a release
  has it, the publisher reports "captions not uploaded" and a re-run adds them.
- **Processing is the slow part:** staging and production share a 2-vCPU server; ~3.6 h of 1080p video takes hours to
  package. Upload with `--wait 0`, then check and re-run with `--wait`.
- **Staging has no sign-in codes**, so the admin can issue the agent key through the API; keep the key in the
  scratchpad (`umask 077`) and delete it when done.
- Deploying to staging needs the owner's explicit go-ahead in this environment (the permission check blocks it otherwise).
- **Idempotency confirmed:** the second run uploaded 0 files, reused 14, added only the 14 captions, 0 issues.
- **New courses default to $0 (free).** Ask for the price, or put `priceCents` in the plan before publishing.
- **QA as the Super Admin in DEL Studio** (cookie `act_as=platform`) sees a draft in the player; admins have access to
  every lesson, so all videos and downloads can be checked before publishing. Progress tracking and the public page
  need a published course and a student enrolment.
- Playwright sign-in on staging: wait for the URL with `waitUntil: "commit"` (the dashboard keeps loading).
- Revoke the agent key when the course is done (Super Admin › AI agents) and delete the scratchpad copy.

- 2026-11-28: The owner made complete step-by-step videos mandatory (AGENTS rule 48): reviewing captions, frames, lab and quiz is not enough for a hands-on lesson; it also needs the §6 checklist and an independent reproducibility test by a separate QA agent before upload. Validated-but-unuploaded hands-on lessons (CR-064 Ragas, CR-156, CR-158 Terraform) are held until they pass.

- 2026-11-28: 15 lab ZIPs redelivered under rule 53 (README prerequisites, key/provider steps, MCP lab with both folders, current n8n lab); all scanned clean (no secrets), README + .env.example present. Re-sync at the next upload in every course that uses them (lab replaced in place, same lesson).

- 2026-11-28: Pacing standard (owner): the shared typing helper (45 ms/char, Enter 0.3 s later) made commands unreadable; every command now stays on screen 3–5 s with explanation, and labs ship COMMANDS.md. Check pacing in the gate row before uploading hands-on lessons.

- 2026-11-28: Simplicity standard (owner): demos had grown too complex for their objective; code is now labelled Developer / DevOps / shared, demos use the simplest app (LLMOps from a basic chatbot), and simplification/restructuring corrections of published videos need the owner's plan approval before replacement.
- 2026-12-03 · **`planned: true` does not hold a video back.** The publisher uploads any lesson whose folder contains an
  mp4, planned or not; `planned` only matters when no video exists. Four DevSecOps lessons that had not passed QA
  (threat modeling, SBOM/VEX, container attack surface, OWASP tour) went into the Coming soon course (not previews, not
  playable). Until the publisher gains a real hold, a lesson that must stay out needs its folder absent from the run,
  and every run's report must be checked for "recorded now" lines before calling an upload clean.
- 2026-12-03 · Submitting a published course's revision as super admin needs the `act_as=platform` cookie on
  `POST /instructor/courses/:id/submit` (403 without it); then `POST /admin/courses/:id/approve`.
- 2026-12-03 · Sign out with `scripts/del-signin.sh --logout <site> <jar>` (the flag goes FIRST) before deleting the jar;
  with the flag last the script tries to sign in again and the server session is left to expire on its own.
- 2026-12-06 · **Fixed (owner approved): the publisher now holds a `planned: true` lesson even when its folder already has
  a video.** Only title, summary and position are synced; video, captions, slides, lab and quiz go up once the plan marks it
  ready (QA PASS). The scratchpad mirror workaround is no longer needed. Published courses can't carry planned lessons, so
  for a live course a not-yet-passed redelivery still means: don't run that course until QA passes.
