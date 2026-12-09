#!/usr/bin/env python3
"""Eight new paid AI courses (owner 2026-12-08: "Plan for the 8", then "This is ready" on
https://claude.ai/artifact/9kAk1i9SmTjcZ4qszz478M).

Facts checked on official pages 2026-12-08 (scratchpad new8-factcheck.md, summarised on the plan page): Sora discontinued,
Firebase Studio shutting down, Vertex AI renamed Gemini Enterprise Agent Platform, OWASP LLM Top 10 2026 + Agentic Top 10,
EU AI Act Digital Omnibus dates (verify on EUR-Lex before recording), Copilot Studio needs a work account. Re-check every
tool on recording day. No product logos. Courses start as Coming soon (rule 39) with every lesson planned; covers
`blueprint-<key>` come from branch feat/new8-ai-covers (released before the courses are created). Every course opens with
an animated welcome (rule 52) and ends with "Continue learning" naming a PUBLISHED course.

Run: python3 courses/new-ai/build_plans.py   (writes courses/<slug>/plan.json; never uploads)
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
READY: set[str] = set()  # QA PASS folders: planned flag off

AWS = ("ai-for-devops-aws", "Next step: build real AI systems on AWS")
AZURE = ("ai-for-devops-azure", "Next step: build real AI systems on Azure")
INTRO = ("intro-ai-for-devops", "Next step: AI for DevOps, from the start")
AIF = ("prep-aif-c01", "Another certification: AWS Certified AI Practitioner")
HOW = ("free-how-ai-works", "Free: how the AI behind these tools works")
AGENTS = ("free-agents-mcp", "Free: how AI agents think, act and use tools")
RAG = ("free-rag-explained", "Free: how AI answers from your own documents")
PROD = ("free-ai-in-production", "Free: what it takes to run AI in production")

L = lambda *a: a  # (num, key, title, summary, short)

COURSES = [
    dict(slug="ai-security-llm", top="101-ai-security", prefix="sec", cover="blueprint-ai-security-llm", category="security", level="intermediate", price=4999,
         title="AI Security: Protect LLM Apps and AI Agents",
         subtitle="Defend real LLM apps and agents against prompt injection, data leaks and excessive agency: OWASP Top 10 for LLMs (2026), guardrails and red-team tests in CI.",
         who="Developers, DevSecOps and security engineers who build or protect applications that use large language models or AI agents. Technical beginner to advanced: you should be comfortable with a terminal, Docker and reading Python.",
         objectives=["Threat model an LLM app and an AI agent with the OWASP Top 10 for LLMs (2026), the OWASP Agentic Top 10 and MITRE ATLAS",
                     "Stop direct and indirect prompt injection with layered defences you can test",
                     "Prevent data leakage: hidden context exposure, secrets in prompts and RAG access by user",
                     "Limit what agents can do with scoped identities, tool permissions and human approval",
                     "Add guardrails with NeMo Guardrails and input/output classifiers, and know their limits",
                     "Red-team your own app with garak, promptfoo and PyRIT, and run the tests in CI"],
         req=["Comfortable with a terminal, Docker and reading Python", "A computer that runs Docker (16 GB memory recommended)", "Free tools only: every scanner and framework used is open source"],
         related=[AWS, AZURE, PROD], paid="AI for DevOps on AWS or Azure",
         sections=[
            ("Welcome and your lab", [
                L("00", "welcome", "Welcome: the attacks you will stop and the app you will secure", "Animated: a support assistant and its agent under attack, and the defences you will build around them.", "Welcome"),
                L("01", "lab-setup", "Set up the course lab: the support assistant and its agent", "Every command: clone, start with Docker Compose, open the app, run the first security test.", "Lab setup"),
                L("02", "rules-of-engagement", "Rules of engagement: test only what you own", "Defensive only, isolated lab, synthetic data, and why that matters legally and ethically.", "Rules")]),
            ("How LLM apps get attacked", [
                L("03", "attack-surface", "The attack surface of an LLM app, animated", "Where untrusted text enters: users, documents, web pages, tools and memory.", "Attack surface"),
                L("04", "owasp-llm-2026", "OWASP Top 10 for LLM Applications (2026)", "Each risk with a real example, and what changed from the 2025 list.", "OWASP LLM Top 10"),
                L("05", "owasp-agentic", "OWASP Agentic Top 10: risks unique to agents", "Goal hijacking, tool misuse, memory poisoning and identity abuse, explained with the lab agent.", "Agentic Top 10"),
                L("06", "mitre-atlas", "MITRE ATLAS: how real attackers work", "Tactics and techniques against AI systems, and how to use ATLAS in a threat model.", "MITRE ATLAS"),
                L("07", "threat-model", "Threat model the course app", "A data-flow diagram, trust boundaries and a ranked list of threats you will fix.", "Threat model")]),
            ("Prompt injection", [
                L("08", "direct-injection", "Direct prompt injection: watch it happen", "Attack your own assistant, see why instructions and data mix, and measure success.", "Direct injection"),
                L("09", "indirect-injection", "Indirect injection through documents and web pages", "A poisoned PDF and web page take over the assistant; trace the path.", "Indirect injection"),
                L("10", "injection-defences", "Defences that hold: separation, least privilege, output checks", "Layer the defences and re-run the attacks; what each layer stops.", "Defences"),
                L("11", "injection-tests", "Turn the attacks into repeatable tests", "Save every attack as a test so a fix can't silently break.", "Injection tests")]),
            ("Data leakage", [
                L("12", "hidden-context", "Hidden context exposure: system prompts and secrets", "Why the system prompt is not a secret store, and moving secrets out.", "Hidden context"),
                L("13", "rag-access", "RAG access control: each user sees only their documents", "Filter retrieval by user and prove another user's data never appears.", "RAG access"),
                L("14", "output-filtering", "Output filtering: personal data and sensitive answers", "Detect and mask personal data in answers and logs.", "Output filtering"),
                L("15", "poisoned-knowledge", "Poisoned knowledge bases and supply chain", "Tampered documents, models and packages: verify what goes in.", "Poisoned data")]),
            ("Securing AI agents", [
                L("16", "excessive-agency", "Excessive agency: when an agent can do too much", "The lab agent deletes, emails and pays when it shouldn't; find why.", "Excessive agency"),
                L("17", "scoped-identities", "Scoped identities and tool permissions", "Give each tool the smallest permission and a separate identity.", "Scoped identities"),
                L("18", "human-approval", "Human approval for risky actions", "Add an approval step for money, deletion and outside messages.", "Human approval"),
                L("19", "mcp-security", "Securing tool servers and MCP connections", "Trusted servers only, pinned versions, and what a malicious tool can do.", "Tool servers"),
                L("20", "agent-limits", "Rate, cost and loop limits for agents", "Stop runaway loops and surprise bills with hard limits.", "Agent limits")]),
            ("Guardrails", [
                L("21", "guardrails-explained", "What guardrails can and can't stop", "Input checks, output checks and policies, and the attacks that get around them.", "Guardrails explained"),
                L("22", "nemo-guardrails", "NeMo Guardrails in the course app", "Install, write rails for topics and jailbreaks, and test them.", "NeMo Guardrails"),
                L("23", "classifiers", "Prompt and content classifiers", "Add a prompt-attack classifier and a content classifier; licences and EU limits explained.", "Classifiers"),
                L("24", "guardrail-tests", "Test your guardrails like any other code", "False positives, false negatives and a test suite that keeps both low.", "Guardrail tests")]),
            ("Red teaming your own app", [
                L("25", "red-team-plan", "Plan a red-team exercise", "Scope, goals, success criteria and how to report findings.", "Red-team plan"),
                L("26", "garak", "garak: scan your model and app", "Run garak probes against the lab and read the report.", "garak"),
                L("27", "promptfoo", "promptfoo: red-team and regression tests", "Generate attacks, write assertions and compare before and after a fix.", "promptfoo"),
                L("28", "pyrit", "PyRIT: multi-turn attack scenarios", "Automate a multi-step attack conversation and score the results.", "PyRIT"),
                L("29", "ci-gate", "Red-team tests in the CI pipeline", "A GitHub Actions gate that fails the build when an attack succeeds.", "CI gate")]),
            ("Operate it securely", [
                L("30", "logging", "Security logging for LLM apps", "What to log, what never to log, and tracing an attack end to end.", "Logging"),
                L("31", "monitoring", "Monitoring and alerts for attacks and abuse", "Dashboards and alerts for injection attempts, leaks and cost spikes.", "Monitoring"),
                L("32", "incident-response", "Incident response for an AI app", "A playbook: contain, investigate, fix, and tell the people affected.", "Incident response"),
                L("33", "nist-ai-rmf", "Mapping your controls to NIST AI RMF", "Show auditors and managers what you have in place.", "NIST AI RMF")]),
            ("Capstone", [
                L("34", "scorecard", "Capstone: the AI security scorecard", "Re-run every attack, fill the scorecard and fix what's left.", "Scorecard"),
                L("35", "security-review", "Present a security review", "Write the one-page review a team lead or auditor expects.", "Security review"),
                L("99", "continue-learning", "Continue learning: from securing AI to building it", "A recap, then the next step: AI for DevOps on AWS or Azure.", "Continue learning")])]),

    dict(slug="python-for-ai", top="102-python-for-ai", prefix="pya", cover="blueprint-python-for-ai", category="ai-foundations", level="beginner", price=2999,
         title="Python for AI from Zero: Your First AI Scripts, APIs and Data",
         subtitle="Learn Python from your very first line in a free browser notebook, then use it to read files, analyse data and call an AI model. No experience needed.",
         who="Career changers and complete beginners heading into AI or DevOps. You have never written code; a computer with a browser and a free Google account are enough. You must be 18 or older (required by Google's Gemini API terms).",
         objectives=["Write and run Python in Google Colab, with nothing to install",
                     "Use variables, lists, dictionaries, loops and functions with confidence",
                     "Read CSV and text files and analyse them with pandas",
                     "Call an AI model from Python with a free Gemini API key kept secret",
                     "Build three small real projects: a document summariser, a feedback sorter and a chat assistant",
                     "Set up Python and VS Code on your own computer"],
         req=["No coding experience needed", "A computer with a web browser", "A free Google account; you must be 18 or older (required by Google's Gemini API terms)"],
         related=[INTRO, HOW, AWS], paid="Introduction to AI for DevOps, then AI for DevOps on AWS or Azure",
         sections=[
            ("Your first lines of Python", [
                L("00", "welcome", "Welcome: from zero to your first AI script", "Animated: the script you will write, reading your files and asking an AI model about them.", "Welcome"),
                L("01", "what-python-is", "What Python is and why AI uses it", "Programs, instructions and why Python became the language of AI, with no jargon.", "What Python is"),
                L("02", "colab-first-cell", "Google Colab: your first cell", "Every click: open Colab, create a notebook, run print, save to Drive.", "First cell"),
                L("03", "ai-tutor", "Use AI as your tutor, the right way", "Ask Gemini in Colab to explain an error, without letting it do your learning.", "AI tutor")]),
            ("Python basics", [
                L("04", "values-variables", "Values and variables", "Text, numbers and true/false, stored and reused.", "Variables"),
                L("05", "text", "Working with text", "Joining, splitting, searching and formatting text.", "Text"),
                L("06", "lists", "Lists: many values in order", "Add, remove, sort and pick items from a list.", "Lists"),
                L("07", "dictionaries", "Dictionaries: values with names", "Keys and values, the shape AI APIs answer in.", "Dictionaries"),
                L("08", "decisions", "Decisions with if", "Make the program choose, with real examples.", "If"),
                L("09", "loops", "Loops: repeat without repeating yourself", "for and while loops over lists and files.", "Loops"),
                L("10", "functions", "Functions: name a job and reuse it", "Write, call and test your own functions.", "Functions"),
                L("11", "errors", "Reading errors without fear", "The five errors beginners meet most and how to fix each.", "Errors")]),
            ("Files and data", [
                L("12", "files", "Read and write files", "Text and CSV files from Drive, read line by line.", "Files"),
                L("13", "pandas", "pandas: tables in Python", "Load a CSV, look at it, pick columns and rows.", "pandas"),
                L("14", "clean-data", "Clean messy data", "Missing values, wrong types and duplicates.", "Clean data"),
                L("15", "summaries", "Summaries and groups", "Totals, averages and counts by group.", "Summaries"),
                L("16", "first-chart", "Your first chart", "Bar and line charts that answer a question.", "First chart")]),
            ("Calling an AI model", [
                L("17", "how-apis-work", "How AI APIs work, animated", "Your program sends a message, the model answers: requests, keys and limits.", "APIs"),
                L("18", "api-key", "Get a free Gemini API key and keep it secret", "Every click in Google AI Studio, then Colab secrets so the key never appears in code.", "API key"),
                L("19", "first-ai-call", "Your first AI call from Python", "Send a prompt, read the answer, handle an error.", "First AI call"),
                L("20", "prompts-in-code", "Prompts in code: templates and variables", "Reuse one prompt for many inputs.", "Prompts in code"),
                L("21", "json-answers", "Get structured answers (JSON)", "Ask for JSON and turn it into a dictionary you can use.", "JSON answers"),
                L("22", "costs-privacy", "Limits, costs and privacy", "Free-tier limits, why free prompts may be used to improve products, and what never to send.", "Costs and privacy")]),
            ("Small real projects", [
                L("23", "summariser", "Project 1: summarise a folder of documents", "Read every file, summarise each, save a report.", "Summariser"),
                L("24", "feedback-sorter", "Project 2: sort customer feedback", "Classify comments by topic and mood into a table and a chart.", "Feedback sorter"),
                L("25", "chat-assistant", "Project 3: a chat assistant that remembers", "A loop that keeps the conversation and answers questions.", "Chat assistant"),
                L("26", "check-ai-output", "Check what the AI gives back", "Test the answers against known examples before trusting them.", "Check output")]),
            ("Your next steps", [
                L("27", "local-setup", "Python and VS Code on your own computer", "Install Python and VS Code on Windows or Mac and run your notebook there.", "Local setup"),
                L("28", "share-code", "Save and share your code", "Download, organise and share your projects.", "Share code"),
                L("99", "continue-learning", "Continue learning: where Python takes you", "A recap, then the next step: Introduction to AI for DevOps.", "Continue learning")])]),

    dict(slug="build-apps-ai-beginners", top="103-build-apps-ai", prefix="bap", cover="blueprint-build-apps-ai-beginners", category="ai-foundations", level="beginner", price=3999,
         title="Build Apps with AI for Beginners: Vibe Coding from Idea to Launch",
         subtitle="Describe an app in plain English and let AI build it: plan, build, fix and publish a real booking app with free tools, no coding experience needed.",
         who="Entrepreneurs, students and non-developers with an app idea. You have never written code. A computer, a browser and a free Google account are enough.",
         objectives=["Explain what an AI app builder makes for you: screens, data and sign-in",
                     "Turn an idea into a one-page description the AI can follow",
                     "Build a working app in Google AI Studio from a description",
                     "Change it and fix bugs by describing them, and go back to a working version",
                     "Keep your users' data and your keys safe",
                     "Publish the app, collect feedback and know when to bring in a developer"],
         req=["No coding experience needed", "A computer with a web browser", "A free Google account"],
         related=[INTRO, HOW, AGENTS], paid="Introduction to AI for DevOps",
         sections=[
            ("How AI builds apps", [
                L("00", "welcome", "Welcome: the app you will build and publish", "Animated: from one sentence to a published salon booking app.", "Welcome"),
                L("01", "what-builders-do", "What an AI app builder actually does", "Screens, data, sign-in and hosting, animated, in plain words.", "What builders do"),
                L("02", "tools-compared", "The free builders compared", "Google AI Studio Build, Lovable, Bolt and v0: free limits and what each is good at.", "Tools compared"),
                L("03", "costs-limits", "Free limits and real costs", "Daily credits, publishing limits, and when a paid plan makes sense.", "Costs")]),
            ("Plan your app", [
                L("04", "idea", "From idea to a clear problem", "Who it's for, what they need to do, and what to leave out.", "Idea"),
                L("05", "screens", "Sketch the screens", "The screens of the booking app on paper and with AI.", "Screens"),
                L("06", "spec-prompt", "Write the one-page description", "A description the AI can build from, with an example to copy.", "Description")]),
            ("Build version 1", [
                L("07", "ai-studio-build", "Google AI Studio Build: your first app", "Every click: paste the description, watch it build, try it.", "First build"),
                L("08", "read-result", "Look inside what it built", "Find the screens, the data and the code without needing to understand every line.", "Look inside"),
                L("09", "make-it-yours", "Make it yours: words, colours and images", "Change the look with plain-English requests.", "Make it yours"),
                L("10", "data", "Store bookings: the app's data", "Add a place to keep bookings and check it works.", "Data")]),
            ("Change and fix it", [
                L("11", "change-requests", "Ask for changes that work the first time", "Small, specific requests and how to check each one.", "Change requests"),
                L("12", "fix-bugs", "Fix bugs by describing them", "Reproduce, describe and test a fix.", "Fix bugs"),
                L("13", "versions", "Go back to a working version", "Save points and undoing a change that broke something.", "Versions"),
                L("14", "test-like-a-user", "Test it like a real user", "A simple checklist on a phone and a computer.", "Test")]),
            ("Safe for your users", [
                L("15", "secrets", "Never paste secrets into a builder", "API keys and passwords: where they go instead.", "Secrets"),
                L("16", "sign-in", "Sign-in and who sees what", "Make sure each customer sees only their own bookings.", "Sign-in"),
                L("17", "privacy", "Privacy basics for a small app", "What data to collect, a privacy notice, and deleting data on request.", "Privacy")]),
            ("Launch", [
                L("18", "publish", "Publish your app", "Every click to publish and share the link.", "Publish"),
                L("19", "domain", "Your own web address (optional)", "What a domain costs and how it connects.", "Domain"),
                L("20", "feedback", "Get feedback and improve", "Ask five real users, then plan version 2.", "Feedback"),
                L("21", "other-builders", "Build the same app in Lovable or Bolt", "The same description in another builder, and what changes.", "Other builders"),
                L("22", "when-developer", "When to bring in a developer", "Signs you've outgrown the builder, and how to hand over.", "Developer"),
                L("99", "continue-learning", "Continue learning: from building apps to building with AI", "A recap, then the next step: Introduction to AI for DevOps.", "Continue learning")])]),

    dict(slug="data-analysis-ai", top="104-data-analysis-ai", prefix="daa", cover="blueprint-data-analysis-ai", category="ai-foundations", level="beginner", price=2999,
         title="Data Analysis with AI: Excel, Google Sheets and Python, No Experience Needed",
         subtitle="Clean data, ask questions in plain English and build clear charts and reports with free AI tools in Google Sheets, Excel and Colab. No experience needed.",
         who="Office workers, analysts and students who work with spreadsheets and want answers faster. No experience needed; every exercise uses free tools.",
         objectives=["Organise and clean data in Google Sheets and Excel",
                     "Use AI to explain formulas, build pivot tables and choose charts",
                     "Ask questions about a data file in plain English and check every answer",
                     "Run a Python analysis in Colab without writing code yourself",
                     "Protect personal data when using AI tools",
                     "Produce a monthly sales report with charts and a summary"],
         req=["No experience needed", "A computer with a web browser", "A free Google account and a free Microsoft account"],
         related=[INTRO, HOW, RAG], paid="Introduction to AI for DevOps",
         sections=[
            ("Data basics", [
                L("00", "welcome", "Welcome: from a messy file to a clear report", "Animated: the sales report you will build, step by step.", "Welcome"),
                L("01", "what-data-is", "Rows, columns and tables in plain words", "How data is organised, and why tidy data makes AI answers better.", "Data basics"),
                L("02", "csv-files", "CSV files and moving data between tools", "Open, save and import CSV in Sheets and Excel.", "CSV files"),
                L("03", "clean-data", "Clean data: spaces, duplicates and dates", "Fix the problems every real file has.", "Clean data")]),
            ("Spreadsheets with AI help", [
                L("04", "formulas-explained", "Formulas explained by AI", "SUM, AVERAGE, IF and lookups, with an assistant explaining each one.", "Formulas"),
                L("05", "write-formulas", "Ask AI to write a formula, then check it", "Describe what you need, test the formula on known rows.", "Write formulas"),
                L("06", "pivot-tables", "Pivot tables made simple", "Totals by month and product in a few clicks.", "Pivot tables"),
                L("07", "charts", "Choose the right chart", "Bars, lines and when a table is better.", "Charts"),
                L("08", "excel-copilot", "Copilot in Excel: what the paid plan adds (optional)", "Shown once, labelled paid; every exercise works without it.", "Copilot in Excel")]),
            ("Ask AI about your data", [
                L("09", "upload-ask", "Upload a file and ask in plain English", "A free assistant answers questions about your CSV.", "Ask your data"),
                L("10", "check-answers", "Check every answer", "Spot wrong totals and invented numbers with simple checks.", "Check answers"),
                L("11", "compare-assistants", "ChatGPT, Claude and Gemini on the same file", "The same questions, three free assistants, and their limits.", "Compare")]),
            ("Python without coding", [
                L("12", "colab-agent", "Colab's Data Science Agent", "Describe the analysis, watch it write and run the code.", "Data Science Agent"),
                L("13", "read-the-code", "Read what the agent wrote", "Follow each step so you can trust and adjust it.", "Read the code"),
                L("14", "bigger-files", "Bigger files than a spreadsheet can handle", "When Python beats Excel, with a 100,000-row example.", "Bigger files")]),
            ("Trust and privacy", [
                L("15", "personal-data", "Personal data: what never to upload", "Names, emails and IDs: remove or mask them first.", "Personal data"),
                L("16", "bias-mistakes", "Misleading charts and wrong conclusions", "Averages that hide the story, and how to say what the data does not show.", "Mistakes")]),
            ("Project", [
                L("17", "project-data", "Project: prepare the shop's sales data", "Clean and combine three months of sales.", "Prepare data"),
                L("18", "project-analysis", "Project: find what sells and when", "Pivot tables, AI questions and a check of every number.", "Analyse"),
                L("19", "project-report", "Project: the monthly report", "Charts and a one-page summary a manager can read in two minutes.", "Report"),
                L("99", "continue-learning", "Continue learning: what to learn next", "A recap, then the next step: Introduction to AI for DevOps.", "Continue learning")])]),

    dict(slug="ai-video-content", top="105-ai-video-content", prefix="avc", cover="blueprint-ai-video-content", category="ai-foundations", level="beginner", price=3999,
         title="AI Video and Content Creation: Make Videos, Images and Voiceovers with AI",
         subtitle="Plan, script and produce social posts, voiceovers and short videos with free AI tools: Google Vids, Canva, CapCut, ElevenLabs and Descript. No experience needed.",
         who="Creators, marketers, small businesses and job seekers who want professional content without a studio. No experience needed; every tool has a free plan.",
         objectives=["Plan content and write scripts and storyboards with an AI assistant",
                     "Create social posts, thumbnails and a brand kit with Canva's AI tools",
                     "Record natural voiceovers with ElevenLabs and clean your own voice in Descript",
                     "Make a short explainer in Google Vids and edit it in CapCut",
                     "Publish a 60-second product video to YouTube and TikTok and read the results",
                     "Use AI content responsibly: consent, copyright and labelling"],
         req=["No experience needed", "A computer (a phone works for most lessons)", "Free accounts on the tools used; age 18+ for some AI features"],
         related=[HOW, INTRO, AGENTS], paid="How AI Works, then Introduction to AI for DevOps",
         sections=[
            ("Plan with AI", [
                L("00", "welcome", "Welcome: the video you will make, and every tool on the way", "Animated: from an idea to a published 60-second product video.", "Welcome"),
                L("01", "tools-map", "The free tools and what each does", "Vids, Canva, CapCut, ElevenLabs and Descript: free limits, watermarks and ages.", "Tools map"),
                L("02", "idea-audience", "Idea and audience with an AI assistant", "Who it's for, what they want, and the one message.", "Idea"),
                L("03", "script", "Write the script with AI", "Hook, message and call to action, edited in your own voice.", "Script"),
                L("04", "storyboard", "Storyboard the video", "Shot by shot, with images to match.", "Storyboard")]),
            ("Images", [
                L("05", "canva-ai", "Canva's AI tools: a tour", "Every click in the free plan, and what is paid.", "Canva AI"),
                L("06", "social-posts", "Social posts that look professional", "Posts for Instagram, Facebook and LinkedIn from one design.", "Social posts"),
                L("07", "thumbnails", "Thumbnails people click", "Readable text, faces and contrast.", "Thumbnails"),
                L("08", "brand-kit", "A simple brand kit", "Colours, fonts and a logo used the same way everywhere.", "Brand kit")]),
            ("Voice", [
                L("09", "elevenlabs", "Natural voiceovers with ElevenLabs", "Choose a voice, pace the script, export; free plan terms explained.", "ElevenLabs"),
                L("10", "your-voice", "Record your own voice and clean it in Descript", "A phone recording made clear, with filler words removed.", "Your voice"),
                L("11", "captions", "Captions in minutes", "Automatic captions, corrected and styled.", "Captions")]),
            ("Video", [
                L("12", "google-vids", "A short explainer in Google Vids", "From prompt to draft video; personal account limits explained.", "Google Vids"),
                L("13", "capcut-basics", "CapCut basics: clips, cuts and music", "Every click to assemble the video.", "CapCut basics"),
                L("14", "capcut-ai", "CapCut's AI tools: auto-captions, cut-outs and effects", "Useful AI features, and which are paid.", "CapCut AI"),
                L("15", "formats", "Vertical, square and wide: one video, three formats", "Re-frame for TikTok, Instagram and YouTube.", "Formats"),
                L("16", "b-roll", "Stock and AI-made footage, used well", "Where to find footage you may use, and when AI clips help.", "B-roll")]),
            ("Project and publishing", [
                L("17", "project-produce", "Project: produce the 60-second product video", "Script, voice, footage and edit, together.", "Produce"),
                L("18", "publish", "Publish to YouTube and TikTok", "Titles, descriptions, captions and the AI-content label.", "Publish"),
                L("19", "results", "Read the results and improve", "Views, watch time and what to change next.", "Results")]),
            ("Use it responsibly", [
                L("20", "consent-deepfakes", "Consent, likeness and deepfakes", "Never someone's face or voice without permission.", "Consent"),
                L("21", "copyright-labels", "Copyright, licences and labelling AI content", "Who owns AI output, music rights and platform labels.", "Copyright"),
                L("99", "continue-learning", "Continue learning: how the AI behind these tools works", "A recap, then the next step: How AI Works (free) and Introduction to AI for DevOps.", "Continue learning")])]),

    dict(slug="ai-governance-managers", top="106-ai-governance", prefix="gov", cover="blueprint-ai-governance-managers", category="ai-foundations", level="beginner", price=2999,
         title="AI Governance for Managers: The EU AI Act, Risk and Responsible AI",
         subtitle="What every manager must know before the team ships AI: the EU AI Act, NIST AI RMF and ISO 42001 in plain words, plus an AI register, risk assessment and policies.",
         who="Managers, team leads and compliance staff responsible for AI use in their organisation. No technical knowledge needed.",
         objectives=["Explain why AI governance matters, with real failures and who is accountable",
                     "Apply the EU AI Act's risk levels, roles and updated timeline to your organisation",
                     "Use NIST AI RMF, ISO/IEC 42001 and the African Union AI strategy where they fit",
                     "Build an AI register and a repeatable risk assessment",
                     "Write acceptable-use and AI purchasing policies that people follow",
                     "Run governance: monitoring, incidents, training and board reporting"],
         req=["No technical knowledge needed", "Word or Google Docs and a spreadsheet for the templates"],
         related=[HOW, PROD, AIF], paid="How AI Works and AI in Production (free)",
         sections=[
            ("Why governance", [
                L("00", "welcome", "Welcome: before your team ships its next AI feature", "Animated: an AI feature's journey from idea to incident, and where governance stops it.", "Welcome"),
                L("01", "real-failures", "Real AI failures and what they cost", "Public cases: bias, leaks, wrong answers and who paid.", "Real failures"),
                L("02", "who-is-accountable", "Who is accountable", "Board, managers, builders and buyers: who owns which decision.", "Accountability"),
                L("03", "what-good-looks-like", "What good governance looks like", "Light enough to use, strong enough to matter.", "Good governance")]),
            ("The EU AI Act", [
                L("04", "scope", "Does it apply to you?", "Organisations outside the EU, providers and deployers explained.", "Scope"),
                L("05", "risk-levels", "The four risk levels, animated", "Banned, high risk, limited and minimal, with examples.", "Risk levels"),
                L("06", "banned-uses", "Banned uses", "What is prohibited and how to make sure you never do it.", "Banned uses"),
                L("07", "high-risk", "High-risk duties", "Risk management, data, documentation, human oversight and accuracy.", "High risk"),
                L("08", "transparency", "Transparency: chatbots and AI-generated content", "Telling people they talk to AI, and labelling generated content.", "Transparency"),
                L("09", "general-purpose", "General-purpose AI models", "What model providers must do, and what that means for buyers.", "General-purpose AI"),
                L("10", "timeline", "The timeline after the 2026 changes", "Which rules apply when, as amended by the Digital Omnibus.", "Timeline")]),
            ("Other frameworks", [
                L("11", "nist-ai-rmf", "NIST AI Risk Management Framework", "Govern, map, measure, manage, in plain words.", "NIST AI RMF"),
                L("12", "iso-42001", "ISO/IEC 42001: an AI management system", "What certification involves and who needs it.", "ISO 42001"),
                L("13", "africa-and-more", "The African Union strategy and national rules", "The continental AI strategy and how to track local laws.", "Africa and more")]),
            ("Your AI register and risk assessment", [
                L("14", "inventory", "Find every AI system you use", "Including the AI hidden inside tools you already pay for.", "Inventory"),
                L("15", "ai-register", "Build the AI register", "Owner, purpose, data, risk level and review date, in a template.", "AI register"),
                L("16", "risk-assessment", "A risk assessment you can repeat", "Score, decide and record, with a worked example.", "Risk assessment")]),
            ("Policies that work", [
                L("17", "acceptable-use", "An acceptable-use policy people follow", "What staff may and may not do with AI tools.", "Acceptable use"),
                L("18", "buying-ai", "Buying AI tools safely", "Questions for vendors, contracts and data terms.", "Buying AI"),
                L("19", "human-oversight", "Human oversight in practice", "Who checks what, and when a person must decide.", "Oversight")]),
            ("Run it", [
                L("20", "monitoring", "Monitoring AI after launch", "Signals that something is going wrong.", "Monitoring"),
                L("21", "incidents", "AI incidents: respond and report", "A simple playbook and when regulators must be told.", "Incidents"),
                L("22", "training-board", "Staff training and reporting to the board", "AI literacy for everyone, and a one-page board report.", "Training and board"),
                L("99", "continue-learning", "Continue learning: understand the technology you govern", "A recap, then the next step: How AI Works and AI in Production (free).", "Continue learning")])]),

    dict(slug="prep-gen-ai-leader", top="107-prep-gen-ai-leader", prefix="gal", cover="blueprint-google-gen-ai-leader", category="certification-prep", level="beginner", price=1999,
         title="Prepare for the Google Cloud Generative AI Leader Exam",
         subtitle="Every exam domain taught in plain words with Google Cloud demonstrations, practice sets and four timed mock exams. For managers and business roles, no coding needed.",
         who="Managers, consultants and business analysts preparing for the Google Cloud Generative AI Leader certification. No coding or cloud experience needed. Independent course, not affiliated with Google.",
         objectives=["Know the exam: format, domains and weights, registration and retakes, from the official guide",
                     "Explain generative AI fundamentals: models, prompts, data and limits",
                     "Describe Google Cloud's generative AI offerings, including Gemini Enterprise Agent Platform",
                     "Choose techniques to improve model output: prompting, grounding, retrieval and tuning",
                     "Plan business adoption: use cases, value, responsible AI and governance",
                     "Pass four timed mock exams weighted like the real exam"],
         req=["No coding or cloud experience needed", "A computer with a web browser", "The exam itself is booked and paid separately with Google ($99 plus tax)"],
         related=[AIF, HOW, AGENTS], paid="Prepare for the AWS Certified AI Practitioner exam",
         sections=[
            ("Inside the official exam", [
                L("00", "cert-and-audience", "The certification and who it is for, on the official page", "Purpose, target candidate and prerequisites, walked through on Google's page.", "The certification"),
                L("01", "domains", "The exam guide: four domains and their weights", "Fundamentals ~30%, offerings ~35%, techniques ~20%, business strategy ~15%.", "Domains"),
                L("02", "format-registration", "Format, registration, retakes and renewal", "50–60 questions, 90 minutes, online or test centre, valid 3 years.", "Format"),
                L("03", "course-map", "How this course maps to every objective", "The objective map, and a study plan for 2 or 4 weeks.", "Course map")]),
            ("Fundamentals of generative AI (~30%)", [
                L("04", "gen-ai-basics", "Generative AI, machine learning and foundation models", "The terms the exam uses, animated.", "Basics"),
                L("05", "model-types", "Model types and modalities", "Text, image, code and multimodal models, and when to use each.", "Model types"),
                L("06", "data", "Data: quality, privacy and grounding", "Why data decides results.", "Data"),
                L("07", "limits", "Limits: hallucinations, bias and knowledge cut-off", "What goes wrong and how leaders reduce it.", "Limits"),
                L("08", "practice-1", "Practice set: fundamentals", "Exam-style questions with every option explained.", "Practice 1")]),
            ("Google Cloud's generative AI offerings (~35%)", [
                L("09", "landscape", "The Google Cloud AI landscape, mapped", "Which product for which need, with the 2026 names.", "Landscape"),
                L("10", "gemini-workspace", "Gemini in Workspace and the Gemini app", "What business users get, demonstrated.", "Gemini"),
                L("11", "agent-platform", "Gemini Enterprise Agent Platform (formerly Vertex AI)", "Models, Agent Studio and Agent Search, demonstrated.", "Agent Platform"),
                L("12", "agents", "Agents for the enterprise", "Customer and employee agents, and what they need to work.", "Agents"),
                L("13", "infrastructure-security", "Infrastructure, security and responsible AI tools", "What Google provides and what you still own.", "Security"),
                L("14", "practice-2", "Practice set: offerings", "Exam-style questions with every option explained.", "Practice 2")]),
            ("Techniques to improve model output (~20%)", [
                L("15", "prompting", "Prompt engineering for leaders", "Instructions, examples and formats that change results.", "Prompting"),
                L("16", "grounding-rag", "Grounding and retrieval", "Answers from company data, animated.", "Grounding"),
                L("17", "tuning-eval", "Tuning and evaluation", "When to tune, and how to measure improvement.", "Tuning"),
                L("18", "practice-3", "Practice set: techniques", "Exam-style questions with every option explained.", "Practice 3")]),
            ("Business strategy for generative AI (~15%)", [
                L("19", "use-cases", "Choosing use cases that pay off", "Value, feasibility and risk on one page.", "Use cases"),
                L("20", "adoption", "Adoption, change and measuring value", "People, process and the numbers to track.", "Adoption"),
                L("21", "responsible-ai", "Responsible AI and governance", "Google's principles, policies and human oversight.", "Responsible AI"),
                L("22", "practice-4", "Practice set: business strategy", "Exam-style questions with every option explained.", "Practice 4")]),
            ("Final preparation", [
                L("90", "mock-1", "Mock exam 1: timed, full length", "Original questions weighted like the real exam, with per-domain results.", "Mock exam 1"),
                L("91", "mock-2", "Mock exam 2: timed, full length", "Original questions weighted like the real exam, with per-domain results.", "Mock exam 2"),
                L("92", "mock-3", "Mock exam 3: timed, full length", "Original questions weighted like the real exam, with per-domain results.", "Mock exam 3"),
                L("93", "mock-4", "Mock exam 4: timed, full length", "Original questions weighted like the real exam, with per-domain results.", "Mock exam 4"),
                L("99", "readiness-review", "Readiness review: weak areas, last-week plan and exam-day checklist", "After the four mock exams, then where to go next: the AWS AI Practitioner prep course.", "Readiness review")])]),

    dict(slug="copilot-studio-agents", top="108-copilot-studio", prefix="cps", cover="blueprint-copilot-studio-agents", category="ai-foundations", level="intermediate", price=2999,
         title="Build AI Agents for Your Business with Microsoft Copilot Studio",
         subtitle="Build, connect and publish AI agents with Microsoft Copilot Studio: answers from your documents, actions with Power Automate, Teams and website publishing, governance.",
         who="Business users and IT admins in organisations that use Microsoft 365. You need a Microsoft work or school account; personal accounts can't use Copilot Studio, and publishing needs a licence or pay-as-you-go.",
         objectives=["Choose between Copilot Studio and Copilot Studio lite, and know the costs",
                     "Build an agent that answers from your documents and website",
                     "Design conversations with topics, questions and hand-off to a person",
                     "Add actions with Power Automate flows and connectors",
                     "Publish to Teams and a website, test and read analytics",
                     "Govern agents: data policies, credits, security and who can build"],
         req=["A Microsoft work or school account (personal accounts are not accepted)", "A Copilot Studio licence, trial or pay-as-you-go to publish (about $0.01 per Copilot Credit)", "Comfortable with Microsoft 365; no coding needed"],
         related=[AGENTS, AZURE, HOW], paid="AI for DevOps on Azure",
         sections=[
            ("Get started", [
                L("00", "welcome", "Welcome: the HR helper agent you will build", "Animated: a question arrives, the agent checks policies, creates a ticket and replies in Teams.", "Welcome"),
                L("01", "what-you-need", "What you need: accounts, licences and costs", "Work account, trial limits, pay-as-you-go credits, said up front.", "What you need"),
                L("02", "tour", "Copilot Studio tour", "Every area of the studio, and Copilot Studio lite (formerly Agent Builder).", "Tour"),
                L("03", "how-agents-work", "How a Copilot Studio agent works, animated", "Instructions, knowledge, topics and actions.", "How agents work")]),
            ("Your first agent", [
                L("04", "create-agent", "Create the HR helper agent", "Every click from a description to a working agent.", "Create agent"),
                L("05", "knowledge", "Answers from your documents and website", "Add SharePoint files and a website, and check the sources.", "Knowledge"),
                L("06", "instructions", "Instructions that keep it on task", "Tone, scope and what to refuse.", "Instructions"),
                L("07", "test", "Test and improve answers", "The test pane, wrong answers and fixing them.", "Test")]),
            ("Conversations", [
                L("08", "topics", "Topics: guided conversations", "Trigger phrases, questions and messages.", "Topics"),
                L("09", "variables", "Variables and conditions", "Remember answers and branch the conversation.", "Variables"),
                L("10", "handoff", "Hand-off to a person", "Escalate to a human when the agent can't help.", "Hand-off")]),
            ("Actions", [
                L("11", "power-automate", "Power Automate flows as agent actions", "Create a ticket from a conversation.", "Power Automate"),
                L("12", "connectors", "Connectors to your business apps", "Standard and premium connectors, and what they cost.", "Connectors"),
                L("13", "autonomous", "Autonomous agents and triggers", "Agents that act on events, with limits and approvals.", "Autonomous agents")]),
            ("Publish and measure", [
                L("14", "teams", "Publish to Microsoft Teams", "Every click to make the agent available to colleagues.", "Teams"),
                L("15", "website", "Publish on a website", "Embed the agent and control who can use it.", "Website"),
                L("16", "analytics", "Analytics: what people ask and where it fails", "Read the reports and improve the agent.", "Analytics")]),
            ("Govern it", [
                L("17", "data-policies", "Data policies and environments", "Keep data where it belongs with environments and policies.", "Data policies"),
                L("18", "costs", "Credits and costs", "Estimate monthly cost and set limits.", "Costs"),
                L("19", "security", "Security and who can build", "Authentication, sharing and an approval process for new agents.", "Security"),
                L("99", "continue-learning", "Continue learning: how agents work under the hood", "A recap, then the next step: AI Agents & MCP Explained (free) and AI for DevOps on Azure.", "Continue learning")])]),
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
    desc = (f"{c['subtitle']}\n\n## Why this course\n- **{n} lessons in a learning order**, every step shown on screen and every term explained.\n"
            "- **Free tools wherever possible:** anything paid is labelled, with its cost, before you need it.\n"
            "- **Quizzes with every answer explained**, slides for every lesson and hands-on projects.\n"
            f"- **A clear next step:** the last lesson points to {c['paid']}.\n\n"
            f"## Who it's for\n{c['who']}")
    assert len(c["subtitle"]) <= 200, (c["slug"], len(c["subtitle"]))
    return {
        "environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api", "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning",
        "sourceDir": SOURCE,
        "course": {"title": c["title"], "subtitle": c["subtitle"], "description": desc, "level": c["level"], "language": "en", "categorySlug": c["category"],
                   "cover": c["cover"], "quizzes": "from-captions", "objectives": c["objectives"], "requirements": c["req"], "priceCents": c["price"], "comingSoon": True},
        "sections": sections,
        "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": c["price"]}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": c["price"]}},
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": False},
        "related": [{"course": k, "reason": r, "label": "next"} for k, r in c["related"]],
    }


if __name__ == "__main__":
    total = 0
    for c in COURSES:
        d = os.path.join(ROOT, c["slug"])
        os.makedirs(d, exist_ok=True)
        plan = build(c)
        with open(os.path.join(d, "plan.json"), "w") as f:
            json.dump(plan, f, indent=2, ensure_ascii=False)
            f.write("\n")
        n = sum(len(s["lessons"]) for s in plan["sections"])
        total += n
        print(c["slug"], n, "lessons", f"${c['price']/100:.2f}")
    print("total", total)
