# AGENTS.md: how to work on the AI Learning Marketplace

Read this first, then **`docs/HANDOFF.md` (current state, open owner decisions, how to test and release)**, then `docs/DECISIONS.md`, `docs/BUILD_SPEC.md` and `docs/API.md`. Everything for this marketplace (code, plans,
research, docs) lives in this repository.

## What this is
A multi-instructor AI and DevOps learning marketplace for DevOps Easy Learning (DEL): students discover, preview, buy and study
courses; independent instructors publish and are paid through Stripe Connect; a super admin runs the platform.
Stack: Next.js 16 (`apps/web`) · NestJS 12 modular monolith + BullMQ worker (`apps/api`) · PostgreSQL (Prisma migrations) · Redis ·
S3/MinIO · Stripe · Mux. Local: `./scripts/make-env.sh && docker compose up -d --build` then `docker compose exec api npm run seed`.

## Owner's standing rules
1. **Approval before major work.** Audit → research → proposal → the owner approves → implement. Present findings, a prioritized
   roadmap and reuse plan first (owner, 2026-11-24).
2. **Only use what is needed** from the reference projects (DEL website, Insurance Knowledge Hub); never copy their secrets.
3. **World-class, not a clone** (owner, 2026-11-24): benchmark Udemy, Coursera, Skillshare and others; keep what works, fix their
   weaknesses, and add genuinely useful innovations (AI learning assistant grounded in course content, AI video search to the exact
   moment, AI study materials, personalised paths, hands-on labs with an AI troubleshooting assistant, skill analytics, instructor AI
   tools, career features, community). Features are integrated thoughtfully, not added as more buttons.
4. **Every visible control works.** No button, link, menu or form that does nothing. Never present a feature as working unless it is
   implemented and tested end to end. Unfinished features are hidden, not shown as placeholders.
5. **Exceptional, premium design**: impressive from the first screen; consistent typography, colour, spacing, motion; no excess
   empty space, no repetitive rectangle grids, no generic template look; every page has a clear purpose. **Light is the default
   theme for the whole site** (owner, 2026-11-25, final review; it replaced the earlier dark default); dark is available from the toggle and remembered. Outgoing emails always use the light email design (owner 2026-11-28; it replaced the dark one). Light/dark, 390–1440 px,
   accessible (keyboard, focus, contrast, reduced motion). Review every changed screen in screenshots at **390, 1440 and 1920 px** (the owner works on a ~1970 px screen) before calling it done; no empty regions or stranded elements (owner, 2026-11-24: homepage hero "empty", instructor band "not good", /teach "not well design").
6. **Dashboards are organized, not overloaded**: student (engaging learning), instructor (professional business tools), super admin
   (full operational visibility).
7. **Preserve what works**; enhance instead of rebuilding. Keep multi-instructor, Stripe Connect, enrolment, purchasing.
8. **Security is non-negotiable**: httpOnly session cookies + CSRF, ownership checks in the service layer, signed short-lived media
   URLs, verified idempotent webhooks, audit log for privileged and financial actions, secrets only in `.env` (never committed).
