import json, os, sys, html, glob
sys.path.insert(0, os.path.dirname(__file__))
from data import *
REPO = "/home/tia/work/ai-del-marketplace"
OUT = f"{REPO}/courses/devsecops"
VIDEOS = "/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos"
os.makedirs(OUT, exist_ok=True)

def quiz(m, kind):
    if kind in ("intro",): return "none (intro)"
    if kind == "assess": return "40–60 (final)"
    if kind == "reuse": return "existing quiz.json"
    return "3–5" if m < 5 else "5–8" if m < 10 else "8–12"

# resolve reuse folders that use globs
def real(folder):
    if "*" in folder or not os.path.isdir(f"{VIDEOS}/{folder}"):
        g = sorted(glob.glob(f"{VIDEOS}/{folder.split('/')[0]}/{folder.split('/')[1].split('-')[0]}-*"))
        return g[0].replace(VIDEOS + "/", "") if g else folder
    return folder
for k, v in list(REUSE.items()):
    REUSE[k] = (real(v[0]),) + v[1:]

SHMOD = {m[0]: m for m in SHARED}
# ---- folders and lesson records ----
lessons = {}  # key (track, module id, slug) -> record
def rec(track, mid, mtitle, tools, ai, idx, l, folder):
    slug, title, mins, kind, obj, demo = l
    r = dict(id=f"{mid}.{idx}", module=mid, mtitle=mtitle, track=track, slug=slug, title=title, min=mins, kind=kind, obj=obj,
             demo=demo, tools=", ".join(f"{t} {TOOLS[t][0]}" if t in TOOLS else t for t in tools), ai=ai, folder=folder,
             quiz=quiz(mins, kind), pdf="yes" if kind not in ("reuse",) else "existing", zip="yes" if kind == "lab" else "—",
             reuse=REUSE.get(slug, ("—",))[0], planned=slug not in REUSE)
    return r

free = []
n = 0
for mi, (mt, ls) in enumerate(FREE["modules"]):
    for l in ls:
        folder = f"{FREE['group']}/{n:02d}-{FREE['prefix']}-{l[0]}" if l[3] != "intro" else f"{FREE['group']}/00-intro-devsecops-foundations"
        r = rec("Free", f"F{mi+1}", mt, ["Web browser"], "Browser-only; ChatGPT free plan where AI is shown, with privacy settings", n, l, folder)
        r["id"] = f"F{n:02d}"
        r["zip"] = "—"; r["cost"] = "$0"; r["deps"] = "previous lesson" if n else "—"
        free.append(r); n += 1

shared = []
n = 1
for mid, mt, tools, ai, ls in SHARED:
    for i, l in enumerate(ls, 1):
        folder = REUSE[l[0]][0] if l[0] in REUSE else f"40-devsecops-shared/{n:02d}-dso-{l[0]}"
        r = rec("Shared", mid, mt, tools, ai, i, l, folder)
        r["cost"] = "$0 (local)"; r["deps"] = f"{mid}.{i-1}" if i > 1 else "previous module"
        shared.append(r)
        if l[0] not in REUSE: n += 1

def prov(p):
    group, pre = ("41-devsecops-aws", "dsa") if p == "aws" else ("42-devsecops-azure", "dsz")
    out, n = [], 1
    for mid, mt, tools, ai, ls in provider(p):
        for i, l in enumerate(ls, 1):
            if l[0] in REUSE: folder = REUSE[l[0]][0]
            elif l[3] == "intro": folder = f"{group}/00-{l[0]}"
            else: folder = f"{group}/{n:02d}-{pre}-{l[0]}"; n += 1
            r = rec("AWS" if p == "aws" else "Azure", mid, mt, tools, ai, i, l, folder)
            r["cost"] = "cloud: small, destroy after the session (LICENSING_COST_MATRIX.md)" if l[3] == "lab" else "$0"
            r["deps"] = f"{mid}.{i-1}" if i > 1 else f"after {AFTER[mid[1:]]}"
            out.append(r)
    return out
aws, azure = prov("aws"), prov("azure")

def mods(records):
    out = {}
    for r in records: out.setdefault(r["module"], []).append(r)
    return out

def course_order(p):
    pm = mods(aws if p == "aws" else azure); sm = mods(shared)
    pfx = "A" if p == "aws" else "Z"
    order = [pfx + "00"]
    for mid, *_ in SHARED:
        order.append(mid)
        for k, a in AFTER.items():
            if a == mid and k not in ("09", "10"): order.append(pfx + k)
    order += [pfx + "09", pfx + "10"]
    allm = {**sm, **pm}
    return [(m, allm[m]) for m in order]

def mins(rs): return sum(r["min"] for r in rs)
def hm(m): return f"{m//60} h {m%60:02d} min"

