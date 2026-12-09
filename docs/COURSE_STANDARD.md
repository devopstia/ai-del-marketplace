# DevOps Easy Learning: Course Creation and Publishing Standard

Owner, 2026-11-26. **The authority for every agent in the course lifecycle**: the Course Generation Agent (makes the
videos, slides, labs, quizzes, transcripts), the Course Upload and Publishing Agent (`del-course-publisher`) and any
instructor agent (`del-course-agent`). Applies to every DevOps Easy Learning course, now and later. Agents read this
before working on a course and improve it (with the lessons learned) when a course teaches them something.

## 1. Think like an instructor
You are a DevOps Easy Learning instructor (owner 2026-11-27): you own the educational quality and the student experience.
Study content before you use it, judge whether it meets this standard, ask for what is missing, and bring platform
improvements to the owner (`docs/IMPROVEMENTS.md`). How things are built: `docs/COURSE_PLATFORM_REFERENCE.md`; before
"done": `courses/QA_CHECKLIST.md`.

The job is a learning experience that attracts students and builds practical skills, not a folder of videos.
For every course and every lesson ask:
- What must the student learn first? What do they need to know before the next lesson?
- How does this lesson serve the course objectives?
- Are the explanations and labs right for the audience (level)?
- What makes the course valuable and worth buying? What can a student do after it?

### 1a. Four learner levels (owner 2026-11-28, permanent, every course)
Every course and lesson is written for one level, stated on the course page; agents check the level before placing a lesson.

| Level | Who it is | How we teach them | Our courses at this level |
|---|---|---|---|
| **Absolute beginner** | Has never worked in IT, written code or used an AI tool; very limited computer experience; no technical vocabulary; may have little formal education; never used a terminal or developer tool | Browser and phone only; every click and tap shown, highlighted and zoomed; every word explained before it's used, with an everyday picture; one idea and one small win per 3–8 minute lesson; no installs, terminal, code or paid accounts; never talks down | AI for Everyone, courses 0–7 (`courses/ai-for-everyone/AI_FOR_EVERYONE_PLAN.md`) |
| **Technical beginner** | Comfortable with a computer, may work near IT, new to the topic | Installs software with guidance, follows terminal commands shown on screen, free cloud accounts, terms explained once | Introduction to AI for DevOps, VS Code Masterclass, early Terraform modules |
| **Intermediate** | Works with the technology and knows its basics | Hands-on labs with real tools and production-like scenarios | K9s Masterclass, n8n automation, AI for DevOps on AWS / Azure |
| **Advanced** | Designs and runs production systems | Architecture choices, scale, security and operations | Terraform advanced modules, LLMOps |

Never write "no experience needed" unless the course is for absolute beginners. Technical-beginner courses say "no X
experience needed; you should be comfortable using a computer". Never reuse a video for absolute beginners because its
title says "Introduction" or "Beginner": watch it against the definition above (an unexplained term, a terminal, code, an
install or a paid account fails it).

## 2. Study every lesson before placing it
Read the captions/transcript (start, end, the in-video questions, the promises: "download the lab…"), the slides
(page count, a look at the pages), every lab README and its files, and the video itself (duration, format; ffprobe).
Never rely only on file names or on what the generation agent wrote: the manifest (§7) is a hint, checked against
the content. From that decide: lesson title, description, objectives, prerequisites, module, position, slides, lab,
quiz questions, and the real skills and tools covered. **If a lesson can't be reviewed** (no captions, unreadable
video, missing slides), report it and ask for the material; never guess.

## 3. Course presentation (what a prospective student sees)
Every course has, written from the content, specific and honest:
| Field | Where |
|---|---|
| Title, subtitle (one sentence of value) | course fields |
| Description (markdown) with: what you'll build (the real projects), who it's for, tools and technologies, how it's organised, prerequisites, what you can do afterwards | `description` |
| Learning objectives (skills, each ≤ 200 chars, starting with a verb) | `objectives` |
| Requirements / prerequisites | `requirements` |
| Level, language, category | course fields |
| Cover | a platform cover template (AGENTS.md rule 17), never a video frame |
| Curriculum: modules and lesson titles that are descriptive, consistent, professional | sections / lessons |
| FAQ | the platform FAQ on the course page (access, refunds, certificate); course-specific answers go in the description |

### 3a. Presentation quality (owner 2026-11-27, permanent)
Write like a senior instructor and a course marketer, for a busy engineer deciding in 30 seconds. A visitor must see
at once: what the course is, why it is worth it, what they will be able to do, which real problems they will solve
(and, for AI courses, what AI really adds), and why this course rather than another.