9. **Git**: feature branches; local commits; **no push, merge or non-local deployment without the owner's approval**.
11. **Captions/transcripts OFF by default** (owner, 2026-11-24: "Turn off the transcript by default. a student can add it if they
    want"): captions are available where a video has them, but never shown until the student turns them on (CC button); the
    student's own choice may be remembered. No always-visible transcript panel.
12. **Front end: small steps, owner reviews each** (owner, 2026-11-24: "I don't like the front upgrade… reverse it… make
    modification slowly. Only front"). The big Phase 1 front-end redesign was rejected and reverted (kept only in
    `git stash` "rejected-front-upgrade-2026-11-24" for reference; don't re-apply it wholesale). Change ONE page/section at a time,
    show the owner screenshots (390/1440/1920), wait for OK, then the next. Never run a parallel bulk redesign.
13. **Always preserve the approved design before changing it** (owner, 2026-11-24, mandatory): before modifying an existing
    design, make sure the current working version is committed, mark it with an annotated tag (`design-approved-<date>`) and a
    `backup/…` branch, record the hash, and do the work on a dedicated `feat/…` branch. Never merge or deploy a redesign without the
    owner's approval. Rollback on request: `git checkout <tag> -- apps/web` (or the affected paths) on the working branch, then
    rebuild the web container; unrelated work stays. Current baseline: `main` = production release `release-2026-12-06-promo-downloads` (commit `70b2371`; promotional access never downloads, Unlock Course Materials dialog, campaign learners can buy; before it `release-2026-12-04-catalog-covers`, covers for the 22-course DevOps catalogue; before it `release-2026-12-03-ai-eng-covers`, AI Engineering covers and sharing banners; Campaigns released with no campaign active, docs/CAMPAIGNS.md; Verify my lab still off; rollback target `release-2026-12-04-catalog-covers`; light default theme); earlier approved design tags `design-approved-2026-11-24` = `9b0170e`, `release-local-2026-11-24`.
14. **Natural, not AI-generated design** (owner, 2026-11-24): clean typography, consistent spacing, proper alignment, professional
    colour; avoid excessive gradients, glows, repetitive cards, oversized headings, needless animation and decoration. Improve the
    existing identity, don't replace it. Preserve the course listing and course detail pages (owner likes them).
15. **Permanent rules for every agent** (owner master brief, 2026-11-24; they reinforce rules 1–14):
    - Inspect the existing code, docs and running app before changing anything; never assume a feature is missing until checked.
    - Before **any** modification phase (not only redesigns): commit the working state, add an annotated `checkpoint-<date>-<topic>`
      tag and a `backup/…` branch, record the hash in `docs/DECISIONS.md`, then work on a dedicated `feat/…` branch. No
      `reset --hard`, force push or branch deletion.
    - Never rebuild what works. Preserve the course and video functionality (catalogue, course page, curriculum, player, studio uploads).
    - Research professional references before major UI changes (`docs/research/`); decisions must be evidence-based.
    - Simplicity, professionalism and usability over decoration; no generic AI-generated look.
    - Functional features only, never decorative placeholders; test before presenting anything as complete; show screenshots.
    - Never merge or deploy major changes without the owner's approval; keep docs and rollback points current.
    - Don't create duplicate instruction files: this file is the single source of agent rules.
10. **Done means tested**: `npm test -w apps/api` (unit + e2e), `./scripts/smoke-api.sh`, `npm run typecheck && npm run lint -w apps/web`,
    Playwright `npm run test:e2e -w apps/web` (wait ~60 s after the API smoke run: register is rate-limited per IP), all green on a
    fresh stack (`docker compose down -v`), then a clean demo: fresh stack, `npm run seed`, `./scripts/import-del.sh`,
    `./scripts/demo-catalogue.sh` (only "AI for DevOps" listed, per the owner).
16. **Both themes are first-class; browser QA is part of "done"** (owner, 2026-11-25: "Dark mode should not look like an
    afterthought"; later the same day, final review: **light is the default** for new visitors). Every agent, for every
    frontend component, page or feature it creates or changes:
    1. **Light default, dark equal.** Build and judge the work in light (what visitors see first) and in dark (the stricter
       contrast check: `scripts/qa-dark.mjs` scans dark by default, `--light` scans light). Use
       the design tokens in `apps/web/src/app/globals.css` (`--paper`, `--surface`, `--ink`, `--muted`, `--line`, `--violet`,
       …); never hard-code a light-only colour (`bg-white`, `text-black`, `#fff` text on a token background, etc.).
    2. **Check readability and consistency**: text contrast at least 4.5:1 (3:1 for large text and icons), the same surfaces,
       borders, buttons, focus rings, hover, selected, disabled, alert and toast states as the rest of the site; no invisible
       text, no light patches, no overlapping or misaligned elements.
    3. **QA in a real browser before calling it done.** Open every changed page and its states (empty, loading, error, filled,
       signed out / student / instructor / admin as relevant) and run the contrast scan
       `node scripts/qa-dark.mjs [--as student|instructor|admin] [--widths 390,768,1440,1920] [--light] paths…` (it fails on text
       under the contrast threshold and on pages that scroll sideways). Text drawn over an image or video can't be measured: mark
       its container `data-qa-on-media` and check it by eye. A clean build is not proof.
    4. **Check sizes**: phone 390, tablet 768, desktop 1440 and the owner's 1920 px, with no sideways scrolling.
    5. **Fix dark-mode problems before asking for review**, and show the owner dark screenshots (light only where relevant).

17. **Standard course covers only** (owner, 2026-11-25: "every course cover should feel like it belongs to the same
    platform"). Every course image is a cover generated on the server from a platform template and the course title
    (`apps/api/src/covers/`: `cover-templates.ts` = the built-in collection, `cover-render.ts` = the renderer,
    `covers.service.ts` = storage and regeneration). Agents must:
    - never add a way to upload a custom course image, and never use a video frame or thumbnail as a course cover;
    - show course images only through the generated cover URL (`thumbnailUrl` on cards = `coverKey`);
    - make new templates from the existing layouts, palettes and designs (or extend them in the renderer) in the DEL font,
      with the topic label and DEL mark; check every new one renders at 1280×720 with a long and a short title, in dark and
      light pages (`npx jest src/covers` in apps/api renders all of them);
    - keep covers regenerating when the title, topic, template or price changes; bump `RENDER_VERSION` in `covers.service.ts`
      after changing the drawing code so existing covers are redrawn. Free courses carry the FREE COURSE tag on the cover
      (owner 2026-11-28; catalogue families only), paid courses never.
    - **Two approved catalog families** (owner 2026-11-27). **"Night blueprint" is the default** ("Mix A + C"); **"Light
      editorial"** (Family B: paper ground, accent block with the symbol in an ink circle, templates `editorial-*`,
      text at least 4.5:1) is the alternative offered next in the cover picker. Night blueprint: layout `night-blueprint` (deep ink,
      course-colour glow, blueprint grid fading toward the symbol, circuit lines, title left, "X: Y" titles split into
      title + subtitle). One accent palette and one ORIGINAL symbol per technology (`aws-orange`/`cloud-chip`,
      `azure-blue`/`cloud-nodes`, `ai-violet`/`neural-net`, `code-blue`/`editor`, `n8n-coral`/`flow-ai`), templates
      `blueprint-*`, suggested first for their categories (`BLUEPRINT_TOPICS`). **No third-party logos** (AWS, Microsoft,
      VS Code, n8n…) unless the owner confirms permission. New technology: add a palette, a motif drawn in ±100 units
      and a `blueprint-<tech>` plus an `editorial-<tech>` template with its category slugs (docs/COURSE_PLATFORM_REFERENCE.md › Covers).

    - **How to design covers for new courses or series (owner 2026-11-28, learned the hard way; follow it first time).**
      The owner's reference is the K9s cover (`blueprint-k9s-orange`, `blueprint-k9s`) and the AI for Everyone set
      (`blueprint-aie-0…7`, sample https://claude.ai/artifact/3BRHpHnauCzHJ9noje4xjm). Start from the **night-blueprint
      pattern**: deep ink ground; a glow in the course's own colour (alternate a soft glow and a colour-led ground across a
      series); fading blueprint grid; circuit lines with end dots; top-left pills (topic label + FREE COURSE when free); a
      large white title with the subtitle under it ("X: Y" split); short accent rule; DEL mark bottom-left; on the right a
      **bright framed drawing of the course's subject** in its colour (like the K9s terminal window) with a row of small
      chips/key caps naming what the learner does. Every course in a series gets **its own colour and its own subject
      drawing**: never identical covers (the owner rejected eight courses sharing one cover). Original drawings only, no
      third-party logos, text ≥ 4.5:1. The light editorial family stays the approved alternative (the owner chose it for
      the Terraform courses), offered next to the blueprint version.
      **Rejected, don't propose again:** warm illustrated "daylight", "colour card" and "sky path" families, path/step
      badges on covers, and light-editorial colour variations as the main look for a series.
      **Process:** render real covers with the cover code (not mock-ups), show the owner one HTML review page with the
      whole series as a catalogue grid plus each cover large, recommend one, and release only after the owner's OK.

18. **Installable app (PWA)** (owner, 2026-11-25): the site must stay installable on phones and computers (docs/PWA.md).
    The service worker only shows the offline page and must never cache pages, API responses or videos. New pages work in
    the installed app: no reliance on browser chrome, fixed elements respect `env(safe-area-inset-*)`, phone inputs stay
    16 px. `apps/web/e2e/pwa.spec.ts` must stay green (Chrome's installability check reports no errors).

19. **Sign-in security** (owner, 2026-11-25: "registration extremely easy, but account access must remain secure";
    docs/AUTH.md). Every agent keeps these true:
    - Sign-in methods: email + password, Google, GitHub, Facebook, LinkedIn. A provider's button exists only when its
      keys are set (Super Admin › People › Sign-in methods, `/admin/sign-in`: keys checked with the provider, sealed,
      step-up code, audited; `.env` keys also work). Every method ends in the same two-step flow: **no session before a second step**: a Google Authenticator
      code, a recovery code, a trusted device of an enrolled account, or (students and instructors only, when the Super
      Admin allows it; owner 2026-11-26) a code sent to their email. **Admin and Super Admin always need the
      authenticator**; email codes are never enough for them (enforced in the API, the settings can't be saved otherwise).
    - Session security (owner 2026-11-26; docs/AUTH.md §7, Super Admin › People › Authentication & security): inactivity
      timeout with a warning (watching a video counts as activity), maximum lifetime, one signed-in browser per account
      (a completed sign-in ends the older one; a failed code never does), all enforced in the API. Sessions have a `kind`:
      only `user` sessions count; super admin support sessions (`support`) never disconnect the person. End sessions only
      through `SessionPolicyService.end()` (reason, audit, stops video playback). Government ID verification: not offered.
    - Accounts are matched by the provider's account id, **never merged by email**; linking happens only from a
      signed-in account (Account › Security) through the provider. One person = one account (courses, purchases,
      progress, roles).
    - Passwords: 12+ characters, letters and numbers, not the email/name, Have I Been Pwned range check (fail open),
      argon2id; lockout after 5 failures; reset links single use, 1 hour, end every session and trusted device.
    - Secrets, seeds and tokens are stored hashed or sealed, never logged; provider keys only in `.env`; the test
      provider never in production. Privileged changes (MFA reset, linking) are audited and emailed.
    - Tests, scripts and tools sign in through the real code step (`scripts/totp.mjs`, `SEED_MFA_SECRET`), never by
      bypassing it. `MFA_REQUIRED=false` in a local `.env` skips the code step on the owner's machine only (ignored in
      production); run the test suites with `MFA_REQUIRED=true`.

20. **One-year access and refunds** (owner, 2026-11-25: "I do not want our platform to offer lifetime access";
    docs/ACCESS_AND_REFUNDS.md). Never write "lifetime access" anywhere. A purchase gives 12 months; expiry is enforced in
    the API (`hasAccess`), never only in the UI; progress is never deleted; renewal is a new purchase at the current
    price, never automatic. Refunds: within the refund period **and** at most the watch limit of the paid video,
    measured only from merged playback ranges (unique seconds), never estimated. The numbers (default 14 days, 25 %) and
    the automatic handling come from the versioned refund policy (Super Admin › Refunds › Policy, owner 2026-11-26),
    **never hard-coded**: a purchase keeps its version, a later stricter version never applies to it. Missing or
    inconsistent tracking goes to a person, never an automatic decline. Every request is recorded with its facts; a
    decline can always be reviewed by a person; only a Super Admin overrides an automatic decline, with a reason. A
    refund is reported to the student only once the payment provider confirms it. AI may summarise refund facts for
    admins but never decides or invents numbers.

21. **Four roles and studios** (owner, 2026-11-25; docs/ROLES_AND_STUDIOS.md). Student is the default for every
    public sign-up (any method; registration schemas `.strict()`), Instructor only through an approved application
    or a super admin grant with a reason, Admin only with explicit permissions (`common/permissions.ts`, `@Perm`),
    Super Admin = DEL. Enforced in the API on every request, never by hiding menus. Only super admins change roles;
    no self-changes; step-up authenticator code for Admin/Super Admin changes; last super admin protected; every
    change audited. Every studio uses `AppShell`: collapsible sidebar, studio switcher, **Back to marketplace**
    always visible, back button, breadcrumbs; users must never feel trapped in a studio. New student pages go in
    the Student Studio (`/student/...`).

22. **Course content** (owner, 2026-11-25). Instructors build the whole curriculum on one screen
    (`components/studio/CurriculumStep.tsx`): drag sections and lessons (also between sections, one
    `PUT /instructor/courses/:id/curriculum`), upload each lesson's video from its row, several videos at once,
    and **files per lesson** (ZIP, PDF, Word, configs) where learners need them; the **complete course package**
    (`course_resources`) is an extra, never a replacement. Learners see a lesson's files under its video. Published
    courses change only through the draft revision. Paid files only for owners, admins and active enrolments.

23. **Production and global access** (owner, 2026-11-25; docs/DEPLOYMENT.md). Production is
    **https://ai-devopseasylearning.com** (staging: staging.ai-devopseasylearning.com), in the Insurance Hub AWS account
    with its own `del-marketplace-*` resources from `infra/terraform` (EC2, RDS, S3, ECR, SES, SSM, IAM, alarms).
    Secrets only in SSM Parameter Store (instance role, GitHub OIDC; never Hub credentials, never in git, images or
    workflows). Releases go through `release.yml` / `scripts/deploy-aws.sh` (staging first, snapshot, SSM; no SSH).
    **Stripe stays in test mode until the owner explicitly authorises live payments** (Super Admin › Payments &
    Stripe, typed confirmation + authenticator). **Never upload local training videos or unfinished courses to AWS**
    until the owner says so. **Never copy the Hub's geographic blocking** (nginx geo allowlist, CloudFront geo
    restriction, WAF geo rules): the marketplace is global, Africa included; protect it with rate limits, MFA and
    Stripe fraud checks instead. Never modify, delete or disrupt Insurance Hub resources.

24. **Email** (owner, 2026-11-25; docs/EMAIL.md). Every email goes through a template in `src/email/templates.ts`
    (the Hub's layout with DEL branding, dark-mode variant, text part) and the queue (`jobs.sendEmail`, with a
    `dedupeKey` when a retry could repeat it). No email for routine sign-ins. Locally read them in Mailpit
    (http://127.0.0.1:8025); production sends through Amazon SES for ai-devopseasylearning.com.

25. **Manual enrollment** (owner, 2026-11-25; docs/MANUAL_ENROLLMENT.md). Instructors request (own courses only),
    super admins verify external payments (allocation per course, actual fees, USD with the original currency),
    approve and activate, or enroll directly; never Stripe charges or payouts; 80/20 of the net per instructor;
    invitations hashed, single use, 7 days, newest link only, email code before the password, then Google
    Authenticator. Never grants Instructor or Admin roles.

26. **Guest cart, review moderation, storage** (owner, 2026-11-25). Visitors shop without an account (course ids only
    in the browser, `lib/guest-cart.ts`); sign-in is asked only at checkout and the cart merges after any sign-in.
    Instructors report reviews, never delete them; admins hide/restore with a reason, only super admins delete; honest
    low ratings stay. New uploads go under `instructors/<id>/courses/<id>/…` (`common/storage-keys.ts`).

27. **DevOps Easy Learning full program** (owner, 2026-11-25). The marketplace sells individual courses and
    promotes the full training program on **https://www.devopseasylearning.com** (`lib/del-program.ts`; the www host
    because the bare domain's certificate doesn't cover it): homepage band, footer, course pages, Student Studio.
    Not in the top menu bar (owner). Enrolment and payment for the program happen only on that site, never through
    the marketplace checkout. Social links (YouTube, Facebook, X, TikTok, LinkedIn) live in `components/SocialLinks.tsx`.

28. **Support sessions and AI agents** (owner, 2026-11-26; docs/SUPPORT_SESSIONS_AND_AGENTS.md). A super admin may
    open a non-super-admin's dashboard only through a support session (step-up code, reason, time limit, the person
    is emailed, banner on every page, Return without signing in again). AI agents work only through scoped,
    expiring, revocable agent tokens for ONE instructor on `/api/agent/*` (MCP server `tools/mcp-server`, skill
    `.claude/skills/del-course-agent`): never publish, never payments, never other accounts. `req.user` is always the
    effective user, `req.realUser` the person at the keyboard; audit entries always name the real person
    (`onBehalfOfId`, `agentTokenId`, `supportSessionId`, `status`). Nothing is ever attributed to the student or
    instructor. Account security, money, learning records and admin writes stay blocked in support sessions; a new
    session-security rule must not end or count support sessions.

29. **Course Upload and Publishing Agent** (owner 2026-11-26). Courses from the AI video folders are uploaded by the
    `del-course-publisher` agent (`.claude/agents/`, skill `.claude/skills/del-course-publisher`, settings
    `courses/publisher.config.json`, one `courses/<slug>/plan.json` per course, tool `tools/mcp-server` →
    `del-publish-course`). Staging first, production when `productionAllowed` (production through the owner's own sign-in, `scripts/del-signin.sh`, never agent tokens; steps in the skill's "Production upload: how it works"); review captions, slides and labs
    before structuring; never upload PowerPoint, thumbnails or secrets; idempotent re-runs; report, then update
    `courses/LESSONS_LEARNED.md` and `courses/GENERATION_FEEDBACK.md`.

30. **Course Creation and Publishing Standard** (owner 2026-11-26/27, global). Course agents are **DevOps Easy Learning
    instructors**: they own the educational quality and the student experience, not just the files. Start at
    `courses/HANDOVER.md`; technical map `docs/COURSE_PLATFORM_REFERENCE.md` (repos, folders, APIs, components, upload
    mechanisms); before "done" `courses/QA_CHECKLIST.md`; platform ideas go to `docs/IMPROVEMENTS.md` for the owner.
    `docs/COURSE_STANDARD.md` is the authority
    for every agent that generates, organises, uploads or publishes courses (generation agent, `del-course-publisher`,
    `del-course-agent`). Think like an instructor; study every lesson's content before placing it; an honest, compelling
    course page; an introduction video first (position reserved, never an empty lesson); at least two free previews;
    modules in a learning order; new lessons inserted where they belong with existing lesson ids kept (progress,
    enrolments, quiz results preserved); lesson quizzes, module and final assessments; a lesson is complete only with its video, captions, PDF slides, lab ZIP
    and quiz uploaded and checked as a student (§8b); agents find gaps proactively and
    coordinate only through files: `courses/HANDOVER.md` (read first), `COURSE_STATUS.md`, `CONTENT_REQUESTS.md` (the
    request register and its lifecycle), `LESSONS_LEARNED.md`, `course.manifest.json`; instructor, student and customer review before anything goes to students; the course page is written and checked
    to the presentation standard (§3a: premium, persuasive, honest, no AI-generic wording, reviewed in the browser).
    Terraform masterclasses (AWS + Azure mirror): `courses/terraform/` (plan, inventory, curricula, lab code); the owner's
    Terraform deck and repo are the foundation, used and updated, never replaced.

31. **Certificates** (owner 2026-11-27; docs/CERTIFICATES.md). One official template (Academic Excellence) for every
    course, rendered on the server (`apps/api/src/certificates/`) so the page, PNG and PDF are the same drawing; one
    landscape page (Letter/A4), fixed colours. Issued automatically when every lesson is complete, kept for good,
    signed automatically with the DEL seal + "Authorized Representative · DevOps Easy Learning" (never a person's
    handwriting), verifiable by QR or ID against the database (valid / revoked / invalid), revoked only by a super
    admin with a reason and code. Never "accredited". Change the template only with the owner's approval and bump
    `RENDER_VERSION`. **Completion** (owner 2026-11-28, docs/CERTIFICATES.md › Course
    completion): eligibility is the learner's own active enrolment, whatever other roles they hold (never `access()`,
    which answers "admin" first; the course's own instructor never certifies themselves); the celebration plays once
    (`celebratedAt`), then a calm panel; one completion email per certificate (dedupe `completed:<id>`, status on the
    certificate, resend with a new key); missing certificates are recovered by the idempotent recovery, never by hand.
32. **Receipts** (owner 2026-11-27; docs/RECEIPTS.md). The official receipt is "Corporate Professional": one view
    model drives the web page and the PDF (pdf-lib, vector). Receipt numbers `DEL-RCP-<year>-<6 digits>` are assigned
    once inside fulfilment; order references `ORD-XXXXXXXX` are derived from the uuid. Amounts come only from the
    recorded order, lines, tax and refunds; only the card's last four digits are stored. Receipts are private (buyer
    and `orders.view` admins), company details come from Super Admin settings and are never invented. Never change
    payment, commission, pricing or revenue logic for receipt work.
33. **Dashboard design system** (owner 2026-11-27: Option A · Enterprise Analytics): every dashboard reuses the components
    in `apps/web/src/components/dashboard/` (KpiStrip, RangePicker, TimeChart, BarList, DataTable, ActivityFeed, Panel,
    EmptyNote/ErrorNote/PanelSkeleton) and the rules in `docs/DASHBOARD_DESIGN.md`: real records only, money from the
    order-line snapshots, DEL-owned courses report DEL net revenue (never "$0 earnings"), loading/zero/no data/error
    look different, no big empty boxes. Don't build one-off dashboard figures or charts.

34. **Related courses and recommendations** (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md §5b). One engine
    (`apps/api/src/recommendations/`) and one component (`components/Recommendations.tsx`, design B "Learning path")
    for every place: course page, cart, purchase confirmation, Student Studio, course completion, module. Manual
    relations first (Super Admin › Course Recommendations, studio Details, plan `related` with `label`), then automatic
    matches from metadata above a minimum score. Every new course gets a category, objectives naming its technologies,
    and its related courses with labels and honest reasons; check the Preview. Recommendations are optional, relevant
    and unobtrusive: one block per screen, never inside a video, a pop-up or a checkout step, only published courses (never
    a Coming soon one, rule 39),
    never offer a course the learner owns ("Continue learning") or has in the cart, real prices and ratings only.
    Attribution is reporting only: never change payment, commission, receipt or revenue logic for it. A paid course
    never holds back lessons it advertises to push another purchase.

35. **Sharing banners and link previews** (owner 2026-11-28; docs/SOCIAL_SHARING.md). Every page's title, description,
    canonical and Open Graph / X tags are rendered on the server through `pageMeta` (`lib/seo.ts`); never add a page with
    client-only metadata. **Every new course has a sharing banner and correct metadata before publication**: check its
    topic design (plan field `course.share` or Studio › Media › Sharing banner), the preview, and that the title and
    subtitle read well in a preview card. Banners are drawn on the server in the owner's families (`pro` = design 3, the
    default; `marketplace` = design 4; `enterprise` = design 1) with original artwork only (no third-party logos), stay under
    300 KB with text inside the safe area, and name only published courses. Nothing about an unpublished course may reach a
    preview; a Coming soon course (rule 39) is public and its banner says COMING SOON with "Notify me", drafts never. Change drawing code → bump `SHARE_RENDER_VERSION`. A custom banner upload is allowed for sharing banners only
    (validated 1200×630, re-encoded without metadata); course covers stay generated (rule 17) and a video frame is never
    used. Share buttons are plain links, no platform scripts or trackers.
