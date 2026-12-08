# SEO gap analysis (2026-11-30)

Scope: read-only review of the production code in `/home/tia/work/worktrees/marketplace/del-release` (branch `main`, commit `5bb2d48`), the
live site https://ai-devopseasylearning.com (robots, sitemap, rendered HTML, public DNS), and Google / IndexNow / FTC /
Trustpilot documentation. Nothing was changed or deployed. Paths below are relative to the release repository unless
stated. Companion file in this folder: `SEO_KEYWORD_INVENTORY.md` (another agent).

Owner rules that constrain every recommendation: front end one page at a time with 390/1440/1920 screenshots (rules 12,
16); covers and sharing banners are server-generated (rules 17, 35); no invented ratings or data (docs/SEO.md, rule 34);
Coming soon courses are public but never purchasable (rule 39); no analytics/tracking promise in the privacy policy (see
C.4); Terraform/DNS changes and releases need the owner's approval (rules 9, 23).

---

## A. What already exists

| Checklist item | Status | Where / evidence |
| --- | --- | --- |
| Per-page title + description | **Yes** on all public pages through `pageMeta()`; root title template `%s · DevOps Easy Learning` | `apps/web/src/lib/seo.ts` (`pageMeta`), `apps/web/src/app/layout.tsx:18-29`. Pages without metadata are only cart, checkout, support, invite, verify-email, email-preferences (all private/robots-disallowed). Exception: `/paths` and `/paths/[slug]` build metadata by hand (no og:image/X card) instead of `pageMeta` (rule 35 asks for `pageMeta`). |
| Editable SEO fields per course (meta title/description overrides) | **No.** Title = course title; description = subtitle, else description, else a generated sentence | `courses/[slug]/page.tsx:28-37`; `Course` model has no seo fields (`apps/api/prisma/schema.prisma:294`) |
| Slug editing | **No** for courses: slug is made once from the title at creation (`uniqueSlug`, `apps/api/src/instructor/instructor.service.ts:162-189`), never changed when the title changes (good: stable URLs). `slugify` cuts at 80 characters mid-word (`apps/api/src/common/util.ts:3-12`); live example `/courses/prepare-for-the-microsoft-azure-ai-apps-and-agents-developer-associate-ai-103-ex`. Category slugs ARE editable by super admins (`apps/api/src/admin/admin.service.ts:276-281`) with no redirect. Instructor URLs use the user UUID (`/instructors/<uuid>`). |
| Redirects when a slug changes / redirects table | **No.** Only five hard-coded redirects in `apps/web/next.config.ts` (`/my-learning`, `/orders`, …). `www` → apex 301 in `deploy/Caddyfile:37-39`. No `Redirect` model. |
| Canonical rules | **Yes.** Every `pageMeta` page sets `alternates.canonical`; `/courses?category=x` → `/courses/topic/x`; other filters → `/courses`; `?q=` search is `noindex, follow` | `lib/seo.ts`, `courses/page.tsx:13-23`, docs/SEO.md |
| Indexing switch (only production indexed) | **Yes**: `siteIndexable()`, robots `Disallow: /` + empty sitemap + noindex meta off-production; staging Caddy sends `X-Robots-Tag` | `lib/seo.ts:27-32`, `app/robots.ts`, `deploy/Caddyfile:44` |
| robots.txt | **Yes**, live and correct (private areas disallowed, `/api/media/images/` allowed, sitemap declared) | `apps/web/src/app/robots.ts` |
| Sitemap | **Yes**, dynamic, 47 URLs live today: home, catalogue, deals, teach, help, contact, install, 3 policies, 9 topic pages, 36 courses (with cover `image:image` and `lastmod`), instructors with courses, career paths and help videos when they exist. **Coming soon courses ARE included** (the API list uses `status in [published, coming_soon]`, `apps/api/src/catalogue/catalogue.service.ts:12,86`). That is consistent with rule 39 (public pages), and their JSON-LD offer says `PreSale`. | `apps/web/src/app/sitemap.ts` |
| Custom 404 | **Yes**, returns HTTP 404 (checked live) | `apps/web/src/app/not-found.tsx`, `(site)/not-found.tsx` |
| JSON-LD `Course` | **Yes** (offers, CourseInstance, instructor, level, teaches, prerequisites, `aggregateRating` only when real ratings exist) | `courseLd()` in `lib/seo.ts:128-180` |
| `Organization`, `WebSite` + SearchAction | **Yes** (homepage only) | `organizationLd()`, `websiteLd()`; `(site)/page.tsx:128-129` |
| `BreadcrumbList` | **Yes** on course and topic pages (visible breadcrumbs too). Path pages show a visible breadcrumb but no BreadcrumbList. | `courses/[slug]/page.tsx:57`, `courses/_catalogue.tsx:103` |
| `FAQPage` | **Yes** on published course pages (same answers as "Questions before you buy"); omitted for Coming soon | `courses/[slug]/page.tsx:58`, `components/CourseFaq.tsx` |
| `ItemList` | **Partly**: career path pages only (`paths/[slug]/page.tsx:30-42`). Not on `/courses` or topic pages. No path is published yet, so it is not live. |
| `VideoObject` for free previews / help videos | **No** |
| `Person` | **Yes**: instructor pages (`ProfilePage` + `Person`), and instructor inside `Course` | `instructors/[id]/page.tsx:48-60` |
| `Article` / blog / public resources | **No blog or article section.** `/help` is short platform help videos (none published today, so none in the sitemap). Course pages are `og:type=article` only for previews. |
| Image alt text | **Weak.** Course covers render `alt=""` everywhere (`components/CourseCover.tsx:107`) because the title sits next to them; OG images have proper `alt`. Google Images gets no text for covers. |
| Breadcrumbs (visible) | **Yes** course, topic, path pages |
| Learning paths pages | **Built, not live**: `/paths`, `/paths/[slug]` 404 until a path is published (rule 4); sitemap adds them automatically (`sitemap.ts:57-62`); docs/CAREER_PATHS.md |
| Review system | **Strong.** Only enrolled, non-revoked learners can review (`apps/api/src/learning/learning.service.ts:562-576`), one per course, each shows the author's real watched % (`WatchedBadge`), instructor replies (`POST /instructor/reviews/:id/reply`, `instructor.controller.ts:235`), 5-star distribution on the page (`courses/[slug]/page.tsx:173-190`), reports by instructors, hide/restore by admins with a reason, delete by super admins only, all audited (`apps/api/src/reviews/moderation.service.ts:25-110`). Review request: one neutral line in the completion email ("How was the course? A short rating helps other learners choose", `apps/api/src/email/templates.ts:191`). |
| Analytics / conversion tracking / consent | **None.** No GA, GTM, Plausible, Umami, pixels; no consent banner. The privacy policy promises "the site has no advertising or tracking scripts … There are no advertising or analytics cookies" (`(site)/policies/privacy/page.tsx:15,28`). Only first-party data: orders, recommendation events/attribution (`RecommendationEvent`, `RecommendationAttribution`), UTM tags on outgoing links to the full program (`lib/del-program.ts:24`). No UTM/referrer capture on registration or orders. Caddy writes JSON access logs to stdout (`deploy/Caddyfile:21-24`). |
| IndexNow | **No** |
| Search Console / Bing verification | **No** meta tag (live HTML checked) and **no TXT** (public DNS: apex TXT is only `v=spf1 include:amazonses.com ~all`). docs/SEO.md "Owner steps" already describes the intended path. |
| Admin-editable SEO settings | **Partly**: Super Admin › Social Media & Sharing (`/admin/social`) edits the site title, description and banner used by home/catalogue/topics. No per-course SEO, verification codes, redirects or analytics settings. |
| Audit logging for settings changes | **Yes** pattern exists: `settings.updated` with before/after (`admin.service.ts:310`), `social.settings_updated` (`apps/api/src/social/social.service.ts:85`), category create/delete audited. A new SEO settings group can reuse it. |
| Speed / Core Web Vitals | Good: Lighthouse mobile 90-98 performance, 100 SEO (docs/SEO.md), WebP cover variants, priority hero images |

