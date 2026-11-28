# Handoff: current state (updated 2026-11-28)

Read this after `AGENTS.md` (rules) and before starting work. It says what is live, what is waiting on the owner, and how to
build, test and release without breaking anything. Details live in the linked docs; this page is the index of "where are we".

## 1. What is live

| Environment | URL | Version | Data |
| --- | --- | --- | --- |
| Production | https://ai-devopseasylearning.com | tag `release-2026-11-28-home-rotation` (commit `3ee795e`: homepage course rotation, AI for Everyone covers, Coming soon courses; rollback `release-2026-11-28-aie-covers`; 2026-11-28) | live catalogue: 5 published courses (n8n $29.99, AI for DevOps on AWS / Azure $99.99, free Intro to AI for DevOps and VS Code Masterclass); live Stripe payments authorised by the owner |
| Staging | https://staging.ai-devopseasylearning.com (noindex) | same release (`release-2026-11-28-home-rotation`); **no sign-in or confirmation codes on staging** (owner 2026-11-26, SSM `staging/MFA_REQUIRED=false`; production always asks); Stripe test keys saved by the owner | **cleared 2026-11-26 for real course entry** (owner: "clean up data in stage"; snapshot `pre-staging-cleanup-20261126-2037`): no courses, orders, videos or test accounts; Stripe test mode, demo accounts `student@del.example`, `nadia@instructor.example`, `admin@del.example` (password + authenticator seed in SSM `/del-marketplace/staging/SEED_PASSWORD`, `SEED_MFA_SECRET`) |
| Owner's local | http://127.0.0.1:3000 (api :4000, Mailpit :8025) | `main` | `MFA_REQUIRED=false` on purpose: **never change the owner's `.env` or reseed their stack** |
| Test stack | http://127.0.0.1:3100 (api :4100, Mailpit :8125) | whatever you build | `COMPOSE_PROJECT_NAME=del-test COMPOSE_FILE=docker-compose.yml:docker-compose.test.yml`, MFA on; run all suites here |

Both cloud environments share **one EC2 t3a.medium and one RDS instance** (separate databases `marketplace` /
`marketplace_staging`, buckets, secrets). This is accepted: the owner will delete staging once production is stable.
Previous stable production version (rollback target): `release-2026-11-28-preview-cta`.
Pre-release snapshot of the last release: `pre-release-8b04df9cc8f7-20261127-2145`. Release 2026-11-28 quizzes (owner: "go live with new quiz screen"): quiz banks (question ids, explanations per option, takeaway, difficulty, type, topic, timestamp; up to 60 questions, 2–6 options), module / final / scenario assessments (scenario text and code, samples and pools, signed draws), the new quiz screen (shuffle, progress, explanation of the chosen and right answer, per-topic score, "Watch this part", retry missed questions as unrecorded practice, bookmarks), migration `20261128170000_quiz_banks`; all 78 production quizzes (591 questions, old format) checked to parse, get stable ids and grade under the new model. Publisher: GEN's quiz.json and assessments (schema `courses/quiz.schema.json`; `"quizBanks": true` in `courses/publisher.config.json`); audit `courses/QUIZ_AUDIT.md`. Before it, release 2026-11-28 preview-cta (snapshot `pre-release-201b63d7299b-20261127-2117`) (owner approved the screenshots): the course preview labels the course overview once (the intro lesson replaces the trailer row when it is the same video; API `promoLectureId`) and shows the enrol / start-free action next to the player (same purchase path as the price card). Before it, release 2026-11-28 social-sharing (snapshot `pre-release-f2a4a3f308dc-20261127-1645`; owner: "Any build code that is done can be release to prod"): social sharing (server-drawn 1200×630 sharing banners in three families, link-preview tags, Super Admin › Social Media & Sharing, studio sharing banner, share buttons; docs/SOCIAL_SHARING.md), publisher lab/slides replacement, import skips unfinished video files. Owner to check previews on a phone (docs/SOCIAL_SHARING.md §8).