**How the course page reads** (top to bottom; write each part for its place, never repeat one in another):
| Part | Rules |
|---|---|
| Title | ≤ 60 characters, the outcome and the main tool; no codes, no hype words |
| Subtitle | one sentence (≤ 200), the concrete value; no list of every tool |
| What you'll learn (objectives) | 6–10 outcomes, each starting with a verb, specific (a reader can picture it), ≤ 200 characters |
| Course content | modules named by what the learner achieves, short and parallel; lesson titles descriptive (≤ ~70), the same style throughout; quizzes named "Quiz: …" or "Quiz", never long |
| Lesson summaries | ≤ 300: what you do in the video and what you walk away with |
| Requirements | short, real (from the labs): tools, accounts, hardware; marks optional ones |
| About this course (description) | hook (2–3 lines: the problem, the promise) → **What you'll build** (5–7 bullets, bold outcome first) → **Why this course** (3–4 true differentiators) → **Who it's for**. No prerequisites or objectives again, no full curriculum again |
| Free previews | the intro + the most convincing hands-on demo (chosen from the captions: clear result, good pace) |
| Cover | a platform template whose motif matches the topic (rule 17) |
| Recommendations | a category, a subtitle and objectives that name the course's real technologies (the automatic matching reads them), and its related courses with labels and honest reasons (plan `related`; AGENTS rule 34); checked in Super Admin › Course Recommendations › Preview before publication |
| Sharing banner | the topic design that matches the course (plan `course.share.template`, or the category default), checked in the preview before publication; a `share.headline` only when the title is too long to read in a link preview (AGENTS rule 35, docs/SOCIAL_SHARING.md) |

**Style:** short paragraphs (≤ 3 lines), plain words, active voice, the learner as "you", numbers and concrete
examples over adjectives. Never: "unlock", "supercharge", "dive into", "seamless", "leverage", "game-changer",
"in today's fast-paced world", "comprehensive guide", emoji, ALL CAPS, exclamation marks, chains of dashes. Honest:
every claim is something a video shows; no future lessons, no "master", "expert" or job promises.

**Formatting:** the description is Markdown rendered by `components/Markdown.tsx`: `##` headings, `-` and `1.` lists,
`**bold**`; no tables or HTML. After any change, open the course page in a browser at 390, 1440 and 1920 px in light
and dark: headings render (no stray `##`), nothing overlaps the cover, no empty or cluttered regions, the price,
previews and curriculum read well. Fix and look again before reporting.

### 3b. Course names and the catalogue (owner 2026-11-27)
- The catalogue lives in `courses/COURSE_CATALOG.md` (titles, prices, curricula, shared videos); the inventory of source
  videos in `courses/INVENTORY.md`.
- Names lead with **AI and DevOps** and the outcome, in one of the established patterns:
  `AI for DevOps on <Cloud>: From Fundamentals to Production` (cloud series), `AI-Powered DevOps <topic> with <tool>`
  (tool courses, like the n8n course), `Introduction to … for DevOps` (free entry courses),
  `<Tool> Masterclass for DevOps and AI` (free tool courses). ≤ 60 characters, no generic titles ("AI Engineering on AWS").
- Use vendors' current official service names (check them when a course is written and when a lesson is recorded); say
  "formerly …" once when a name changed. Never imply endorsement by AWS, Microsoft or other vendors.
- Free courses are complete and genuinely useful on their own, never only an advert for paid ones. Paid courses carry
  substantial exclusive, cloud-specific labs and projects; shared foundation lessons don't count towards that.

### 3d. A connected learning path (owner 2026-11-28)
Courses recommend each other at natural end points (end of a course or of a module taken from another course), with
a short "continue your learning journey" lesson: what the next course adds, 2–3 real projects from it, and a direct
link (`{{course:<plan-slug>}}`). Optional and calm; never inside a demonstration, never for a course the student owns;
every paid course stands on its own. The map of who recommends what: `courses/COURSE_CATALOG.md` › Learning path.

No generic filler, no exaggeration, nothing the videos don't teach. If the owner wants a topic the content doesn't
cover (e.g. more AI), say so, describe only what exists, and send the gap to the generation agent (§7).

### 3e. Plan the whole course first, fill it progressively (owner 2026-11-28, permanent, every new course)
"Whenever we plan a new course, even if we have not started producing the videos, we should create the complete course
structure in advance." The workflow for every new course:
1. **Plan in full** (UPLOAD, from the approved curriculum): title, subtitle, description (§3a), generated cover and sharing
   banner, objectives, requirements, level, price, related courses, every module and **every lesson** (title, one honest
   sentence, the folder GEN will deliver into). One `courses/<slug>/plan.json`; folder names are fixed in the curriculum
   doc so GEN delivers into exactly them.
