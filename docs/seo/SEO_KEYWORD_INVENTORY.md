# SEO keyword inventory (research, 2026-11-30)

Phase 0 research for the SEO programme (docs/seo/README.md). Research only: no code, page or price was changed.
Companion: `SEO_COMPETITOR_ANALYSIS.md` (who ranks, how their pages are built, where DEL can win).

## Method (read this first)

- **Sources.** Live web searches (US index) on 2026-11-30 for every seed theme and its natural variants
  (autocomplete-style phrasings, "people also ask" questions, comparison and "vs" queries, exam codes, forum phrasing),
  plus the official exam pages (AWS docs, Microsoft Learn) and the current production sitemap
  (`https://ai-devopseasylearning.com/sitemap.xml`) so every target is a page that really exists.
- **No search volumes are quoted.** No public, reliable source gave exact monthly volumes for these terms, and we did not
  sign up to paid tools (Semrush, Ahrefs, Keyword Planner with spend). **Demand** is a relative estimate:
  - *High*: head term, many competing course listings from every big platform, many tutorial/blog results, vendor pages.
  - *Med*: dozens of dedicated course or tutorial pages, recurring "vs"/"how to" phrasings, active exam or tool.
  - *Low*: a handful of dedicated pages, niche phrasing, new exam or tool; still worth it when intent is commercial.
- **Competition** is estimated from who fills the first results: *High* = Udemy/Coursera/Pluralsight/vendor docs plus
  big blogs dominate; *Med* = mixed big platforms and small sites/blogs (dev.to, Medium, personal sites rank);
  *Low* = few dedicated pages, small sites and community posts already rank.
- **Validate before investing.** Once Google Search Console is verified (docs/SEO.md › Owner steps), replace these
  estimates with real impressions; Google Keyword Planner (free with a Google Ads account, no spend) gives volume
  ranges. Re-check exam facts on the official pages before publishing any article.
- **Intent**: I = informational, C = commercial investigation ("best", "course", "vs"), T = transactional
  ("buy", "enroll", "practice exam"), N = navigational (brand).