# ---- curricula markdown ----
COLS = ["ID", "Lesson", "Folder", "Min", "Type", "Objective", "Demonstration", "Tools (versions checked " + CHECKED + ")", "Quiz (§8a)", "PDF", "ZIP", "AI integration", "Reuse source", "Depends on", "Cost", "Status"]
def table(rs):
    rows = ["| " + " | ".join(COLS) + " |", "|" + "---|" * len(COLS)]
    for r in rs:
        rows.append("| " + " | ".join(str(x).replace("|", "/") for x in [r["id"], r["title"], f"`{r['folder']}`", r["min"], r["kind"], r["obj"], r["demo"], r["tools"], r["quiz"], r["pdf"], r["zip"], r["ai"], r["reuse"], r["deps"], r["cost"], "reuse (exists)" if not r["planned"] else "planned"]) + " |")
    return "\n".join(rows)

def write_curr(name, title, intro, groups):
    body = [f"# {title}", "", intro, ""]
    for mid, rs in groups:
        body += [f"## {mid} · {rs[0]['mtitle']} ({len(rs)} lessons, {mins(rs)} min)", "", table(rs), ""]
    open(f"{OUT}/{name}", "w").write("\n".join(body))

write_curr("FREE_FOUNDATIONS_CURRICULUM.md", "Security Fundamentals for DevSecOps and AI (free, absolute beginners)",
  f"Owner brief 2026-11-28. Level: **absolute beginner** (docs/COURSE_STANDARD.md §1a): browser only, every term explained, no terminal, no cloud, synthetic data. {len(free)} lessons, {mins(free)} min. Coming soon, free. Printables: glossary, certificate/HTTPS reference card, everyday security checklist. Also offered as an elective after AI for Everyone course 2 (Use AI Safely) for learners curious about security work; it overlaps that course only in lesson F11, which goes deeper on security uses of AI.",
  [(f"Module {i+1}", [r for r in free if r["module"] == f"F{i+1}"]) for i in range(3)])
write_curr("SHARED_CURRICULUM.md", "DevSecOps shared curriculum (one recording, used by both masterclasses)",
  f"Owner brief 2026-11-28 (S01–S23) plus additions S00, S24–S26 (see DEVSECOPS_MASTERCLASS_PLAN.md › What was added). Teaching order below; stable IDs don't dictate order. {len(shared)} lessons ({sum(1 for r in shared if not r['planned'])} reused), {hm(mins(shared))}. Every lab runs locally on Docker + kind/Minikube at $0 and works on the insecure ShopStack app (PROJECT_ARCHITECTURE.md).",
  list(mods(shared).items()))
write_curr("AWS_CURRICULUM.md", "AI-Powered DevSecOps on AWS: provider-specific curriculum",
  f"{len(aws)} lessons, {hm(mins(aws))}. The full AWS course = shared curriculum + these modules, in the order of DEVSECOPS_MASTERCLASS_PLAN.md › Teaching order.", list(mods(aws).items()))
write_curr("AZURE_CURRICULUM.md", "AI-Powered DevSecOps on Azure: provider-specific curriculum",
  f"{len(azure)} lessons, {hm(mins(azure))}. The full Azure course = shared curriculum + these modules, in the order of DEVSECOPS_MASTERCLASS_PLAN.md › Teaching order.", list(mods(azure).items()))

# ---- folder table ----
ft = ["# DevSecOps courses: lesson delivery folders", "", "GEN delivers each lesson into exactly this folder (AGENTS rule 39: planned lessons are filled in place). Reused lessons point at their existing folder and are never re-delivered. Groups: `39-devsecops-foundations/` (free), `40-devsecops-shared/` (one video for both masterclasses), `41-devsecops-aws/`, `42-devsecops-azure/`.", "", "| ID | Course | Folder | Title | Request |", "|---|---|---|---|---|"]
cr = 700; crmap = {}
for r in free + shared + aws + azure:
    if r["planned"]:
        crmap[(r["track"], r["folder"])] = f"CR-{cr}"; cr += 1
for r in free + shared + aws + azure:
    ft.append(f"| {r['id']} | {r['track']} | `{r['folder']}` | {r['title']} | {crmap.get((r['track'], r['folder']), 'reuse')} |")
