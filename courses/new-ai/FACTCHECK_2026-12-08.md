# Fact-check: tools for 8 new courses (checked 2026-12-08)

All facts below were checked on 2026-12-08 against the URL given (official vendor pages unless marked "secondary").
"UNCERTAIN" = sources conflict or the official page does not say. Prices in USD, as shown to a US visitor; local prices vary.

## Show-stoppers / renames to know first

| Finding | Effect on course plans | Source |
|---|---|---|
| **OpenAI Sora discontinued**: app and web ended 2026-04-26, Sora API ended 2026-09-24 | Drop Sora from course 1 completely | https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation |
| **Firebase Studio is being shut down**: no new sign-ups or workspaces since 2026-06-22, full shutdown 2027-03-22. Google points users to Google AI Studio (Build mode) or Google Antigravity | Don't teach Firebase Studio in course 4; use AI Studio Build | https://firebase.google.com/docs/studio/migrating-project |
| **Vertex AI renamed "Gemini Enterprise Agent Platform"** (Cloud Next, 2026-04-22). Vertex AI Studio became Agent Studio, Agent Engine became Agent Runtime, Vertex AI Search became Agent Search. Agentspace was folded into Gemini Enterprise | Course 5: the current exam guide already uses the new names | https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform ; exam guide PDF below |
| **OWASP LLM Top 10 has a 2026 edition** (announced 2026-09-01/02). The 2025 list is no longer the latest | Course 2 must teach the 2026 list | https://genai.owasp.org/top-10-for-llm-applications-2026/ |
| **Promptfoo is now part of OpenAI** (announced 2026-03-09). The repository README says it "remains open source and MIT licensed" | Still usable; mention who owns it | https://openai.com/index/openai-to-acquire-promptfoo/ ; https://github.com/promptfoo/promptfoo |
| **EU AI Act "Digital Omnibus on AI"** is in force: Regulation (EU) 2026/1744, published in the Official Journal 2026-07-24, in force 2026-07-27. The high-risk deadlines moved | Course 8 timeline must use the amended dates | https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published (secondary, law firm) |
| **Copilot Studio rejects personal email addresses** (work or school account required), and a **trial cannot publish agents** | Course 7 needs a business or developer tenant. A free consumer account can't do the course | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions (updated 2026-10-27) |
| **Claude.ai is unavailable in 9 African countries**: CAR, DR Congo, Eritrea, Ethiopia, Libya, Mali, Somalia, South Sudan, Sudan | Any Claude-based lesson needs an alternative for these learners | https://support.claude.com/en/articles/8461763-where-can-i-access-claude |

---

## 1. AI Video and Content Creation

| Tool (current name) | Free plan (official page) | Limits and regions | Verdict |
|---|---|---|---|
| **Google Vids** (Gemini, Veo) | Personal Google accounts get **50 AI credits a month** (reset on the 1st). AI video clips are capped at **60 seconds a month** and AI avatars at 6 a month. AI voice-over costs 1 credit | Mostly English. Video upload and editing are **not allowed for personal accounts in the EEA, UK, Switzerland, Illinois and Texas**; users there can only edit AI-generated videos. The figure changed during 2026 (10 generations in April, then 50 credits) | **Pick.** Free with Gmail, browser only |
| **Canva** (Canva AI / Magic Studio) | Free plan has a "limited AI allowance" shared by all AI tools each month; the number is not published. Premium generative tools need Pro | UNCERTAIN: no figure published. canva.com/pricing returned 403 to our fetch | **Pick** for thumbnails, social posts and simple video |
| **CapCut** | Free editor with auto-captions and some AI tools. Pro materials and Pro effects add a watermark. CapCut says free features can move to paid over time | US: operated since Jan 2026 by the TikTok USDS Joint Venture and available. The Pro trial depends on country. Pro price UNCERTAIN (secondary sources disagree) | **Pick** (phone-friendly), but warn that features change |
| **ElevenLabs** | 10,000 credits a month (about 10 min of text-to-speech). **No commercial licence; output must credit elevenlabs.io.** No voice cloning (cloning starts at Starter, $6/mo) | Fine for learning; publishing commercially needs a paid plan | **Pick** for voice-over, with the licence caveat |
| **Descript** | 60 media minutes a month, 100 one-time AI credits, **720p export with watermark**, 5 GB storage | Hobbyist $16/mo yearly, $24 monthly | **Pick** for editing by transcript |
| Runway | 125 **one-time** credits that never expire; a limited set of models | Standard $12/mo yearly, $15 monthly. Free watermark not stated | Demo only; credits run out quickly |
| HeyGen | 3 videos a month, up to 1 min, watermarked | Terms: 18+. Creator $24–29/mo | Optional avatar demo |
| Synthesia | Basic: 10 min of video a month, 9 avatars, watermark | Starter $14–19/mo. Age 18+ (current user terms) | Optional |
| Adobe Firefly | Free: "limited daily generations" for images and 5-second video, one generation at a time | Standard about $11.59/mo for 2,000 credits (the page showed a VAT-inclusive locale price) | Optional |
| OpenAI Sora | **Discontinued** (see above) | — | **Drop** |

