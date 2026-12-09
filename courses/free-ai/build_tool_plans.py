#!/usr/bin/env python3
"""Free AI tool courses (owner 2026-12-08: "go with recommendations"; plan https://claude.ai/artifact/6BVXqAjnsCtFk8C72Hia9E).

Seven short free courses on popular AI tools, absolute beginners first (Run AI on Your Own Computer is technical beginner).
Every hands-on step uses the tool's FREE plan; paid features are shown once, labelled, never needed. Facts (names, free
limits, regions, ages) were checked on 2026-12-08 and are re-checked on the official pages on recording day. No product
logos. Every course ends with a "Continue learning" lesson naming a PUBLISHED course. The AI code editor course is PARKED
(owner 2026-12-08). Courses start as Coming soon (rule 39) with every lesson planned; covers `blueprint-<key>` come from
branch feat/free-tool-covers (released before the courses are created).

Run: python3 courses/free-ai/build_tool_plans.py   (writes courses/<slug>/plan.json; never uploads)
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
READY: set[str] = {"93-free-gemini-notebook/01-fgn-what-it-is", "95-free-copilot/01-fcp-one-app", "98-free-meta-muse/01-fmu-two-things", "98-free-meta-muse/04-fmu-how-agents-work", "98-free-meta-muse/07-fmu-open-models"}  # QA PASS folders: planned flag off

AWS = ("ai-for-devops-aws", "Next step: from using AI tools to building real AI systems on AWS")
AZURE = ("ai-for-devops-azure", "Next step: from using AI tools to building real AI systems on Azure")
AIF = ("prep-aif-c01", "Next step: prepare for the AWS Certified AI Practitioner exam")
A901 = ("prep-ai-901", "Next step: prepare for the Microsoft Azure AI Fundamentals exam")
HOW = ("free-how-ai-works", "Free: understand how the AI behind these tools works")
RAG = ("free-rag-explained", "Free: how AI answers from your own documents, explained")
AGENTS = ("free-agents-mcp", "Free: how AI agents think, act and use tools")

COURSES = [
    dict(slug="free-gemini-notebook", top="93-free-gemini-notebook", prefix="fgn", cover="blueprint-notebooklm", wave=1,
         title="Gemini Notebook for Beginners: Study and Research with Your Own Documents",
         subtitle="Turn your notes, PDFs, websites and videos into a research assistant that answers from your sources and shows where each answer came from. Formerly NotebookLM. Free, about 50 minutes.",
         who="Students, job seekers and professionals who want answers from their own documents, with the source shown. A free Google account is enough (13+).",
         objectives=["Create a notebook and add sources: PDFs, websites, YouTube videos and Google Docs",
                     "Ask questions and check every answer against its numbered citations",
                     "Make Audio Overviews, quizzes, flashcards and mind maps to study faster",
                     "Create reports, slide decks and Video Overviews from your sources",
                     "Decide what is safe to upload and work within the free limits"],
         req=["A free Google account (age 13 or over)", "A computer or phone with a web browser", "No AI experience needed"],
         related=[RAG, AIF, A901], paid="RAG Explained, then the AWS AI Practitioner or Azure AI-901 exam prep",
         sections=[("Your research assistant", [
             ("00", "welcome", "Welcome: your own research assistant", "What you will be able to do: answers from your own sources, with the source shown.", "Welcome"),
             ("01", "what-it-is", "What Gemini Notebook is (formerly NotebookLM), and why it answers from your sources", "The same question in a normal chat and in a notebook, animated: one guesses, the other quotes your documents.", "What it is"),
             ("02", "first-notebook", "Create your first notebook and add sources", "Every click: sign in, new notebook, add a PDF, a website, a YouTube video and a Google Doc.", "First notebook"),
             ("03", "ask-and-check", "Ask questions and check every citation", "Ask, open the numbered citations, find the exact passage, and catch an answer that goes beyond the source.", "Ask and check")]),
             ("Study and create", [
             ("04", "audio-overviews", "Audio Overviews: turn your notes into a podcast", "Create, play and customise an audio summary; when it helps and what it can get wrong.", "Audio"),
             ("05", "study-tools", "Study tools: quizzes, flashcards and mind maps", "Turn a chapter into a quiz, flashcards and a mind map, then study with them.", "Study tools"),
             ("06", "reports-slides-video", "Reports, slide decks and Video Overviews", "Make a briefing report, a slide deck and a Video Overview from the same sources.", "Reports"),
             ("07", "gemini-app-phone", "Use your notebooks in the Gemini app and on your phone", "Open the same notebook in the Gemini app and the phone, and keep it in sync.", "On your phone")]),
             ("Safe and smart", [
             ("08", "privacy-limits", "Privacy and limits: what to upload and what never to", "Personal documents, work files and IDs: what is safe, sharing a notebook, and the free plan limits.", "Privacy"),
             ("99", "continue-learning", "Continue learning: how this works, and where it leads", "A recap, then the next step: RAG Explained (free) shows how answers from your documents work, and the AWS AI Practitioner and Azure AI-901 prep courses go further.", "Continue learning")])]),
    dict(slug="free-perplexity", top="94-free-perplexity", prefix="fpx", cover="blueprint-perplexity", wave=1,
         title="Perplexity Explained: AI Search You Can Check",
         subtitle="Search with AI and see the sources behind every answer: ask, follow up, open the citations and check a claim step by step. No account needed. Free, about 40 minutes.",
         who="Anyone who searches the web and wants answers they can verify: learners, parents, journalists, small business owners.",
         objectives=["Explain the difference between a search engine, a chat assistant and AI search",
                     "Search without an account and read the numbered sources behind an answer",
                     "Ask follow-up questions and choose where the search looks",
                     "Fact-check a claim step by step and spot weak sources",
                     "Use files, photos and Spaces within the free plan, and the Comet browser with care"],
         req=["No account needed to start (a free account keeps your history)", "A computer or phone with a web browser", "No AI experience needed"],
         related=[HOW, AWS, AZURE], paid="How AI Works, then AI for DevOps on AWS or Azure",
         sections=[("Search that shows its sources", [
             ("00", "welcome", "Welcome: answers with their sources", "What you will be able to do: search with AI and check every answer.", "Welcome"),
             ("01", "search-vs-chat", "Search engine, chat assistant or AI search: the difference", "One question three ways, animated: a list of links, an answer from memory, an answer built from sources.", "The difference"),
             ("02", "first-search", "Your first search, no account needed", "Every click on the web and the phone app: ask, read the answer, start again.", "First search"),
             ("03", "read-sources", "Read the sources: open the numbered citations and check them", "Open each citation, find the sentence it supports, and notice when it doesn't.", "Sources")]),
             ("Check before you trust", [
             ("04", "follow-ups-focus", "Follow-up questions and choosing where it searches", "Ask follow-ups, narrow the search to academic, video or discussion sources.", "Follow-ups"),
             ("05", "fact-check", "Fact-check a news claim step by step", "Take a real-looking claim, compare sources, and decide: true, false or not proven.", "Fact-check"),
             ("06", "files-spaces", "Upload a file or a photo, and Spaces (free limits)", "Ask about a PDF or a photo, keep research together in a Space, and what the free plan allows.", "Files and Spaces"),
             ("07", "comet-browser", "The Comet browser: what it can see, and careful use", "What an AI browser can read and do, the permissions it asks for, and safe settings. Optional.", "Comet"),
             ("99", "continue-learning", "Continue learning: why AI can be wrong, and where to go next", "A recap, then the next step: How AI Works (free) explains why AI answers can be wrong, and AI for DevOps goes deeper.", "Continue learning")])]),
    dict(slug="free-copilot", top="95-free-copilot", prefix="fcp", cover="blueprint-copilot-everyday", wave=1,
         title="Microsoft Copilot for Beginners: Everyday Tasks at Home and Work",
         subtitle="Use the free Copilot app on the web, your phone and Windows: chat, voice, images, files and web pages, plus what Copilot in Word, Excel and Outlook adds with Microsoft 365. Free, about 50 minutes.",
         who="Windows and Office users, office workers and students with a free Microsoft account (13+).",
         objectives=["Use the Copilot app on the web, a phone and Windows",
                     "Chat, get web answers with sources, and use voice and the camera",
                     "Create images and summarise files and web pages",
                     "Know what Copilot in Word, Excel and Outlook adds, and that it needs Microsoft 365",
                     "Set your privacy options and manage your history"],
         req=["A free Microsoft account (age 13 or over)", "A computer or phone with a web browser", "Copilot in Word, Excel and Outlook needs a Microsoft 365 plan (one optional, watch-only lesson)"],
         related=[A901, AZURE, HOW], paid="the Azure AI-901 exam prep and AI for DevOps on Azure",
         sections=[("Copilot every day", [
             ("00", "welcome", "Welcome: Copilot in your day", "What you will be able to do with the free Copilot app.", "Welcome"),
             ("01", "one-app", "The one Copilot app: web, phone and Windows", "Where to find it, signing in, and the same chat on every device.", "The app"),
             ("02", "first-chat", "Your first chat and web answers with sources", "Ask, follow up, open the sources and start a new chat.", "First chat"),
             ("03", "voice-vision", "Talk to it and show it: voice, camera and screen", "Ask out loud, point the camera at a label, and share a screen safely.", "Voice and vision")]),
             ("Getting things done", [
             ("04", "images", "Create images and edit them", "Describe an image, refine it, and what you may use it for.", "Images"),
             ("05", "files", "Summarise a file and draft from it", "Upload a document, get a summary, and turn it into an email.", "Files"),
             ("06", "edge", "Copilot in the Edge browser: summarise any page", "Summarise a long article and ask questions about the page you're on.", "Edge"),
             ("07", "office-apps", "Copilot in Word, Excel and Outlook (needs Microsoft 365)", "Watch-only: drafting in Word, a formula in Excel, a reply in Outlook, and which plan includes it.", "Office apps")]),
             ("Safe use", [
             ("08", "privacy", "Privacy, age rules and your history", "Privacy settings, deleting history, and the rules for younger users.", "Privacy"),
             ("99", "continue-learning", "Continue learning: from using Copilot to the AI behind it", "A recap, then the next step: the Azure AI-901 exam prep and AI for DevOps on Azure.", "Continue learning")])]),
    dict(slug="free-canva-ai", top="96-free-canva-ai", prefix="fca", cover="blueprint-canva-ai", wave=2,
         title="Canva AI for Beginners: Posters, Posts and Slides",
         subtitle="Design posters, social posts and presentations by describing what you want, then edit them like a pro, using only free Canva tools. Free, about 50 minutes.",
         who="Small business owners, teachers, students and creators who need good-looking designs fast. A free Canva account is enough (13+).",
         objectives=["Describe a design and get an editable poster",
                     "Write and fix the words with AI",
                     "Create and edit an image",
                     "Build a presentation from one prompt and resize a post for every platform",
                     "Spot Pro-only tools, stay within the free AI uses, and know who owns AI images"],
         req=["A free Canva account (age 13 or over; under 18 with a parent's consent)", "A computer or phone with a web browser", "No design or AI experience needed"],
         related=[HOW, A901, AIF], paid="How AI Works, then the Azure AI-901 exam prep",
         sections=[("Design by describing", [
             ("00", "welcome", "Welcome: design without being a designer", "What you will be able to make with Canva AI on the free plan.", "Welcome"),
             ("01", "what-it-does", "What Canva AI does, the Pro crown and your free AI uses", "A tour of the AI tools, how to spot the Pro crown, and the free allowance.", "What it does"),
             ("02", "describe-a-poster", "Describe a poster and get an editable design", "Write the request, pick a result, and change text, colours and pictures.", "Poster"),
             ("03", "write-with-ai", "Write the words with AI and fix the tone", "Draft headlines and captions, then make them shorter, friendlier or more formal.", "Words")]),
             ("Make more", [
             ("04", "images", "Create an image and edit it", "Generate an image, remove what you don't want, and place it in a design.", "Images"),
             ("05", "presentation", "A presentation from one prompt", "Describe a talk and get slides, then fix the order and the wording.", "Slides"),
             ("06", "social-sizes", "One post, every social size (the free way)", "Make a post for Instagram, Facebook and WhatsApp without the Pro resize.", "Social sizes"),
             ("07", "translate-rights", "Translate a design, and who owns AI images", "Translate a poster and what the terms say about using AI images.", "Translate"),
             ("08", "share-print", "Share, download and print", "Share a link, download the right file type, and print it well.", "Share"),
             ("99", "continue-learning", "Continue learning: the AI behind the designs", "A recap, then the next step: How AI Works (free), and the Azure AI-901 exam prep.", "Continue learning")])]),
    dict(slug="free-claude", top="97-free-claude", prefix="fcl", cover="blueprint-claude-everyday", wave=2,
         title="Claude for Everyday Work: Writing, Documents and Analysis",
         subtitle="Use Claude's free plan to write better emails, understand long documents, analyse a spreadsheet and make documents you can share, safely. For adults (18+). Free, about 50 minutes.",
         who="Adults who write, read long documents or work with numbers: office staff, students over 18, small business owners.",
         objectives=["Sign up, understand the free plan's limits and set the privacy option",
                     "Write and rewrite emails and letters in the right tone",
                     "Summarise and question a long PDF",
                     "Analyse a small spreadsheet and make a chart and a shareable document",
                     "Use projects, memory and web search, and check what it tells you"],
         req=["A free Claude account (age 18 or over)", "A computer or phone with a web browser", "No AI experience needed"],
         related=[HOW, AWS, AZURE], paid="How AI Works, then AI for DevOps on AWS or Azure",
         sections=[("Getting started", [
             ("00", "welcome", "Welcome: an assistant for reading and writing", "What you will be able to do with Claude's free plan.", "Welcome"),
             ("01", "sign-up-privacy", "Sign up, the free plan and the privacy setting", "Create the account, see the limits, and choose whether your chats help train models.", "Sign up"),
             ("02", "emails-letters", "Write better emails and letters, and change the tone", "Draft, shorten, make it polite or firm, and check the facts you gave it.", "Writing")]),
             ("Documents and numbers", [
             ("03", "long-documents", "Long documents: upload a PDF, summarise it, ask questions", "Summarise a long report, find the parts that matter, and ask for the page.", "Documents"),
             ("04", "spreadsheet", "Analyse a small spreadsheet and make a chart", "Upload a small table, ask questions, and get a chart you can read.", "Spreadsheet"),
             ("05", "make-documents", "Make a document or a simple page you can share", "Turn your notes into a clean document or a one-page guide, and share it.", "Make documents")]),
             ("Work smarter, safely", [
             ("06", "projects-memory", "Projects and memory: keep your work together", "Group chats and files in a project, and what memory remembers about you.", "Projects"),
             ("07", "search-check", "Web search, and checking what it tells you", "Turn on web search, open the sources, and catch a confident mistake.", "Search"),
             ("08", "voice-phone", "Voice and the phone app", "Talk to Claude and continue a chat on your phone.", "Voice"),
             ("99", "continue-learning", "Continue learning: how AI assistants work, and where to go next", "A recap, then the next step: How AI Works (free), then AI for DevOps on AWS or Azure.", "Continue learning")])]),
    dict(slug="free-meta-muse", top="98-free-meta-muse", prefix="fmu", cover="blueprint-meta-muse", wave=2,
         title="Meta Muse Explained: The Personal Agent and the Models",
         subtitle="What Meta's Muse is: the personal agent that acts for you and the model family behind it. Try it, stay in control, and choose the right assistant. Free, about 55 minutes.",
         who="Anyone curious about Meta's new AI: everyday Facebook, Instagram and WhatsApp users and professionals choosing an assistant.",
         objectives=["Explain the difference between the Muse agent and the Muse models",
                     "Have a useful conversation with Muse",
                     "Explain how a personal agent plans, acts and asks for approval",
                     "Set permissions and approvals so an agent never acts without you",
                     "Explain what open models are and choose between Muse, ChatGPT, Gemini and Claude"],
         req=["A free Muse account (phone number or e-mail, or your Meta account), 18 or over: Muse needs an adult (18+) account", "The Muse app (iPhone, Android, Mac), muse.ai in a web browser, or WhatsApp", "Muse is available in a growing list of countries (including the US, Canada, the UK, the EU, Australia and Singapore); where it isn't yet, follow the agent lessons by watching"],
         related=[("aie-2-safety", "Free: use AI safely: privacy, scams and checking answers"), ("aie-3-everyday-requests", "Free: everyday requests that work"), HOW], paid="Use AI Safely, Talk to AI and How AI Works (all free)",
         sections=[("What Muse is", [
             ("00", "welcome", "Welcome: what you'll be able to do", "A short tour of the course: the agent, the models, staying in control.", "Welcome"),
             ("01", "two-things", "One name, two things: the Muse agent and the Muse models", "Animated: the models are the brain, the agent is the helper that uses it to act.", "Two things"),
             ("02", "the-models", "Meet the models: Wonder, Spark, Ember and Glimmer", "Big and small, fast and deep, closed and open, with one everyday task through each.", "The models"),
             ("03", "first-conversation", "Your first conversation with Muse", "Every click in the Muse app and on muse.ai: ask, follow up, fix a weak answer, check a fact.", "First chat")]),
             ("The personal agent", [
             ("04", "how-agents-work", "How a personal agent works", "Animated loop: understand, plan, open the browser, act, check, ask you first.", "How agents work"),
             ("05", "agent-demo", "Watch the Muse agent do a real task", "A safe everyday task that stops for your approval before sending. Watch-only where Muse isn't available yet.", "Agent demo"),
             ("06", "stay-in-control", "Staying in control: permissions, approvals and your data", "What never to hand over, where your data goes, and how to stop and remove access.", "Control")]),
             ("Choosing well", [
             ("07", "open-models", "Open models: what Muse Glimmer and Muse Spark Open mean for you", "What open weights means and why companies run models themselves; nothing to install.", "Open models"),
             ("08", "choose-assistant", "Muse, ChatGPT, Gemini or Claude: choosing the right assistant", "The same three tasks side by side, with the check date on screen.", "Choosing"),
             ("99", "continue-learning", "Continue learning: from agents you use to agents you build", "A recap, then the next step: Use AI Safely, Talk to AI and How AI Works (all free); AI Agents & MCP Explained for the curious.", "Continue learning")])]),
    dict(slug="free-local-ai", top="99-free-local-ai", prefix="flo", cover="blueprint-local-ai", wave=3, level="beginner",
         title="Run AI on Your Own Computer: Free, Private and Offline",
         subtitle="Run free AI models on your own laptop with LM Studio and Ollama: private, offline, no account. Pick a model your computer can handle and chat with your documents. Free, about 60 minutes.",
         who="People who want private AI that works offline: professionals with confidential documents, IT staff and future developers. Technical beginner.",
         objectives=["Explain why and when to run AI locally: privacy, offline use and cost",
                     "Choose a model size your computer can run",
                     "Install LM Studio and Ollama and chat offline",
                     "Try different open models and chat with your own documents privately",
                     "Download models safely and understand their licences"],
         req=["A Windows, Mac or Linux computer with at least 8 GB of memory", "Several GB of free disk space and a connection for the downloads", "Comfortable installing an app; no coding needed"],
         related=[HOW, AWS, AZURE], paid="AI for DevOps on AWS or Azure",
         sections=[("Why local AI", [
             ("00", "welcome", "Welcome: AI that never leaves your computer", "What you will be able to do, and what your computer needs.", "Welcome"),
             ("01", "why-local", "Why run AI locally: privacy, offline, cost", "Animated: where your words go with an online assistant, and where they stay with a local one.", "Why local"),
             ("02", "model-sizes", "Model sizes in plain words: picking a model your laptop can run", "Parameters, quantised files and memory, with a simple table for choosing.", "Model sizes")]),
             ("Hands-on", [
             ("03", "lm-studio", "Install LM Studio and chat offline", "Every click: install, download a small model, turn off Wi-Fi and chat.", "LM Studio"),
             ("04", "ollama", "The Ollama desktop app", "Install Ollama, pick a model in the app, and compare it with LM Studio.", "Ollama"),
             ("05", "other-models", "Try other models: Gemma, Qwen, Llama and Muse Glimmer", "Small models side by side; Muse Glimmer only on bigger machines.", "Other models"),
             ("06", "your-documents", "Chat with your own documents, privately", "Add a PDF and ask questions without anything leaving the computer.", "Your documents")]),
             ("Going further, safely", [
             ("07", "local-api", "A first look at the local API (optional)", "One command shows how apps talk to a local model.", "Local API"),
             ("08", "safe-downloads", "Safe downloads: where models come from and their licences", "Trusted sources, file sizes, licences that limit use, and deleting models.", "Safe downloads"),
             ("99", "continue-learning", "Continue learning: from running models to building with them", "A recap, then the next step: AI for DevOps on AWS or Azure.", "Continue learning")])]),
]


def build(c):
    sections = []
    for title, lessons in c["sections"]:
        out = []
        for num, key, ltitle, summary, short in lessons:
            folder = f"{c['top']}/{num}-{c['prefix']}-{key}"
            l = {"folder": folder, "title": ltitle, "summary": summary, "short": short, "planned": folder not in READY}
            if not l["planned"]:
                l.pop("planned")
            if num == "00":
                l.update(role="intro", preview=True)
            if num == "01":
                l["preview"] = True
            out.append(l)
        sections.append({"title": title, "lessons": out})
    n = sum(len(s["lessons"]) for s in sections)
    desc = (f"{c['subtitle']}\n\n## Why this course\n- **Short and free:** {n} short videos, every click shown and every word explained.\n"
            "- **No paid subscription needed:** every step uses the free plan; anything paid is labelled and optional.\n"
            "- **Quizzes with the answers explained**, so you know what stuck.\n"
            f"- **A clear next step:** the last lesson points to {c['paid']}, with in-depth explanations, hands-on demonstrations, practical labs and real-world projects.\n\n"
            f"## Who it's for\n{c['who']}")
    return {
        "environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api", "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning",
        "sourceDir": SOURCE,
        "course": {"title": c["title"], "subtitle": c["subtitle"], "description": desc, "level": c.get("level", "beginner"), "language": "en", "categorySlug": "ai-foundations",
                   "cover": c["cover"], "quizzes": "from-captions", "objectives": c["objectives"], "requirements": c["req"], "priceCents": 0, "comingSoon": True},
        "sections": sections,
        "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": 0}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": 0}},
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": False},
        "related": [{"course": k, "reason": r, "label": "next"} for k, r in c["related"]],
    }


if __name__ == "__main__":
    for c in COURSES:
        d = os.path.join(ROOT, c["slug"])
        os.makedirs(d, exist_ok=True)
        plan = build(c)
        with open(os.path.join(d, "plan.json"), "w") as f:
            json.dump(plan, f, indent=2, ensure_ascii=False)
            f.write("\n")
        print(c["slug"], "wave", c["wave"], sum(len(s["lessons"]) for s in plan["sections"]), "lessons")