open(f"{OUT}/DEVSECOPS_LESSON_FOLDERS.md", "w").write("\n".join(ft) + "\n")
last_lesson_cr = cr - 1
extra = [("Free", "Printables: plain-words glossary, HTTPS/certificate card, everyday security checklist"),
         ("Shared", "Cheat sheets (24 branded PDFs, brief §8): terminology, Docker hardening, Kubernetes security/RBAC/NetworkPolicy, Terraform security, SonarQube, Trivy, Checkov, secrets comparison, ESO, OpenBao/Vault, Kyverno, OPA Gatekeeper, Trivy Operator, PKI and chains, TLS/mTLS, OpenSSL inspection, certificate formats, cert-manager, renewal troubleshooting, supply chain, CI/CD, AI security, threat modeling (STRIDE), incident response runbooks"),
         ("AWS", "Cheat sheet: AWS identity and EKS security; architecture diagrams"),
         ("Azure", "Cheat sheet: Azure identity and AKS security; architecture diagrams"),
         ("Shared", "ShopStack lab repository and per-module ZIPs, the scoreboard script, VM alternative README"),
         ("Free", "quiz.json per lesson + final quiz"), ("Shared", "quiz.json per lesson + module assessments (15–30)"),
         ("AWS", "Module + final assessments (40–60) + defensive configuration challenge"), ("Azure", "Module + final assessments (40–60) + defensive configuration challenge")]
extra_rows = []
for t, d in extra:
    extra_rows.append((f"CR-{cr}", t, d)); cr += 1

# ---- CONTENT_REQUESTS section ----
crs = [f"\n## DevSecOps: free foundations + AWS + Azure masterclasses (owner 2026-11-28, planning only): CR-700 … CR-{cr-1}\n",
       "Plan: `courses/devsecops/DEVSECOPS_MASTERCLASS_PLAN.md`; folders: `courses/devsecops/DEVSECOPS_LESSON_FOLDERS.md`; AGENTS rule 42 (defensive only). **Status: planning, NOT to be recorded until the owner approves** (brief: no videos, labs or cloud provisioning before authorization).\n",
       "| ID | Course | Item | Owner | Date | Status | Delivered | Notes |", "|---|---|---|---|---|---|---|---|"]
for r in free + shared + aws + azure:
    if r["planned"]:
        crs.append(f"| {crmap[(r['track'], r['folder'])]} | DevSecOps {r['track']} | {r['id']} `{r['folder']}`: {r['title']}, ~{r['min']} min ({r['kind']}) | GEN | 2026-11-28 | planned (awaiting approval) | — | {r['tools'][:60]} |")
for c, t, d in extra_rows:
    crs.append(f"| {c} | DevSecOps {t} | {d} | GEN | 2026-11-28 | planned (awaiting approval) | — | |")
open(f"{OUT}/_cr_section.md", "w").write("\n".join(crs) + "\n")

# ---- plans ----
def lesson_json(r):
    j = {"folder": r["folder"], "title": r["title"], "summary": f"{r['obj']}. {r['demo']}."}
    if r["planned"]: j["planned"] = True
    if r["kind"] == "intro": j["role"] = "intro"; j["preview"] = True
    return j

def plan(slug, title, subtitle, desc, level, price, groups, objectives, reqs, related, watch, notes):
    secs = []
    for mid, rs in groups:
        ls = [lesson_json(r) for r in rs]
        secs.append({"title": rs[0]["mtitle"] if not mid.startswith("Module") else rs[0]["mtitle"], "lessons": ls})
    # free previews: first two non-intro lessons of the first sections
    cnt = 0
    for s in secs:
        for l in s["lessons"]:
            if cnt < 2 and l.get("role") != "intro": l["preview"] = True; cnt += 1
    return {"environment": "staging", "apiUrl": "https://staging.ai-devopseasylearning.com/api",
            "environments": {"staging": {"apiUrl": "https://staging.ai-devopseasylearning.com/api", "priceCents": price},
                             "production": {"apiUrl": "https://ai-devopseasylearning.com/api", "priceCents": price}},
            "provider": "DevOps Easy Learning", "instructorName": "DevOps Easy Learning", "sourceDir": VIDEOS,
            "intro": {"folderPattern": "(^|/)00-", "section": 0, "promo": True},
            "course": {"title": title, "subtitle": subtitle, "description": desc, "level": level, "language": "en", "categorySlug": "security",
                       "taughtBy": "Tia", "quizzes": "from-captions", "objectives": objectives, "requirements": reqs, "priceCents": price, "comingSoon": True},
            "sections": secs, "related": related, "notes": notes, "watchGroups": watch}