**Recommended free-to-start set:** Google Vids, Canva, CapCut, ElevenLabs (non-commercial), Descript.
Sources: https://support.google.com/docs/answer/15609411 · https://www.canva.com/help/ai-access/ · https://www.capcut.com/help/features-needs-to-paid · https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc · https://elevenlabs.io/pricing · https://help.elevenlabs.io/hc/en-us/articles/13313564601361 · https://www.descript.com/pricing · https://runway.com/pricing · https://www.heygen.com/pricing · https://www.heygen.com/terms · https://www.synthesia.io/pricing · https://www.synthesia.io/legal/user-terms-of-service · https://www.adobe.com/products/firefly/plans.html

## 2. AI Security for LLM apps and agents

| Item | Current status (2026-12-08) | Source |
|---|---|---|
| OWASP Top 10 for LLM Applications | **2026 edition** (announced 2026-09-01/02). Items: LLM01 Prompt Injection · 02 Sensitive Information Disclosure · **03 Excessive Agency** (up from 06) · 04 Supply Chain · 05 Data and Model Poisoning · 06 Unbounded Consumption · 07 Misinformation · **08 Hidden Context Exposure** (new name; it appears to replace System Prompt Leakage, UNCERTAIN) · 09 Vector and Embedding Weaknesses · 10 Improper Output Handling. OWASP also announced an **Agent Control Standard** for runtime enforcement | https://genai.owasp.org/top-10-for-llm-applications-2026/ ; https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/ |
| OWASP Top 10 for Agentic Applications 2026 | Released 2025-12-09. ASI01 Agent Goal Hijack · 02 Tool Misuse and Exploitation · 03 Identity and Privilege Abuse · 04 Agentic Supply Chain Vulnerabilities · 05 Unexpected Code Execution (RCE) · 06 Memory & Context Poisoning · 07 Insecure Inter-Agent Communication · 08 Cascading Failures · 09 Human-Agent Trust Exploitation · 10 Rogue Agents | https://genai.owasp.org/top-10-for-agentic-applications-2026/ |
| MITRE ATLAS | Active and adding agentic techniques during 2026. Latest release reportedly v2026.09 (2026-09-15). Technique counts UNCERTAIN (secondary sources disagree); check atlas.mitre.org before recording | https://atlas.mitre.org/ ; https://ctid.mitre.org/blog/2026/05/06/secure-ai-v2-release |
| NIST AI RMF | Still **AI RMF 1.0** (2023). NIST says it "is being revised as part of the White House AI Action Plan"; no date given. GenAI Profile **NIST AI 600-1** (July 2024; NIST page shows an update on 2026-04-08, content not checked). Critical-infrastructure profile is only a concept note (2026-04-07) | https://www.nist.gov/itl/ai-risk-management-framework ; https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence |
| garak (NVIDIA) | **Apache-2.0**, active. Latest v0.18.0 (2026-12-04) | https://github.com/NVIDIA/garak |
| promptfoo | **MIT**, active. Latest 0.127.0 (2026-12-02). Now owned by OpenAI and still open source | https://github.com/promptfoo/promptfoo |
| PyRIT | **MIT**. Repository moved to **microsoft/PyRIT** (the old Azure/PyRIT link is out of date). Latest v1.2.1 (2026-11-18) | https://github.com/microsoft/PyRIT |
| NeMo Guardrails | Repository is now **NVIDIA-NeMo/Guardrails**. LICENSE.md is Apache-2.0 (GitHub shows "Other"). Latest v0.25.0 (2026-11-19) | https://github.com/NVIDIA-NeMo/Guardrails |
| Llama Guard 4 (12B) / Llama Prompt Guard 2 (22M, 86M) | Not open source: **Llama 4 Community License**, gated download on Hugging Face (accept terms first). The Llama 4 Acceptable Use Policy **withholds the licence for multimodal Llama 4 models from people and companies based in the EU**. Llama Guard 4 is multimodal; Prompt Guard 2 is text-only, so the clause probably doesn't apply to it (UNCERTAIN) | https://huggingface.co/meta-llama/Llama-Guard-4-12B ; https://dev.meta.ai/llama/llama4/use-policy/ ; https://github.com/meta-llama/PurpleLlama |

