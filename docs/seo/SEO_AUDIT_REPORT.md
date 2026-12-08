# Technical SEO audit: ai-devopseasylearning.com (2026-11-30)

Scope: read-only checks against production (https://ai-devopseasylearning.com) from one machine, one request at a time
with 1 s pauses; code references are to the production repository `/home/tia/work/worktrees/marketplace/del-release` (commit `5bb2d48`).
No code was changed, nothing deployed, no sign-in, no forms submitted. Google Search Console and Bing Webmaster data were
**not available** (owner account needed), so nothing below is a measured Google index count.

## Executive summary (real reasons for limited visibility, ranked)

1. **The site is new and was never submitted.** Indexable robots/sitemap/canonicals shipped on 2026-11-26 (4 days ago); the
   first courses were published 2026-11-27. The apex DNS has no `google-site-verification` TXT record and pages carry no
   verification meta tag; HANDOFF still lists "Google Search Console / Bing token" as an open owner step. Google has
   most likely not crawled it yet. Nothing technical blocks indexing.
2. **Zero external links.** The web search tool found no page of the domain (`site:` and exact-domain queries), and the main brand
   site www.devopseasylearning.com has no link to the marketplace in its homepage HTML. A new domain with no links is discovered slowly and ranks for nothing competitive.
3. **The brand name is not owned in search.** "DevOps Easy Learning" returns an Eventbrite organiser page and generic DevOps
   pages; neither domain appears. Brand searches need Search Console submission + links from the brand's own site and channels.
4. **Two site-wide broken links**: the footer on every page links `/courses/topic/ai-for-devops` and `/courses/topic/mcp-agents`,
   both **404** (those categories don't exist). High priority, trivial fix.
5. **70 % of the catalogue is "Coming soon"** (19 of 27 course pages are indexable pre-launch pages). That is allowed (rule 39) and the
   pages are substantial, but only 8 pages can satisfy a "buy/enrol now" query today.
6. **Course rich results are no longer available for Course pages.** Google retired "Course info" rich results (June 2025) and
   shows FAQ results only for a few sites. The markup is valid and harmless but won't produce a rich result on its own; the listing pages have no
   `ItemList`, which the course list carousel still requires.
7. Smaller items: `/pricing` (live, in the main menu) missing from the sitemap; `?page=2` canonicalised to page 1; long titles
   (23 of 47 over 60 chars) where the " · DevOps Easy Learning" suffix gets cut; `/help` has no H1; free-course FAQ says "from the day you buy
   it"; HTML is `no-store` (no bfcache, every crawl renders); `/favicon.ico` 404.
8. **Speed is not a problem**: Lighthouse mobile 97–99 performance, SEO 100, CLS 0, LCP 2.1–2.5 s (lab).
9. **Server HTML is complete**: titles, descriptions, H1, all lesson titles and JSON-LD are in the first response for both a browser
   and the Googlebot user agent (identical bytes); no cloaking, no JS-only content, no noindex leaks.
10. **Search ranking is mostly off-site work now**: verify + submit in Search Console/Bing, link from devopseasylearning.com, YouTube
    descriptions and social profiles, then fix the footer links and the sitemap gap.

---

## 1. Indexing and brand visibility

| Query (web search tool, 2026-11-30) | Result |
| --- | --- |
| `site:ai-devopseasylearning.com` | 0 results from the domain (Udemy/KodeKloud pages returned instead) |
| `"ai-devopseasylearning.com"` | 0 results from the domain |
| `"DevOps Easy Learning"` | Top: Eventbrite "DevOps Easy Learning Institute" organiser page; then generic DevOps pages. Neither ai-devopseasylearning.com nor devopseasylearning.com shown |
| `devopseasylearning.com DevOps Easy Learning` | Eventbrite page, unrelated GitHub/Tumblr; no DEL domain |
| `"K9s Masterclass: Master Kubernetes Navigation and Troubleshooting"` | Not found (K9s tutorials from others) |
| `"AI for DevOps on AWS: From Fundamentals to Production"` | Not found (AWS/Coursera pages) |
| `"AI-Powered DevOps Automation with n8n" course` | Not found (Udemy n8n courses) |

Caveat: the search tool is **not Google** (US results, its own index). It is indicative only. Search Console's
*Pages* report and *URL inspection* are the only authoritative sources; **not verified**.

Evidence of no Search Console setup:
```
$ dig +short TXT ai-devopseasylearning.com
"v=spf1 include:amazonses.com ~all"          # no google-site-verification
$ curl -s https://ai-devopseasylearning.com/ | grep -E 'google-site-verification|msvalidate'   # nothing
$ curl -o /dev/null -w '%{http_code}' https://ai-devopseasylearning.com/BingSiteAuth.xml       # 404
```
(A URL-prefix property verified by another method can't be ruled out from outside. **Not verified.**)

Backlinks: `curl -sL https://www.devopseasylearning.com/ | grep -c ai-devopseasylearning` → 0 (homepage HTML only; JS-inserted
links and inner pages not checked).

| # | Finding | Severity | Business impact | Fix |
| --- | --- | --- | --- | --- |
| 1.1 | Site not verified/submitted in Google Search Console or Bing | **Critical** | Discovery depends on chance; no data on crawl errors or queries | Owner: docs/SEO.md "Owner steps" 1–2 (Domain property, TXT in Route 53 via `infra/terraform`, submit `/sitemap.xml`, request indexing for home + 8 published courses; Bing import) |
| 1.2 | No links from the brand's own site and channels | **High** | New domain has no authority; brand and course searches won't show it | Link from www.devopseasylearning.com (header/footer + relevant pages), YouTube channel "links" and every video description, LinkedIn/Facebook/X/TikTok profile URLs |
| 1.3 | Brand SERP owned by a third-party Eventbrite page | Medium | Searchers for the brand may land elsewhere | Fix 1.1/1.2; keep `Organization.sameAs` (already present) |

## 2. robots.txt and sitemap.xml

`GET /robots.txt` → 200, `text/plain`:
```
User-Agent: *
Allow: /
Allow: /api/media/images/
Disallow: /admin /studio /student /learn /checkout /cart /api/ /login /register /forgot-password /reset-password /change-password /verify-email /invite /support
Sitemap: https://ai-devopseasylearning.com/sitemap.xml
```
Correct: private areas excluded, public pages and cover images allowed, sitemap declared.

`GET /sitemap.xml` → 200, `application/xml`, **47 URLs**: 10 static pages, 9 topic pages, **27 course pages**, 1 instructor page.
Every one was fetched: **all 200, no `X-Robots-Tag`, `meta robots = index, follow`, self-canonical, one H1** (except `/help`, 0 H1).
Full list and per-URL results: see Appendix A.

Coming soon: the course API (`/api/courses?page=1..3`, 27 total) marks **19 as `comingSoon: true`** (both Terraform, both LLMOps,
both DevSecOps, Security Fundamentals, all four cert-prep, both AI Agents & CLI, six AI for Everyone). **All 19 are in the
sitemap and indexable** (200, `index, follow`, self canonical, `Offer.availability = PreSale`). That matches rule 39 (Coming soon
pages are public); drafts are not exposed (none found).

| # | Finding | Severity | Impact | Fix (del-release) |
| --- | --- | --- | --- | --- |
| 2.1 | `/pricing` is live (200, indexable, self-canonical, linked from the header, homepage and footer) but **not in the sitemap** | Medium | Slower discovery of a key commercial page | `apps/web/src/app/sitemap.ts`: add `/pricing` when pricing is enabled (same condition the header uses; `lib/pricing-server.ts` `getPricing()`) |
| 2.2 | `lastmod` only on 8 of 47 URLs (published courses + instructor); Coming soon courses, topics and static pages have none | Low | Weaker recrawl hints | `sitemap.ts`: the list API has no `updatedAt`, so `lastModified` falls back to `publishedAt` (null for Coming soon). Expose `updatedAt` in the course list response or use the course detail's `dateModified` |
| 2.3 | `changefreq`/`priority` are present | Info | Google ignores both | No action |
| 2.4 | Sitemap image URL is `/api/media/images/covers/…png` (261 KB original) while pages/JSON-LD use `/media/images/covers/…` | Low | Two URLs for the same image | Use one host path in `sitemap.ts` and `courseLd()` |
| 2.5 | Private pages wrongly included | none found | | |

## 3. Page-level checks (browser UA vs Googlebot UA)

Fetched with `Mozilla/5.0 … Chrome/131` and `Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)`:

| Page | Status | Robots (meta / header) | Canonical | Title len | Desc len | H1 | Server-HTML words | Same for Googlebot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | index, follow / none | `https://ai-devopseasylearning.com` | 43 | 144 | 1 | ~1 290 | yes |
| `/courses` | 200 | index, follow | self | 51 | 146 | 1 | 987 | yes (identical bytes) |
| `/pricing` | 200 | index, follow | self | 30 | 115 | 1 | 1 047 | yes |
| `/courses/topic/cloud-ai` | 200 | index, follow | self | 53 | 158 | 1 | 533 | yes |
| Paid published: `/courses/ai-for-devops-on-aws-from-fundamentals-to-production` | 200 | index, follow | self | 76 | 153 | 1 | 2 808 | yes |
| Free: `/courses/k9s-masterclass-master-kubernetes-navigation-and-troubleshooting` | 200 | index, follow | self | 88 | 150 | 1 | 1 239 | yes |
| Coming soon: `/courses/ai-powered-terraform-on-aws-from-beginner-to-advanced` | 200 | index, follow | self | 77 | 156 | 1 | 3 783 | yes |

All pages also send `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1">`.
Main content (H1, description, outcomes, requirements, every lesson title, instructor, FAQ) is in the server HTML. No cloaking.

Open Graph / X: every sitemap page has `og:title`, `og:description`, `og:url`, `og:image` (+secure_url, 1200×630, type, alt),
`og:type`, `twitter:card = summary_large_image`, `twitter:site`, `twitter:image(:alt)`. Course pages use their own sharing banner.

Duplicates: **no duplicate titles and no duplicate meta descriptions** across the 47 sitemap URLs.

JSON-LD (parsed; all valid JSON):

| Page | Types | Notes |
| --- | --- | --- |
| Home | `Organization` (name, url, logo, email, sameAs ×6), `WebSite` + `SearchAction` (`/courses?q={search_term_string}`) | Fine. Google retired the sitelinks search box (Nov 2024), so the SearchAction gives no visible feature; harmless |
| Course (published) | `Course` (name, description, url, image, inLanguage, educationalLevel, teaches, coursePrerequisites, about, datePublished, dateModified, provider, creator, instructor, offers[category, price, priceCurrency, availability InStock], hasCourseInstance[courseMode Online, courseWorkload PT8H57M]), `BreadcrumbList`, `FAQPage` | Matches the visible page (price $79.99, prerequisites, outcomes). No `aggregateRating` (correct: 0 ratings). No invented data found |
| Course (free) | same, `offers.category Free`, price 0.00 | FAQ answer "12 months from the day you **buy** it" on a free course, while `/pricing` says "Free courses have no end date": **visible content and markup contradict each other** |
| Course (Coming soon) | `Course` + `BreadcrumbList`, no FAQ; `offers.availability PreSale`, price 49.99; `CourseInstance` has **no `courseWorkload`/`courseSchedule`**; no `datePublished` | PreSale is honest; the missing workload was a required property of the (now retired) Course info feature |
| Topic page | `BreadcrumbList` only | No `ItemList` of courses |
| `/courses` | none | No `ItemList` |
| Instructor | `ProfilePage` | Title reads "DevOps Easy Learning, instructor · DevOps Easy Learning" (brand twice) |

Images: every `<img>` has an `alt` attribute; course covers use `alt=""` (decorative, title text beside it), e.g. home 29/29, course page 6/6.

| # | Finding | Severity | Impact | Fix |
| --- | --- | --- | --- | --- |
| 3.1 | Google retired **Course info** rich results (announced 2025-06-12; Search Console reporting ended 2025-09-09) and FAQ rich results show only for a few authoritative government/health sites (since Aug 2023). The Course/FAQ markup is fine but **won't produce rich results on Google**; docs/SEO.md doesn't say this | Medium (expectation) | Course pages compete as plain blue links | Update docs/SEO.md; keep the markup (Bing and others use it) |
| 3.2 | No `ItemList` on `/courses` and topic pages: the **course list (carousel)** rich result, which Google still lists as supported, needs an `ItemList` of `Course` URLs on a summary page | Medium | Missed carousel eligibility (also not verified that Google shows it for small sites) | `app/(site)/courses/_catalogue.tsx` / `courses/topic/[slug]/page.tsx`: emit `ItemList` with `ListItem.url` of each course on the page (pattern exists in `app/(site)/paths/[slug]/page.tsx`) |
| 3.3 | Free-course FAQ "12 months from the day you buy it" vs /pricing "Free courses have no end date" | Medium (trust/accuracy; markup must match the truth) | Confusing to learners; the FAQPage markup repeats it | `apps/web/src/components/CourseFaq.tsx` line 14: wording for free courses; check what the access rule for free enrolments actually is before changing it (docs/ACCESS_AND_REFUNDS.md) |
| 3.4 | Titles long: 23 of 47 sitemap titles > 60 chars (course titles up to 107 chars incl. suffix "· DevOps Easy Learning") | Low | Google truncates/rewrites; brand suffix lost on most course results | `pageMeta()` in `apps/web/src/lib/seo.ts`: drop or shorten the suffix when title > ~55 chars (keep `og:title` full) |
| 3.5 | `/help` has **no H1** | Low | Weaker page topic signal | `app/(site)/help/page.tsx` |
| 3.6 | Instructor page title repeats the brand | Low | Cosmetic | `app/(site)/instructors/[id]/page.tsx` title |
| 3.7 | `dateModified` on course pages is minutes before the fetch (e.g. `2026-11-30T12:02` for two courses fetched at 12:07) | Low | If it changes on every stats update it stops being a meaningful freshness signal | Use the course's content `updatedAt` (not counters) in `courseLd()` (`lib/seo.ts`); **not verified** what updates it |
| 3.8 | Covers `alt=""` | Low | No image-search text for covers | Optional: `alt` = course title on the course page hero cover only (`components/CourseCover.tsx`) |

## 4. HTTP behaviour

```
http://ai-devopseasylearning.com/                → 308 → https://ai-devopseasylearning.com/          (1 hop)
http://www.ai-devopseasylearning.com/            → 308 https://www. → 301 https://apex/              (2 hops)
https://www.ai-devopseasylearning.com/<course>   → 301 → https://ai-devopseasylearning.com/<course>  (1 hop, path kept)
https://ai-devopseasylearning.com/courses/       → 308 → /courses
/courses/<slug>/                                 → 308 → /courses/<slug>
/Courses/<slug>, /courses/<SLUG-UPPERCASE>       → 404
/courses/this-course-does-not-exist-xyz          → 404 (custom "This page isn't here" page, rendered after JS)
/this-page-does-not-exist, /index.html           → 404
/instructors/<unknown uuid>, /courses/topic/no-such-topic → 404
/certificates/XXXX                               → 200, noindex, nofollow ("Invalid" result)
```
Canonical rules (all verified):

| URL | Robots | Canonical |
| --- | --- | --- |
| `/courses?category=cloud-ai` | index, follow | `/courses/topic/cloud-ai` ✔ |
| `/courses?category=cloud-ai&page=2` | index, follow | `/courses/topic/cloud-ai` |
| `/courses?page=2` | index, follow | `/courses` |
| `/courses?q=terraform` | **noindex, follow** | `/courses` ✔ |
| `/courses?utm_source=x`, `?sort=newest`, `?level=beginner`, `?price=free` | index, follow | `/courses` ✔ |
| `/courses/<slug>?ref=abc` | index, follow | `/courses/<slug>` ✔ |
| `/courses/topic/cloud-ai?page=2` | index, follow | `/courses/topic/cloud-ai` |

| # | Finding | Severity | Impact | Fix |
| --- | --- | --- | --- | --- |
| 4.1 | **Footer links to two non-existent topics** on every page: `/courses/topic/ai-for-devops` and `/courses/topic/mcp-agents` → 404 (categories in `/api/categories`: ai-for-everyone, ai-foundations, automation-n8n, certification-prep, cloud-ai, developer-tools, infrastructure-as-code, kubernetes, security) | **High** | Site-wide broken links waste crawl, look broken to users and violate rule 4 ("every visible control works") | `apps/web/src/components/SiteFooter.tsx` line 7: point to real topics (e.g. `cloud-ai`, `developer-tools`) or build the list from `/categories` with `courseCount > 0` |
| 4.2 | Paginated pages canonicalise to page 1 (`/courses?page=2` → `/courses`) | Low today (27 courses; every course is also linked from topic pages and the sitemap) | Google advises against canonicalising page 2+ to page 1; courses only on page 2–3 get weaker internal links as the catalogue grows | `app/(site)/courses/page.tsx` (`path:` at line ~22): self-canonical for `?page=N` (keep filters → `/courses`) |
| 4.3 | 404 page sends two robots metas (`noindex` and `index, follow`) and its body is client-rendered (0 words in the server HTML; Chrome shows "This page isn't here") | Low | Status is a real 404, so no soft-404 risk; just untidy | `app/(site)/not-found.tsx` / `app/not-found.tsx`: one robots value; render content on the server |
| 4.4 | http://www takes 2 hops | Low | Negligible | `deploy/Caddyfile`: redirect `http://www` straight to the https apex |
| 4.5 | Uppercase slugs 404 instead of redirecting | Low | Only matters for hand-typed links | Optional lowercase redirect in middleware |

## 5. Performance

Lighthouse 12 (Chromium 1243 from Playwright's cache, `--headless=new`), from this machine (~95 ms RTT to the server), lab data:

| Page | Form | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | Server response |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | mobile | 98 | 100 | 100 | 100 | 1.2 s | 2.3 s | 60 ms | 0 | 900 ms |
| Home | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.6 s | 0 ms | 0.001 | 700 ms |
| /courses | mobile | 97 | 98 | 100 | 100 | 1.0 s | 2.5 s | 40 ms | 0 | 500 ms |
| Paid course | mobile | 98 | 98 | 100 | 100 | 1.4 s | 2.2 s | 50 ms | 0 | 480 ms |
| Free course (K9s) | mobile | 99 | 98 | 100 | 100 | 1.3 s | 2.1 s | 50 ms | 0 | 440 ms |

curl (3 runs each; connect ≈ 0.10 s, TLS done ≈ 0.17 s): `/` TTFB 0.51–0.97 s, `/courses` 0.34 s, course 0.42–0.67 s,
`/robots.txt` 0.23 s. So server rendering costs ~0.15–0.8 s per HTML request; the homepage is the slowest.

Field data (CrUX) **not available** (new site, no traffic volume); real-user Core Web Vitals not verified.

Every HTML page sends `cache-control: private, no-cache, no-store, max-age=0, must-revalidate` (Next.js default for dynamic
rendering). Static JS: `public, max-age=31536000, immutable` ✔. Cover images: `public, max-age=86400`.

| # | Finding | Severity | Impact | Fix |
| --- | --- | --- | --- | --- |
| 5.1 | HTML `no-store` | Low–Medium | Lighthouse `bf-cache` fails (back/forward navigation re-renders, which hurts field INP/LCP on back-nav); every Googlebot fetch is a full server render (fine at this size); no CDN/shared cache possible. It is **not** a ranking blocker | Longer term: render public pages (home, /courses, topic, course) with ISR/`revalidate` and keep personalisation client-side, or send `Cache-Control: public, s-maxage=60, stale-while-revalidate` for signed-out requests. Needs care with the session cookie/header (signed-in header); don't change without testing |
| 5.2 | Homepage TTFB 0.5–0.9 s | Low | Within Google's "good" range for TTFB (< 0.8 s) most of the time | Same as 5.1, or cache `GET /home/featured` |
| 5.3 | Cover images cache 1 day; `uses-responsive-images` est. 127 KiB saving on mobile home | Low | Minor | Long cache on content-hashed cover URLs (`app/media/images/...` route); check `sizes` on homepage cards |

## 6. Internal linking

- Course links are plain `<a href>` in the server HTML (Next `<Link>`), crawlable without JS.
- Inbound links per course from the 47 sitemap pages (homepage rotates, so its links vary per request): published courses 4–10;
  Coming soon courses 2–4. Every course is linked from its topic page and the instructor page; **no orphan pages** found.
- `/courses` page 1 shows 12 of 27 courses and links `?page=1..3` (`<a href>`, crawlable).
- Footer links: Browse, two broken topics (4.1), Free courses (`/courses?price=free` → canonical `/courses`), Verify a certificate,
  Pricing, external DEL links. Topic pages are linked from course breadcrumbs and the homepage topic strip (all 9 real topics).
- Course pages link related courses (Recommendations), e.g. K9s ← n8n course.

| # | Finding | Severity | Fix |
| --- | --- | --- | --- |
| 6.1 | Footer's two 404 topic links (see 4.1) | High | `SiteFooter.tsx` |
| 6.2 | Footer topic links miss most real topics | Low | Generate from categories with courses |
| 6.3 | Coming soon pages get fewer links than published ones | Info | Fine; normal by design |

## 7. Other limits on visibility

| # | Finding | Severity | Impact | Fix |
| --- | --- | --- | --- | --- |
| 7.1 | **19 of 27 course pages are Coming soon**. They are not thin (900–5 300 words, full curricula), but they can't satisfy buy/enrol intent; if launches slip, a mostly-unavailable catalogue can lower perceived quality | Medium | Keep them indexable (they age and collect links), keep descriptions unique, and publish the free AI for Everyone courses first (8 lesson pages each, beginner search demand) |
| 7.2 | Low-content utility pages in the sitemap: `/deals` (150 words, "Deals"), `/help` (117 words, no H1), `/install` (266), `/contact` (246) | Low | Harmless; consider dropping `/deals` from the sitemap while there are no deals (`onSale: 0` in facets) | `sitemap.ts` |
| 7.3 | Separate domain from the established brand domain (www.devopseasylearning.com); no cross-linking found | High (see 1.2) | Authority of the main site isn't passed on | Cross-link both sites |
| 7.4 | `/favicon.ico` 404 (HTML declares `/icon.svg` and an apple-touch icon) | Low | Google uses the declared icon; some crawlers/Bing still request `/favicon.ico` | Add `app/favicon.ico` (48×48 multiple) |
| 7.5 | No Bing verification (`BingSiteAuth.xml` 404, no `msvalidate.01`) | Medium (part of 1.1) | Bing/DuckDuckGo/Yahoo discovery | Import from Google Search Console (docs/SEO.md) |
| 7.6 | hreflang | n/a | English only | None |
| 7.7 | `Organization.sameAs` includes a personal-style LinkedIn `/in/` URL | Low | Weak entity signal | Use a LinkedIn company page if one exists (`components/SocialLinks.tsx`) |
| 7.8 | No blog/articles; the only text content is course pages | Medium (long term) | Little to rank for informational queries ("what is K9s", "Terraform state locking") | Content plan (owner decision): public lesson notes, cheat sheets (K9s), free preview transcripts as articles |

## Priority fix list

1. Owner: Search Console Domain property (TXT via Route 53/Terraform), submit sitemap, request indexing of home + 8 published courses; Bing import. *(Critical)*
2. Owner/marketing: links from www.devopseasylearning.com, YouTube descriptions, social profiles. *(High)*
3. Fix the two 404 footer topic links (`SiteFooter.tsx`). *(High, minutes)*
4. Add `/pricing` to the sitemap; `ItemList` on `/courses` and topic pages; free-course FAQ wording. *(Medium)*
5. Update docs/SEO.md: Course info and FAQ rich results are retired/limited on Google. *(Medium)*
6. Low items: title suffix trimming, `/help` H1, pagination self-canonicals, 404 robots duplication, favicon.ico, sitemap lastmod, HTML caching.

## Appendix A: every sitemap URL (status, meta robots, self canonical, title len, description len, H1 count)

All with no `X-Robots-Tag`.
```
200 index,follow canon_self 43 144 h1=1 /
200 index,follow canon_self 51 146 h1=1 /courses
200 index,follow canon_self 35  64 h1=1 /deals
200 index,follow canon_self 52 114 h1=1 /teach
200 index,follow canon_self 47  80 h1=0 /help
200 index,follow canon_self 33  83 h1=1 /contact
200 index,follow canon_self 38 104 h1=1 /install
200 index,follow canon_self 41 112 h1=1 /policies/access-and-refunds
200 index,follow canon_self 35  84 h1=1 /policies/terms
200 index,follow canon_self 37 101 h1=1 /policies/privacy
200 index,follow canon_self 46 151 h1=1 /courses/topic/ai-for-everyone
200 index,follow canon_self 45 149 h1=1 /courses/topic/ai-foundations
200 index,follow canon_self 47 151 h1=1 /courses/topic/automation-n8n
200 index,follow canon_self 49 154 h1=1 /courses/topic/certification-prep
200 index,follow canon_self 53 158 h1=1 /courses/topic/cloud-ai
200 index,follow canon_self 46 151 h1=1 /courses/topic/developer-tools
200 index,follow canon_self 53 158 h1=1 /courses/topic/infrastructure-as-code
200 index,follow canon_self 41 145 h1=1 /courses/topic/kubernetes
200 index,follow canon_self 39 144 h1=1 /courses/topic/security
200 index,follow canon_self  79 158 h1=1 /courses/ai-powered-terraform-on-azure-from-beginner-to-advanced            (Coming soon)
200 index,follow canon_self  77 156 h1=1 /courses/ai-powered-terraform-on-aws-from-beginner-to-advanced              (Coming soon)
200 index,follow canon_self  83 108 h1=1 /courses/prepare-for-the-aws-certified-ai-practitioner-aif-c01-exam          (Coming soon)
200 index,follow canon_self  77 159 h1=1 /courses/ai-powered-devsecops-on-aws-from-beginner-to-advanced              (Coming soon)
200 index,follow canon_self  97 141 h1=1 /courses/ai-powered-llmops-agentops-and-aiops-on-aws-run-ai-systems-in-production (Coming soon)
200 index,follow canon_self  73 139 h1=1 /courses/use-ai-safely-privacy-scams-and-checking-answers               (Coming soon)
200 index,follow canon_self  49 157 h1=1 /courses/ai-for-your-small-business                                     (Coming soon)
200 index,follow canon_self 107 110 h1=1 /courses/prepare-for-the-microsoft-azure-ai-apps-and-agents-developer-associate-ai-103-ex (Coming soon)
200 index,follow canon_self  54 131 h1=1 /courses/ai-for-your-job-search-and-work                                (Coming soon)
200 index,follow canon_self  88 141 h1=1 /courses/ai-for-absolute-beginners-what-ai-is-and-your-first-conversation (Coming soon)
200 index,follow canon_self  99 143 h1=1 /courses/ai-powered-llmops-agentops-and-aiops-on-azure-run-ai-systems-in-production (Coming soon)
200 index,follow canon_self  60 104 h1=1 /courses/introduction-to-ai-agents-cli-tools                             (Coming soon)
200 index,follow canon_self  70 150 h1=1 /courses/create-with-ai-images-voice-and-simple-videos                  (Coming soon)
200 index,follow canon_self  84 104 h1=1 /courses/prepare-for-the-microsoft-azure-ai-fundamentals-ai-901-exam     (Coming soon)
200 index,follow canon_self  65 137 h1=1 /courses/security-fundamentals-for-devsecops-and-ai                      (Coming soon)
200 index,follow canon_self  62 118 h1=1 /courses/talk-to-ai-everyday-requests-that-work                         (Coming soon)
200 index,follow canon_self  88 110 h1=1 /courses/ai-agents-cli-masterclass-from-setup-to-multi-agent-automation (Coming soon)
200 index,follow canon_self 106 106 h1=1 /courses/prepare-for-the-aws-certified-generative-ai-developer-professional-aip-c01-exam (Coming soon)
200 index,follow canon_self  66 126 h1=1 /courses/build-your-first-website-with-ai-no-coding                      (Coming soon)
200 index,follow canon_self  79 159 h1=1 /courses/ai-powered-devsecops-on-azure-from-beginner-to-advanced            (Coming soon)
200 index,follow canon_self  88 150 h1=1 /courses/k9s-masterclass-master-kubernetes-navigation-and-troubleshooting (published, free)
200 index,follow canon_self  64 131 h1=1 /courses/computer-and-internet-basics-for-using-ai                       (published, free)
200 index,follow canon_self  76 153 h1=1 /courses/ai-for-devops-on-aws-from-fundamentals-to-production           (published, $79.99)
200 index,follow canon_self  71 144 h1=1 /courses/visual-studio-code-masterclass-for-devops-and-ai               (published, free)
200 index,follow canon_self  78 160 h1=1 /courses/ai-for-devops-on-azure-from-fundamentals-to-production         (published, $79.99)
200 index,follow canon_self  73 142 h1=1 /courses/introduction-to-artificial-intelligence-for-devops             (published, free)
200 index,follow canon_self  60 150 h1=1 /courses/ai-powered-devops-automation-with-n8n                          (published, $49.99)
200 index,follow canon_self  55  95 h1=1 /instructors/<id>
```

## Appendix B: method

- Fetcher: Python stdlib (`urllib`, `html.parser`), redirects not followed, 1 s between requests; both user agents above.
- Lighthouse: `npx -y lighthouse@12 <url> --form-factor=mobile|--preset=desktop --output=json --quiet --chrome-flags="--headless=new --no-sandbox"` with `CHROME_PATH=~/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome`.
- TTFB: `curl -w '%{time_connect} %{time_appconnect} %{time_starttransfer} %{time_total}'`.
- Web search: the agent's web search tool (not Google). Google rich-result status: Google Search Central blog "Simplifying the search results page" (2025-06-12) and Search Console reporting change (2025-09-08).
- Not verified: Google/Bing index state, Search Console properties verified by other methods, CrUX field data, backlinks beyond the
  DEL homepage HTML, Rich Results Test output.