SOON = "**Coming soon: this course is being planned and recorded.** You can read the full curriculum below and press \"Notify me\" to get one email when it opens. Until then it can't be bought and nothing is charged."
def premium_desc(C, K):
    return (f"Security is now part of every DevOps engineer's job, and AI is changing how that work is done. In this course you take one deliberately insecure application, ShopStack, and secure it step by step, from the first leaked key in its Git history to a signed, policy-checked, monitored deployment on {K}. Every module ends with a scan that proves the fix, and a security debt scoreboard you drive to zero.\n\n{SOON}\n\n"
            "## What you'll learn\n"
            "- **Threat modeling and secure coding:** STRIDE with AI drafting and people deciding, the OWASP Top 10 fixed with tests.\n"
            "- **The scanner toolbox, used properly:** Gitleaks, SonarQube Community Build, Semgrep, Trivy, Grype, Checkov, OWASP ZAP and Hadolint, and how to prioritise with CVSS, EPSS and KEV.\n"
            "- **Secrets done right:** OpenBao, External Secrets Operator, SOPS and Sealed Secrets, and what to do when a secret leaks.\n"
            "- **Kubernetes security in depth:** RBAC, Pod Security, NetworkPolicies with Cilium, Kyverno and OPA Gatekeeper, Kubescape, kube-bench and the Trivy Operator.\n"
            "- **Certificates and TLS end to end:** PKI, OpenSSL, cert-manager, mutual TLS and expiry monitoring.\n"
            "- **Supply chain and delivery:** SBOMs, VEX, Cosign signing, provenance, secure GitHub Actions and Argo CD.\n"
            f"- **{C} security:** identity, encryption, secrets, certificates, {K} and registry hardening, security monitoring and cost, backup and ransomware resilience.\n"
            "- **AI throughout, safely:** AI as reviewer and explainer, always checked by scanners, tests and people; plus how to secure AI applications and agents themselves.\n\n"
            f"## Who it's for\nDevOps engineers and developers who know Docker, Git, the Linux command line and Kubernetes basics, and have no security experience yet. You don't need the other cloud's course or account. The free Security Fundamentals course is optional preparation.\n\n"
            "## How you learn\nReal terminals, VS Code and browsers, labs you run locally for free and then on your own cloud account with budgets and cleanup scripts, downloadable code, slides and cheat sheets, quizzes, module assessments, a capstone and a certificate.")
reqs_p = ["Docker, Git and the Linux command line at a working level", "Kubernetes basics (pods, deployments, services, kubectl)", "Terraform basics help (the course recaps what it uses)", "A computer with 16 GB RAM for the full local lab (8 GB profile available)", "Your own cloud account for the cloud modules, with a budget alert (set up in the first lesson)"]
obj_p = lambda C, K: ["Threat-model an application and turn threats into tests and backlog items", "Find and fix vulnerabilities in code, dependencies, containers and infrastructure as code, and prove each fix with a scan", "Manage secrets with OpenBao and External Secrets Operator and respond to a leaked secret", f"Harden Kubernetes and {K} with RBAC, Pod Security, network policies, Kyverno and Gatekeeper", "Run PKI and TLS properly: certificates, cert-manager, mTLS and expiry monitoring", "Secure the supply chain and the pipeline with SBOMs, VEX, signing, provenance and approvals", f"Secure {C} identity, secrets, certificates, monitoring and backups", "Use AI safely as a security reviewer and secure AI applications and agents"]

def premium(p):
    C, K = ("AWS", "EKS") if p == "aws" else ("Azure", "AKS")
    order = course_order(p)
    return plan(f"devsecops-{p}", f"AI-Powered DevSecOps on {C}: From Beginner to Advanced",
                f"Secure a real application from Git to {K}: threat modeling, scanning, secrets, Kubernetes policy, PKI, supply chain and runtime, with AI as a careful reviewer.",
                premium_desc(C, K), "beginner", 9999, order, obj_p(C, K), reqs_p,
                [{"course": "devsecops-foundations", "reason": "Optional free preparation in plain language"}, {"course": f"terraform-{p}", "reason": f"Terraform on {C}, used by the infrastructure labs"}, {"course": "k9s", "reason": "Navigate and troubleshoot the clusters you secure"}, {"course": f"ai-for-devops-{p}", "reason": f"AI on {C} in depth, which the AI-security module builds on"}, {"course": "n8n-automation", "reason": "The full automation course behind the security notifications"}],
                ["40-devsecops-shared", f"4{1 if p == 'aws' else 2}-devsecops-{p}"],
                ["Owner brief 2026-11-28 (/home/tia/work/security-devseops-cps-course.md): PLANNING ONLY. Created as Coming soon only after the owner approves the plan; nothing is recorded or provisioned before that.", "Category `security` does not exist yet (owner decision); cover template not chosen yet (owner picks from rendered options, AGENTS rule 17).", "Shared lessons (40-devsecops-shared) are one recording used by both courses (§8d); progress, quizzes and certificates stay per course."])