- **Priority**: P1 = target now (we have the page, intent fits, a small site can realistically rank);
  P2 = target within 90 days (needs an article, topic page copy or a Coming soon course page to mature);
  P3 = long-term or brand-adjacent; "Gap" = demand exists but we have no course (don't build a course page for it).

### Target pages that exist today (production sitemap, 2026-11-30)

| Short name | URL path | Status |
| --- | --- | --- |
| AI4DevOps-AWS | `/courses/ai-for-devops-on-aws-from-fundamentals-to-production` | Live, $79.99 |
| AI4DevOps-Azure | `/courses/ai-for-devops-on-azure-from-fundamentals-to-production` | Live, $79.99 |
| n8n | `/courses/ai-powered-devops-automation-with-n8n` | Live, $49.99 |
| Intro-AI4DevOps | `/courses/introduction-to-artificial-intelligence-for-devops` | Live, free |
| VSCode | `/courses/visual-studio-code-masterclass-for-devops-and-ai` | Live, free |
| K9s | `/courses/k9s-masterclass-master-kubernetes-navigation-and-troubleshooting` | Live, free |
| CompBasics | `/courses/computer-and-internet-basics-for-using-ai` | Live, free |
| LLMOps-AWS / LLMOps-Azure | `/courses/ai-powered-llmops-agentops-and-aiops-on-{aws,azure}-run-ai-systems-in-production` | Coming soon, $99.99 |
| DevSecOps-AWS / -Azure | `/courses/ai-powered-devsecops-on-{aws,azure}-from-beginner-to-advanced` | Coming soon, $99.99 |
| TF-AWS / TF-Azure | `/courses/ai-powered-terraform-on-{aws,azure}-from-beginner-to-advanced` | Coming soon, $49.99 |
| AgentsCLI | `/courses/ai-agents-cli-masterclass-from-setup-to-multi-agent-automation` | Coming soon, $49.99 |
| Intro-AgentsCLI | `/courses/introduction-to-ai-agents-cli-tools` | Coming soon, free |
| SecFund | `/courses/security-fundamentals-for-devsecops-and-ai` | Coming soon, free |
| AIF-C01 | `/courses/prepare-for-the-aws-certified-ai-practitioner-aif-c01-exam` | Coming soon, $29.99 |
| AIP-C01 | `/courses/prepare-for-the-aws-certified-generative-ai-developer-professional-aip-c01-exam` | Coming soon |
| AI-901 | `/courses/prepare-for-the-microsoft-azure-ai-fundamentals-ai-901-exam` | Coming soon |
| AI-103 | `/courses/prepare-for-the-microsoft-azure-ai-apps-and-agents-developer-associate-ai-103-ex` (slug is truncated, see note) | Coming soon |
| AI-for-Everyone (7 courses) | `/courses/ai-for-absolute-beginners-…`, `…-job-search-and-work`, `ai-for-your-small-business`, `build-your-first-website-with-ai-no-coding`, `create-with-ai-images-voice-and-simple-videos`, `use-ai-safely-…`, `talk-to-ai-everyday-requests-that-work` | Coming soon, free |
| Topic pages | `/courses/topic/{ai-for-everyone, ai-foundations, automation-n8n, certification-prep, cloud-ai, developer-tools, infrastructure-as-code, kubernetes, security}` | Live |

Not yet available as SEO surfaces: **no article/blog section** exists in `apps/web` (articles below need one, owner
decision), and **`/paths` returns 404** in production (the career-path pages exist in code but no path is published).
"Learning path" targets below therefore depend on publishing at least one path. **Slug note:** the AI-103 URL ends in
`…-ai-103-ex` (cut off). A clean slug (with a 301 from the old one) would read better in results; flag for the gap analysis.

---

## 1. AI for DevOps (our core, live paid courses)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| ai for devops course | C | Med | Med (Udemy x6, Coursera, Pluralsight; no dominant brand) | AI4DevOps-AWS (+ Azure), topic `cloud-ai` | **P1** |
| ai for devops | I/C | Med | Med | Intro-AI4DevOps (free) + article "What AI for DevOps really means" | **P1** |
| ai for devops on aws / aws ai devops course | C | Low-Med | Low | AI4DevOps-AWS | **P1** |
| ai for devops on azure / azure ai devops course | C | Low-Med | Low | AI4DevOps-Azure | **P1** |
| generative ai for devops (engineers) | C | Med | Med (Udemy titles use this exact phrase) | AI4DevOps-AWS/Azure | **P1** |
| ai devops course free / free ai for devops course | C/T | Med | Med | Intro-AI4DevOps | **P1** |
| ai-powered devops | C | Med | Med (KodeKloud crash course) | AI4DevOps-AWS, n8n | P2 |
| ai assisted devops / ai in devops pipeline | I | Med | Med | Article + AI4DevOps | P2 |
| how to use ai in devops / how devops engineers use ai | I | Med | Med (blogs, vendors) | Article → Intro-AI4DevOps | P2 |
| ai devops engineer roadmap / devops to ai engineer | I | Med | Med (KodeKloud blog ranks) | Article (roadmap) → learning path | P2 |
| will ai replace devops engineers | I | Med | Med (forums, blogs) | Article → Intro-AI4DevOps | P3 |
| ai for devops amazon bedrock course | C | Low | Low | AI4DevOps-AWS | P2 |
| azure openai for devops / microsoft foundry devops | C | Low | Low | AI4DevOps-Azure | P2 |

## 2. Generative and agentic AI, prompt engineering, MCP

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| generative ai course | C | High | High | not worth fighting (see competitors) | P3 |
| agentic ai course | C | High | High | AgentsCLI / LLMOps (supporting only) | P3 |
| agentic ai for devops | C | Low-Med | Low-Med | AI4DevOps-AWS, LLMOps | P2 |
| prompt engineering for devops (engineers) | I/C | Low-Med | Low-Med | Article → Intro-AI4DevOps | P2 |
| prompt engineering course | C | High | High | none (don't target) | P3 |
| mcp for devops / mcp server devops | I | Med (rising) | Med (dev.to, KodeKloud, Mirantis) | Article → AgentsCLI, AI4DevOps | P2 |
| what is mcp model context protocol | I | High | High (Anthropic docs, big blogs) | none directly; supporting article only | P3 |
| build mcp server kubernetes / terraform mcp server | I | Low-Med | Med | Article → AgentsCLI (when live) | P3 |
| ai agents for devops / ai agent kubernetes troubleshooting | I/C | Low-Med | Low-Med | LLMOps (AgentOps strand), AgentsCLI | P2 |
| rag tutorial aws bedrock knowledge base | I | Med | Med-High (AWS docs) | Article → AI4DevOps-AWS (if lessons cover it) | P3 |
| rag on azure ai search | I | Med | High (Microsoft Learn) | none | P3 |

## 3. AI coding agents and CLI tools (Claude Code, Codex, Gemini CLI)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| claude code course | C | Med-High (fast-rising) | High (Udemy floods, KodeKloud, ZTM) | AgentsCLI (Coming soon) | P2 |
| claude code for devops | C | Low-Med | Med (ZTM "Claude Code for DevOps", 4-5 Udemy titles) | AgentsCLI | **P1** (page exists; Coming soon) |
| claude code vs codex vs gemini cli | C/I | Med-High | Med (dev.to, Tembo, DeployHQ, daily.dev) | Article → Intro-AgentsCLI | P2 |
| ai cli tools for developers / ai terminal agents | I/C | Med | Med | Intro-AgentsCLI | P2 |
| gemini cli tutorial (beginner) | I | Med | Med | Intro-AgentsCLI (first agent = Gemini CLI) | P2 |
| codex cli tutorial | I | Med | Med | AgentsCLI | P3 |
| kiro cli / amazon q developer cli replaced by kiro | I | Low-Med | Low | Article (fact check, rule 46) → AgentsCLI | P3 |
| free ai coding agent course | C | Low-Med | Low-Med | Intro-AgentsCLI | P2 |
| github copilot for devops | C | Med | High (Microsoft, GitHub, Udemy) | VSCode (only if lessons cover Copilot) | P3 |

## 4. LLMOps, AgentOps, AIOps, MLOps

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| llmops course | C | Med | Med (Duke/Coursera specialization, DataCamp, Udemy) | LLMOps-AWS/Azure | **P1** |
| llmops course aws / llmops aws bedrock | C | Low | Low (no dedicated AWS-only LLMOps course dominates) | LLMOps-AWS | **P1** |
| llmops azure / llmops microsoft foundry | C | Low | Low | LLMOps-Azure | **P1** |
| agentops / agentops course | I/C | Low (emerging) | Low | LLMOps-AWS/Azure | **P1** |
| llmops vs mlops vs aiops | I | Med | Med (Pluralsight blog, W&B, dev.to) | Article → LLMOps | P2 |
| what is llmops | I | Med | Med-High (vendors) | Article → LLMOps | P2 |
| aiops course | C | Med | Med (KodeKloud path, Coursera, Simplilearn free) | LLMOps-AWS/Azure | P2 |
| aiops on aws / aiops aws course | C | Low-Med | Med (Coursera "aiops-aws") | LLMOps-AWS | P2 |
| llm monitoring / llm observability production | I | Med | High (vendors) | Article → LLMOps | P3 |
| llm evaluation in production / guardrails | I | Med | High | Article → LLMOps | P3 |
| mlops course | C | High | High | none (MLOps is one module only) | P3 |

## 5. DevSecOps and security

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| devsecops course | C | High | High (SANS, Coursera, Udemy, KodeKloud) | DevSecOps-AWS/Azure (supporting) | P3 |
| ai devsecops course / ai-powered devsecops | C | Low | Low (SANS SEC540 is the only strong AI+AWS+Azure match) | DevSecOps-AWS/Azure | **P1** |
| devsecops on aws course | C | Low-Med | Med | DevSecOps-AWS | P2 |
| devsecops on azure course | C | Low-Med | Low-Med | DevSecOps-Azure | P2 |
| devsecops for beginners free | C | Med | Med | SecFund (free) | P2 |
| ai for security code review / ai vulnerability triage | I | Med | Med | Article → DevSecOps | P3 |
| openbao vs vault | I | Low-Med | Low | Article → DevSecOps (labs use OpenBao) | P3 |

## 6. Cloud AI and infrastructure as code (AWS, Azure, Terraform)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| terraform course | C | High | High | none head-on | P3 |
| terraform with ai / ai terraform course | C | Low-Med | Low-Med (Packt/Coursera Copilot course, a few Udemy) | TF-AWS / TF-Azure | **P1** |
| terraform aws course beginner to advanced | C | Med | High | TF-AWS (long-tail AI angle only) | P2 |
| terraform azure course / terraform azurerm course | C | Med | Med (fewer dedicated courses than AWS) | TF-Azure | P2 |
| generate terraform with ai / claude code terraform | I | Low-Med | Low-Med | Article → TF-AWS | P2 |
| aws ai course / aws generative ai course | C | High | High (AWS Skill Builder, Coursera) | topic `cloud-ai` (supporting) | P3 |
| amazon bedrock course | C | Med | Med | AI4DevOps-AWS / LLMOps-AWS | P2 |
| azure ai foundry course / microsoft foundry tutorial | C/I | Med | High (Microsoft Learn) | AI4DevOps-Azure | P3 |

## 7. Kubernetes and K9s (free course; Kubernetes itself is a gap)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| k9s tutorial | I | Med | **Low** (Baeldung, CNCF blog, dev.to, Octopus; no course) | K9s | **P1** |
| k9s course / k9s masterclass | C | Low | **Very low** (no dedicated course found) | K9s | **P1** |
| k9s cheat sheet / k9s shortcuts / k9s commands | I | Med | Low-Med (k9scli.io, personal cheat sheets) | K9s (cheat sheets are part of the course) + article | **P1** |
| k9s kubernetes ui / kubernetes terminal ui | I | Med | Low-Med | K9s, topic `kubernetes` | P2 |
| k9s vs kubectl / k9s vs lens | I/C | Low-Med | Low | Article → K9s | P2 |
| how to use k9s / k9s logs / k9s port forward / k9s readonly | I | Low-Med each | Low | Article cluster → K9s | P2 |
| kubernetes troubleshooting tool | I | Med | Med | K9s (positioned as K9s, not k8s basics; rule 38) | P3 |
| kubernetes course / cka | C | High | High | **Gap** (no Kubernetes masterclass) | Gap |
| docker course / docker tutorial | C/I | High | High | **Gap** (no Docker course) | Gap |
| eks course / aks course / helm course | C | Med | High | **Gap** | Gap |

## 8. CI/CD, GitHub Actions, GitOps (mostly gaps)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| github actions course | C | Med-High | High | **Gap** (cover only inside AI4DevOps if lessons use it) | Gap |
| ai in ci/cd pipeline / ai code review github actions | I | Med | Med | Article → AI4DevOps-AWS/Azure (only if lessons show it) | P2 |
| gitops course / argocd course | C | Med | High (KodeKloud, Udemy) | **Gap** | Gap |
| jenkins / gitlab ci course | C | Med-High | High | **Gap** (not offered) | Gap |
| prometheus grafana course | C | Med | High | **Gap** | Gap |
| bash / python automation for devops course | C | Med-High | High | **Gap** | Gap |

## 9. n8n automation

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| n8n course | C | High (n8n is hot) | High (Udemy, YouTube, no-code creators) | n8n (supporting) | P2 |
| n8n devops automation / n8n for devops | I/C | Low-Med | **Low** (RamNode guide, n8n template gallery, few courses) | n8n | **P1** |
| n8n ai agent devops / n8n incident automation | I/C | Low | Low | n8n | **P1** |
| n8n github actions / n8n ci/cd webhook | I | Low-Med | Low | Article → n8n | P2 |
| n8n self hosted docker aws | I | Med | Med | Article → n8n (only if covered) | P3 |
| n8n vs zapier for devops / n8n vs make | C | Med | Med | Article → n8n | P3 |

## 10. Certification exam prep (exam codes = best long-tail)

Exam facts to re-verify on the official pages before any article (AGENTS rule 44). As found 2026-11-30:
AIF-C01 = 5 domains, 65 questions / 90 min, pass 700/1000 (AWS exam guide). AIP-C01 = professional level, launched
Nov 2025 (AWS docs; seller pages cite 85 questions / 205 min, unconfirmed). AI-901 replaces AI-900 (AI-900 retires
2026-06-30; Microsoft Learn), domain "Implement AI solutions using Microsoft Foundry" 55–60 %. AI-103 = Azure AI Apps and
Agents Developer Associate (beta; Microsoft Learn), seen as AI-102's successor.

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| aif-c01 / aws certified ai practitioner | C/T | High | High (Udemy 15+ listings, Tutorials Dojo, Whizlabs, AWS, KodeKloud, Pluralsight) | AIF-C01 | P2 |
| aif-c01 exam guide / aif-c01 domains | I | Med-High | Med-High | Article (objective map, module 0 recap) → AIF-C01 | P2 |
| aif-c01 practice exam / mock exam timed | T | High | High | AIF-C01 (4 timed mocks) | P2 |
| aif-c01 for devops engineers / aws ai practitioner for beginners | C | Low | Low | AIF-C01 | **P1** |
| aip-c01 / aws generative ai developer professional | C | Med (new) | Med (TD, KodeKloud, Pluralsight, Udemy, Codecademy) | AIP-C01 | P2 |
| aip-c01 study guide / aip-c01 exam guide | I | Med | Med | Article → AIP-C01 | P2 |
| aip-c01 practice exam | T | Med | Med | AIP-C01 | P2 |
| ai-901 / azure ai fundamentals ai-901 | C/I | Med (rising, replaces AI-900) | **Low-Med** (new; Whizlabs, few Udemy, dev.to) | AI-901 | **P1** |
| ai-900 vs ai-901 / ai-900 retirement | I | Med | Low-Med | Article → AI-901 | **P1** |
| ai-901 practice test | T | Med | Low-Med | AI-901 | P2 |
| ai-103 / ai-103 exam | C/I | Med (rising; replaces AI-102) | **Low-Med** (beta exam) | AI-103 | **P1** |
| ai-102 vs ai-103 / ai-102 retirement | I | Med | Low-Med | Article → AI-103 | **P1** |
| ai-103 study guide / practice test | I/T | Low-Med | Low-Med | AI-103 + article | P2 |

## 11. AI for beginners and everyday AI (free path)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| ai for beginners / free ai course for beginners | C | High | High (Elements of AI, DeepLearning.AI AI for Everyone, Google, Coursera) | topic `ai-for-everyone` (supporting) | P3 |
| ai for absolute beginners no experience | C | Med | Med | AI-for-Everyone "absolute beginners" course | P2 |
| how to use chatgpt for beginners step by step | I | High | High | Article → Talk to AI / Absolute beginners | P3 |
| computer basics for ai / basic computer skills before learning ai | I/C | Low | **Low** | CompBasics | **P1** |
| ai for job search / use ai to write a resume | I | High | High | AI-for-Everyone job search course | P3 |
| ai for small business free course | C | Med | Med | AI-for-Everyone small business course | P2 |
| build a website with ai no coding | I/C | Med-High | High (builders' own blogs) | AI-for-Everyone website course | P3 |
| how to spot ai scams / use ai safely | I | Med | Med | AI-for-Everyone safety course | P3 |
| ai courses in africa / free ai course africa | C | Low-Med | Low-Med | topic `ai-for-everyone` (global, rule 23) | P2 |

Note on naming: "AI for Everyone" is also the title of Andrew Ng's DeepLearning.AI course, which owns that exact query.
Our topic page can use the phrase, but don't expect to rank for the bare term; target the course-specific phrasings.

## 12. Developer tools (VS Code)

| Keyword | Intent | Demand | Competition | Target page | Priority |
| --- | --- | --- | --- | --- | --- |
| vs code for devops / vs code extensions for devops | I | Med | Low-Med (dev.to, Medium, DevGenius) | VSCode | **P1** |
| vs code masterclass / vs code course free | C | Med | Med (Udemy, freeCodeCamp video) | VSCode | P2 |
| vs code remote ssh / dev containers tutorial | I | Med | High (Microsoft docs) | Article → VSCode (only if covered) | P3 |
| vs code for terraform / kubernetes | I | Low-Med | Low | Article → VSCode | P2 |

## 13. Brand and navigational

| Keyword | Intent | Target | Priority |
| --- | --- | --- | --- |
| devops easy learning | N | Home (and www.devopseasylearning.com full program) | **P1** |
| devops easy learning courses / ai devops easy learning | N | `/courses` | **P1** |
| del ai devops marketplace | N | Home | P3 |

---

## P1 shortlist (target now)

1. `k9s tutorial`, `k9s course`, `k9s cheat sheet` → K9s
2. `ai for devops course`, `generative ai for devops` → AI4DevOps-AWS / Azure
3. `ai for devops on aws`, `ai for devops on azure` → the matching course
4. `free ai for devops course` → Intro-AI4DevOps
5. `n8n devops automation`, `n8n ai agent devops` → n8n
6. `llmops course aws`, `llmops azure`, `agentops course` → LLMOps-AWS / Azure (Coming soon pages)
7. `ai devsecops course` → DevSecOps-AWS / Azure
8. `terraform with ai` → TF-AWS / TF-Azure
9. `ai-901`, `ai-900 vs ai-901` → AI-901 + article
10. `ai-103`, `ai-102 vs ai-103` → AI-103 + article
11. `aws ai practitioner for devops engineers` → AIF-C01
12. `claude code for devops` → AgentsCLI
13. `vs code extensions for devops` → VSCode
14. `computer basics for ai` → CompBasics
15. `devops easy learning` (brand) → Home

Realism check: long-tail terms with an exam code, a tool name plus "DevOps", or "on AWS / on Azure" are where a new
domain can reach page one within months. Head terms ("generative ai course", "devops course", "terraform course",
"aws certified ai practitioner") are dominated by Udemy, Coursera, AWS/Microsoft and exam-prep brands with years of links;
treat them as P3 and win them indirectly through the long tail and links from devopseasylearning.com and YouTube.

---

## Proposed articles (28), each tied to a real query and a real course

Needs an article section on the site (none exists yet; owner decision in the master plan). Every article must be
accurate to the course content, link to the course it supports, name only published or clearly labelled Coming soon
courses, and never invent exam facts, prices or claims. "CS" = the course is Coming soon: link it with its label.

| # | Working title | Target keyword | Supports |
| --- | --- | --- | --- |
| 1 | K9s tutorial: manage a Kubernetes cluster from the terminal | k9s tutorial | K9s |
| 2 | The K9s cheat sheet (checked against v0.51) | k9s cheat sheet / shortcuts | K9s |
| 3 | K9s vs kubectl vs Lens: when each one is faster | k9s vs kubectl / k9s vs lens | K9s |
| 4 | Reading logs, port-forwarding and shelling into pods with K9s | k9s logs / k9s port forward | K9s |
| 5 | What "AI for DevOps" really means (and what it doesn't) | ai for devops | Intro-AI4DevOps → AI4DevOps-AWS/Azure |
| 6 | AI for DevOps on AWS vs on Azure: which course fits your job | ai for devops on aws / azure | AI4DevOps-AWS, AI4DevOps-Azure |
| 7 | An AI DevOps engineer roadmap for 2027 (built from our curriculum) | ai devops engineer roadmap | Intro-AI4DevOps → paid courses (learning path) |
| 8 | Prompt engineering for DevOps engineers: patterns that work on real pipelines | prompt engineering for devops | Intro-AI4DevOps, AI4DevOps |
| 9 | Using AI in a CI/CD pipeline safely (review, tests, human approval) | ai in ci/cd pipeline | AI4DevOps-AWS/Azure |
| 10 | n8n for DevOps: five automations every team can build | n8n devops automation | n8n |
| 11 | Build an AI incident triage workflow with n8n | n8n ai agent devops / incident automation | n8n |
| 12 | Trigger n8n from GitHub Actions with a webhook | n8n github actions | n8n |
| 13 | LLMOps vs MLOps vs AIOps vs AgentOps, explained for DevOps engineers | llmops vs mlops vs aiops | LLMOps-AWS/Azure (CS) |
| 14 | What is LLMOps? Running an AI chatbot in production on AWS | what is llmops / llmops aws | LLMOps-AWS (CS) |
| 15 | AgentOps: how to put limits, approvals and audit on AI agents | agentops | LLMOps-AWS/Azure (CS) |
| 16 | MCP for DevOps engineers: what it is and how to keep it read-only | mcp for devops | AgentsCLI (CS), AI4DevOps |
| 17 | Claude Code vs Codex vs Gemini CLI for DevOps work (facts from TOOL_MATRIX, re-checked) | claude code vs codex vs gemini cli | Intro-AgentsCLI (CS), AgentsCLI (CS) |
| 18 | Getting started with Gemini CLI for free | gemini cli tutorial | Intro-AgentsCLI (CS) |
| 19 | Generate Terraform with AI without breaking production | terraform with ai / generate terraform with ai | TF-AWS, TF-Azure (CS) |
| 20 | AI-powered DevSecOps: where AI helps and where scanners and people decide | ai devsecops | DevSecOps-AWS/Azure (CS), SecFund (CS) |
| 21 | OpenBao vs Vault for a learning lab (licences explained) | openbao vs vault | DevSecOps (CS) |
| 22 | AI-900 vs AI-901: what changed and which to take | ai-900 vs ai-901 | AI-901 (CS) |
| 23 | AI-102 vs AI-103: the new Azure AI apps and agents exam | ai-102 vs ai-103 | AI-103 (CS) |
| 24 | AIF-C01 exam guide: the five domains mapped to lessons | aif-c01 exam guide / domains | AIF-C01 (CS) |
| 25 | Is the AWS AI Practitioner worth it for DevOps engineers? | aws ai practitioner for devops | AIF-C01 (CS), AI4DevOps-AWS |
| 26 | AIP-C01 study guide: how it differs from AIF-C01 | aip-c01 study guide | AIP-C01 (CS) |
| 27 | The VS Code extensions a DevOps engineer actually needs | vs code extensions for devops | VSCode |
| 28 | Never used a computer much? The basics to learn before using AI | computer basics for ai | CompBasics, AI-for-Everyone (CS) |

Articles about exam facts (22–26) cite the official AWS / Microsoft page with the date checked, carry the independence
disclaimer (rule 44) and never promise a pass or reproduce exam questions.