Important external change: **Google removed the Course info rich result** (documentation removed 9 Sept 2025: "These
structured data types are no longer shown in Google Search results").
[Google: Course info](https://developers.google.com/search/docs/appearance/structured-data/course-info). The `Course`
markup on course pages stays valid and harmless (Bing and AI search still read it), but it no longer earns a Google rich
result. **Course list** (carousel: an `ItemList` of at least three courses on a summary page) is still supported
([Google: Course list](https://developers.google.com/search/docs/appearance/structured-data/course)), and `Course` is
still a valid item type for review snippets ([Google: Review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)).
docs/SEO.md still cites the course-info page and should be updated.

---

## B. Gaps (ranked by value ÷ effort)

Effort: S ≤ 1 day, M 2-4 days, L ≥ 1 week. Every front-end item ships one page at a time with screenshots (rules 12, 16).

| # | Gap | Effort | Risk | Files to change |
| --- | --- | --- | --- | --- |
| 1 | **Search Console + Bing verification and sitemap submission** (owner accounts, see C). Without it nothing is measured. | S | Low if the TXT is appended correctly (see C.1: the apex TXT already holds SPF; a careless second record would break SES email) | `infra/terraform/server.tf` (`aws_route53_record.spf` `records` list) or, for the meta fallback, `apps/web/src/app/layout.tsx` (`metadata.verification` from an env var) |
| 2 | **Analytics with no cookies** to see landing pages, referrers and the course-page → checkout funnel (C.4). | M | Low with Umami self-hosted; medium with GA4 (needs consent banner + privacy-policy change) | `docker-compose.prod.yml`/`deploy/edge.compose.yml`, `deploy/Caddyfile`, `apps/web/src/app/layout.tsx`, `(site)/policies/privacy/page.tsx`, CSP in `next.config.ts` |
| 3 | **`ItemList` (Course list carousel) on `/courses` and topic pages**, the only course rich result Google still shows. Only real, listed courses; summary-page form (url + position). | S | Low | `lib/seo.ts` (new `courseListLd`), `courses/_catalogue.tsx` |
| 4 | **Slug quality and permanent redirects**: smarter `slugify` (cut at a word boundary, drop stop words), a super-admin slug edit with an automatic 301 from the old slug, same for category slugs and a readable instructor slug (DEL is the only instructor today). Needs a `SlugRedirect` table (old path → new, created by the service, audited) read by the course/topic/instructor pages before `notFound()`. Fix the truncated `…ai-103-ex` slug only together with the redirect. | M | Medium: wrong redirects lose rankings; must keep lesson ids, enrolments and share-banner keys (they use course id, not slug) | `apps/api/src/common/util.ts`, `apps/api/prisma/schema.prisma` (+ migration), `apps/api/src/admin/course-admin.service.ts`, `admin.service.ts` (`updateCategory`), `apps/api/src/catalogue/catalogue.service.ts`, `courses/[slug]/page.tsx`, `courses/topic/[slug]/page.tsx`, `instructors/[id]/page.tsx`, `app/admin/courses/…` |
| 5 | **Per-course SEO overrides** (meta title ≤ 60 chars, meta description ≤ 160) edited in Studio Details / Super Admin › Courses, falling back to today's values; audited; shown in a SERP preview. Not part of the course revision content (like related courses). | M | Low | `schema.prisma` (`seoTitle`, `seoDescription` on `Course`), instructor/admin course services + zod schemas, `courses/[slug]/page.tsx` `generateMetadata`, Studio Details step, `tools/mcp-server` plan field `course.seo` |
| 6 | **Topic page content**: categories have no description, so topic pages are thin ("Kubernetes: 1 course on DevOps Easy Learning…"). Add a super-admin-editable intro (Markdown, 80-200 words) and use it in meta + page. | S-M | Low (copy must be honest; rule 14 wording) | `schema.prisma` (`Category.description`), `admin.service.ts`, `app/admin/categories`, `courses/topic/[slug]/page.tsx`, `courses/_catalogue.tsx` |
| 7 | **Cover alt text**: give covers `alt` = course title (or keep `alt=""` where the title is the adjacent link text but add it on the course page hero/preview and sitemap image entries). | S | Very low | `components/CourseCover.tsx` and its callers |
| 8 | **IndexNow** for Bing/Yandex/Seznam/Naver: key file served from the web app, ping on publish, Coming soon → published, title/price change, unpublish/archive (from the API worker, debounced). Google does not use it. | S | Low (key is public by design; a wrong key just fails) | new `apps/web/src/app/[indexnow key route]`, `apps/api/src/catalogue` or `social` worker job, `.env`/SSM `INDEXNOW_KEY` |
| 9 | **Career paths live + consistent metadata**: publish at least one path (owner content decision); switch `/paths` pages to `pageMeta` (og image, X card) and add `BreadcrumbList`; path ItemList uses `process.env.WEB_URL` instead of `SITE_URL`. | S (code) | Low | `(site)/paths/page.tsx`, `(site)/paths/[slug]/page.tsx` |
| 10 | **Conversion attribution**: store first-touch `utm_*`/referrer (first-party, in the session or a 30-day functional cookie disclosed in the policy) on registration and order for reporting only (rule 34: never touches payment logic). | M | Medium (privacy wording; must not change receipts/revenue) | `apps/api/src/auth`, `apps/api/src/commerce` (order metadata only), `schema.prisma`, admin dashboard (rule 33 components) |
| 11 | **Public resources / guides section** (articles: "What is K9s", "Terraform state explained", cheat sheets already produced for courses) with `Article` + `BreadcrumbList`, authored by DEL, linking to courses. Biggest long-term organic lever for non-brand queries; content-heavy. Needs owner approval of the design (option page) and an editorial plan from `SEO_KEYWORD_INVENTORY.md`. | L | Medium (rule 4: launch only with real articles; rule 14: no AI-generic copy) | new `(site)/resources/…` or `/guides/…`, API module + admin editor, `sitemap.ts`, `lib/seo.ts` (`articleLd`) |
| 12 | **`VideoObject`** on help video pages and the course intro (trailer) where a public watch page exists; thumbnail = the generated cover (never a video frame for covers, rule 17; a VideoObject thumbnail of the cover is fine). Course previews open in a modal and are signed HLS, so Google is unlikely to index them; YouTube trailers linking to the course page are the better video-search channel. | S-M | Low | `help/[slug]/page.tsx`, `courses/[slug]/page.tsx`, `lib/seo.ts` |
| 13 | **Admin SEO settings page** (Super Admin › Platform › Search & analytics): verification codes (Google, Bing), IndexNow key, analytics on/off + site id, default meta, redirects list; audited with before/after like `settings.updated`; secrets never shown in full. | M | Low | `apps/api/src/admin` (new settings keys, strict zod), `app/admin/…` new page, `layout.tsx` |
| 14 | **Sitemap `lastmod` accuracy**: uses `updatedAt`, which also moves on banner/cover/rating writes; prefer a content-change timestamp. Also drop `changefreq`/`priority` (ignored by Google). | S | Low | `app/sitemap.ts`, catalogue list payload |
| 15 | **Docs**: update docs/SEO.md (course-info deprecation, ItemList, owner steps with the TXT-append caution). | S | None | `docs/SEO.md` |

Not gaps (keep as is): Coming soon pages indexable with `PreSale` and no FAQ/reviews; `aggregateRating` only from real
moderated reviews; certificates `noindex`; drafts 404 to visitors; search results `noindex, follow`.

---

## C. Accounts, permissions and DNS the owner must provide

DNS facts: `ai-devopseasylearning.com` is a **Route 53 hosted zone** (NS `ns-*.awsdns-*`), read by Terraform as
`data "aws_route53_zone" "site"` (`infra/terraform/main.tf:13`); the marketplace Terraform owns only records inside it
(apex/www/staging A, SES DKIM, SPF, DMARC: `infra/terraform/server.tf:91-139`). The parent brand zone
(devopseasylearningacademy.com) and Insurance Hub resources are not involved and must not be touched.

### C.1 Google Search Console (recommended: Domain property via DNS TXT)
- Owner: sign in with the DEL Google account, Add property → **Domain** → `ai-devopseasylearning.com`, copy the
  `google-site-verification=…` value and give it to the agent (it is not a secret, but keep it out of chat logs where
  possible).
- **Critical:** the apex TXT record set already exists as `aws_route53_record.spf` with one value. Route 53 allows one
  TXT record set per name, so the verification string must be **added to that resource's `records` list**
  (`["v=spf1 include:amazonses.com ~all", "google-site-verification=…"]`). A second `aws_route53_record` for the apex TXT
  would fail, or with `allow_overwrite` would replace SPF and break SES email. Run `terraform plan` and confirm the only
  change is that one record set, then apply with the owner's approval (rules 9, 23).
- Why Domain property: covers https/http, apex, www (301 to apex) and staging in one property, survives app releases,
  no code change.
- Fallback with no DNS change: **URL-prefix property** `https://ai-devopseasylearning.com/` verified by **HTML meta tag**
  via Next.js `metadata.verification.google` from an env/SSM value (or a future admin setting, gap 13). Needs a web
  release; less coverage. The HTML-file method also works but needs a release too.
- Then submit `https://ai-devopseasylearning.com/sitemap.xml`; request indexing for home and key courses.
- Source: [Google: Verify your site ownership](https://support.google.com/webmasters/answer/9008080).

### C.2 Bing Webmaster Tools
- Owner: sign in at bing.com/webmasters → **Import from Google Search Console** (no second DNS record; sitemaps come
  along). Covers Bing, and through it DuckDuckGo/Yahoo results and Microsoft Copilot. If import is not wanted, Bing also
  accepts a `msvalidate.01` meta tag or a CNAME. Source: [Bing Webmaster Guidelines / help](https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a).

### C.3 IndexNow
- No account needed. Generate a key (8-128 chars, `a-zA-Z0-9-`), serve it as `https://ai-devopseasylearning.com/<key>.txt`
  (UTF-8, file content = the key) from a Next.js route handler reading `INDEXNOW_KEY` from SSM, and POST changed URLs to
  `https://api.indexnow.org/indexnow` (≤ 10 000 URLs per call). The key is public by design, so it may live in SSM or the
  admin settings. Participants share submissions (Bing, Yandex, Seznam, Naver, Yep and others); **Google does not
  participate**, so Search Console + sitemap remain essential for Google.
  Sources: [IndexNow documentation](https://www.indexnow.org/documentation), [IndexNow search engines](https://www.indexnow.org/searchengines).

### C.4 Analytics (recommendation: Umami self-hosted, cookieless)
- Constraint: the privacy policy promises no analytics cookies and no tracking scripts. GA4 would require changing that
  promise, a consent banner with Google Consent Mode v2 (EEA/UK visitors), loading a Google script on every page, and
  sending data to Google; it also adds a third-party script to the CSP surface.
- **Umami** (MIT, cookieless, no personal data, ~2 KB script) fits the stack: it runs as one container behind Caddy
  (e.g. `/stats` path or `stats.ai-devopseasylearning.com`, which would need one more Route 53 A/CNAME record) and uses
  **PostgreSQL**, which the stack already has (use a separate database/user on the RDS instance, or a small container DB
  to avoid load on the shared `db.t4g.micro`). Custom events cover the funnel (course view → add to cart → checkout →
  paid, Notify me). Privacy policy wording needs a one-line update ("privacy-friendly, cookieless visit statistics"),
  no consent banner. Owner action: approve the extra container and policy wording.
- Alternative with zero hosting: **Plausible Cloud** (paid, EU-hosted, cookieless). Plausible self-hosted needs
  ClickHouse: too heavy for the shared t3a.medium.
- Zero-script complements available now: Search Console (queries, CTR, positions), Bing WMT, server-side Caddy JSON
  logs (GoAccess), and first-party order/recommendation data in the admin dashboards.
- Do not log or send personal data; keep stats out of `/learn`, `/student`, `/studio`, `/admin` (private areas).

### C.5 Who does what
| Item | Owner provides | Agent does (after approval) |
| --- | --- | --- |
| GSC Domain property | Google account sign-in, TXT value, approval for `terraform apply` | Append TXT to `aws_route53_record.spf`, plan/apply, submit sitemap guide |
| Bing WMT | Sign-in, "Import from GSC" | Nothing in code |
| IndexNow | Approval | Key route + publish hook, key in SSM |
| Analytics | Choice (Umami vs Plausible Cloud vs GA4), approval of container + policy text | Deploy, events, policy text, QA |

---

## D. Google Business Profile: does DEL qualify?

**Verdict: No.** DEL as an online-only course marketplace with no location where learners are met in person and no
in-person service area is **not eligible** for a Google Business Profile.

- Google: "To qualify for a Business Profile, a business must make in-person contact with customers during its stated
  hours." Ineligible: "Brands, organizations, artists, and other online-only businesses." Also ineligible: an address
  that is rented but not operated from (virtual offices), and "An ongoing service, class, or meeting at a location that
  you don't own or have the authority to represent."
  [Business eligibility and ownership guidelines](https://support.google.com/business/answer/13763036),
  [Guidelines for representing your business](https://support.google.com/business/answer/3038177).
- Creating a profile with a home or virtual address to get one would breach those rules and risks suspension; don't.
- Google's **brand profile** is the online-business equivalent, but "Only select e-commerce retailers can claim and
  manage brand profiles" (invitation only); not available to apply for.
  [About Google Business Profile & brand profile](https://support.google.com/business/answer/16394780?hl=en).
- Brand presence in Google comes instead from: the `Organization` JSON-LD (logo, `sameAs` social profiles, already in
  place), consistent social profiles, Search Console, and possibly a Knowledge Panel over time.

Honest alternatives for reviews and trust:
1. **On-site verified reviews (already built, best asset).** Only enrolled learners, watched % shown, instructor replies,
   moderation by reason with audit, honest low ratings kept. Their `aggregateRating` on course pages is eligible for
   Google review stars because the reviewed item is a `Course`, not the organisation; Google does not show stars for
   self-controlled reviews on `Organization`/`LocalBusiness` markup, so never add an organisation-level rating
   ([Review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)).
2. **Neutral review requests sent to everyone.** Today only learners who complete a course get one neutral line. Option:
   one neutral reminder to every active enrolment after a fixed time (e.g. 14 days or 50 % watched), same wording for
   all, never filtered by satisfaction, never incentivised. US FTC rule 16 CFR 465 (effective 21 Oct 2024) prohibits
   fake reviews and suppressing reviews because they are negative
   ([FTC final rule](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials),
   [FTC Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)).
3. **Trustpilot (or similar independent platform) for the company as a whole**, if the owner wants an off-site trust
   signal: invitations must be fair, neutral and unbiased, without incentives, and must not target only happy customers
   ([Trustpilot guidelines for businesses](https://legal.trustpilot.com/for-businesses/guidelines-for-businesses),
   [Action we take](https://corporate.trustpilot.com/legal/for-everyone/action-we-take)). Sending invitations would be an
   email template + queue job (rule 24) and a privacy-policy note if learner emails are shared with the platform
   (prefer Trustpilot's link-based invitations so no data is transferred). Do not mark up Trustpilot ratings on our own
   pages as `Organization` ratings (self-serving rule above).
4. **Course marketplaces' usual signals**: verifiable certificates (already), named instructor, last-updated dates (already
   shown), honest curriculum. These help users and AI search more than any profile listing.

---

## Sources
- Google Search Central: [Course info (removed)](https://developers.google.com/search/docs/appearance/structured-data/course-info), [Course list](https://developers.google.com/search/docs/appearance/structured-data/course), [Review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), [Verify site ownership](https://support.google.com/webmasters/answer/9008080)
- Google Business Profile: [Eligibility and ownership](https://support.google.com/business/answer/13763036), [Guidelines for representing your business](https://support.google.com/business/answer/3038177), [Brand profile](https://support.google.com/business/answer/16394780?hl=en), [Policies overview](https://support.google.com/business/answer/13762416)
- [IndexNow documentation](https://www.indexnow.org/documentation), [IndexNow search engines](https://www.indexnow.org/searchengines)
- [FTC consumer reviews rule (Federal Register)](https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials), [FTC Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)
- [Trustpilot guidelines for businesses](https://legal.trustpilot.com/for-businesses/guidelines-for-businesses), [Trustpilot: action we take](https://corporate.trustpilot.com/legal/for-everyone/action-we-take)
- Third-party context (not authoritative): [Whitespark on virtual service businesses](https://whitespark.ca/blog/are-virtual-service-businesses-eligible-for-a-google-business-profile/)