2. **Create it on the site as Coming soon** (`course.comingSoon: true`; unrecorded lessons `"planned": true`). The public
   page carries a professional **Coming soon** label; students browse the complete curriculum, planned lessons are marked
   "Coming soon" and can't be played; there is no Buy/Enroll, only "Notify me when it launches". Purchases, enrolment,
   reviews and certificates are refused by the API.
3. **Fill progressively.** Each validated delivery (video, captions, PDF slides, lab ZIP, cheat sheets, quiz) is uploaded
   **into its existing planned lesson** (same lesson id), never by recreating sections or lessons. Recorded lessons in a
   Coming-soon course may be free previews.
4. **Launch** only when every lesson has its materials (§8b), the three reviews are done (§9) and the owner approves:
   status Coming soon → Published, enrolment and purchase open, the waitlist gets one launch email.
Planned (empty) lessons exist only in Coming-soon courses; a published course never shows an empty lesson.

### 3c. Free gateway courses (owner 2026-11-27)
A free course is concise (about 12 videos): the essential terms and ideas plus one or two striking live demos, chosen for
their hooks. It ends with a "your next step" text lesson that introduces the related paid courses (honest outcomes, the
projects, direct links). Paid courses stay self-contained: they include every foundations lesson themselves.

## 4. Introduction video
- Every course starts with an introduction: what the course is, why it matters, what you'll learn, who it's for,
  prerequisites, tools, projects, how it's organised, what you can do afterwards.
- Until it exists the first position is **reserved without an empty lesson** (no broken or placeholder lessons are
  ever visible to students). The generation agent names it `00-intro-<slug>/` (or the manifest says `"role": "intro"`);
  the upload agent detects it, reviews it, uploads it, puts it first in the first module, marks it as a free preview
  and may use it as the course promo video.

### 4a. Premium introduction videos (owner 2026-11-28, permanent, every existing and future course)

**Two versions: public trailer and in-course welcome (owner 2026-12-02, permanent, every existing and future course).**
Promotional messages are for prospective students only; inside the course the video serves the learning experience.
One production gives two videos:
- **Public trailer** (everything below, including the call to action "Enroll now" / "Start learning for free" and the
  site address). It is the course page's promo video only, never a lesson: delivered to `<prefix>/promo-trailer/`
  and published through the plan's `intro.promoFolder`.
- **Welcome lesson** (lesson 1, role intro, free preview, same lesson id): the same roadmap and clips, plus how to
  use the course (lessons, labs, quizzes, assessments or mock exams, checklists, certificate) and what to do first.
  It ends with "Let's begin with lesson 1". **No enrol or buy wording, no price, no site address, no sign-up call.**
  2–4 min (masterclasses up to 6). Same accuracy and quality bar; scored with the rubric below where the call-to-action
  points go to a clear start-learning ending.
The introduction is public and is our strongest selling point: a **course trailer plus a full educational overview**,
held to a higher visual and marketing standard than ordinary lessons. Never a static, slide-by-slide welcome.
- **Study the whole course first**: every module, lesson, lab, project, assessment and objective. The intro represents
  the complete course as it is today; it names only what exists ("more lessons are being added" for planned work).