Lab note: garak, promptfoo, PyRIT and NeMo Guardrails all run locally and are free, but they need a model to test. Use a local model (Ollama) or a free-tier API (the Gemini free tier covers all of Africa and the EU, see §3) so that no lesson needs a paid key.

## 3. Python for AI from Zero

| Item | Fact | Source |
|---|---|---|
| Python | **3.15 is current** (3.15.0 released 2026-10-09; 3.15.3 is the latest download). 3.14 is in bugfix. 3.10 reached end of life on 2026-10. Teach 3.15 (3.14 also fine) | https://www.python.org/downloads/ |
| Google Colab free tier | Free. Sessions up to 12 h, with idle timeout. GPUs "heavily restricted"; limits are dynamic and not published. **AI features (Gemini, Data Science Agent) need a Google account aged 18+** and a supported locale | https://research.google.com/colaboratory/faq.html |
| Jupyter / VS Code | Free and open source (not re-checked; no known change) | — |
| **Gemini API** | Has a **free tier** (Flash and Flash-Lite family models; Pro, image and video models are paid). **Free-tier prompts are used to improve Google products.** Available in all 54 African countries, all of the EU/EEA, the UK and Switzerland. The docs moved to aistudio.google.com/docs | https://aistudio.google.com/docs/pricing ; https://aistudio.google.com/docs/available-regions |
| **Claude API** | "No free tier or self-serve trial, and new accounts don't include free credits." Minimum purchase $5. Claude.ai is unavailable in 9 African countries (list above) | https://platform.claude.com/docs/en/about-claude/pricing |
| **OpenAI API** | Prepaid billing. A "Free" usage tier exists (limited to $100/month, user must be in an allowed geography), but which models it covers is not stated (UNCERTAIN). The supported-countries page lists all 54 African countries | https://developers.openai.com/api/docs/guides/rate-limits ; https://help.openai.com/en/articles/7947663-chatgpt-supported-countries |

**Recommendation:** use the Gemini API free tier as the default beginner API, show OpenAI and Claude as optional paid alternatives, and warn learners not to send private data on the free tier.

## 4. Build Apps with AI for Beginners (vibe coding)

| Tool | Free plan (official page) | Notes |
|---|---|---|
| **Google AI Studio, Build mode** | Builds apps from a prompt. The "Starter Tier" can publish **up to 2 apps** to Cloud Run with no billing account, plus a free .ai.studio subdomain. Custom domains need billing. A published app uses the publisher's API key | https://aistudio.google.com/docs/aistudio-build-mode ; https://ai.google.dev/gemini-api/docs/aistudio-deploying. **Best free pick**, available in Africa and the EU |
| Firebase Studio | **Sunsetting**: no new sign-ups since 2026-06-22, shutdown 2027-03-22 | **Don't use** |
| **Lovable** | 5 build credits a day (up to 30 a month), 20 Cloud credits a month, 5 lovable.app domains, **"invite-only publishing"** (up to 10 people per project). No custom domain. Pro $25/mo | https://lovable.dev/pricing. Learners can't publish publicly on the free plan |
| **Bolt.new** | 300K tokens a day, 1M a month; hosting with Bolt branding; no custom domain. Pro $25/mo | https://bolt.new/pricing |
| **v0 (by Vercel)** | Free: 7 messages a day, deploy to Vercel, GitHub sync; $5 one-time credits for new users. Plus $30 per user per month | https://v0.app/pricing. Domain is now v0.app |
| **Replit** | Starter (free) includes "Free Mode" Agent use within limits; marketing pages say daily Agent credits and one published project. Exact limits UNCERTAIN. Core $18–20/mo | https://docs.replit.com/help/free-agent-mode ; https://replit.com/pricing |
| **GitHub Copilot Free** | 2,000 completions a month; chat with automatic model selection only; agents "Limited"; no cloud coding agent. Pro $10/mo, which now runs on GitHub AI Credits | https://docs.github.com/en/copilot/get-started/plans |

Risk: free daily limits (Lovable 5 credits, v0 7 messages) make a 2-hour follow-along impossible in one day. Plan the projects across several days, or make AI Studio Build the main tool.

## 5. Google Generative AI Leader certification prep

