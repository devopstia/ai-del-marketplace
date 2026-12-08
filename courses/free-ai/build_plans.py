#!/usr/bin/env python3
"""Free AI concept courses (owner 2026-12-07; plan https://claude.ai/artifact/XJrqjk8moYaGg9y5DxbQC8).

Short, free, concept-first courses for the campaign learners: they get familiar with the platform and the AI basics,
and every course ends by recommending a published paid course (in-depth explanations, hands-on demonstrations, labs and
real-world projects). Existing videos are REUSED by folder (never regenerated); new videos are planned lessons in their
own top-level folders (86-91), produced under rule 50 (animation that shows how it works, no box layouts).
Courses start as Coming soon (rule 39); a course launches only when every lesson has its video and the owner approves.

Run: python3 courses/free-ai/build_plans.py   (writes courses/<slug>/plan.json; never uploads)
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
# Owner 2026-12-07 ("a"): tm5 is reused unchanged in RAG Explained; its invented example differs from the real policy in the next lessons.
TM5_NOTE = "Why AI answers can be wrong, how grounding helps, and how to judge an answer. Note: this lesson uses an invented example; the next lessons use a real company policy, where the answer is different."
REQ = ["No AI experience needed", "A computer or phone with a web browser"]


def new(folder, title, summary, short, role=None, preview=False):
    l = {"folder": folder, "title": title, "summary": summary, "short": short, "planned": True}
    if role:
        l["role"] = role
    if preview:
        l["preview"] = True
    return l


def old(folder, title=None, short=None, preview=False, summary=None):
    l = {"folder": folder}
    if summary:
        l["summary"] = summary
    if title:
        l["title"] = title
    if short:
        l["short"] = short
    if preview:
        l["preview"] = True
    return l


def welcome(top, prefix, what):
    return new(f"{top}/00-{prefix}-welcome", "Welcome: what you will understand by the end", f"A short, animated tour of the course: {what}, how lessons and quizzes work, and where it leads.", "Welcome", role="intro", preview=True)


def closer(top, prefix, paid, adds):
    return new(f"{top}/99-{prefix}-continue-learning", f"Continue learning: {paid}",
               f"A quick recap, then the next step. {paid} goes deeper with more in-depth explanations, hands-on demonstrations, practical labs and real-world projects: {adds}.", "Continue learning")


COURSES = [
    dict(slug="free-agents-mcp", what="what an AI agent is, how it thinks, acts and remembers, and what MCP connects", top="87-free-agents-mcp", prefix="faa", template="blueprint-agents-mcp", priority=1,
         title="AI Agents & MCP Explained: How AI Agents Think, Act and Use Tools",
         subtitle="What an AI agent really is, how it decides, uses tools and remembers, and why MCP became the standard way to connect AI to real systems. Free, about 70 minutes.",
         objectives=["Explain the difference between an AI chatbot and an AI agent", "Describe the agent loop: think, act with a tool, observe, repeat",
                     "Explain short-term and long-term agent memory", "Explain what MCP is and what its tools, resources and prompts do",
                     "Name the guardrails that keep an agent safe and accountable"],
         related=[("ai-for-devops-aws", "Next step: build real agents and your own MCP server on AWS"), ("ai-for-devops-azure", "Next step: build real agents and your own MCP server on Azure")],
         paid="AI for DevOps on AWS or Azure", adds="agents that fix 502 errors, crash loops and Kubernetes workloads, and your own MCP server",
         sections=[("What an AI agent is", [
             "WELCOME", new("87-free-agents-mcp/01-faa-inside-an-agent", "Inside an AI agent: what happens when you give it a task", "Follow one request through an agent, step by step: the plan, the tool call, the result and the answer.", "Inside an agent", preview=True),
             old("02-ai-foundations/10-tm10-agent-words"), old("05-agents-rag-ideas/19-agent-vs-chatbot"),
             new("87-free-agents-mcp/03-faa-tool-use", "Tool use and function calling: how an agent actually does things", "How a model asks software to act, who really runs the tool, and why the result comes back into the conversation.", "Tool use")]),
             ("How agents work in practice", [
             old("05-agents-rag-ideas/20-s1-skill-based-agents"), old("43-aiops-shared/28-aio-agent-state-memory"),
             new("87-free-agents-mcp/05-faa-multi-agent", "Multi-agent systems: when several agents work together", "A lead agent and specialists, handing work to each other, and the checks that keep them honest.", "Multi-agent")]),
             ("MCP: connecting AI to real systems", [old("20-mcp/01-m1-what-is-mcp"), old("20-mcp/02-m2-inside-mcp")]),
             ("Running agents responsibly", [old("43-aiops-shared/22-aio-agentops-intro"), old("05-agents-rag-ideas/21-r10-kagent-explained"), "CLOSER"])]),
    dict(slug="free-rag-explained", what="why AI makes things up and how RAG grounds answers in your own documents", top="88-free-rag", prefix="far", template="blueprint-rag-explained", priority=2,
         title="RAG Explained: How AI Uses Your Own Documents",
         subtitle="Why AI makes things up, and how retrieval-augmented generation grounds its answers in your own documents. Concepts only, free, about 45 minutes.",
         objectives=["Explain hallucinations and why grounding an answer helps", "Describe how documents become chunks, embeddings and a searchable index",
                     "Compare keyword, vector and hybrid search", "Choose between prompting, RAG and fine-tuning", "Explain who builds a RAG system and who runs it"],
         related=[("ai-for-devops-aws", "Next step: build a RAG chatbot and RAG on Amazon Bedrock"), ("ai-for-devops-azure", "Next step: build a RAG chatbot and RAG on Azure")],
         paid="AI for DevOps on AWS or Azure", adds="a production-style RAG chatbot, then RAG on Amazon Bedrock Knowledge Bases or on Azure",
         sections=[("Why AI needs your documents", ["WELCOME", new("88-free-rag/01-far-what-is-rag", "What is RAG? An AI that looks things up before it answers", "The same question answered without and with your documents, and why the second answer can be trusted.", "What is RAG", preview=True), old("02-ai-foundations/05-tm5-answer-quality", summary=TM5_NOTE)]),
                   ("How RAG works", [old("02-ai-foundations/06-tm6-rag-words-preparing"), old("02-ai-foundations/07-tm7-embeddings-vectors"), old("02-ai-foundations/08-tm8-rag-search-answer"), old("02-ai-foundations/09-tm9-where-data-lives")]),
                   ("RAG in the real world", [old("07-building-rag/20-r7-one-architecture-three-implementations"), old("46-prep-aif-c01/14-paif-customization-costs"), old("08-ai-production/20-r6-who-builds-who-runs"), "CLOSER"])]),
    dict(slug="free-ai-in-production", what="what changes when AI runs for real: evaluation, security, cost and operations", top="89-free-ai-production", prefix="fap", template="blueprint-ai-in-production", priority=3,
         title="AI in Production: The Big Picture",
         subtitle="What it takes to run AI for real: the five disciplines, the LLM lifecycle, security, cost and operations. Free, about 65 minutes.",
         objectives=["Tell DevOps, MLOps, LLMOps, AIOps and AgentOps apart", "Explain why testing becomes evaluation for AI applications",
                     "Name the top security risks of LLM applications", "Weigh managed against self-hosted models", "Describe what AIOps does and where it pays off"],
         related=[("ai-for-devops-aws", "Next step: evaluation gates, observability and cost control, hands-on"), ("ai-for-devops-azure", "Next step: run AI in production on Azure, hands-on")],
         paid="AI for DevOps on AWS or Azure", adds="evaluation gates, LLM observability and cost control in the LLMOps section",
         sections=[("Running AI, not just building it", ["WELCOME", old("26-llmops/01-llmops-01-five-disciplines"), old("26-llmops/02-llmops-02-lifecycle"), old("26-llmops/03-llmops-03-why-llmops")]),
                   ("Day to day", [old("08-ai-production/19-r1-llmops-day-to-day"), old("08-ai-production/21-r8-managed-or-self-hosted"), old("02-ai-foundations/12-tm12-operating-securing")]),
                   ("Security and operations", [old("40-devsecops-shared/151-dso-owasp-llm"), old("43-aiops-shared/31-aio-aiops-intro"), old("43-aiops-shared/36-aio-mlops-vs-llmops"), "CLOSER"])]),
    dict(slug="free-how-ai-works", what="how AI learns, how a language model writes an answer, and what tokens and context mean", top="86-free-how-ai-works", prefix="fah", template="blueprint-how-ai-works", priority=4,
         title="How AI Works: Models, Tokens and Context",
         subtitle="The foundation every AI course builds on, in plain words: how models learn, how an LLM writes an answer, tokens, context windows and memory. Free, about 75 minutes.",
         objectives=["Explain AI, machine learning, deep learning and generative AI", "Describe how a large language model produces an answer, word by word",
                     "Explain tokens, context windows and why long chats forget", "Judge an AI answer and spot a hallucination",
                     "Explain how models are trained and fine-tuned, and the open, closed and local options"],
         related=[("ai-for-devops-aws", "Next step: from the concepts to real AI systems"), ("prep-aif-c01", "Next step: prepare for the AWS Certified AI Practitioner exam"), ("prep-ai-901", "Next step: prepare for the Microsoft Azure AI Fundamentals exam")],
         paid="AI for DevOps, or the AWS AI Practitioner and Azure AI-901 exam prep courses", adds="real AI systems on AWS or Azure, or a recognised certification",
         sections=[("From rules to AI", ["WELCOME", old("01-before-ai/01-computers-before-ai"), old("01-before-ai/03-short-history-of-ai"), old("01-before-ai/04-what-is-machine-learning"), old("02-ai-foundations/01-tm1-big-words")]),
                   ("How a language model thinks", [new("86-free-how-ai-works/06-fah-how-an-llm-works", "How a large language model actually works", "Next-word prediction, what training on text means, and why a model sounds confident even when it is wrong.", "How an LLM works"),
                                                    old("02-ai-foundations/03-tm3-model-words"), old("02-ai-foundations/04-tm4-talking-to-a-model"),
                                                    new("86-free-how-ai-works/09-fah-context-windows", "Context windows and memory: why long chats forget", "What fits in a context window, what it costs, and how apps give AI a longer memory.", "Context windows"),
                                                    new("86-free-how-ai-works/10-fah-training-fine-tuning", "How models are trained and fine-tuned", "Pre-training, fine-tuning and feedback, in everyday terms: where a model's knowledge comes from.", "Training")]),
                   ("Using AI well", [old("02-ai-foundations/05-tm5-answer-quality"), new("86-free-how-ai-works/12-fah-hallucinations", "AI hallucinations: why AI can sound sure and still be wrong", "Where made-up answers come from, how to spot them, and how to check an answer before you rely on it.", "Hallucinations"), old("02-ai-foundations/07-tm7-embeddings-vectors"),
                                      new("86-free-how-ai-works/14-fah-multimodal", "Images, voice and video: multimodal AI", "One model that reads, sees and listens: what it is good at and where it still fails.", "Multimodal"),
                                      new("86-free-how-ai-works/15-fah-open-closed-local", "Open, closed and local models", "Who owns a model, what you can run yourself, and the privacy and cost trade-offs.", "Open vs closed"),
                                      new("86-free-how-ai-works/16-fah-responsible-ai", "Bias, privacy and responsible AI", "Where bias comes from, what to keep private, and simple habits for using AI responsibly.", "Responsible AI"), "CLOSER"])]),
    dict(slug="free-prompt-starter", what="the four parts of a good request, examples, reasoning and staying safe", top="90-free-prompt-starter", prefix="fps", template="blueprint-prompt-starter", priority=5,
         title="Prompt Engineering Starter: Better Requests, Better Answers",
         subtitle="Write clear requests that get useful answers: the four parts of a good prompt, examples, step-by-step reasoning and staying safe. Free, about 50 minutes.",
         objectives=["Write a clear prompt in four parts: role, task, context and format", "Use examples, roles and structure to get better answers",
                     "Know when to ask for step-by-step reasoning, and what reasoning models change", "Explain context engineering versus prompt engineering", "Recognise prompt injection and avoid it"],
         related=[("ai-for-devops-aws", "Next step: prompts and instruction files for real DevOps work"), ("ai-for-devops-azure", "Next step: prompts and instruction files for real DevOps work on Azure")],
         paid="AI for DevOps on AWS or Azure", adds="instruction files for coding agents, agent settings and prompts inside real pipelines",
         sections=[("The basics of a good request", ["WELCOME", old("02-ai-foundations/04-tm4-talking-to-a-model"),
                                                     new("90-free-prompt-starter/02-fps-four-parts", "A good prompt has four parts: role, task, context, format", "Build one request step by step and watch the answer improve.", "Four parts"),
                                                     new("90-free-prompt-starter/03-fps-examples-roles", "Zero-shot, few-shot and roles: show the AI what good looks like", "When to give examples, how many, and how a role changes the answer.", "Examples")]),
                   ("Thinking and context", [new("90-free-prompt-starter/04-fps-reasoning", "Step-by-step reasoning and thinking models", "When to ask the AI to work it through, and what 'thinking' models do differently.", "Reasoning"),
                                             new("90-free-prompt-starter/05-fps-context-engineering", "Context engineering: the right information, not more words", "Choosing what the AI sees: documents, history and instructions, and what to leave out.", "Context")]),
                   ("Safe and professional prompting", [new("90-free-prompt-starter/06-fps-prompt-injection", "Prompt injection explained simply", "How hidden instructions trick AI, with everyday examples, and the habits that keep you safe.", "Prompt injection"),
                                                        old("21-claude-code/01-cc1-claude-md-in-depth", "Instruction files: how teams give AI their standing rules", "Instruction files"), "CLOSER"])]),
    dict(slug="free-ai-automation", what="fixed workflows, AI steps inside them, and agents that decide", top="91-free-ai-automation", prefix="fau", template="blueprint-ai-automation", priority=6,
         title="AI Automation Explained: Workflows vs AI Agents",
         subtitle="What 'AI automation' really means: fixed workflows, AI steps inside them, and agents that decide, with a human in charge. Free, about 55 minutes.",
         objectives=["Tell a fixed workflow from an AI agent, and choose the right one", "Use the core automation words: triggers, nodes, executions and ChatOps",
                     "Place AI safely inside a workflow: summarise, classify, suggest", "Explain where a human must approve", "Describe how teams connect automation to their chat"],
         related=[("n8n-automation", "Next step: build real DevOps automations with n8n and AI"), ("ai-for-devops-aws", "Next step: AI agents and automation on AWS")],
         paid="AI-Powered DevOps Automation with n8n", adds="real workflows for deployments, alerts and incidents, with AI summaries and triage a human confirms",
         sections=[("Workflows and agents", ["WELCOME",
                                             new("91-free-ai-automation/01-fau-workflows-vs-agents", "AI workflows vs AI agents: fixed steps or an AI that decides", "The same task done both ways, and how to choose.", "Workflows vs agents"),
                                             old("18-automation-n8n/05-nt1-n8n-words"), old("18-automation-n8n/08-nt2-automation-chatops-words")]),
                   ("AI inside automation", [old("18-automation-n8n/01-n1-n8n-mattermost-explained"),
                                             new("91-free-ai-automation/05-fau-ai-steps", "Where AI fits in an automation: summarise, classify, suggest", "Adding an AI step safely, and where a human approves before anything changes.", "AI steps"),
                                             old("02-ai-foundations/10-tm10-agent-words"), old("05-agents-rag-ideas/20-s1-skill-based-agents"), "CLOSER"])]),
    dict(slug="free-ai-md-files", what="the instruction, skill and memory files AI agents read, and how to write them well and safely", top="92-free-ai-md-files", prefix="fmd", template="blueprint-ai-md-files", priority=7,
         title="AI .md Files Explained: Instructions, Skills and Memory for AI Agents",
         subtitle="The plain-text files that tell AI agents how to work: instruction files, skills and memory, which tool reads which file, and how to write them well and safely. Free, about 60 minutes.",
         objectives=["Explain what an instruction file is and why AI agents read it", "Know which file each tool loads: AGENTS.md, CLAUDE.md, GEMINI.md and Copilot instructions",
                     "Package a repeatable workflow as a skill (SKILL.md)", "Use a memory file so agents pick up where others stopped", "Write short, specific, testable rules, and keep secrets out of files"],
         related=[("ai-for-devops-aws", "Next step: write and test instruction files and agent settings, hands-on"), ("ai-for-devops-azure", "Next step: instruction files and coding-agent settings, hands-on")],
         paid="AI for DevOps on AWS or Azure", adds="writing instruction files live, setting a coding agent's permissions and project settings, and agents with skills",
         sections=[("What AI instruction files are", ["WELCOME",
                     new("92-free-ai-md-files/01-fmd-what-is-an-instruction-file", "What an instruction file is, and why AI agents read it", "README for people, AGENTS.md for agents: how an agent loads its standing rules before it starts.", "Instruction files"),
                     new("92-free-ai-md-files/02-fmd-which-tool-reads-which", "AGENTS.md, CLAUDE.md, GEMINI.md and Copilot instructions: which tool reads which", "Which file each tool loads automatically, where it lives, and how to share one set of rules (checked on the current docs).", "Which file"),
                     old("21-claude-code/01-cc1-claude-md-in-depth")]),
                   ("Skills and memory", [
                     new("92-free-ai-md-files/04-fmd-skill-files", "SKILL.md: packaging a repeatable workflow", "Turning a task you repeat into a skill an agent can find and follow.", "Skills"),
                     old("05-agents-rag-ideas/20-s1-skill-based-agents"),
                     new("92-free-ai-md-files/06-fmd-memory-files", "MEMORY.md: what to remember, and how agents pick up where others stopped", "What belongs in memory, what doesn't, and how several agents share it.", "Memory"),
                     old("43-aiops-shared/28-aio-agent-state-memory")]),
                   ("Writing them well and safely", [
                     new("92-free-ai-md-files/08-fmd-good-instructions", "Writing good instruction files: short, specific, testable rules", "A before-and-after rewrite of a real instruction file.", "Good rules"),
                     new("92-free-ai-md-files/09-fmd-security", "Keep secrets out, and spot prompt injection in files", "Why keys never go in .md files, and how a file can try to trick an agent.", "Security"), "CLOSER"])]),
]


def known_titles():
    """Titles of existing videos, taken from the courses that already use them (reused lessons keep their title)."""
    import glob
    t = {}
    for p in sorted(glob.glob(os.path.join(ROOT, "*", "plan.json"))):
        if "/free-" in p:
            continue
        d = json.load(open(p))
        # Plans whose sourceDir is a course folder (n8n) store folders relative to it.
        rel = os.path.relpath(d.get("sourceDir", SOURCE), SOURCE) if d.get("sourceDir", SOURCE).startswith(SOURCE) else "."
        for sec in d.get("sections", []):
            for l in sec.get("lessons", []):
                if l.get("folder") and l.get("title"):
                    t.setdefault(l["folder"], l["title"])
                    if rel != ".":
                        t.setdefault(f"{rel}/{l['folder']}", l["title"])
    return t


TITLES = known_titles()


LAUNCHED = {"free-ai-in-production", "free-agents-mcp", "free-rag-explained", "free-how-ai-works"}  # AI in Production launched 2026-12-07; Agents & MCP (owner via the video agent) and RAG Explained ("a") launch at the next sign-in
READY = {"89-free-ai-production/00-fap-welcome", "89-free-ai-production/99-fap-continue-learning", "86-free-how-ai-works/06-fah-how-an-llm-works", "87-free-agents-mcp/00-faa-welcome", "87-free-agents-mcp/99-faa-continue-learning", "87-free-agents-mcp/01-faa-inside-an-agent", "87-free-agents-mcp/03-faa-tool-use", "86-free-how-ai-works/14-fah-multimodal", "86-free-how-ai-works/12-fah-hallucinations", "88-free-rag/00-far-welcome", "88-free-rag/01-far-what-is-rag", "88-free-rag/99-far-continue-learning", "87-free-agents-mcp/05-faa-multi-agent", "86-free-how-ai-works/09-fah-context-windows", "86-free-how-ai-works/10-fah-training-fine-tuning", "86-free-how-ai-works/15-fah-open-closed-local", "86-free-how-ai-works/99-fah-continue-learning", "86-free-how-ai-works/00-fah-welcome", "86-free-how-ai-works/16-fah-responsible-ai"}  # QA PASS (lesson exists): planned flag off


def build(c):
    sections = []
    for title, lessons in c["sections"]:
        out = []
        for l in lessons:
            if l == "WELCOME":
                out.append(welcome(c["top"], c["prefix"], c["what"]))
            elif l == "CLOSER":
                out.append(closer(c["top"], c["prefix"], c["paid"], c["adds"]))
            else:
                if not l.get("title"):
                    l = {**l, "title": TITLES[l["folder"]]}
                out.append(l)
        for l in out:
            if l.get("folder") in READY:
                l.pop("planned", None)
        sections.append({"title": title, "lessons": out})
    desc = (f"{c['subtitle']}\n\n## Why this course\n- **Short and free:** each lesson is one idea, explained with animation and everyday examples.\n"
            "- **Quizzes with the answers explained**, so you know what stuck.\n- **A clear next step:** the last lesson shows the paid course that goes deeper, "
            f"with in-depth explanations, hands-on demonstrations, practical labs and real-world projects ({c['adds']}).\n\n## Who it's for\n"
            "Anyone curious about AI who wants to understand how it works before building with it. No coding needed.")
    return {
        "environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api", "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning",
        "sourceDir": SOURCE,
        "course": {"title": c["title"], "subtitle": c["subtitle"], "description": desc, "level": "beginner", "language": "en", "categorySlug": "ai-foundations",
                   "cover": c["template"], "quizzes": "from-captions", "objectives": c["objectives"], "requirements": REQ, "priceCents": 0, "comingSoon": c["slug"] not in LAUNCHED},
        "sections": sections,
        "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": 0}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": 0}},
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": False},
        "related": [{"course": k, "reason": r, "label": "next"} for k, r in c["related"]],
    }


if __name__ == "__main__":
    for c in COURSES:
        d = os.path.join(ROOT, c["slug"])
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "plan.json"), "w") as f:
            json.dump(build(c), f, indent=2, ensure_ascii=False)
            f.write("\n")
        n = sum(len(s[1]) for s in c["sections"])
        print(c["slug"], n, "lessons")