json.dump(premium("aws"), open(f"{REPO}/courses/devsecops-aws/plan.json" if os.makedirs(f"{REPO}/courses/devsecops-aws", exist_ok=True) is None else "", "w"), indent=2, ensure_ascii=False)
json.dump(premium("azure"), open(f"{REPO}/courses/devsecops-azure/plan.json" if os.makedirs(f"{REPO}/courses/devsecops-azure", exist_ok=True) is None else "", "w"), indent=2, ensure_ascii=False)
os.makedirs(f"{REPO}/courses/devsecops-foundations", exist_ok=True)
fdesc = ("What does \"secure\" really mean? In about 80 minutes, with everyday examples and no technical background needed, you'll learn how passwords, codes on your phone, padlocks in your browser, secret keys, updates and safe AI use protect people and companies, and how teams build software that stays safe.\n\n" + SOON.replace("planned and recorded", "recorded") +
         "\n\n## What you'll learn\n- What security means: keeping things private, correct and available\n- Threats, weaknesses and risks, and why updates matter\n- Passwords, multi-factor sign-in and why secret keys must never be shared\n- Encryption, hashing and the padlock in your browser\n- Least privilege and Zero Trust, explained with a building\n- How DevSecOps adds safety at every step of building software\n- Using AI to understand security warnings, and what never to paste into it\n\n"
         "## Who it's for\nComplete beginners: no IT, coding or cloud experience needed. Everything happens in a web browser. If you later want a career in security engineering, the AI-Powered DevSecOps masterclasses on AWS and Azure are the next step.\n\n## Free, with a certificate\nShort lessons, simple quizzes, a printable glossary and checklist, and a certificate when you finish.")
json.dump(plan("devsecops-foundations", FREE["title"], FREE["subtitle"], fdesc, "beginner", 0,
               [(f"Module {i+1}", [r for r in free if r["module"] == f"F{i+1}"]) for i in range(3)],
               ["Explain confidentiality, integrity and availability with everyday examples", "Tell threats, vulnerabilities and risks apart", "Use strong sign-in with multi-factor authentication", "Understand encryption, hashing, certificates and the browser padlock", "Keep passwords, keys and tokens secret", "Apply least privilege and a simple security checklist at home and at work", "Use AI to explain security warnings without sharing private data"],
               ["A phone or computer with internet. Nothing else."],
               [{"course": "aie-2-safety", "reason": "Using AI safely in everyday life, the gentle companion course"}, {"course": "devsecops-aws", "reason": "The next step for a security career, on AWS"}, {"course": "devsecops-azure", "reason": "The next step for a security career, on Azure"}],
               ["39-devsecops-foundations"],
               ["Owner brief 2026-11-28: PLANNING ONLY; absolute-beginner level (§1a); Coming soon, free. Also an elective after AI for Everyone course 2.", "Category `security` and the cover are owner decisions."]),
          open(f"{REPO}/courses/devsecops-foundations/plan.json", "w"), indent=2, ensure_ascii=False)

# ---- summary numbers for docs/HTML ----
summ = {}
for p in ("aws", "azure"):
    o = course_order(p); rs = [r for _, x in o for r in x]
    summ[p] = (len(rs), mins(rs), sum(1 for r in rs if not r["planned"]))
summ["free"] = (len(free), mins(free), 0)
json.dump({"summ": summ, "shared": [len(shared), mins(shared)], "aws": [len(aws), mins(aws)], "azure": [len(azure), mins(azure)], "cr_last": cr - 1, "cr_lessons_last": last_lesson_cr}, open(f"{OUT}/_summary.json", "w"))

# ---- HTML review page ----
def lesson_li(r):
    tag = "reuse" if not r["planned"] else r["kind"]
    return f"<li><span class='t'>{html.escape(r['title'])}</span> <span class='d'>{r['min']} min</span> <span class='tag {tag}'>{tag}</span></li>"
def module_block(mid, rs, label=None):
    return f"<details><summary><b>{html.escape(label or mid)}</b> · {html.escape(rs[0]['mtitle'])} <span class='d'>{len(rs)} lessons · {mins(rs)} min</span></summary><ol>{''.join(lesson_li(r) for r in rs)}</ol></details>"
def course_section(title, sub, groups, total, price):
    return f"<section class='course'><div class='ch'><h3>{html.escape(title)}</h3><span class='price'>{price}</span></div><p class='meta'>{sub} · {total[0]} lessons · {hm(total[1])}{(' · ' + str(total[2]) + ' reused') if total[2] else ''}</p>{''.join(module_block(m, rs) for m, rs in groups)}</section>"