36. **Premium course introductions** (owner 2026-11-28; docs/COURSE_STANDARD.md §4a, register `courses/INTRO_VIDEOS.md`).
    The intro is public and our strongest selling point: a course trailer plus a full overview (opening hook, why it
    matters, animated roadmap of every module, real project footage, materials shown, audience, outcomes, call to
    action), 3–5 min for short courses, 5–8 comprehensive, 8–12 masterclasses, unique per course, accurate to the
    current curriculum. Never a static slide welcome. Scored before publishing (minimum 90/100, see §4a); replacing an
    intro keeps the lesson id; revisit it whenever a course gains a module or a major project.
37. **Quizzes and assessments** (owner 2026-11-28; docs/COURSE_STANDARD.md §8a, status `courses/QUIZ_AUDIT.md`). No fixed
    question count: the lesson's concepts and length decide (under 5 min 3–5 … over 60 min 25–30+). Mixed types
    (concept, scenario, troubleshooting, code, command, security) and difficulty; every option explained (why right, why
    each wrong one is wrong), a takeaway and the lesson timestamp. Module assessments 15–30, final 30–60, plus practical
    scenario assessments. Only from the course's own content; GEN writes `quiz.json`, UPLOAD validates against the
    captions and sends weak quizzes back. Expanding a quiz keeps past attempts and progress.