| Field | Official value | Source |
|---|---|---|
| Exists? | Yes, "Generative AI Leader", open for registration | https://cloud.google.com/learn/certification/generative-ai-leader |
| Questions | 50–60 multiple choice | same |
| Duration | 90 minutes | same |
| Price | $99 (plus tax where applicable) | same |
| Delivery | Online-proctored or onsite (Pearson VUE test centres) | same |
| Languages | English, Japanese, Spanish | same |
| Prerequisites | None; "for anyone in any job role, with or without hands-on technical experience" | same |
| Validity | 3 years; a renewal exam exists | same |
| **Domains (exam guide)** | 1. Fundamentals of gen AI **~30%** · 2. Google Cloud's gen AI offerings **~35%** · 3. Techniques to improve gen AI model output **~20%** · 4. Business strategies for a successful gen AI solution **~15%** | https://services.google.com/fh/files/misc/generative_ai_leader_exam_guide_english.pdf |
| Product names in the current guide | Gemini app (Gems), **Gemini Enterprise** (Notebook API, multimodal search, custom agents), **Gemini Enterprise Agent Platform** (Model Garden, Agent Search, AutoML, Agent Studio), Google AI Studio, Conversational Agents, Agent Assist | exam guide |
| Official prep | Learning path https://www.cloudskillsboost.google/paths/1951 ; study guide https://services.google.com/fh/files/misc/generative_ai_leader_study_guide_english.pdf ; sample questions (English only) | certification page |

Rule 44 note: the guide was renamed after Cloud Next '26 (Vertex AI → Agent Platform). Re-check it before recording module 0 and every 6 months.

## 6. Data Analysis with AI

| Tool | Free availability | Source |
|---|---|---|
| ChatGPT (free) | Data analysis works but has its own stricter limit; older help text says 3 file uploads a day, newer text says only "limited". Spreadsheets up to about 50 MB; 500 MB Library storage | https://help.openai.com/en/articles/9275245-chatgpt-usage-limits ; https://help.openai.com/en/articles/8555545-file-uploads-faq |
| Claude (free) | "Code execution and file creation" is **on by default for Free users** (runs code, analyses data, makes spreadsheets and charts). Usage limits reset every 5 hours and every week. Not available in 9 African countries | https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude ; https://claude.com/pricing |
| Gemini in Google Sheets (`=AI()` / `=Gemini()`) | **Not free for personal Gmail**: needs an eligible Workspace or Google AI plan, or the Workspace Labs "Experiments" programme | https://support.google.com/docs/answer/15877199 |
| Colab + Gemini / Data Science Agent | Free with a Google account aged 18+ (§3). **Best free option for real data analysis** | https://research.google.com/colaboratory/faq.html |
| Microsoft Copilot in Excel | **Paid**: Microsoft 365 Personal or Family (60 AI credits a month, owner only, not shared with family), Premium, or a business Copilot. "Family Classic" doesn't include it | https://support.microsoft.com/en-US/Excel/copilot/frequently-asked-questions-about-copilot-in-excel ; https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/individuals |
| Julius AI | Free tier exists but its size is UNCERTAIN (credit-based; secondary sources say 5–15 messages a month or 100 credits). julius.ai returned 403 to our fetch | https://julius.ai/pricing |

**Recommended free path:** Colab + Gemini as the main tool, with ChatGPT free and Claude free as chat analysts. Show Excel Copilot as a paid option only.

## 7. Copilot Studio agents

| Question | Answer | Source |
|---|---|---|
| Product names | **Microsoft Copilot Studio** (full product). The lightweight builder inside Microsoft 365 Copilot was called "Agent Builder" and was renamed **"Copilot Studio lite"** in Sept 2025; Microsoft dropped the "agent builder" term. In 2026 the docs talk about "harnesses" (standard harness; Microsoft Copilot harness; GitHub Copilot / Customer Conversation harness) | https://www.microsoft.com/en-us/copilot/blog/copilot-studio/whats-new-in-copilot-studio-september-2025/ ; https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing (updated 2026-11-17) |
| Free trial | Individual sign-up; the trial can be **extended by 30 days** after it expires; agents keep working up to 90 days after expiry. Initial length not stated on the page (community answers say 30 days, UNCERTAIN). **Trial: can't publish agents, only test chat.** Trial environments expire after 30 days and their agents are deleted | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions |
| Personal (outlook.com/gmail) account? | **No.** "Rejected email address … use a work or school account." Admins can block self-service sign-up | same |
| Paid options | Prepaid Copilot Credit packs; pay-as-you-go through an Azure subscription (**$0.01 per Copilot Credit**, per the licensing guide); the Microsoft 365 Copilot licence includes Copilot Studio for M365 agents. "Messages" were renamed "Copilot Credits" on 2025-09-01 | https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing ; licensing guide (Feb 2026) https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/microsoft-365/1084694-Microsoft-Copilot-Studio-Licensing-Guide-February-2026-PUB.pdf |
| Copilot Chat (free with M365 business) | Can build simple agents in "lite"; agents grounded in public data or instructions are free to use; agents grounded on tenant data need pay-as-you-go or an M365 Copilot licence | https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio |
| Developer sandbox | The Microsoft 365 Developer Program E5 sandbox is **only for qualifying people** (Visual Studio Pro/Enterprise subscribers, ISV Success, eligible partners, Premier/Unified support). A configurable sandbox can't buy Copilot or enable pay-as-you-go. Power Apps Developer Plan: free developer environment; whether it covers Copilot Studio is UNCERTAIN | https://learn.microsoft.com/en-us/office/developer-program/microsoft-365-developer-program |

