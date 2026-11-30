# SEO competitor analysis (research, 2026-11-30)

Phase 0 research for the SEO programme (docs/seo/README.md). Public pages only; nothing copied. Companion:
`SEO_KEYWORD_INVENTORY.md` (keywords, target pages, priorities, article ideas).

**Method.** Web searches on 2026-11-30 for our target terms (AI for DevOps, K9s, n8n DevOps, LLMOps AWS, Claude Code for
DevOps, AI DevSecOps, Terraform with AI, AIF-C01, AIP-C01, AI-901, AI-103, MCP for DevOps, AIOps), then a look at the
public course or exam pages that came up (KodeKloud, Whizlabs, Zero to Mastery fetched directly; Udemy returned 403 to
automated fetches, so its page structure is described from the search results and its long-standing public layout).
Schema notes are what is visible in page text; confirm with Google's Rich Results Test before relying on them.

---

## 1. Who ranks for our terms (snapshot)

| Our term | Who fills the first results |
| --- | --- |
| ai for devops course | Udemy (6+ titles: "AI DevOps", "Generative AI for DevOps (Engineers)", "AIOps in DevOps", "PromptOps"), Coursera (GenAI for DevOps Practitioners, DevOps and AI on AWS: AIOps), Pluralsight (3 short courses) |
| k9s tutorial / cheat sheet | Baeldung, CNCF blog, KodeKloud **lesson notes** (notes.kodekloud.com), Octopus Deploy, dev.to, k9scli.io, personal cheat sheets. **No dedicated K9s course** |
| n8n devops automation | n8n's own template gallery (DevOps category), RamNode tutorial series, freeCodeCamp/HackerNoon, dev.to. Very few courses |
| llmops course aws | Duke University on Coursera (GenAI and LLMs on AWS, part of an LLMOps specialization), small Udemy Bedrock courses, O'Reilly |
| claude code for devops | Zero to Mastery ("Claude Code for DevOps", 2.5 h), 5+ Udemy titles (several with very few ratings), KodeKloud "Claude Code for Beginners" |
| ai devsecops course | SANS SEC540 (AWS + Azure labs, premium price), Coursera/Edureka (AWS only), O'Reilly live events |
| terraform with ai | Packt "Accelerate Terraform Development with GitHub Copilot" (Coursera/O'Reilly), a few Udemy; nothing covers AWS **and** Azure with AI |
| aif-c01 | AWS (official exam guide + 1-day class), 15+ Udemy practice-exam listings, Tutorials Dojo, Whizlabs, KodeKloud, Pluralsight/A Cloud Guru, Educative |
| aip-c01 | AWS docs, Tutorials Dojo (exam guide + study path), KodeKloud study guide, Pluralsight blog, Udemy, Educative, Codecademy |
| ai-901 / ai-103 | Microsoft Learn (exam page, study guide), Whizlabs, a few Udemy practice tests, dev.to explainers. Thin: the exams are new / beta |
| mcp for devops | dev.to posts, Substack, AWS Builder Center, Mirantis "best DevOps MCP servers", KodeKloud lesson notes |
| llmops vs mlops vs aiops | Pluralsight blog, Weights & Biases report, dev.to, PagerDuty |

---

## 2. Competitor profiles

### KodeKloud (closest direct competitor: DevOps + AI, labs, subscription)
- **Ranks for:** DevOps fundamentals, Kubernetes/CKA, AI for DevOps (Crash Course: AI-Powered DevOps), MCP, AIF-C01 and
  AIP-C01 study guides (blog), K9s (a public lesson-notes page). Has AWS AI and Azure AI learning paths (Azure path
  prepares for AI-900/AI-102) and an "AIOps learn by doing" path.
- **Course page structure** (crash-course-ai-powered-devops): title "Course | KodeKloud"; hero with instructor, video,
  three CTAs (Enroll for Free = sign-up, Subscribe, Enroll); stats strip (lessons, hours, certificate, labs); employer
  logos; "What you'll learn" (4 bullets); scenario descriptions; audience and prerequisites; reviews = a Trustpilot link
  only; instructor bio; curriculum accordion (empty in the HTML text we saw, i.e. likely client-rendered); 8 generic
  FAQs; related-course tabs; footer full of learning-path links. No price on the page (subscription). No JSON-LD visible
  in the text.
- **Free content strategy:** free courses (MCP crash course), a large blog (roadmaps, "best courses", exam study
  guides), and **notes.kodekloud.com**: public, indexable lesson notes per lesson. That last one is why KodeKloud ranks
  for "k9s walkthrough" and MCP explainers without a dedicated course.
- **Internal linking:** dense: every page links learning paths, categories, related courses, practice tests, labs.
- **Weaknesses:** generic FAQs, no course-specific reviews on page, curriculum not in server HTML, aggressive sale
  banners, subscription-only pricing.

### Udemy
- **Ranks for:** almost every "<topic> course" query; for AIF-C01 alone the search returned 15+ practice-exam listings.
- **Page structure:** title + subtitle written for keywords ("AWS Certified AI Practitioner AIF-C01: 6 Practice
  Exams 2026"), rating with count, student count, "Created by", last updated, language; What you'll learn; Course
  content with **free preview lectures**; requirements; description; who this course is for; "Students also bought",
  "Frequently bought together"; instructor block; reviews with distribution. Course structured data with ratings.
- **Strategy:** marketplace scale, year in the title ("2026", even "2027"), constant discounts. Many new AI-DevOps
  courses have 1–30 ratings: the niche is crowded with titles but not with trusted ones.
- **Weaknesses:** quality varies wildly, generic copy, claims like "guaranteed pass", lifetime-access framing,
  no learning paths across instructors, no exam objective mapping.

### Coursera
- **Ranks for:** branded university/company courses (Duke LLMOps on AWS, "DevOps and AI on AWS" specialization,
  Packt reposts such as Terraform + Copilot), and "free AI course" lists.
- **Page structure:** title, partner/university brand, rating, enrolled count, level, duration, "skills you'll gain",
  "There are N modules" with module descriptions, part-of-specialization box, instructors, reviews, FAQs.
- **Weakness we saw:** the same course is indexed under many `/programs/<org>/learn/...` URLs (duplicate pages), and
  learners complain about off-topic modules (a Rust module inside the LLM course). Audit-only/no-certificate confusion.

### Pluralsight (including A Cloud Guru; Linux Academy legacy)
- **Ranks for:** short skill courses ("Generative AI Concepts for DevOps", 1.5 h; "Applying GenAI to DevOps and
  Operations", 2 h 53 m), AIF-C01 and AIP-C01 explainers on its blog, "AIOps vs MLOps vs LLMOps" blog post.
- **Structure:** course page with level, duration, author, table of contents; **paths** (e.g. an AIF-C01 path); A
  Cloud Guru content now lives under `pluralsight.com/cloud-guru/courses/...`; general "Hands-on Labs" marketing.
- **Linux Academy legacy:** acquired by A Cloud Guru (2019), then folded into Pluralsight; its old pages now redirect
  into Pluralsight. Lesson: the legacy authority went to the acquirer, there is no "Linux Academy" niche to inherit.
- **Weaknesses:** enterprise/subscription positioning, short courses, little depth on AWS + Azure side by side.

### Tutorials Dojo (exam prep, AWS)
- **Ranks for:** "<exam code> exam guide", "study path", cheat sheets; strong for AIP-C01 and AIF-C01.
- **Strategy:** huge free study guides and cheat sheets that funnel into its paid practice-exam portal; tag pages per
  exam; updated the moment AWS changes a guide.
- **Weakness for us to avoid copying, and to beat:** guides are long reference pages, not taught video courses; no
  Azure-AI depth; no DevOps context.

### Whizlabs (exam prep, AWS + Microsoft)
- **Page structure** (AI-901 page): title "<exam>: <name> Course | Whizlabs"; hero with cheat-sheet download and
  "Try Free Practice Test" (20 questions); tabs: Overview, Benefits, Exam Format (fee, pass mark, duration, question
  count, languages, domain weights), Who can take, Learning resources (63 videos, practice tests), 8 FAQs. No reviews on
  the page, no price shown. Links to the AI-901 blog guide and the AI-103 page.
- **Takeaway:** for a new exam, an exam-format fact block + free sample questions + FAQ is the expected page shape.

### Niche AI-DevOps players
- **Zero to Mastery** ("Claude Code for DevOps", a 2.5 h "Byte"): header with length, project and lesson counts,
  Trustpilot rating, last updated; what you'll learn; curriculum (4 sections, 24 lessons) with **3 free previews**;
  "for / not for" lists; instructor; FAQ; reviews; pricing tiers (subscription or one-time); career-path links.
  Strong page model; short course.
- **Abhishek Veeramalla (YouTube)**: free "AI DevOps Projects, Zero to Hero" series. Free YouTube projects capture the
  informational intent we also want; competes for attention, not for paid course pages.
- **RamNode n8n series / n8n template gallery**: own "n8n DevOps automation" informational results; no course.
- **SANS SEC540**: owns the premium "DevSecOps + AI on AWS/Azure" corporate niche at a far higher price point.

---

## 3. Our page model vs theirs (what we already do better)

From docs/SEO.md and the live sitemap: server-rendered course pages with every lesson title in the HTML, `Course`
JSON-LD with real offers and workload, `aggregateRating` only when real ratings exist, `BreadcrumbList`, `FAQPage`
mirroring "Questions before you buy", per-course sharing banners, topic pages, honest copy (no fake labs, 12-month
access stated). KodeKloud's curriculum is not in its HTML text; Coursera duplicates URLs; Udemy overclaims. Our missing
pieces: **no article section**, **no published learning path** (`/paths` is 404), **no free sample questions** on exam
prep pages, and the truncated AI-103 slug.

---

## 4. Where DEL can realistically win

1. **Uncontested tool niches with a real course:** K9s (no dedicated course anywhere; only tutorials and cheat
   sheets) and n8n for DevOps (tutorials and templates, almost no courses). A course page + 2–4 supporting articles can
   reach page one.
2. **"on AWS" / "on Azure" mirrors:** competitors pick one cloud. Our mirrored pairs (AI for DevOps, LLMOps/AgentOps/
   AIOps, DevSecOps, Terraform) can own "<topic> on azure" queries, where competition is thinner than on AWS, and a
   comparison article (AWS vs Azure version) links both.
3. **New exam codes:** AI-901 (replacing AI-900) and AI-103 (replacing AI-102) are new/beta, so results are thin. A
   fact-checked exam page (format block, objective map, dated "checked on", disclaimer) plus "AI-900 vs AI-901" and
   "AI-102 vs AI-103" articles can rank early. AIP-C01 is next; AIF-C01 is already saturated.
4. **Emerging vocabulary:** "AgentOps", "LLMOps on AWS/Azure", "AI-powered DevSecOps": few dedicated pages today.
   Coming soon pages are public and indexable, so they can start gathering signals before launch (rule 39), as long as
   the label is honest.
5. **Trust as a differentiator:** real curriculum in HTML, real lesson counts and hours, timed mock exams that match
   official counts, "who it's for / not for", independence disclaimers, no "guaranteed pass", no lifetime-access
   claims. That is exactly where Udemy listings and generic FAQs are weak.
6. **Free courses as link and entry magnets:** Intro to AI for DevOps, K9s, VS Code, Computer and Internet Basics are
   free and already live; they can win informational intent and feed the paid courses through recommendations and a
   published learning path.
7. **Owned distribution:** links from www.devopseasylearning.com, YouTube descriptions and social profiles (rule 27)
   matter more than anything else for a young domain; competitors have years of backlinks.

## 5. What not to fight for (now)

- Head terms: "generative ai course", "agentic ai course", "prompt engineering course", "devops course",
  "terraform course", "mlops course", "devsecops course", "aws certified ai practitioner" (bare), "ai for beginners",
  "AI for Everyone" (bare; it is Andrew Ng's course title). Win them indirectly through the long tail.
- AIF-C01 practice-exam head terms against Udemy/Tutorials Dojo/Whizlabs; target "AIF-C01 for DevOps engineers" and the
  objective-map angle instead.
- Topics we don't teach (content gaps, don't create course pages or claim coverage): Docker, Kubernetes/CKA, EKS/AKS,
  Helm, Jenkins, GitLab CI, GitHub Actions as a course, GitOps/Argo CD, Prometheus/Grafana, Bash/Python automation.
  Demand is high and the incumbents (KodeKloud, Udemy, TechWorld with Nana) are strong; record them as **content gap /
  future** for the owner (docs/IMPROVEMENTS.md), with Kubernetes and Docker the largest.
- Generic tool explainers owned by vendors ("what is MCP", "what is RAG", Microsoft Foundry docs): only write them when
  framed for DevOps engineers and linked to a course.

## 6. Five biggest insights

1. **Nobody owns K9s or n8n-for-DevOps as a course.** These are our clearest page-one chances, and both courses are live.
2. **KodeKloud ranks with public lesson notes, not course pages.** Indexable per-lesson text (our curriculum already
   is in the HTML) plus a real article section is the missing lever.
3. **Competitors choose one cloud; our AWS/Azure mirrors are a structural advantage**, especially on Azure, where
   results are thinner.
4. **New exam codes (AI-901, AI-103, then AIP-C01) are a time-limited window**; exam-prep brands win through dated
   exam-format blocks, objective maps, free sample questions and "old vs new exam" guides. AIF-C01 is already saturated.
5. **The AI-DevOps niche is crowded with titles, not with trust.** Many Udemy entries have under 30 ratings, KodeKloud's
   AI pages show generic FAQs and no reviews. Honest, specific pages (real hours, lessons, "for / not for", disclaimers)
   plus owned links from devopseasylearning.com and YouTube can win clicks even below bigger brands.

## Sources (public pages consulted 2026-11-30)
KodeKloud: kodekloud.com/courses/crash-course-ai-powered-devops, kodekloud.com/learn/ai-courses,
notes.kodekloud.com (k9s walkthrough), kodekloud.com/blog (AIF-C01/AIP-C01 study guides, AI roadmap) ·
Udemy search results for AI DevOps, Claude Code, AIF-C01, AI-901, AI-103 · Coursera: genai-llm-aws, aiops-aws,
genai-for-devops-practitioners · Pluralsight: generative-ai-concepts-devops, applying-genai-devops-operations,
cloud-guru/courses/aws-certified-ai-practitioner-aif-c01, blog aiops-vs-mlops-vs-llmops · Tutorials Dojo AIP-C01
exam guide and study path · Whizlabs ai-901-microsoft-azure-ai-fundamentals · zerotomastery.io/courses/claude-code-for-devops ·
SANS SEC540 · ramnode.com n8n series · n8n.io/workflows/categories/devops · Baeldung, CNCF blog, k9scli.io ·
docs.aws.amazon.com (AIF-C01, AIP-C01 exam guides) · learn.microsoft.com (AI-901, AI-103, Azure AI Fundamentals).