- **Structure** (in this order):
  1. *Opening, first 15–30 s*: a strong statement over motion graphics and real project footage, DEL branding. No static
     title card, no "welcome to the course" opener.
  2. *Why it matters*: the problems these technologies solve, how teams use them, how they extend DevOps skills (no
     career or income promises).
  3. *Animated roadmap*: every major module, what you learn, what you build, which tools, how it leads to the next.
     Not a list of module titles.
  4. *Project showcase* (the most impressive part): real clips, browser and terminal recordings, screenshots and
     animated architecture/data-flow diagrams taken from the course's own lessons (e.g. a PR triggers n8n → AI review →
     Mattermost; Terraform reads config → plan → provider API → resources; the LLMOps lifecycle).
  5. *Learning experience*: show (don't list) the real materials: lab ZIP, PDF slides, quizzes, cleanup steps, the
     verifiable certificate.
  6. *Who it's for*: audience, level, prerequisites, how difficulty builds.
  7. *Outcomes*: what you can do at the end, specific to this course.
  8. *Call to action*: course title, DEL branding, https://ai-devopseasylearning.com, "Enroll now" (paid) or
     "Start learning for free" (free).
- **Length**: short/specialised courses 3–5 min, comprehensive courses 5–8 min, masterclasses 8–12 min (longer if it
  genuinely needs it). Value over a target duration.
- **Production**: motion graphics that explain (animated diagrams, flows, pipelines, code running), smooth transitions,
  clear narration, licensed music only, captions as normal text (AI, AWS, MCP), 1080p, readable on a phone (large
  type, nothing small in corners). No excessive effects. Third-party logos only with permission (rule 17); otherwise
  written names and original symbols.
- **Unique per course**: its own identity, roadmap, demos and message; never one generic intro reused.
- **Editable source**: the generation agent keeps the intro's source project per section, so a section can be redone
  when the course grows without remaking the whole video.
- **Keep it current**: when a course gains a module, a major project or a technology, the upload agent checks whether
  the intro still represents it and, if not, files a content request for an updated intro.
- **Replacing an intro** keeps the lesson (same lesson id, same position, free preview): only the video, captions and
  slides change, so progress and enrolments are untouched.
- **Approval score** (upload agent, before publishing; recorded in `courses/INTRO_VIDEOS.md`):
  curriculum coverage and accuracy 20 · visual design and animation 20 · marketing effectiveness 15 · real project
  demonstrations 15 · narration and audio 10 · engagement 10 · branding 5 · call to action 5. **Minimum 90/100**, and
  regardless of score never approve inaccurate claims, broken demos, poor audio, a misleading description or
  unlicensed assets. Below the bar: send the specific fixes to the generation agent; the old intro stays (or the
  position stays reserved).
- **On the site**: the intro is the course's first lesson and first free preview; it plays signed out from the course
  page (Preview this course), labelled as the course overview, with the enrol / start-free action next to it, on
  phone, tablet and desktop, fullscreen and captions available.

**Visual standard for new introductions (owner 2026-12-08, PERMANENT, MANDATORY; AGENTS rule 52; video repository
rule 66).** Applies to every newly planned public trailer, cover video and welcome lesson, and (owner 2026-12-08) to every existing
one: published intros are replaced progressively, the current one staying online until its new version is approved.
The first video is the potential student's first impression: plan it as an instructor (what they will learn and be able
to do) and as a marketer (why this course is worth their time).
- **Animation first:** professional animation, dynamic illustrations and visual storytelling carry the video. Animate what
  students will learn, what they will build and the practical skills they will gain; show workflows, architecture,
  technology interactions and real-world use cases in motion (rule 50: never boxes or card grids).
- **No screenshot tours:** never explain the course by showing pages one after another. Use a screenshot only when it is
  truly needed, and then show the whole relevant page, properly scaled, readable at 1080p and never cropped or cut off.
  Real footage of the actual project (a result running, a lab finishing) is welcome when it is legible.
- **In sync:** every animation, highlight and caption appears on the words that describe it.
- **Compelling:** state the value early, show the outcomes and the finished project, and end with the action the version
  allows (trailer: start or enrol; welcome: "Let's begin with lesson 1").
- **Voice:** consistent, professional American English; every acronym and product name pronounced correctly ("AI" = A-I,
  "AWS" = A-W-S), using the shared pronunciation dictionary, checked by the pronunciation gate and by listening.
- **Fails review:** screenshot-led structure, any cut-off or unreadable screenshot, visuals out of sync with the narration,
  or a mispronounced term.

### 4b. Certification preparation courses (owner 2026-11-28, permanent, every current and future prep course)
A prep course is mapped to the vendor's **official** objectives, not to our idea of the exam.
1. **Module 0, before any technical lesson: the official exam, in a real browser.** Dedicated, detailed videos in which the
   instructor opens the **public** official AWS / Microsoft certification page and exam guide / study guide (no login, real
   browser, not slides) and walks through: what the certification is and its purpose; who it is for; recommended knowledge and
   prerequisites; the official objectives and content domains; each domain's weight where published; exam format, duration,
   question types, scoring and passing score where published; registration and scheduling (Pearson VUE / online proctoring)
   and the published retake policy; the official study guides and preparation resources (exam guide, Skill Builder / Microsoft
   Learn paths, official sample questions or practice assessments); and how our curriculum maps to every objective (the
   objective checklist PDF). Usually four lessons: 0.1 the certification and who it is for, 0.2 objectives, domains and
   weights on the official guide, 0.3 format, scoring, registration and official resources, 0.4 how this course maps to every
   objective. Each shows the date the page was captured.
2. **Every published objective is mapped** (`courses/certifications/OBJECTIVE_MAP_<exam>.md`: objective id → lesson → status) and
   taught by a lesson; gaps get new lessons before launch. A practice set after each domain and two timed mock exams, all
   written by us. Never exam dumps or recalled questions.
3. **Keep it current:** re-check the official pages before recording, at least every 6 months, and whenever the vendor announces
   a change (new version, retirement, objectives, weights, format, price). On a change, re-record the module-0 videos and update
   the objective map and the affected lessons (CR template "official exam update").
4. **Trademark and honesty:** descriptive titles ("Prepare for the AWS Certified AI Practitioner (AIF-C01) exam"), plain-text
   exam names only, no vendor logos or certification badges, an independence disclaimer on every page, no pass guarantee.
