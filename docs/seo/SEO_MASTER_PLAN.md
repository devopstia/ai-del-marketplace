# SEO master plan (proposal for owner approval, 2026-11-30)

Sources: SEO_AUDIT_REPORT.md (production evidence), SEO_KEYWORD_INVENTORY.md, SEO_COMPETITOR_ANALYSIS.md, SEO_GAP_ANALYSIS.md.
Status: **proposal**. Nothing is implemented until the owner approves (AGENTS rule 1). No ranking is guaranteed.

## 1. Why the marketplace barely appears in search (ranked, verified)
1. **Not submitted to any search engine, and only 4 days indexable.** Indexing opened 2026-11-26; no Google Search Console or Bing verification exists (no DNS TXT, no meta tag). Critical, owner action.
2. **No inbound links.** devopseasylearning.com does not link to the marketplace from its homepage; YouTube/social profiles not checked. High.
3. **Brand not found yet** (web-search tool, indicative): an Eventbrite "DevOps Easy Learning Institute" page leads the brand query.
4. **Two broken footer links on every page** (`/courses/topic/ai-for-devops`, `/courses/topic/mcp-agents` → 404). High, small fix.
5. **19 of 27 course pages are Coming soon** (honest, substantial content, but no enrolment): fine to index, weaker for conversions.
6. **No course list markup** on /courses and topic pages (the course carousel is the remaining course rich result; Course info was retired in 2025).
7. Smaller: /pricing missing from sitemap; page 2+ canonicalised to page 1; 23/47 titles > 60 chars; /help without H1; free-course FAQ says "12 months from the day you buy it" while /pricing says free courses don't expire; `no-store` on HTML; /favicon.ico 404; cover images without alt text; AI-103 slug cut at `…-ai-103-ex`.

Not a problem: speed (Lighthouse mobile 97–99, SEO 100, CLS 0, LCP 2.1–2.5 s), server-rendered content, canonicals, real 404s, redirects, sitemap health (47/47 URLs 200), honest structured data.

## 2. Baseline (2026-11-30)
- Sitemap: 47 URLs, all 200, all self-canonical. 27 courses listed (8 published, 19 Coming soon).
- Indexed pages / impressions / clicks: **unknown** until Search Console is verified (no other source is reliable).
- Organic traffic, sign-ups and purchases from search: **not measurable** (no analytics; privacy policy promises no tracking scripts).

## 3. Where we can win (keyword strategy)
Priority 1, with the page that targets it: K9s tutorial / course / cheat sheet (K9s Masterclass); AI for DevOps course, AI for DevOps on AWS / on Azure, generative AI for DevOps (the two masterclasses); free AI for DevOps course (Introduction); n8n DevOps automation, n8n AI agent DevOps (n8n course); LLMOps course AWS/Azure, AgentOps course (LLMOps, Coming soon); AI DevSecOps course (DevSecOps, Coming soon); Terraform with AI (Terraform, Coming soon); AI-901, AI-900 vs AI-901, AI-103, AI-102 vs AI-103 (prep pages + articles); Claude Code for DevOps (AI Agents & CLI); VS Code extensions for DevOps (VS Code Masterclass); brand "DevOps Easy Learning" (homepage).
Not now: head terms (devops course, generative AI course, terraform course), Docker/Kubernetes/Jenkins/GitLab/Helm/Prometheus (no course yet: content gap list). Volumes: estimated high/medium/low; real numbers come from Search Console.

Competitor lessons: nobody has a K9s or n8n-for-DevOps course; KodeKloud ranks through public lesson notes, not course pages; competitors pick one cloud (our AWS + Azure pairs own "on Azure"); new exams (AI-901, AI-103, AIP-C01) have few ranking pages yet; AIF-C01 is crowded.