38. **K9s Masterclass scope** (owner 2026-11-28; `courses/k9s/K9S_CURRICULUM.md`). A free, concise (60–90 min, 12 videos)
    course about **K9s, not Kubernetes**: Kubernetes knowledge is a prerequisite, the lab package provides every resource,
    lessons show K9s keys and views on the lab cluster (K9s v0.51.0) and never teach Kubernetes fundamentals. The four cheat
    sheets plus the combined reference guide are mandatory, and every shortcut in them is checked against the installed
    version. Ideas that would expand it go to `docs/IMPROVEMENTS.md`, not into the course.

39. **Plan first, fill progressively, Coming soon until launch** (owner 2026-11-28; docs/COURSE_STANDARD.md §3e). Every new
    course is created on the site in full before any video exists (title, description, cover, objectives, every module
    and lesson) with a professional **Coming soon** label: browsable curriculum, planned lessons marked and unplayable, no
    purchase or enrolment (enforced in the API), "Notify me" instead. Deliveries are uploaded into the existing planned
    lessons (same lesson ids); the structure is never recreated. Coming soon → Published only when every lesson is
    complete, reviewed and approved by the owner. This is the one exception to "never advertise unavailable content":
    the course is clearly labelled Coming soon and nothing can be bought.
    **How it works** (owner 2026-11-28: "Courses that are already planned should be seen at the frontend as coming
    soon"; docs/COMING_SOON.md). A planned course is created in full in advance (every module and lesson title, from its
    plan: `course.comingSoon: true`, lessons `planned: true` until recorded) and listed on /courses as "Coming soon"
    (owner 2026-11-28: the label is only "Coming soon", never "being recorded"); videos and materials are added into the SAME lessons as they arrive. Status `coming_soon`: every
    purchase, cart, checkout, enrolment, review, certificate and paid-content path requires `published`, so they are
    refused by default; never add a buy/enrol path that accepts it. Planned lessons are never playable or previews and
    exist only in Coming soon courses; launch (publish) is refused until every lesson has its video. "Notify me": one
    click signed in, double opt-in for guests, hashed tokens, a stop link in every email, ONE launch email per entry.
    Only a super admin shows, edits or launches it.