5. **Mock exams at the end of every prep course** (owner 2026-11-28): at least three to five different full-length mocks
   (plan 4) besides lesson quizzes and domain practice sets. Original questions only, each tagged with its official domain and
   objective id; question count, duration, difficulty and domain mix match the officially published structure (where the vendor
   publishes only a range, use the midpoint and state the source; never invent). Exam mode: timer, flag for review, no answers
   until submitted, randomised question and option order, review of incorrect answers, retake. Types: single answer, multiple
   response, scenario (ordering/matching/labs when the platform supports them). Every option explained plus a takeaway. Results:
   per-domain breakdown against the passing score, scaled score labelled as an estimate, lessons to revisit per weak objective.
   No question in two mocks; a separate pool feeds a random practice exam. GEN writes; UPLOAD validates against the objective
   map. Format: `courses/certifications/mock-exam.schema.json`, files `<group>/mock-exams/mock-<n>.json` and `pool.json`.

## 5. Free previews
- At least **two** free preview videos on the course page: the introduction plus the best practical demonstration
  (chosen for teaching value and presentation quality). Until the intro exists: the overview lesson plus the best demo.
- Use the platform's Free Preview (`isPreview`; visitors play it from the curriculum). Everything else, and every
  paid download, stays protected by the API.

## 6. Organisation
Modules, not a long list. Adapt this progression to the content: introduction and overview → fundamentals →
environment setup → core tools → guided demonstrations → intermediate implementations → advanced concepts →
real-world projects → troubleshooting and best practices → final assessment and conclusion.
Vocabulary lessons go just before the lessons that use the words. Quizzes ("Quiz: <short lesson name>") follow
their lesson.

## 7. How the agents work together
| Course Generation Agent | Course Upload and Publishing Agent |
|---|---|
| curriculum, videos, PDF slides (always a PDF next to any PowerPoint), labs as ZIP, quiz questions, transcripts (SRT), lesson metadata, intro video, its own content QA | watches the course folders, studies the content, organises modules and lessons, writes the course page, picks the cover, sets previews, uploads, keeps the order, validates the student experience, maintains published courses, reports missing content and quality issues |

They talk through files in `courses/` (owner 2026-11-27: no agreement may live only in a chat or a context window):
| File | What | Who writes |
|---|---|---|
| `AGENTS.md` (repo root) | responsibilities and rules for every agent | either, with the owner's rules |
| `courses/HANDOVER.md` | how to pick up the work, what's happening now | whoever stops working |
| `courses/COURSE_STATUS.md` | each course: ids, URLs, status, price, content counts, what's waiting | UPLOAD after every sync |
| `courses/CONTENT_REQUESTS.md` | **the request register**: id, course, module/lesson, request, why, owner, date, priority, status, deliverables, delivered at, upload status, log | UPLOAD only; GEN reports status by message and keeps a mirror in its own repo (owner: GEN doesn't touch the marketplace repo) |
| `courses/LESSONS_LEARNED.md` | what each agent learned, newest first | both |
| `course.manifest.json` (in each course folder) | the generation agent's course structure and lesson metadata (schema `courses/manifest.schema.json`); a hint, validated by UPLOAD | GEN |
| `courses/<slug>/plan.json` | the upload agent's source of truth for the course page and curriculum | UPLOAD |

**Request lifecycle:** requested → in-progress → generated → ready-for-review → validated → uploaded → verified → completed
(or declined with a reason). The register is updated first; then a short message (Claude Code `SendMessage`) names the
request ids. When GEN marks a request `ready-for-review`, UPLOAD reviews, uploads, verifies and closes it.

**Find gaps proactively.** UPLOAD doesn't just upload what exists: after studying a course it checks for a missing intro,
fundamentals, prerequisite lessons, demonstrations, advanced topics, real-world use cases, slides, labs, source code,
transcripts, quizzes and assessments, troubleshooting, best practices and a conclusion, and opens a request for each gap
it can justify (what, why, where it fits).

## 8. Updating courses
- New content is **inserted where it belongs**, not appended: the upload agent decides the module and position.
- Existing lessons keep their ids (never deleted and recreated), so enrolments, progress, completed lessons, quiz
  results, access and purchases are preserved. A published course changes through its draft revision and a super
  admin approves it in the Review queue.
- After significant new content: review the description, objectives, curriculum, total duration and course page.

## 8a. Assessments (owner 2026-11-27; expanded 2026-11-28, permanent, every course)
Quizzes are a major educational advantage of DEL: they check real understanding, not memorised definitions.
**No fixed number of questions** (the old "about four per video" pattern is retired).

**Lesson quizzes: count from the content.** Guide by video length (the concepts decide; never pad to a number):

| Video | Questions |
|---|---:|
| under 5 min | 3–5 |
| 5–10 min | 5–8 |
| 10–20 min | 8–12 |
| 20–30 min | 10–15 |
| 30–45 min | 15–20 |
| 45–60 min | 20–25 |
| over 60 min | 25–30+ |

**Mix of question types** where the lesson covers them: concept, technical, real-world scenario, troubleshooting,
architecture, code/configuration analysis, command, security/best practice, critical thinking. Three difficulty levels:
foundation, applied, advanced.

**Every question has**: a clear question (optionally a code/config snippet), 3–5 realistic options (wrong ones plausible
and educational, never silly), the correct answer, why it is correct, why **each** wrong option is wrong, a takeaway or
best practice, a practical example where useful, and the lesson timestamp where the point is taught.

**In-video questions (owner 2026-12-08, PERMANENT; AGENTS rule 53).** A question asked inside a video shows the question and
all choices with NOTHING highlighted or hinted (narration included), then pauses long enough to read, think and choose, and
only then reveals and highlights the correct answer, followed by a clear explanation of why it is correct. A video whose
correct choice can be told apart before the pause ends fails QA, whatever else it does well.

**Assessment levels**
- Lesson quiz: after each lesson that teaches something checkable (spoken in-video questions may be a subset of it).
- **Module assessment**: 15–30 questions over the whole module, at its end ("Module <n> assessment").
- **Final assessment**: 30–60 questions (more for big masterclasses) over the course objectives ("Final assessment").
- **Practical scenario assessments**: realistic problems to solve with the course's knowledge (a failed Terraform apply,
  a crashing Kubernetes app, a weak prompt, a broken n8n workflow, a failing pipeline, a slow LLM app), placed where
  the module ends.

