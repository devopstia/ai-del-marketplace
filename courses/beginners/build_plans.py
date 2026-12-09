#!/usr/bin/env python3
"""Paid beginner courses (owner 2026-12-08; DevSecOps beginners added the same day, "go with recommendations": "Okay create those with cover"; titles with "for Beginners", prices approved).

Two kinds:
1. "<Tech> for Beginners": the first modules of a full course, REUSING its lessons by folder (same videos, never
   regenerated), plus a NEW welcome (rule 36, unique per course) and a NEW closing lesson that points to the full course.
   The full course's own trailer/intro (role "intro") is never reused. A reused lesson keeps the full course's planned flag.
2. Paid follow-ups to the free AI tool courses: AI at Work, Private AI, AI for Small Business (new curricula, all planned).

All are Coming soon until every lesson is ready and the owner launches them (rule 39). Launch offers are applied later with
the campaign tools (no price logic change). Upgrade credit from a beginner course to its full course is NOT built (needs
the owner's pricing approval).

Run: python3 courses/beginners/build_plans.py   (writes courses/<slug>/plan.json; never uploads)
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
TOP = "100-beginner-courses"
LAUNCHED = {"ai-devops-aws-beginners", "ai-devops-azure-beginners", "devsecops-aws-beginners", "devsecops-azure-beginners"}  # owner-approved launches (2026-12-08: AWS for Beginners)
READY: set[str] = {"100-beginner-courses/ai-devops-aws/00-welcome", "100-beginner-courses/ai-devops-aws/99-continue-learning", "100-beginner-courses/ai-devops-azure/00-welcome", "100-beginner-courses/ai-devops-azure/99-continue-learning", "100-beginner-courses/devsecops-aws/00-welcome", "100-beginner-courses/devsecops-aws/99-continue-learning", "100-beginner-courses/devsecops-azure/00-welcome", "100-beginner-courses/devsecops-azure/99-continue-learning", "100-beginner-courses/terraform-aws/99-continue-learning", "100-beginner-courses/terraform-azure/99-continue-learning", "100-beginner-courses/llmops/99-continue-learning"}  # QA PASS folders of the NEW lessons: planned flag off
ENVS = {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api"}, "production": {"apiUrl": "https://ai-devopseasylearning.com/api"}}

# slug, parent plan, sections of the parent to reuse, cover key, price, title, subtitle, objectives, requirements, who
FROM_PARENT = [
    dict(slug="ai-devops-aws-beginners", parent="ai-for-devops-aws", take=[0, 1, 2, 3, 4], cover="blueprint-ai-devops-aws-beginners", price=1999,
         title="AI for DevOps on AWS for Beginners: Your First Steps with AI and Amazon Bedrock",
         subtitle="Understand AI in plain words, write prompts that work for DevOps tasks, find your way around the AWS AI services and build your first chatbot on Amazon Bedrock.",
         who="Technical beginners: IT staff, junior engineers and career changers who are comfortable with a computer and new to AI on AWS.",
         objectives=["Explain AI, machine learning, generative AI and models in plain words", "Write clear prompts for everyday DevOps tasks",
                     "Choose the right AWS AI service for a job", "Set up the AWS CLI and build a first chatbot on Amazon Bedrock"],
         req=["Comfortable with a computer and a web browser", "An AWS account for the hands-on lessons (the free tier is enough for the labs; you stop resources at the end)", "No AI experience needed"]),
    dict(slug="ai-devops-azure-beginners", parent="ai-for-devops-azure", take=[0, 1, 2, 3, 4], cover="blueprint-ai-devops-azure-beginners", price=1999,
         title="AI for DevOps on Azure for Beginners: Your First Steps with AI and Microsoft Foundry",
         subtitle="Understand AI in plain words, write prompts that work for DevOps tasks, find your way around the Azure AI services and deploy your first model in Microsoft Foundry.",
         who="Technical beginners: IT staff, junior engineers and career changers who are comfortable with a computer and new to AI on Azure.",
         objectives=["Explain AI, machine learning, generative AI and models in plain words", "Write clear prompts for everyday DevOps tasks",
                     "Choose the right Azure AI service for a job", "Deploy and test a first model in Microsoft Foundry"],
         req=["Comfortable with a computer and a web browser", "An Azure account for the hands-on lessons (you delete resources at the end)", "No AI experience needed"]),
    dict(slug="docker-beginners", parent="docker-masterclass", take=[0, 1, 2, 3, 4], cover="blueprint-docker-beginners", price=1999,
         title="Docker for Beginners: Build and Run Your First Containers with AI",
         subtitle="Set up a Docker lab, understand containers and images, use the Docker CLI every day and write your first Dockerfiles, with an AI assistant explaining every step.",
         who="Technical beginners: developers, IT staff and career changers who are new to containers.",
         objectives=["Explain containers, images and layers", "Run, inspect and clean up containers with the Docker CLI",
                     "Write and improve a Dockerfile", "Use an AI assistant to explain and fix Docker errors"],
         req=["A Windows, Mac or Linux computer that can run Docker", "Comfortable typing commands in a terminal (shown step by step)", "No container experience needed"]),
    dict(slug="kubernetes-beginners", parent="kubernetes-masterclass", take=[0, 1, 2, 4, 5], cover="blueprint-kubernetes-beginners", price=1999,
         title="Kubernetes for Beginners: Deploy Your First App to a Cluster with AI",
         subtitle="Set up a Kubernetes lab, learn the core ideas, work with kubectl and K9s, run Pods and ship your first app with a Deployment and a Service.",
         who="Technical beginners who know basic containers and want their first real Kubernetes deployment.",
         objectives=["Explain what Kubernetes does and its main parts", "Work with a cluster using kubectl, K9s and manifests",
                     "Run and troubleshoot Pods", "Deploy and expose an app with a Deployment and a Service"],
         req=["Basic Docker knowledge (Docker for Beginners is enough)", "A computer that can run a local cluster (shown step by step)", "No Kubernetes experience needed"]),
    dict(slug="terraform-aws-beginners", parent="terraform-aws", take=[0, 1, 2, 3, 5], cover="blueprint-terraform-aws-beginners", price=1499,
         title="Terraform on AWS for Beginners: Your First Infrastructure as Code with AI",
         subtitle="Understand Infrastructure as Code, set up your workstation, learn the Terraform language and workflow, and use variables and outputs to build your first AWS resources safely.",
         who="Technical beginners: IT staff and career changers who click in the AWS console today and want to write it as code.",
         objectives=["Explain Infrastructure as Code and why teams use it", "Set up Terraform, the AWS CLI and an editor",
                     "Write, plan and apply a first Terraform configuration", "Use variables and outputs, and destroy what you created"],
         req=["An AWS account (you destroy every resource at the end)", "Comfortable typing commands in a terminal (shown step by step)", "No Terraform experience needed"]),
    dict(slug="terraform-azure-beginners", parent="terraform-azure", take=[0, 1, 2, 3, 5], cover="blueprint-terraform-azure-beginners", price=1499,
         title="Terraform on Azure for Beginners: Your First Infrastructure as Code with AI",
         subtitle="Understand Infrastructure as Code, set up your workstation, learn the Terraform language and workflow, and use variables and outputs to build your first Azure resources safely.",
         who="Technical beginners: IT staff and career changers who click in the Azure portal today and want to write it as code.",
         objectives=["Explain Infrastructure as Code and why teams use it", "Set up Terraform, the Azure CLI and an editor",
                     "Write, plan and apply a first Terraform configuration", "Use variables and outputs, and destroy what you created"],
         req=["An Azure account (you destroy every resource at the end)", "Comfortable typing commands in a terminal (shown step by step)", "No Terraform experience needed"]),
    dict(slug="llmops-beginners", parent="aiops-aws", take=[1, 2, 3, 4, 5], cover="blueprint-llmops-beginners", price=1999,
         title="LLMOps for Beginners: Take Your First AI App to Production",
         subtitle="Move from DevOps to AI operations: what changes when the app is an AI, how to test quality before users see it, and how to run a first AI app on Amazon Bedrock.",
         who="DevOps and cloud engineers at the start of AI operations, who can deploy a normal app and want to run an AI one.",
         objectives=["Explain what changes when you operate an AI application", "Take an AI demo through the steps to production",
                     "Evaluate quality before release", "Run and monitor a first AI app on Amazon Bedrock"],
         req=["Basic DevOps knowledge: deploying an app, logs and CI/CD", "An AWS account for the hands-on lessons", "No AI operations experience needed"]),
    dict(slug="devsecops-aws-beginners", parent="devsecops-aws", take=[1, 2, 3, 4, 6], cover="blueprint-devsecops-aws-beginners", price=1999,
         title="DevSecOps on AWS for Beginners: Secure Your First App and Pipeline with AI",
         subtitle="Set up a safe security lab, learn the DevSecOps basics, model threats with AI, speak the language of security scores and frameworks, and fix the OWASP Top 10 in real code.",
         who="Technical beginners: developers, DevOps and IT staff starting with security. For complete beginners to IT, take the free Security Fundamentals course first.",
         objectives=["Explain DevSecOps and where security fits in delivery", "Build a simple threat model with an AI assistant",
                     "Read CVEs, CVSS scores and the main security frameworks", "Find and fix OWASP Top 10 issues in real code"],
         req=["Comfortable with a computer and a terminal (shown step by step)", "An AWS account for the lab (you delete resources at the end)", "No security experience needed"]),
    dict(slug="devsecops-azure-beginners", parent="devsecops-azure", take=[1, 2, 3, 4, 6], cover="blueprint-devsecops-azure-beginners", price=1999,
         # Azure-specific beginner lessons (owner standing go-with-recommendations 2026-12-09: the shared sections had no Azure content)
         extra=dict(after=4, title="Azure security essentials", folders=["42-devsecops-azure/02-dsz-shared-responsibility", "42-devsecops-azure/07-dsz-pim-mfa", "42-devsecops-azure/12-dsz-key-vault-basics"]),
         title="DevSecOps on Azure for Beginners: Secure Your First App and Pipeline with AI",
         subtitle="Set up a safe security lab, learn the DevSecOps basics, model threats with AI, speak the language of security scores and frameworks, and fix the OWASP Top 10 in real code.",
         who="Technical beginners: developers, DevOps and IT staff starting with security. For complete beginners to IT, take the free Security Fundamentals course first.",
         objectives=["Explain DevSecOps and where security fits in delivery", "Build a simple threat model with an AI assistant",
                     "Read CVEs, CVSS scores and the main security frameworks", "Find and fix OWASP Top 10 issues in real code"],
         req=["Comfortable with a computer and a terminal (shown step by step)", "An Azure account for the lab (you delete resources at the end)", "No security experience needed"]),
]

NEW = [
    dict(slug="ai-at-work-beginners", top="101-ai-at-work", prefix="aw", cover="blueprint-ai-at-work-beginners", price=4999, category="ai-foundations",
         title="AI at Work for Beginners: Real Projects with Gemini Notebook, Copilot, Claude and Perplexity",
         subtitle="Do real office work with free AI tools: a researched report with sources, spreadsheet analysis, a slide deck, meeting notes to an action plan and a week of email, with templates you keep.",
         who="Office workers, managers, students and job seekers who are new to AI and want to save hours every week. Free tool accounts are enough.",
         objectives=["Choose the right AI tool for each work task and keep confidential data safe", "Research a topic with sources and write a checked report",
                     "Analyse a spreadsheet and present the results in charts and slides", "Turn meetings into action plans and handle a week of email faster",
                     "Build your own prompt and template library and a weekly AI routine"],
         req=["Free accounts: Google, Microsoft, Claude (18+) and Perplexity (optional)", "A computer with a web browser", "No AI experience needed (the free tool courses help but are not required)"],
         related=[("free-how-ai-works", "Free: understand how the AI behind these tools works"), ("prep-ai-901", "Next step: the Azure AI Fundamentals exam"), ("prep-aif-c01", "Next step: the AWS AI Practitioner exam")],
         sections=[("Your AI toolkit", [("00", "welcome", "Welcome: what you will produce in this course", "Intro"), ("01", "toolkit", "Your AI toolkit: which tool for which job", "Toolkit"), ("02", "safe-habits", "Safe work habits: confidential data, company rules and checking", "Safe habits")]),
                   ("Project 1: a researched report", [("03", "research", "Research a topic with sources you can check", "Research"), ("04", "notebook", "Build a notebook from your sources", "Notebook"), ("05", "write-report", "Write the report and check every claim", "Report")]),
                   ("Project 2: numbers that tell a story", [("06", "spreadsheet", "Clean and analyse a spreadsheet with AI", "Spreadsheet"), ("07", "charts-summary", "Charts and a one-page summary for your manager", "Charts")]),
                   ("Project 3: present it", [("08", "slides", "A slide deck from your report", "Slides"), ("09", "rehearse", "Speaker notes and rehearsing out loud with AI", "Rehearse")]),
                   ("Project 4: meetings and email", [("10", "meetings", "Meeting notes to an action plan", "Meetings"), ("11", "email-week", "A week of email: replies, follow-ups and difficult messages", "Email")]),
                   ("Make it a habit", [("12", "template-library", "Your prompt and template library", "Templates"), ("13", "weekly-routine", "A weekly AI routine that saves hours", "Routine"), ("14", "final-project", "Final project: a complete briefing pack", "Final project"), ("99", "continue-learning", "Continue learning: where to go next", "Continue learning")])]),
    dict(slug="private-ai-beginners", top="102-private-ai", prefix="pai", cover="blueprint-private-ai-beginners", price=4999, category="ai-foundations",
         title="Private AI for Beginners: Run and Build with Local Models on Your Computer",
         subtitle="Go beyond chatting with local models: compare them, build a private document assistant and a small app, run it in Docker and share it safely with a team. Nothing leaves your computer.",
         who="Technical beginners: IT staff, developers and professionals with confidential data who want private AI they control.",
         objectives=["Set up a private AI lab and choose models by testing them yourself", "Build a private document assistant and a small app on the local API",
                     "Run it in Docker and share it safely on a local network", "Customise models, test their quality and keep them secure and licensed"],
         req=["A Windows, Mac or Linux computer with at least 16 GB of memory (8 GB works with the smallest models)", "Comfortable installing apps and typing commands (shown step by step)", "Run AI on Your Own Computer (free) is recommended first"],
         related=[("free-how-ai-works", "Free: how models work, before you run them"), ("ai-for-devops-aws", "Next step: build AI systems in the cloud on AWS"), ("ai-for-devops-azure", "Next step: build AI systems in the cloud on Azure")],
         sections=[("Your private AI lab", [("00", "welcome", "Welcome: private AI you control", "Intro"), ("01", "lab-setup", "Your private AI lab: hardware check and installs", "Lab"), ("02", "compare-models", "Choose models by testing them yourself", "Compare"), ("03", "system-prompts", "Prompts and system prompts for local models", "Prompts")]),
                   ("Build with it", [("04", "document-assistant", "A private document assistant in LM Studio", "Documents"), ("05", "python-qa", "Build your own document Q&A with Python and the local API", "Python Q&A"), ("06", "web-app", "A small web app that talks to your local model", "Web app"), ("07", "docker", "Run it in Docker", "Docker")]),
                   ("Share and improve it", [("08", "share-network", "Share it on your home or office network safely", "Share"), ("09", "customise", "Customise a model: parameters and model files", "Customise"), ("10", "vision-speech", "Vision and speech models on your computer", "Vision and speech"), ("11", "evaluate", "Test quality with a small evaluation set", "Evaluate")]),
                   ("Run it responsibly", [("12", "licences-security", "Licences, security and updates", "Security"), ("13", "final-project", "Final project: a private assistant for a small team", "Final project"), ("99", "continue-learning", "Continue learning: from your computer to the cloud", "Continue learning")])]),
    dict(slug="ai-small-business-beginners", top="103-ai-small-business", prefix="asb", cover="blueprint-ai-small-business-beginners", price=3999, category="ai-foundations",
         title="AI for Small Business for Beginners: Marketing, Design and Customer Service",
         subtitle="Use free AI tools to run your small business better: a brand kit, a month of social posts, flyers and product photos, customer replies and an FAQ, and one task automated safely.",
         who="Small business owners, shopkeepers, freelancers and market sellers who are new to AI. A phone or a computer and free accounts are enough.",
         objectives=["Create a simple brand kit and a month of social posts", "Make flyers, price lists, product photos and descriptions",
                     "Answer customers faster with an FAQ and a ready-made answer bank", "Write quotes and polite payment reminders, and automate one task safely",
                     "Decide what is worth paying for and what to keep free"],
         req=["Free Canva and Claude (18+) accounts; Gemini or Copilot as an alternative", "A phone or a computer with a web browser", "No design or AI experience needed"],
         related=[("free-how-ai-works", "Free: how the AI behind these tools works"), ("n8n-automation", "Next step: automate more of your business with n8n"), ("prep-ai-901", "Next step: the Azure AI Fundamentals exam")],
         sections=[("Your brand", [("00", "welcome", "Welcome: what you will make for your business", "Intro"), ("01", "one-page-plan", "Your business on one page, with AI", "Plan"), ("02", "brand-kit", "A simple brand kit: colours, fonts and your voice", "Brand kit")]),
                   ("Marketing", [("03", "month-of-posts", "A month of social posts in one afternoon", "Posts"), ("04", "flyers-menus", "Flyers, menus and price lists", "Flyers"), ("05", "product-photos", "Product photos and descriptions that sell", "Products"), ("06", "promo-slides", "A short promo video or slides", "Promo")]),
                   ("Customers", [("07", "customer-replies", "Customer replies: WhatsApp, email and reviews", "Replies"), ("08", "faq-answer-bank", "An FAQ and a ready-made answer bank", "FAQ"), ("09", "quotes-reminders", "Quotes, invoices and polite payment reminders", "Quotes")]),
                   ("Work smarter", [("10", "website-text", "Text for your web page or online shop", "Web text"), ("11", "automate-one-task", "Automate one task safely: scheduled posts", "Automate"), ("12", "pay-or-free", "What to pay for and what to keep free", "Costs"), ("13", "launch-kit", "Final project: your business launch kit", "Launch kit"), ("99", "continue-learning", "Continue learning: where to go next", "Continue learning")])]),
]


def plan_env(price):
    return {k: {**v, "priceCents": price} for k, v in ENVS.items()}


def base(c, course, sections, related, intro_folder):
    return {
        "environment": "staging", "apiUrl": ENVS["staging"]["apiUrl"], "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning",
        "sourceDir": SOURCE, "course": course, "sections": sections, "environments": plan_env(c["price"]),
        "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": False},
        "related": [{"course": k, "reason": r, "label": "next"} for k, r in related],
    }


def new_lesson(folder, title, summary, short, intro=False):
    l = {"folder": folder, "title": title, "summary": summary, "short": short, "planned": folder not in READY}
    if not l["planned"]:
        l.pop("planned")
    if intro:
        l.update(role="intro", preview=True)
    return l


def desc(c, n, full_title=None):
    nxt = f"\n- **A clear next step:** the last lesson shows how {full_title} takes you further." if full_title else "\n- **Real projects and templates you keep.**"
    return (f"{c['subtitle']}\n\n## Why this course\n- **Made for beginners:** {n} focused lessons, every step shown and every term explained."
            f"\n- **Quizzes with the answers explained**, and a certificate when you finish.{nxt}\n\n## Who it's for\n{c['who']}")


def build_from_parent(c):
    parent = json.load(open(os.path.join(ROOT, c["parent"], "plan.json")))
    pc = parent["course"]
    full = pc["title"]
    key = c["slug"].replace("-beginners", "")
    sections = []
    for n, i in enumerate(c["take"]):
        sec = parent["sections"][i]
        lessons = [dict(l) for l in sec["lessons"] if l.get("role") != "intro"]
        for l in lessons:
            l.pop("preview", None)
        if n == 0:
            lessons.insert(0, new_lesson(f"{TOP}/{key}/00-welcome", "Welcome: what you'll be able to do", f"What this beginner course covers, who it is for, and the first real result you will have by the end.", "Welcome", intro=True))
        sections.append({"title": sec["title"], "lessons": lessons})
        ex = c.get("extra")
        if ex and i == ex["after"]:
            pool = {l["folder"]: l for ps in parent["sections"] for l in ps["lessons"]}
            sections.append({"title": ex["title"], "lessons": [{k: v for k, v in pool[f].items() if k != "preview"} for f in ex["folders"]]})
    sections[-1]["lessons"].append(new_lesson(f"{TOP}/{key}/99-continue-learning", f"Continue learning: {full}", f"A recap of what you can do now, and how the full course, {full}, takes you further with advanced topics, more labs and real projects.", "Continue learning"))
    # two free previews: the welcome and the first real lesson
    first = next(l for l in sections[0]["lessons"] if l.get("role") != "intro")
    first["preview"] = True
    n = sum(len(s["lessons"]) for s in sections)
    course = {"title": c["title"], "subtitle": c["subtitle"], "description": desc(c, n, full), "level": "beginner", "language": "en",
              "categorySlug": pc.get("categorySlug"), "cover": c["cover"], "quizzes": pc.get("quizzes", "from-captions"),
              "objectives": c["objectives"], "requirements": c["req"], "priceCents": c["price"], "comingSoon": c["slug"] not in LAUNCHED}
    plan = base(c, course, sections, [(c["parent"], f"Next step: the full course, {full}")], None)
    if parent.get("sourceDir") and parent["sourceDir"] != SOURCE:
        plan["sourceDir"] = parent["sourceDir"]
    return plan


def build_new(c):
    sections = []
    for title, lessons in c["sections"]:
        out = []
        for num, k, ltitle, short in lessons:
            out.append(new_lesson(f"{c['top']}/{num}-{c['prefix']}-{k}", ltitle, "", short, intro=(num == "00")))
            if not out[-1]["summary"]:
                out[-1].pop("summary")
        sections.append({"title": title, "lessons": out})
    sections[0]["lessons"][1]["preview"] = True
    n = sum(len(s["lessons"]) for s in sections)
    course = {"title": c["title"], "subtitle": c["subtitle"], "description": desc(c, n), "level": "beginner", "language": "en",
              "categorySlug": c["category"], "cover": c["cover"], "quizzes": "from-captions", "objectives": c["objectives"],
              "requirements": c["req"], "priceCents": c["price"], "comingSoon": c["slug"] not in LAUNCHED}
    return base(c, course, sections, c["related"], None)


if __name__ == "__main__":
    for c, fn in [(c, build_from_parent) for c in FROM_PARENT] + [(c, build_new) for c in NEW]:
        plan = fn(c)
        d = os.path.join(ROOT, c["slug"])
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "plan.json"), "w") as f:
            json.dump(plan, f, indent=2, ensure_ascii=False)
            f.write("\n")
        ls = [l for s in plan["sections"] for l in s["lessons"]]
        print(f"{c['slug']:30} ${c['price']/100:<6} {len(ls):3} lessons, {sum(1 for l in ls if not l.get('planned')):3} ready")