**Impossible on a free personal account:** the whole course. Learners need a work or school tenant, or a cheap Microsoft 365 Business trial tenant (not verified here). Publishing to Teams or the web needs a paid licence or pay-as-you-go. Course 7 should say so on the course page.

## 8. AI Governance for Managers

**EU AI Act after the Digital Omnibus** (Regulation (EU) 2026/1744, OJ 2026-07-24, in force 2026-07-27):

| Date | What applies |
|---|---|
| 2025-02-02 | Prohibited practices + AI literacy (Art. 4; the Omnibus revised the literacy duty, wording not checked) |
| 2025-08-02 | GPAI model obligations, governance, penalties framework |
| 2026-08-02 | General application date, including Art. 50 transparency |
| **2026-12-02** | End of the transition for Art. 50(2) marking of AI output, for generative systems already on the market before 2026-08-02. New Art. 5 bans on non-consensual sexual deepfakes and CSAM also reported from this date (one source, UNCERTAIN) |
| 2027-08-02 | National regulatory sandboxes deadline |
| **2027-12-02** | High-risk systems in **Annex III** (was 2026-08-02) |
| **2028-08-02** | High-risk systems in **Annex I** products (was 2027-08-02); Machinery Regulation moved to Annex I Section B |

Sources: https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published ; https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act (both law firms). Before recording, check the text in EUR-Lex (Regulation 2026/1744).

| Framework | Status | Source |
|---|---|---|
| ISO/IEC 42001:2023 | Still the current edition; no amendment found. **ISO/IEC 42006:2025** (requirements for bodies that audit and certify against 42001) published July 2025. ISO/IEC 42003 (implementation guidance) is still an early work item | https://www.iso.org/standard/42001 ; https://www.iso.org/standard/42006 ; https://www.iso.org/standard/91021.html |
| NIST AI RMF | 1.0, under revision (no date); GenAI Profile AI 600-1 (see §2) | https://www.nist.gov/itl/ai-risk-management-framework |
| **African Union Continental AI Strategy** | Endorsed by the AU Executive Council, 45th Ordinary Session, Accra, 18–19 July 2024. Runs 2025–2030: Phase 1 (2025–26) covers governance structures, national strategies and funding; Phase 2 (2027–30) delivers flagship projects. No published Phase 1 progress report found. Commission–Google partnership (Feb 2026); national strategies such as Zimbabwe 2026–30 | https://au.int/en/documents/20240809/continental-artificial-intelligence-strategy ; https://au.int/sites/default/files/documents/44004-doc-EN-_Continental_AI_Strategy_July_2024.pdf |

## Lessons impossible on a free account (summary)

- Course 1: Sora (discontinued). Commercial use of ElevenLabs free output (licence + attribution). Watermark-free export in Descript, HeyGen or Synthesia. Google Vids video upload/editing for personal accounts in the EEA, UK and Switzerland.
- Course 2: none, if a local model or the Gemini free tier is used. Llama Guard 4 can't be licensed by EU-based learners.
- Course 3: Claude API and OpenAI API need payment or an eligible free tier. Colab AI features need age 18+.
- Course 4: public publishing on Lovable free (invite-only); custom domains everywhere; more than 2 AI Studio apps without billing. Firebase Studio is closed to new users.
- Course 6: Copilot in Excel (paid). Gemini in Sheets for personal Gmail (Labs only).
- Course 7: everything without a work or school tenant. Publishing agents on the trial.