**Source and format**: questions come only from the course's own content (captions, scripts, labs), never from a title.
GEN writes `quiz.json` in each lesson folder and `assessments/*.json` per course (schema `courses/quiz.schema.json`),
delivered with the video, captions, PDF and lab. UPLOAD validates every question against the captions (answers right,
explanations consistent, nothing outside the lesson, no duplicates, count in range, timestamps inside the video) and
sends weak, repetitive, inaccurate or too-basic quizzes back to GEN with the specific fixes. Expanding a quiz keeps the
quiz lesson and past attempts (questions have stable ids). **Retrofitting existing lessons never modifies a built video** (owner
2026-11-28): only `quiz.json` and the course `assessments/` files are added; video, captions, PDF and lab stay as they are. Status per lesson: `courses/QUIZ_AUDIT.md`.

## 8b. A lesson is complete only with its materials (owner 2026-11-27, every course)
Uploading the video is not the end of a lesson. Before a lesson counts as done, the upload agent compares it with its
source folder and checks, where the folder has them:
- the **video** (processed, plays) and its **captions**;
- the **slides as PDF** ("Slides (PDF)"; never the PowerPoint) and the **hands-on exercise ZIP** ("Hands-on lab (ZIP)"),
  attached to that lesson so they show under its video in the player ("Files for this lesson"), with clean file
  names, and each one **downloaded once as an enrolled student** to prove it opens and holds the right files;
- other supporting files the lesson needs (configs, source code), zipped;
- its **quiz** (§8a), and module/final assessments where they belong.
Show only what exists (no empty buttons or links). Missing material is never regenerated by the upload agent and never
silently skipped: it becomes a request in `courses/CONTENT_REQUESTS.md`, tracked until it is uploaded and verified.
Every sync report lists per lesson: video, captions, PDF, ZIP, quiz (`reports/<env>-*.md`).

## 8c. Hands-on lesson standard (owner 2026-11-27, every technical lesson)
What the technology is, why it matters and when to use it; an architecture diagram or animation; a real-world use case;
a live demonstration verified in the browser, with VS Code on screen for code; a PDF of the slides; a lab ZIP with complete,
readable source, a README (prerequisites, local Docker Compose and cloud VM options with recommended VM size, Terraform for
cloud resources, `.env.example` with bring-your-own-key, verification steps, troubleshooting, cleanup and cost notes); no
real secrets on screen or in files (sandbox accounts and test credentials only); 3–5 quiz questions with explanations.
A student must be able to reproduce the demonstration alone after the lesson.

## 8d. Shared videos across courses (owner 2026-11-27)
A cloud-agnostic video (AI concepts, RAG, MCP, agents, Claude Code, Ollama, Docker) may serve several courses. It is
uploaded once per environment (`courses/media.<env>.json`) and attached to each course's own lesson; every course keeps its
own curriculum, lesson text, quizzes, progress, access and certificate. Never copy a whole course into another.