## 4. Proposed architecture
- **Course URLs:** keep the current descriptive slugs (changing working URLs loses signals). Add slug editing with automatic 301 redirects; fix the AI-103 slug first.
- **Topics:** keep the 9 existing topics; add a short original description to each topic page (Super Admin editable); index a topic only when it has courses (already the rule). Add new topics only when courses exist.
- **Learning paths** (/paths exists, none published): publish 2–3 real paths (AI for DevOps on AWS; on Azure; Free start: Computer basics → Intro to AI for DevOps → VS Code → K9s).
- **Guides hub** (new, /guides): useful articles that answer real searches and link to the matching course. Start with 6, reviewed for accuracy before publishing; 2 a week after.
- **Structured data:** add ItemList (course carousel) on /courses and topic pages; VideoObject for free preview lessons; keep Course/Organization/WebSite/Breadcrumb; never invented ratings.
- **Private pages** stay excluded (studios, learn player, checkout, cart, account, API, certificates).

## 5. Super Admin › SEO & Growth (design, built in phase 3)
Overview (indexed pages, impressions, clicks, top queries from the Search Console API; organic sign-ups and sales from analytics) · Course SEO (title/description overrides with live search preview, slug with redirect) · Topic descriptions · Redirects (list, add, test) · Verification and integrations (Search Console, Bing, IndexNow status) · Reviews (review-request email settings, optional Trustpilot link) · Reports (weekly check: broken links, missing metadata, unexpected noindex, sitemap errors; emailed to support). Audit-logged, super admin only, preview before save.

## 6. Google Business Profile
DEL is **not eligible**: Google requires in-person contact with customers at a location or service area and lists online-only businesses as ineligible. We won't create a listing. Instead: the verified on-site reviews (already built), a neutral review request sent to every learner who finishes a course (all of them, no incentives), and optionally a Trustpilot profile with the same rules.

## 7. 90-day roadmap
| Weeks | Work | Who |
|---|---|---|
| 1 | Verify Google Search Console (DNS TXT added to the existing apex TXT record via Terraform, plan reviewed; SES/SPF kept), submit sitemap, request indexing of the 8 published courses; Bing import from GSC. Link to the marketplace from devopseasylearning.com, YouTube channel and video descriptions, social profiles. | Owner + agent |
| 1–2 | Quick fixes release: footer 404 links, /pricing in sitemap, page-2 canonicals, favicon, title lengths, /help H1, free-course FAQ wording (after checking the access rule), cover alt text, ItemList markup. | Agent |
| 2–4 | Analytics (Umami self-hosted, cookieless; one-line privacy policy update), source capture on sign-ups and orders, IndexNow, topic descriptions, slug editing + redirects (AI-103 fixed), course SEO fields, 2–3 learning paths. | Agent |
| 5–8 | Guides hub + first 6 articles (K9s cheat sheet, AI-901 vs AI-900, AI-103 vs AI-102, n8n for DevOps automation, LLMOps vs MLOps vs AIOps, AI for DevOps roadmap); VideoObject for previews; neutral review request email. | Agent writes, owner approves each article |
| 9–13 | Super Admin SEO & Growth section; weekly monitoring report; 2 articles a week; improve pages with impressions but low clicks. | Agent |

## 8. What the owner must provide
1. Google account to own Search Console (Domain property). Approve the Terraform change adding the TXT value to the apex TXT record (prepared and shown first).
2. Bing Webmaster Tools sign-in (imports from Search Console).
3. Links from devopseasylearning.com, YouTube and social profiles (owner controls those).
4. Approval of: analytics choice (Umami), the Guides hub, the review-request email.

## 9. Measures of success (targets, not guarantees)
- Week 2: Search Console verified, sitemap read, 0 errors. Week 4: 30+ of 47 pages indexed; brand search shows the marketplace first.
- Day 60: impressions and clicks growing week on week; organic sign-ups and purchases visible in analytics.
- Day 90: top-10 positions for 5+ long-tail P1 terms (e.g. K9s course, n8n DevOps automation, AI for DevOps on Azure, AI-901 prep); first sales attributed to search.

## 10. Effort
Quick fixes: about 1 day. Analytics + IndexNow + SEO fields + redirects + topic descriptions + paths: about 4–5 days. Guides hub (code): 2 days, then articles ongoing. SEO & Growth admin: 3–4 days. Each front-end change follows rule 12 (one page at a time, screenshots, owner OK).