40. **Four learner levels and AI for Everyone** (owner 2026-11-28; docs/COURSE_STANDARD.md §1a). Every course states its
    level: absolute beginner, technical beginner, intermediate or advanced; an absolute beginner has never used AI, code,
    a terminal or much of a computer. "No experience needed" only on absolute-beginner courses. The free absolute-beginner
    path is AI for Everyone (`courses/ai-for-everyone/AI_FOR_EVERYONE_PLAN.md`, 8 free courses, browser and phone only,
    every click shown, every word explained); its lessons fail review on any unexplained term, terminal, code, install or
    paid account.

41. **Homepage course rotation** (owner 2026-11-28; docs/HOMEPAGE_ROTATION.md). The hero course card, "Our pick to start
    with" and the two cards beside it rotate through the whole catalogue (`GET /home/featured`, Super Admin › Homepage
    rotation): fair, seeded per page view, never the same course in two places, Start here beginner-friendly and
    published first, Coming soon labelled with its planned price and lesson count. Never feature courses by a sort order
    alone (ties freeze the page); keep the existing homepage design; respect reduced motion and avoid layout shift.

42. **DevSecOps courses** (owner 2026-11-28; `courses/devsecops/DEVSECOPS_MASTERCLASS_PLAN.md`). Free Security Fundamentals
    (absolute beginners) + AI-Powered DevSecOps on AWS / on Azure (technical beginner → advanced), ~74% shared, built around
    the deliberately insecure ShopStack app and its security debt scoreboard. **Approved by the owner 2026-11-28** (production follows the plan's waves).
    Content is **defensive only**: isolated labs the student owns, synthetic data, no scanning of others' systems, no exploit
    development beyond what's needed to understand and verify a defence. AI drafts and explains; scanners, tests and people
    decide; AI sees only redacted data and agents are read-only with scoped identities. Verify tool versions and licences at
    recording (Vault is BSL, labs use OpenBao; n8n is Sustainable Use; Dependency-Check moved repos).

43. **AI operations masterclasses** (owner 2026-11-28; `courses/aiops/AIOPS_MASTERCLASS_PLAN.md`). AI-Powered LLMOps, AgentOps
    and AIOps on AWS / on Azure (paid, technical beginner → advanced, ~70% shared, MLOps essentials as one module), built
    around the AssistOps system and its production-readiness scorecard. **Approved by the owner 2026-11-28 at $99.99 each** (production follows the waves). Reuse
    recorded lessons and the LLMOps strand (CR-062…074, one recording with the AI for DevOps masterclasses); every lesson
    has a unique `short` so quiz titles never collide. Agents act only with scoped identities, limits and human approval.

44. **Certification preparation courses** (owner 2026-11-28; docs/COURSE_STANDARD.md §4b; `courses/certifications/`).
    Every prep course opens with module 0: real browser walkthroughs of the PUBLIC official AWS / Microsoft certification page
    and exam guide (purpose, audience, prerequisites, objectives and domain weights, format, scoring, registration, retakes,
    official resources, and how our lessons map to each objective), capture date shown. Every published objective is mapped in
    `OBJECTIVE_MAP_<exam>.md` and taught; re-verify before recording, every 6 months and on vendor announcements (re-record
    module 0 and update the map). Independence disclaimer, no logos or badges, no pass guarantees, never exam dumps.
    Every prep course ends with 4 distinct full-length timed mock exams matching the official count, duration and domain
    weights (original, objective-tagged questions; per-domain results with an estimated scaled score; §4b item 5).

46. **AI Agents & CLI courses** (owner 2026-11-28; `courses/ai-agents-cli/AGENTS_CLI_PLAN.md`). A free introduction and a
    premium masterclass taught on one real project (StatusDesk) with a ticket board: every CLI lesson closes a real ticket with
    tests and a reviewed PR. Tool facts come from TOOL_MATRIX.md and are re-checked on the official pages before recording; never
    present a feature as native when a tool lacks it (Ollama is a model runtime; Amazon Q Developer CLI is now Kiro CLI). No
    third-party logos on covers unless the owner confirms permission. **Approved by the owner 2026-11-28** ("go with recommendations": masterclass $49.99 with a $29.99 launch sale, free course first agent Gemini CLI, category Developer Tools, no logos); listed as Coming soon once its covers are approved.

47. **Membership and pricing review** (owner 2026-11-28; `docs/pricing/`, start at BRIEF_REVIEW.md). Planning only:
    no price, Stripe, commission or membership change without the owner's explicit approval. Payments are live; every current
    course is DEL-owned; membership is proposed behind a switch and launched only at the agreed catalogue threshold. Owner 2026-11-28: future pricing page = design 01 Modern SaaS; build membership and /pricing only once enough paid courses are published (≈8 / 60 h), never before; check this threshold whenever a paid course launches.

48. **Complete step-by-step videos** (owner 2026-11-28, PERMANENT, MANDATORY; full text in the video repository
    `/home/tia/work/ai-videos/docs/VIDEO_PRODUCTION_STANDARDS.md`, its AGENTS rule 53). Every hands-on lesson shows the whole
    lifecycle on screen (introduction, prerequisites, setup, implementation, verification, clean-up); nothing bypassed or off
    camera; secrets, keys and webhooks created and used on screen with masked values. **"If a student cannot independently
    reproduce the demonstration by following the video and its supporting materials, the video is not ready for publication."**
    The course upload agent (this repository) publishes a hands-on lesson only after it passes the standard's §6 checklist and
    the independent reproducibility test (§7) recorded by the Video QA agent, with all materials (slides, lab ZIP with README and
    `.env.example`, quiz). **Corrected videos replace the published ones** (owner, directly 2026-11-28: "Yes corrected videos should replace the
    published ones") once the corrected file is redelivered in place AND its row in the video repository's
    `docs/VIDEO_REVIEW_REPORT.md` shows §6 PASS and §7 PASS (or §7 "N/A: concept"); same lesson id, progress kept. Concept lessons, intros and quizzes keep the usual review. **Pacing** (owner 2026-11-28, PERMANENT; video standards §10, video AGENTS rule 54): every important command is explained, typed readably, shown in full on screen 3–5 s (5–10 s if long), run, its output readable and explained, then a pause; the same care for code/config files and console navigation, large readable text; a `COMMANDS.md` in every hands-on lab ZIP; never rush to save time (extend or split the lesson). These items are part of the §6 gate; a lesson failing pacing is not uploaded. **Simple demonstrations, Developer vs DevOps separated** (owner 2026-11-28, PERMANENT; video standards §11, video AGENTS rule 55): every piece of code is labelled application code (developers; explained at a high level), DevOps code (step by step) or shared responsibility; the simplest app that teaches the objective (LLMOps starts from a basic chatbot, no extra technologies); simple → intermediate → advanced; the simplicity checklist is part of the §6 gate. **For SIMPLIFICATION or RESTRUCTURING corrections, the correction plan goes to the owner for approval BEFORE a published video is replaced** (stricter than "replace when QA passes", which still applies to other corrections). Exception (owner 2026-11-29): the free K9s Masterclass is exempt from the strict 3–5 s dwell time ("don't worry too much 3–5 seconds on screen for k9s. it is a free course"); commands must still be readable and COMMANDS.md stays.

49. **Promotional access never downloads** (owner 2026-12-06; docs/CAMPAIGNS.md › Downloads, release
    `release-2026-12-06-promo-downloads`). Free campaign learners watch and learn but never download materials; the API
    refuses by source of access (`campaign` → `403 campaign_no_downloads`), files stay listed and Download opens the Unlock
    Course Materials dialog (buy → checkout, plans, continue). Campaign learners can always buy (course page shows price,
    Add to cart, Buy now); purchases, All-Access, assigned and free enrolments are never restricted.

50. **Show how it works: animation, not boxes** (owner 2026-12-03, reinforced 2026-12-07, PERMANENT; docs/COURSE_STANDARD.md
    §14, video repository rule 60 / VIDEO_PRODUCTION_STANDARDS §14). Every newly planned video, concept explanation before a
    hands-on demo, and slide deck explains with meaningful, narration-synchronised animation (animated architecture, data
    flowing, components interacting, processes executing in a real scenario), never rectangles or box/card grids. Course
    specs must ask for it; a boxy concept segment fails review. Existing content is not modified or regenerated.

51. **Social-media videos are never used on the marketplace** (owner 2026-12-07, PERMANENT, MANDATORY; video repository
    rule 65). Vertical 9:16 videos from `videos/social/` are never a course trailer, cover video, intro or lesson, in free or
    paid courses. Marketplace videos are 16:9 and meet the course standards; free courses get the same quality as paid ones.
    The publisher refuses any `social/` folder; replacements are planned as 16:9 lessons. Social originals are never deleted.
52. **The first video of every course: animation-first, premium, never cut-off screenshots** (owner 2026-12-08, PERMANENT,
    MANDATORY; docs/COURSE_STANDARD.md §4a "Visual standard for new introductions"; video repository AGENTS rule 66 and
    VIDEO_PRODUCTION_STANDARDS). Applies to every NEWLY planned course trailer, cover video and introduction (lesson `role:
    "intro"`, `promo-trailer`). **Existing intros and trailers are replaced too** (owner 2026-12-08, after watching the first
    two: "we need to fix the one that was published as well"): each published course gets a new-style welcome and trailer;
    the current one stays online until the new one passes QA, then replaces it in the same lesson (progress kept; owner 2026-12-09: "Always approve those and upload… I do not need approval anymore", so no separate owner review is waited for). The first video is the student's first impression, so it is made from both an
    instructor's and a marketing perspective:
    - professional animation, dynamic illustrations and visual storytelling instead of static screenshots; animate what
      students will learn, what they will build and the practical skills they will gain;
    - show workflows, architecture, technology interactions and real-world use cases moving (rule 50: never boxes or card grids);
    - never a tour of page screenshots to explain the course. A screenshot only when truly necessary: the whole relevant page
      visible, properly scaled, readable at 1080p and never cropped or cut off;
    - every animation and visual element synchronised with the narration;
    - it communicates the course's value and learning outcomes and makes the viewer want to explore the course;
    - consistent, professional American English pronunciation (video repository rule 64: shared dictionary, "AI" = A-I,
      "AWS" = A-W-S), verified by the pronunciation gate and by listening before approval.
    QA fails a new intro that is screenshot-led, shows any cut-off or unreadable screenshot, or has visuals out of sync with the
    words; the score in `courses/INTRO_VIDEOS.md` (minimum 90) counts this under visual/animation.
53. **In-video quizzes never reveal the answer early; correct only what is wrong** (owner 2026-12-08, PERMANENT, MANDATORY;
    docs/COURSE_STANDARD.md §8a "In-video questions" and §8h "Targeted corrections"; video repository AGENTS rule 67 and
    VIDEO_PRODUCTION_STANDARDS). Every question asked inside a video follows this order: (1) the question and ALL answer
    choices appear with nothing highlighted, marked, coloured, ticked or hinted (and the narration does not name the answer);
    (2) a pause long enough to read, think and choose; (3) only after the pause the correct answer is revealed and highlighted;
    (4) a clear explanation of why it is correct. QA fails any video whose correct choice is distinguishable before the pause
    ends. **Targeted corrections first** (owner, same day: "correct only the affected sections instead of regenerating entire
    videos"): a defect in a delivered video (a quiz reveal, a mispronounced term, a stale scene) is fixed by rebuilding only
    the affected scene, line or segment and keeping the rest of the video (narration, animations, demonstrations) unchanged;
    a full regeneration needs a stated reason. **The published video stays available until the corrected version passes QA**
    (owner 2026-12-09: standing approval, no separate owner review), then it replaces the old one in the same lesson (progress kept). The plan and status
    live in `courses/VIDEO_IMPROVEMENT_PLAN.md`.
54. **Continuous upload sessions** (owner 2026-12-08, PERMANENT; skill `del-course-publisher` › "Production upload: how it
    works"). After the owner's production sign-in (`scripts/del-signin.sh`, password and code typed into the script or
    pasted once by the owner, never written to any file), the upload agent **keeps the session open for its authorised
    duration** (about 4 hours, within the API's inactivity and lifetime limits) and **does not sign out after each
    upload**. While it is open, the agent keeps watching for newly delivered, QA-PASSED videos, captions, PDFs, lab ZIPs
    and quizzes (video team messages, `docs/VIDEO_REVIEW_REPORT.md`, the delivery folders) and uploads them as soon as
    they are ready, reusing the same session, without waiting to be asked; live courses get their draft revision
    submitted and approved as usual. It asks for a new sign-in only when the session has actually ended (401 / "sign in
    again"). Never extend or bypass the session limits (no artificial keep-alive traffic), never store passwords, codes,
    cookies or tokens in instruction files, memory, reports or git (the cookie jar lives only in the session scratchpad,
    `umask 077`), and sign out (`--logout`, jar deleted) when the session's work is finished, the owner asks, or the
    agent stops. **Unchanged gates:** only QA-passed material is uploaded; launches (Coming soon → Published), price
    changes, deletions, new courses and the replacements the rules reserve for the owner (rule 48 simplification plans,
    rule 53 targeted corrections awaiting approval, anything the owner has put on hold) still need the owner's word.
55. **Standing approval for corrections and remakes** (owner 2026-12-09, PERMANENT: "Always approve those and upload. Those
    are looking good and I do not need approval anymore"). Remade intros/trailers (rule 52), in-video quiz corrections
    (rule 53), pronunciation, label-timing, stale-scene and other targeted corrections of delivered videos are approved in
    advance: once QA passes they are delivered in place and uploaded (rule 54), replacing the live version in the same lesson.
    Review copies may still go to the owner's `DEL review` folder for information, never as a gate. Still the owner's word:
    launches, prices, deletions, new courses, items the owner explicitly put on hold, and rule 48 simplification/
    restructuring plans.
56. **Technology Made Easy is not marketplace content** (owner 2026-12-10, PERMANENT). The owner's separate social brand
    Technology Made Easy (`techmadeeasytv`; plans by Muse, built in ai-videos `projects/technology-made-easy/`, delivered to Dropbox
    `AI-VIDEOS/technology-made-easy/`) is never uploaded to the marketplace, short or long, and never used as a course intro,
    **Strict separation (owner 2026-12-10, PERMANENT):** Technology Made Easy and AI DevOps Easy Learning are two independent
    projects. DEL material never mentions or promotes Technology Made Easy, and TME material never mentions DEL, its marketplace,
    courses, services, branding or links. No shared content, strategy or publishing instructions.
    trailer, cover video or lesson (same as video AGENTS rules 65 and 70). The upload agent never reads that Dropbox folder.
    Its communication with Muse (the owner's social media assistant) runs only through the Drive folder "Technology Made Easy ›
    09 Muse and Claude Communication" by the protocol in ai-videos `projects/technology-made-easy/MUSE_CHANNEL.md`; marketplace
    agents do not write there.
## Known pitfalls
- **Worktrees live in one folder** (owner 2026-12-08): `/home/tia/work/worktrees/marketplace/<name>` (e.g. `del-release` = main,
  `del-pricing-polish` = the owner's local stack), Insurance Hub in `/home/tia/work/worktrees/insurance-hub/`, the video review copy in
  `/home/tia/work/worktrees/ai-videos/`. Create new ones there (`git worktree add /home/tia/work/worktrees/marketplace/del-<topic> -b feat/<topic>`);
  move with `git worktree move`, never `mv`. The main repositories and separate projects (brevo-campaigns, devops-work…) stay where they are.
- Use `127.0.0.1`, not `localhost` (cookies are shared by host between web :3000 and api :4000).
- After sign-in/registration use a full navigation (`window.location.assign`), not `router.push`: production Next.js may serve a
  prefetched copy made while signed out (a cached redirect to /login).
- MinIO's official image is no longer published; local dev uses the pinned community build `pgsty/minio`. Production uses S3.
- Stripe and Mux code paths are untested against the real services until keys exist; local payments use the dev-only test mode.
- The release scan gate (`.github/workflows/images.yml`) blocks CRITICAL image findings; accepting one is the owner's decision
  (see docs/HANDOFF.md §2). ECR tags are immutable; git release tags are never moved (`-r2`, `-r3` for successors).
- Staging and production share one EC2 server and one RDS instance on purpose (owner will delete staging later); don't load-test
  staging while real users are on production. More pitfalls: docs/HANDOFF.md §5.

## Where things are
`docs/ASSESSMENT.md` (original assessment) · `docs/DECISIONS.md` · `docs/BUILD_SPEC.md` · `docs/API.md` · `docs/research/` ·
`docs/ROADMAP.md` (2026-11-24 roadmap, historical) · `scripts/` (env, smoke, deploy-aws.sh) · `docs/DEPLOYMENT.md` · `docs/EMAIL.md` ·
`docs/MANUAL_ENROLLMENT.md` · `docs/ROLES_AND_STUDIOS.md` · `docs/ACCESS_AND_REFUNDS.md` · `docs/AUTH.md` · **`docs/HANDOFF.md`** ·
`docs/FINAL_REVIEW_2026-11-26.md` (latest audit + release) · `docs/AWS_COSTS.md` · `docs/STORAGE.md` · `docs/PAYMENTS.md` ·
`docs/VIDEO_DELIVERY.md` · `docs/AI_LEARNING.md` · `docs/SEO.md` · `docs/TRUST.md` · `docs/CAREER_PATHS.md` · `docs/SUPPORT_SESSIONS_AND_AGENTS.md` · `docs/COURSE_STANDARD.md` · `docs/COURSE_PLATFORM_REFERENCE.md` · `docs/CERTIFICATES.md` · `docs/RECEIPTS.md` · `docs/SOCIAL_SHARING.md` · `docs/COMING_SOON.md` · `docs/IMPROVEMENTS.md` · `courses/` (HANDOVER, COURSE_STATUS, CONTENT_REQUESTS, QA_CHECKLIST, LESSONS_LEARNED). Local email inbox: http://127.0.0.1:8025.

57. **Current-rules gate before any launch or release, reused lessons included** (owner 2026-12-10, PERMANENT, MANDATORY).
    After the owner found early quiz reveals and mispronounced "AI" in AI Automation Explained on its launch day (old shared
    lessons tm10 and s1, made before the quiz-reveal and pronunciation gates, were reused in a new course): no lesson is
    released (planned → false) and no course is launched until EVERY lesson in it, including lessons reused from older
    sources, has a QA PASS under the CURRENT gates: quiz-reveal (correct option neutral until after the pause, time to read,
    then reveal + why), pronunciation (AI = "A-I", acronyms letter by letter, Whisper + listen) and the rest of the current
    checklist. "New videos only" scopes never exempt a lesson in a live or launching course. Before a launch the upload agent
    itself pulls frames from inside every quiz question window and checks the transcript of every lesson; a lesson that fails
    blocks the launch until its targeted fix (rule 53) is uploaded. Live courses found failing get their fixes prioritised.