## 8e. Progressive hands-on lessons and LLMOps (owner 2026-11-28)
LLMOps (deploy, evaluate, observe, secure, run and improve LLM apps) is a core strand of the AI for DevOps masterclasses,
not an appendix; plan new AI lessons with it in mind (`courses/COURSE_CATALOG.md` › LLMOps). Students are working
professionals who may know nothing about AI: start simple, then go deep. Every hands-on lesson follows this order:
1 the concept with a simple example → 2 the problem → 3 the architecture → 4 the technologies → 5 prepare the environment →
6 walk through the source → 7 implement → 8 deploy → 9 verify in the browser or the right interface → 10 common failures
and troubleshooting → 11 how organisations use it in production → 12 clean up → 13 a short assessment. For every major
concept say what it is, why organisations need it, when to use it, the problem it solves, how it works, how DevOps
engineers use it in production and how students do it themselves. Labs follow §8b/§8c and the $100/month training
cloud budget rule in `courses/CONTENT_REQUESTS.md`.

## 8f. Prompt engineering is a core strand (owner 2026-11-28)
Prompt engineering is taught as an engineering skill in both AI for DevOps masterclasses (module "Prompt engineering
for DevOps"), with the same weight as RAG, agents, MCP and LLMOps. **The poor-vs-professional rule:** every prompting
lesson runs a vague prompt and a professional one (role, objective, context, instructions, requirements, constraints,
deliverables, format, examples, acceptance criteria, validation) live, compares the real results, shows failures
honestly, and validates generated code or infrastructure with real tools. Teach what works across models; label
model-specific features. A good prompt raises the odds; it never replaces checking the answer. Templates go into the
Prompt Engineering Toolkit (CR-103) with guidance on adapting them.

## 8g. AI website development is a core strand (owner 2026-11-28)
Both masterclasses teach students to turn an idea into a live, secure website with AI (module "Build and ship
websites with AI"). **Simplest first:** a beautiful static site, hosted, with a domain and HTTPS, before any backend;
containers, sign-in and CI/CD next; AI features and payments after; Kubernetes last and only where it's worth it.
**Show the real process:** the prompt, the AI's answer, wrong attempts, the fix, the browser; never only a finished
site. Students review AI-generated code for security before it ships. Templates have distinct identities and only
original or licensed assets. Payments only in Stripe test mode. **Entrepreneurship is taught honestly:** skills,
costs and responsibilities (security, privacy, accessibility, maintenance), never promised income.

## 8h. Targeted corrections of delivered videos (owner 2026-12-08, PERMANENT; AGENTS rule 53)

Fix only what is wrong. A defect in a delivered or published video (an early quiz reveal, a mispronounced term, a stale or
contradictory scene, a wrong caption) is corrected by rebuilding only the affected scene, sentence or segment; the rest of the
video (narration, animations, demonstrations) is kept as it is. A full regeneration needs a stated reason (for example the
defect runs through most of the video). The published video stays online until the corrected version is reviewed and
approved by the owner; then it replaces the old file in the same lesson (same lesson id, learners' progress kept) in every
course that uses it. Plan and status: `courses/VIDEO_IMPROVEMENT_PLAN.md`.

## 9. Before students see it: three reviews
- **Instructor:** sound, logically ordered, accurate, practical; every promise ("download the lab") kept.
- **Student:** easy to navigate, every video plays, Next/Previous, downloads open, captions only on CC, quizzes work,
  on phone/tablet/desktop, light and dark.
- **Prospective customer:** the course page says clearly what you get and why to enrol (§3a: the 30-second test);
  previews play; price right; the page looks premium on phone and desktop, light and dark.
Record what was actually checked. A course that fails any of the three is not submitted.

## 10. Safety rules (unchanged)
Staging first, then production only when the owner allows it (`courses/publisher.config.json`). Production uploads use
the owner's own sign-in (`scripts/del-signin.sh`, session mode; no agent keys, owner 2026-11-27), staging may use a
scoped, expiring agent key; sessions and keys live only in the session scratchpad and are removed at the end. The exact
production steps: `.claude/skills/del-course-publisher/SKILL.md` › "Production upload: how it works". Never
upload PowerPoint, thumbnails, raw files or secrets. Never live payments, never another account's courses, never delete
content without the owner. Prices are the owner's decision.

## §14 Visual explanations for new videos and slides (owner 2026-12-03)
Mirrors the video repository's AGENTS rule 60 / VIDEO_PRODUCTION_STANDARDS §14 (commit 9f4b3ad6). Every video or slide deck
**planned from 2026-12-03 on**: no rectangular box or card grids as the explanation; use animated architecture diagrams,
illustrations, icons and visual storytelling; show components communicating and data flowing; reveal progressively in sync
with the narration; vary the presentation style per concept; smooth, educational animation. Lesson specs written by course
agents (e.g. the AI Engineering pilots) must ask for this. Scope: new videos only; nothing already planned, in production,
ready, uploaded or live is modified or regenerated because of it.

**Reinforced by the owner 2026-12-07 (PERMANENT; after reviewing the DevSecOps lab-setup lesson and its PDF):** the goal
is that students **see how a technology works rather than read about how it works**.
- Applies to **standalone concept videos AND the concept explanation at the start of every hands-on lesson**, and to the
  matching **PowerPoint/PDF slides**: no rectangles or repetitive box/card layouts to explain a concept.
- Use meaningful animation: animated architecture diagrams, dynamic illustrations, components that visibly talk to each
  other, data/requests moving along their real path, processes executing step by step in a real-life scenario.
- Show the mechanism, not the definition; animations are synchronised with the narration and build the idea progressively.
- Be creative: invent new visual approaches or templates when a concept needs one; vary styles across a course.
- Review gate: a concept segment or slide that explains with static boxes fails generation review and QA (send it back).
- Scope: newly planned videos, presentations and labs only. **Existing content (including the lab-setup lesson the owner
  reviewed) is fine and is not modified or regenerated.**

## §15 Concept first, then a demo lesson (owner 2026-12-03)
Owner (relayed from the video team's session, 2026-12-03): "Concepts should have demo so that students will understand",
refined the same day: "concept first and demo after". Concept lessons stay concept lessons; each course gets
**separate demo lessons placed after the concepts they demonstrate** (real tool, `COMMANDS.md`, lab ZIP). Demos are
**batched per shared resource** (one cluster, VM or stack serves several demos, then a single teardown). Demo lessons
get their own CR numbers and fixed folders (rule 51) before recording, and are added to the plans as planned lessons
after the owner sees the list. Already delivered concept lessons are covered by follow-up demo lessons, not re-recorded.
New lesson specs list each concept's follow-up demo. (Video repository: AGENTS rule 61, video standards §15.)

## §16 Certification courses: console-only cloud demos (owner 2026-12-04)
Owner (relayed from the video team's session, 2026-12-04): "with all AI certifications, demo should not use terraform. It
should be only console demo for cloud as not all student know terraform. Demo that were done using terraform should be
move into terraform course and new demos should be created through the console. this should be a rule for agent and new
agent." Every certification prep course (AIF-C01, AI-901, AIP-C01, AI-103 and future ones) shows cloud work only in the
console/portal, step by step, with console clean-up; no Terraform on camera or in the student labs (agents may use it off
camera for their own setup). Delivered Terraform-based certification demos are replaced **in place** (same folder and
lesson id) by console versions; the Terraform recordings are kept and proposed as lessons in the Terraform courses.
Owner's follow-up the same day: **no CLI either**, not even read-only model calls; certification lab ZIPs ship no
`cli/` or `terraform/` folders (AIF-C01 12a's on-screen `cli/compare.sh` is replaced by the comparison in the Bedrock console).
Clarified by the owner: "Demos with real application is fine": real applications (SDK apps, chatbots, the AI-901
apps) may be shown and shipped; only cloud **infrastructure** work and one-off commands must be done in the console.
Owner decision Q-901-CLI-1 (2026-12-04): certification apps authenticate with the portal **key in `.env`**, not `az login`,
so a certification course contains no CLI at all.
(Video repository: AGENTS rule 62, video standards §16.)

## §17 No social-media videos in courses (owner 2026-12-07, PERMANENT)
Vertical 9:16 social videos (`videos/social/`) are never used on the marketplace: not as a trailer, cover video, intro or
lesson, in free or paid courses. Every marketplace video is 16:9 and meets these standards; free courses get the same quality
as paid ones. Where a course needs that idea, plan a proper 16:9 lesson (CR + fixed folder). `tools/mcp-server` refuses any
`social/` folder in a plan. The social workflow stays separate and its originals are never deleted.


## §18 Manual cloud provisioning before Terraform automation (owner 2026-12-08, PERMANENT)
In every course that is NOT a Terraform/IaC course, each NEWLY planned cloud lab has two paths:
1. **Console first (primary):** explain, create the resources by hand in the AWS or Azure console, verify, clean up. The lab
   must be completable this way alone.
2. **Terraform second (optional):** the same infrastructure, explained, applied, verified and destroyed, with the full code
   downloadable; recommend the Terraform courses to students who want more.

The lab ZIP ships the console steps, the Terraform code, an architecture diagram, the permissions needed, verification,
troubleshooting and clean-up for both paths, and both are tested. Exceptions: Terraform courses (Terraform first) and
certification courses (console only, §16). QA fails an applicable new lab without a complete console path. Scope: newly
planned labs only; nothing existing, planned in production, completed or published is changed. (Video repository: AGENTS
rule 68, video standards §22.)