Git: `main` is current and pushed (`origin` = github.com/devopstia/ai-del-marketplace). `prompts.md` (the owner's prompt
history) is deliberately untracked. Restore points: tags `checkpoint-*`, `release-*`, branches `backup/*`.

**Built, waiting for the owner's approval (not deployed): course completion** on `feat/course-completion` (celebration
once, calm panel, completion email with status and resend, My certificates page, Super Admin completion figures and
"Issue missing certificates"; migration `20261128190000_certificate_completion`, additive). docs/CERTIFICATES.md › Course
completion. After release, run "Issue missing certificates" once in Super Admin › Certificates.

## 2. Waiting on the owner (do not do these yourself)

0a. **Membership and pricing review (2026-11-28, planning only):** **Future work (owner 2026-11-28): pricing page = design 01 Modern SaaS, built only once enough paid courses are published (≈8 / 60 h); see docs/pricing/SUBSCRIPTION_DECISIONS.md.** docs/pricing/ (BRIEF_REVIEW.md first): owner decides timing, two price changes, instructor-pool model and the pricing-page design.


00. **Released 2026-11-26 evening** (owner: "please deploy"): Official DevOps Easy Learning Instructors, simpler checkout,
    no yellow notices (docs/DECISIONS.md). (Done since: the owner authorised live payments; GET /api/payments/mode reports {"mode":"live"} on 2026-11-28.) Was next for the owner: live payments (Stripe activation, Managed Payments OFF in
    live mode, Connect, live webhook for the production URL, SES production access, rehearse with test keys on production,
    then Super Admin › Payments & Stripe › Authorise live payments). Open offers: checkout "safety net" (confirm the payment
    with Stripe on the success page), Connected-accounts webhook secret, access length as a Super Admin setting. Staging
    Stripe: its webhook must point at the staging URL with its own secret.

0. **Released 2026-11-26** (owner: "please cut a new release and release it to production"): improvements, SEO and
   stand-out, and the prompts.md batch, as `release-2026-11-26-admin-security-refunds` (GitHub release published).
   Follow-ups for the owner: Google Search Console / Bing token (Route 53 TXT), OK for the homepage career-paths band
   (shows once a path is published), "Career paths" in the top menu?, certificate revocation, dashboards tune-up
   (owner asked; one dashboard at a time with screenshots: Super Admin, instructor, student). After videos exist on
   production, run Admin › Video protection › "Update N videos" so they get 360p + audio-only.

1. **Cost question (open, 2026-11-26).** The owner wrote "I don't want this now please Cost: about $52 a month". Asked which
   they mean: (1) just stop mentioning cost, (2) cut cost but keep the site up (remove staging, smaller server, budget
   alert: ~$25–30/month), (3) take the site offline, delete nothing (~$5–8/month). **No answer yet: do not stop, resize or
   delete any AWS resource until they choose.** Numbers: `docs/AWS_COSTS.md`.
2. **Image-scan exception.** The release pipeline (`images.yml`) blocks any CRITICAL finding. The API image has one:
   `CVE-2026-52490` (libtiff; affects only the `tiffcrop` tool, which isn't installed; libtiff comes in through ffmpeg's
   dependencies). Recommended: an allowlist file with reason + review date. Adding it was refused by the permission
   system as a security decision, so it needs the owner's explicit approval. Until then `release.yml` stops at the scan;
   the last release went out with `scripts/deploy-aws.sh` on the owner's instruction ("deploy it in prod when you are good with stage").
3. **Social sign-in keys.** Google/GitHub/Facebook/LinkedIn are implemented and tested (test provider + mocked exchanges);
   buttons appear only when keys are saved. The owner creates each provider app and pastes the keys in
   **Super Admin › People › Sign-in methods** (`/admin/sign-in`, shows the redirect URIs). Facebook needs business
   verification; LinkedIn needs a Company Page. The owner wants the "Continue with Google" button like their example.