added = [("Welcome and your security lab (S00)", "Students need one setup, one app and one scoreboard before module 1, plus the safety and AI-redaction rules."),
         ("Threat modeling with AI (S24)", "Real teams start with 'what can go wrong'; STRIDE on ShopStack makes every later module purposeful."),
         ("Secure coding and the OWASP Top 10 (S25)", "Scanners find issues; developers need to fix them. Each fix is proved by a failing test first."),
         ("Leaked-secret response, signed commits (S03)", "The most common real incident; history rewrite, rotation and gitsign were missing."),
         ("Typosquatting, dependency confusion, VEX (S02/S05/S15)", "Modern supply-chain realities and noise reduction."),
         ("Incident response and tabletop (S26)", "Detection without response is half the job; runbooks and an AI-facilitated tabletop."),
         ("Compliance evidence and tooling cost (S21)", "Teams must show auditors evidence and budget their tools honestly."),
         ("Backup, recovery and ransomware resilience (A12/Z12)", "Cloud resilience basics: immutable backups and restore tests."),
         ("Training account safety (A00/Z00)", "Budgets, MFA and cleanup before the first cloud lab."),
         ("AI coding agents safely (S19)", "Permissions and deny lists for coding agents, now common in teams.")]
aws_o, az_o = course_order("aws"), course_order("azure")
page = f"""<title>DevSecOps Courses Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Schibsted+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#f4f5fa,#0c0f22);--surface:light-dark(#fff,#141834);--s2:light-dark(#eceef6,#1b2042);--line:light-dark(#d9dceb,#262c52);--ink:light-dark(#141833,#e8eaf7);--ink2:light-dark(#2d3252,#c9cce3);--muted:light-dark(#5a6079,#9599b8);--violet:light-dark(#4f3fb0,#9d8fff);--new:light-dark(#1d7a4a,#5fd39a);--adapt:light-dark(#9a5b00,#f2b450);--aws:light-dark(#b35c00,#ffb15c);--az:light-dark(#1659b8,#7ab4ff)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3{{font-family:"Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.02em;line-height:1.1;margin:0}}
.band{{padding-block:clamp(24px,3.5vw,48px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}}
.wrap{{max-width:1240px;margin:0 auto}}
h1{{font-size:clamp(32px,4.4vw,48px);font-weight:800;max-width:24ch}}
h2{{font-size:clamp(24px,2.6vw,30px);font-weight:800;margin-top:44px}}
h3{{font-size:19px;font-weight:800}}
.lead{{font-size:18px;color:var(--ink2);max-width:72ch;margin-top:12px}}
.ask{{margin-top:18px;padding:14px 16px;border:1px solid var(--line);border-left:4px solid var(--violet);background:var(--surface);border-radius:10px;max-width:900px}}
.facts{{display:grid;gap:12px;margin-top:24px;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr))}}
.fact{{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px}}
.fact b{{display:block;font:800 30px/1.05 "Schibsted Grotesk";letter-spacing:-.02em}}
.fact span{{color:var(--muted);font-size:14.5px}}
.arch{{margin-top:24px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;display:grid;gap:14px;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);align-items:center}}
.node{{border-radius:12px;padding:12px 14px;border:2px solid var(--line);background:var(--s2)}}
.node b{{display:block;font-family:"Schibsted Grotesk";font-size:16px}}
.node span{{font-size:14px;color:var(--muted)}}
.node.free{{border-style:dashed;border-color:var(--new)}}
.node.sh{{border-color:var(--violet)}}
.node.aws{{border-color:var(--aws)}}.node.az{{border-color:var(--az)}}
.stack{{display:grid;gap:10px}}
@media(max-width:760px){{.arch{{grid-template-columns:minmax(0,1fr)}}}}
.story{{display:grid;gap:10px;margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))}}
.step{{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px}}
.step b{{display:block}}.step span{{font-size:14.5px;color:var(--muted)}}
.course{{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin-top:16px}}
.ch{{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:baseline}}
.price{{font-weight:700;color:var(--violet);white-space:nowrap}}
.meta{{color:var(--muted);margin:.3rem 0 .6rem;font-size:15px}}
details{{border-top:1px solid var(--line);padding:6px 0}}
summary{{cursor:pointer;padding:4px 0}}
summary .d,li .d{{color:var(--muted);font-size:13.5px;white-space:nowrap}}
ol{{margin:6px 0 8px;padding-left:1.4rem}}
li{{padding:2px 0;font-size:15px}}
.tag{{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:0 7px;white-space:nowrap;background:var(--s2);color:var(--muted)}}
.tag.lab{{color:var(--new);background:color-mix(in srgb,var(--new) 13%,transparent)}}
.tag.reuse{{color:var(--adapt);background:color-mix(in srgb,var(--adapt) 15%,transparent)}}
.tag.intro{{color:var(--violet);background:color-mix(in srgb,var(--violet) 12%,transparent)}}
.two{{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));margin-top:14px}}
.box{{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px}}
.box ul{{margin:.4rem 0 0;padding-left:1.2rem}}.box li{{padding:3px 0}}
.scroll{{overflow-x:auto;margin-top:12px}}
table{{border-collapse:collapse;width:100%;background:var(--surface);border:1px solid var(--line);font-size:14.5px}}
th,td{{text-align:left;padding:8px 10px;border-top:1px solid var(--line);vertical-align:top}}
th{{background:var(--s2);font-size:13px;color:var(--muted);border-top:0}}
</style>
<div class="band"><div class="wrap">
<h1>DevSecOps courses: the plan</h1>
<p class="lead">Three courses from your brief: a free Security Fundamentals course for complete beginners, and two premium masterclasses, AI-Powered DevSecOps on AWS and on Azure. Both masterclasses are built around one real application students secure step by step, with AI as a careful reviewer in every module. Planning only: nothing is recorded, built or provisioned.</p>
<div class="ask"><b>What I need from you:</b> approve the plan (or cut modules), the prices (free / $99.99 / $99.99, bundle later?), the new "Security" category, and the decisions at the bottom. Then I create all three as Coming soon with their full curricula, and the video agent starts with the shared modules.</div>
<div class="facts">
<div class="fact"><b>{summ['free'][0]} lessons</b><span>free foundations · {hm(summ['free'][1])}</span></div>
<div class="fact"><b>{summ['aws'][0]} lessons</b><span>AWS masterclass · {hm(summ['aws'][1])}</span></div>
<div class="fact"><b>{summ['azure'][0]} lessons</b><span>Azure masterclass · {hm(summ['azure'][1])}</span></div>
<div class="fact"><b>{round(100*mins(shared)/summ['aws'][1])}%</b><span>shared between the two masterclasses (one recording)</span></div>
<div class="fact"><b>{sum(1 for r in shared+aws+azure if not r['planned'])}</b><span>existing videos reused as they are</span></div>
</div>
<div class="arch" aria-label="Course architecture">
<div class="node free"><b>Security Fundamentals for DevSecOps and AI</b><span>Free · absolute beginners · browser only · optional preparation, also an elective after AI for Everyone</span></div>
<div class="node sh"><b>Shared DevSecOps curriculum</b><span>{len(SHARED)} modules · {len(shared)} lessons · {hm(mins(shared))} · local labs, $0 · recorded once</span></div>
<div class="stack"><div class="node aws"><b>AWS masterclass · $99.99</b><span>+{len(aws)} AWS lessons · EKS capstone · own certificate</span></div><div class="node az"><b>Azure masterclass · $99.99</b><span>+{len(azure)} Azure lessons · AKS capstone · own certificate</span></div></div>
</div>
<h2>The hands-on project: secure ShopStack</h2>
<p class="lead">Students receive a small, deliberately insecure online shop (web, API, worker, Postgres, Redis) and secure it module by module. A scoreboard runs every scanner and shows the security debt; the capstone drives it to zero with documented exceptions.</p>
<div class="story">
<div class="step"><b>1 · It starts broken</b><span>A key leaked in Git history, vulnerable packages, SQL injection, root containers, an open security group, no network policies, no TLS.</span></div>
<div class="step"><b>2 · Find and fix, proved</b><span>Every module: scan, fix (AI drafts, a test or scanner proves), rescan. The scoreboard drops.</span></div>
<div class="step"><b>3 · Local, then cloud</b><span>Docker Compose → kind/Minikube for $0 → the student's own EKS or AKS with budgets and cleanup.</span></div>
<div class="step"><b>4 · Operate it</b><span>Signed images, synced secrets, policies, TLS, runtime alerts, DefectDojo and an AI report a human signs off.</span></div>
</div>
<h2>What I added beyond the brief, and why</h2>
<div class="scroll"><table><thead><tr><th>Addition</th><th>Why</th></tr></thead><tbody>{''.join(f'<tr><td><b>{html.escape(a)}</b></td><td>{html.escape(b)}</td></tr>' for a, b in added)}</tbody></table></div>
<h2>The courses</h2>
{course_section(FREE['title'], 'Free · absolute beginners', [(f'Module {i+1}', [r for r in free if r['module']==f'F{i+1}']) for i in range(3)], summ['free'], 'Free')}
{course_section('AI-Powered DevSecOps on AWS: From Beginner to Advanced', 'Technical beginner → advanced · shared modules plus AWS modules in teaching order', aws_o, summ['aws'], '$99.99')}
{course_section('AI-Powered DevSecOps on Azure: From Beginner to Advanced', 'Technical beginner → advanced · shared modules plus Azure modules in teaching order', az_o, summ['azure'], '$99.99')}
<h2>Tools, licences and cost (checked {CHECKED})</h2>
<div class="two">
<div class="box"><h3>Licences that matter</h3><ul>
<li><b>OpenBao {TOOLS['OpenBao'][0]}</b> (MPL-2.0) for the labs; <b>Vault {TOOLS['HashiCorp Vault'][0]}</b> is Business Source License, explained, not presented as open source.</li>
<li><b>SonarQube Community Build {TOOLS['SonarQube Community Build'][0]}</b> (LGPL-3.0); commercial editions are paid.</li>
<li><b>n8n {TOOLS['n8n'][0]}</b>: Sustainable Use License (fair-code), not open source.</li>
<li><b>OWASP Dependency-Check</b> moved to dependency-check/DependencyCheck ({TOOLS['OWASP Dependency-Check'][0]}); the old repo is archived.</li>
<li>Kyverno {TOOLS['Kyverno'][0]}, Gatekeeper {TOOLS['OPA Gatekeeper'][0]}, Trivy {TOOLS['Trivy'][0]}, Falco {TOOLS['Falco'][0]}, Cosign {TOOLS['Cosign'][0]}, cert-manager {TOOLS['cert-manager'][0]}, ESO {TOOLS['External Secrets Operator'][0]}: Apache-2.0, active.</li></ul></div>
<div class="box"><h3>Cost</h3><ul>
<li>Shared labs: <b>$0</b> on your own computer (16 GB RAM recommended, an 8 GB profile).</li>
<li>Cloud labs: small, per session, destroyed after; EKS/AKS clusters only during the lab.</li>
<li>Expensive services are demonstrated, not left running: AWS Private CA, Defender plans, Sentinel ingestion, GuardDuty/Inspector after the trial.</li>
<li>Exact prices are re-checked from the official pricing pages at recording and shown with the date.</li>
<li>AI: BYO key (cents per lab) or local Ollama ($0); sanitized data only.</li></ul></div>
</div>
<h2>Production waves (after approval)</h2>
<div class="scroll"><table><thead><tr><th>Wave</th><th>What</th><th>Why first</th></tr></thead><tbody>
<tr><td><b>1</b></td><td>ShopStack lab repo + scoreboard; S00–S06, S24, S25; free foundations in parallel</td><td>Everything later depends on the app and the scanner baseline; foundations are short and browser-only</td></tr>
<tr><td><b>2</b></td><td>S07–S10, S23, S11–S14</td><td>Secrets, IaC, PKI and Kubernetes security core</td></tr>
<tr><td><b>3</b></td><td>S15–S18, S26, S21, S19, S20, S22</td><td>Supply chain, delivery, runtime, response, AI</td></tr>
<tr><td><b>4</b></td><td>AWS modules, AWS capstone and intro</td><td>Provider-specific after the shared base</td></tr>
<tr><td><b>5</b></td><td>Azure modules, Azure capstone and intro</td><td>Same pattern, reusing everything shared</td></tr>
</tbody></table></div>
<h2>Decisions for you</h2>
<div class="box"><ul>
<li><b>Approve the plan</b>, or name modules to cut. Each masterclass is about {round(summ['aws'][1]/60)} hours; the alternative is splitting into Part 1 (core) and Part 2 (Kubernetes and cloud).</li>
<li><b>Prices:</b> free / $99.99 / $99.99 as proposed; the $169.99 bundle needs a bundle feature, so later.</li>
<li><b>New category "Security"</b> for all three courses.</li>
<li><b>Covers:</b> I'll render options in your approved style (K9s night-blueprint pattern, own colour and subject per course) for you to pick.</li>
<li><b>Cloud services shown in labs</b> that cost money after trials (GuardDuty, Inspector, Private CA, Defender, Sentinel): demonstrate briefly and delete, as planned?</li>
<li><b>Create as Coming soon now</b> (full curricula visible) or after more recording?</li>
</ul></div>
<p class="lead" style="font-size:15px">Full detail for agents in the repo: courses/devsecops/ (plan, four curricula with every lesson's objectives, tools and versions, research register, licence and cost matrix, reuse inventory, project architecture, folder table).</p>
</div></div>"""
os.makedirs("/tmp/claude-1000/-home-tia-work-ai-del-marketplace/13359087-cdf5-448c-b2c5-2b736e62e64f/scratchpad/devsecops", exist_ok=True)
open("/tmp/claude-1000/-home-tia-work-ai-del-marketplace/13359087-cdf5-448c-b2c5-2b736e62e64f/scratchpad/devsecops/devsecops-plan.html", "w").write(page)
print(json.dumps({"summ": summ, "shared": [len(shared), mins(shared)], "aws": [len(aws), mins(aws)], "azure": [len(azure), mins(azure)], "cr": [700, cr - 1], "reuse": {k: v[0] for k, v in REUSE.items()}}, indent=1))