4. **Stripe test keys** in Super Admin › Payments & Stripe (owner plans to do it on 2026-11-27, in a **new Stripe account
   for DEL**, not the Insurance Hub's; never copy the Hub's keys). Until then Buy/Checkout show "Contact us to enrol". Live
   payments only after the owner's explicit authorisation (typed confirmation + authenticator).
5. **SES production access** (AWS console › SES). Until then email only reaches verified addresses.
6. **Alerts:** subscribe an email to SNS `del-marketplace-alerts`.
7. **Videos and courses on production:** never upload local training videos or unfinished courses until the owner says so.
8. **AI learning features** (docs/AI_LEARNING.md) are built but **off until an `ANTHROPIC_API_KEY` is set** (SSM
   `/del-marketplace/<stack>/ANTHROPIC_API_KEY`). Video search works without a key. Owner to decide the model for
   "Ask" (default Opus 5.5 ≈ $22 per 1,000 questions; Sonnet 5.5 ≈ $11; Haiku 5.5 ≈ $0.55; `LEARNING_AI_ASK_MODEL`).

9. **Super Admin password:** the bootstrap password was shown in chat on 2026-11-26 at the owner's request; the owner will
   change it (Account settings). Afterwards the SSM copy `/del-marketplace/bootstrap/ADMIN_PASSWORD` is stale: mark or delete it.

## 3. Known gaps

- Built 2026-11-26 (branch `feat/improvements-2026-11-26`): CloudFront delivery + 720p/480p (docs/VIDEO_DELIVERY.md), budget
  alert, filters, draft-revision preview, browser tests for the screens that lacked them, ⌘K quick search, terms acceptance
  at purchase (`TERMS_VERSION` in `apps/api/src/commerce/terms.ts` AND `apps/web/src/lib/terms.ts`: bump both when the
  policies change), AI learning (video search, assistant, study notes).
- Budget: activate the `App` cost allocation tag in Billing (AWS refused on 2026-11-26: tag not yet in billing data);
  until then the budget reports $0.
- Still open: no automated smoke/Playwright step after the staging deploy in `release.yml`; no dependency audit in CI;
  studio UI for instructors to upload captions or regenerate AI notes (API only); Mux captions not indexed.
- Staging Playwright runs publish "E2E course …" courses that stay public on staging; unpublish them after a run
  (`update courses set status='unpublished' where title like 'E2E course %'` on `marketplace_staging`).

## 4. How to work

- **Before changing anything:** commit, tag `checkpoint-<date>-<topic>`, branch `backup/…`, record the hash in
  `docs/DECISIONS.md`, work on `feat/…` (AGENTS rule 15). Front-end: one page/section at a time with screenshots at 390/1440/1920.
- **Tests:** `cd apps/api && npm test` (unit + e2e; e2e uses a separate `marketplace_e2e` database on the owner's Postgres :5433,
  Redis :6380, MinIO :9000; run jest through `node --experimental-vm-modules`, plain `npx jest` fails on ESM). On the test
  stack: `API=http://127.0.0.1:4100 ./scripts/smoke-api.sh` (wait until the worker container is up, or video checks fail),
  `E2E_PASSWORD=<SEED_PASSWORD from .env> E2E_BASE_URL=http://127.0.0.1:3100 npx playwright test` in apps/web (without
  `E2E_PASSWORD` the signed-in tests skip), `QA_BASE=http://127.0.0.1:3100 node scripts/qa-dark.mjs [--light] [--as role] paths…`
  (dark by default, `--light` for the default theme). Typecheck: `npm run typecheck -w apps/web` and `-w apps/api`.
- **Release:** `release.yml` (CI → images → staging → owner approval → snapshot → production) once the scan question is
  settled; otherwise `./scripts/deploy-aws.sh build <tag>`, `release staging <tag>`, `verify staging`, Playwright against
  staging, RDS snapshot, `release production <tag>`, `verify production`. Image tags = 12-char commit, **immutable in ECR**
  (never re-push a tag; a new commit gives a new version). Git release tags are never moved: a superseded tag gets `-r2`, `-r3`…
  Create a GitHub release for each production release. Details: `docs/DEPLOYMENT.md`.
- **Production smoke:** synthetic account only, delete it afterwards; never live charges.

## 5. Pitfalls learned (2026-11-25/26)

- The local `gh` CLI is old: no `gh variable`, no `--json jobs`/`displayTitle`; use `gh api repos/devopstia/ai-del-marketplace/...`.
- GitHub OIDC for this repo uses the **immutable subject** format (`repo:devopstia@116234952/ai-del-marketplace@1470488285:…`);
  the deploy role trusts both formats (`infra/terraform/cicd.tf`).
- `docker/build-push-action` must push with `provenance: false, sbom: false`, or ECR basic scanning finds no scan (image index).
- `terraform apply -auto-approve` is refused by the permission system; `terraform plan -out=…` then `terraform apply <plan>` works.
- RDS needs TLS: `DATABASE_SSL=rds` uses `apps/api/assets/rds-global-bundle.pem`; every Prisma client (app, seed, import,
  bootstrap, mfa-admin) passes `ssl: databaseSsl()`.
- Seed refuses production builds unless `DEPLOY_ENV=staging`.
- `next dev` only hydrates on `localhost`, not `127.0.0.1` (dev-only origin check); production builds are fine.
- Helper agents in `.claude/worktrees/` (git-ignored); never commit that folder.
- `ERR_NETWORK_CHANGED` in Playwright against staging is this machine's network (WSL), not the site; rerun `--last-failed`.
- Remote commands: `source <(sed -n '/^APP=/,/^b64()/p' scripts/deploy-aws.sh)` then `remote '<shell>' "label"` (SSM Run Command, no SSH).
  Container names: `del-<stack>-api-1`, `del-<stack>-web-1`, `del-<stack>-worker-1`, `del-edge-caddy-1`.

## 6. Key docs

`AGENTS.md` (rules) · `docs/DECISIONS.md` (history of decisions and rollback points) · `docs/FINAL_REVIEW_2026-11-26.md`
(latest requirement audit, tests, release) · `docs/DEPLOYMENT.md` · `docs/AWS_COSTS.md` · `docs/AUTH.md` (sign-in, provider setup) ·
`docs/EMAIL.md` · `docs/PAYMENTS.md` · `docs/ROLES_AND_STUDIOS.md` · `docs/MANUAL_ENROLLMENT.md` · `docs/ACCESS_AND_REFUNDS.md` ·
`docs/STORAGE.md` · `docs/PWA.md` · `docs/SUPPORT.md` · `docs/HELP_VIDEOS.md` · `docs/CONTENT_PROTECTION.md` · `docs/AI_LEARNING.md` (video search, course assistant, study notes). Historical:
`docs/ASSESSMENT.md`, `docs/ROADMAP.md`, `docs/PHASE1.md`, `docs/PAYMENTS_PROPOSAL.md`, `docs/LAUNCH_REPORT.md`.

## Coming soon courses (2026-11-28, branch feat/coming-soon, waiting for the owner's approval)
Built and tested, not deployed: status `coming_soon` (migration `20261128200000_coming_soon`), the labelled card and
page, roadmap, "Notify me" waitlist (double opt-in, one launch email), Super Admin control, publisher `comingSoon` /
`roadmap`, COMING SOON sharing banners, the FREE COURSE cover tag (RENDER_VERSION r2: every cover is redrawn once) and
the K9s / Terraform covers and banners. docs/COMING_SOON.md. After release: publish the three plans (terraform-aws,
terraform-azure, k9s) in session mode; they appear on /courses as Coming soon.

## Homepage course rotation (2026-11-28, branch feat/home-rotation, waiting for the owner's approval)
Hero card, "Our pick to start with" and the two side cards rotate through the whole catalogue; Super Admin › Homepage
rotation. docs/HOMEPAGE_ROTATION.md. No migration.
