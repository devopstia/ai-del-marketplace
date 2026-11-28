"""Generate the objective maps, the prep-course plan, the four plan.json files, CR rows and the owner page.
Run from the repo root: python3 courses/certifications/generator/prep_gen.py <inventory.json> <html_out>
"""
import json, sys, html, re, os
sys.path.insert(0, os.path.dirname(__file__))
from prep_data import F, MAP, COURSES, M0, MOCK, MS_DURATION_SRC

ROOT = os.getcwd()
HERE = os.path.dirname(__file__)
CHECKED = '2026-11-28'
OBJ = json.load(open(os.path.join(HERE, 'objectives.json')))
INV = {x['folder']: x for x in json.load(open(sys.argv[1]))}
HTML_OUT = sys.argv[2]
SOURCES = {
 'AIF-C01': ['https://aws.amazon.com/certification/certified-ai-practitioner/',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-in-scope-services.html',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-out-of-scope-services.html'],
 'AIP-C01': ['https://aws.amazon.com/certification/certified-generative-ai-developer-professional/',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html',
             'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html'],
 'AI-901': ['https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901'],
 'AI-103': ['https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103'],
}
AWS_WEIGHTS = {'AIP-C01': {1: 31, 2: 26, 3: 20, 4: 12, 5: 11}}
STATUS = {'C': 'covered (recorded)', 'P': 'partly covered', 'L': 'covered by a planned lesson', 'G': 'gap'}
for c in COURSES.values():
    c['sections'][0] = ('Inside the official exam', M0)

def objectives(exam):
    for d in OBJ[exam]:
        for t in d['tasks']:
            for o in t['objectives']:
                yield d, t, o

def short_quote(t, n=150):
    t = re.sub(r'\s+', ' ', t)
    return t if len(t) <= n else t[:n].rsplit(' ', 1)[0] + ' …'

def refs(r):
    return [F[x] for x in r.split()] if r else []

def recorded(folder):
    return INV.get(folder, {}).get('recorded', False)

def split(exam):
    m = MOCK[exam]; w = m['weights']; t = sum(w.values()); n = m['questions']
    raw = {d: n * v / t for d, v in w.items()}; base = {d: int(x) for d, x in raw.items()}
    for d in sorted(raw, key=lambda d: raw[d] - base[d], reverse=True)[:n - sum(base.values())]:
        base[d] += 1
    return base

def mock_rows(exam):
    c = COURSES[exam]; m = MOCK[exam]; sp = split(exam)
    mix = ', '.join(f'D{d} {q}' for d, q in sp.items())
    rows = [dict(section='Final preparation', kind='mock', folder=f"{c['group']}/mock-exams/mock-{i}",
                 title=f"Mock exam {i}: {m['questions']} questions, {m['duration']} minutes, timed", objs=[],
                 note=f"Full-length timed mock, a distinct question set ({mix}); pass mark {m['passing']} on a {m['scale']} scale (estimate)", recorded=False)
            for i in range(1, 5)]
    rows.append(dict(section='Final preparation', kind='mock', folder=f"{c['group']}/mock-exams/random-practice",
                     title='Random practice exam from the question pool', objs=[],
                     note=f"Draws a fresh {m['questions']}-question exam with the same domain mix from the {m['pool']}-question practice pool", recorded=False))
    return rows

def lesson_rows(exam):
    c = COURSES[exam]; rows = []; n = 0
    for sec, lessons in c['sections']:
        if sec == 'Final preparation':
            rows += mock_rows(exam)
        for kind, ref, title, objs, note in lessons:
            if kind == 'new':
                folder = f"{c['group']}/{n:02d}-{c['code']}-{ref}"; n += 1
            else:
                folder = F[ref]
            rows.append(dict(section=sec, kind=kind, folder=folder, title=title, objs=objs, note=note,
                             recorded=kind == 'reuse' and recorded(folder)))
    return rows

def assigned(exam):
    a = {}
    for r in lesson_rows(exam):
        for o in r['objs']:
            a.setdefault(o, []).append(r)
    return a

# ---------- checks: every official objective is mapped and taught ----------
problems = []
for exam in OBJ:
    ids = [o['id'] for _, _, o in objectives(exam)]
    missing_map = [i for i in ids if i not in MAP[exam]]
    asg = assigned(exam)
    missing_lesson = [i for i in ids if i not in asg]
    extra = [i for i in MAP[exam] if i not in ids]
    if missing_map or missing_lesson or extra:
        problems.append(f'{exam}: unmapped {missing_map} untaught {missing_lesson} unknown {extra}')
if problems:
    print('\n'.join(problems)); sys.exit(1)

def stats(exam):
    out = {}
    for d, t, o in objectives(exam):
        s = MAP[exam][o['id']][0]
        k = out.setdefault(d['id'], {'title': d['title'], 'weight': d['weight'] or AWS_WEIGHTS.get(exam, {}).get(int(d['id'][1:])), 'C': 0, 'P': 0, 'L': 0, 'G': 0})
        k[s] += 1
    tot = {s: sum(v[s] for v in out.values()) for s in 'CPLG'}
    return out, tot

# ---------- objective maps ----------
os.makedirs('courses/certifications', exist_ok=True)
for exam in OBJ:
    c = COURSES[exam]; per, tot = stats(exam); n = sum(tot.values()); asg = assigned(exam)
    L = [f"# Objective map: {exam} ({c['title'].replace('Prepare for the ', '').replace(' Exam', '')})", '',
         f"Official sources (checked {CHECKED}; objectives quoted briefly for mapping only, read the full guide on the official site):"]
    L += [f'- {u}' for u in SOURCES[exam]]
    L += ['', f"**{n} official objectives.** Against DEL's existing content: {tot['C']} covered by recorded lessons, {tot['P']} partly covered, "
          f"{tot['L']} covered by approved planned lessons, {tot['G']} gaps. The prep course teaches every one (last column).", '',
          '| Domain | Weight | Objectives | Covered | Partly | Planned | Gap |', '|---|---|---|---|---|---|---|']
    for k, v in per.items():
        w = f"{v['weight']}%" if isinstance(v['weight'], int) else (v['weight'] or '—')
        L.append(f"| {k} {v['title']} | {w} | {sum(v[s] for s in 'CPLG')} | {v['C']} | {v['P']} | {v['L']} | {v['G']} |")
    L += ['', '| Id | Official objective (short quote) | Status | Existing / planned lessons | What is missing | Taught in the prep course by |', '|---|---|---|---|---|---|']
    for d, t, o in objectives(exam):
        s, r, note = MAP[exam][o['id']]
        les = '<br>'.join(f'`{f}`' for f in refs(r)) or '—'
        tl = '<br>'.join(f"`{x['folder']}`" for x in asg[o['id']])
        L.append(f"| {o['id']} | {short_quote(o['text']).replace('|', '/')} | {STATUS[s]} | {les} | {note or '—'} | {tl} |")
    open(f"courses/certifications/OBJECTIVE_MAP_{exam}.md", 'w').write('\n'.join(L) + '\n')

# ---------- plans ----------
DISCLAIMER = ('*Independent course by DevOps Easy Learning. Not affiliated with, sponsored or endorsed by Amazon Web Services or Microsoft. '
              'AWS and Microsoft names are used only to identify the exams. No pass guarantee; all practice questions are written by us, never taken from real exams.*')
def plan(exam):
    c = COURSES[exam]; rows = lesson_rows(exam); shorts = set(); sections = []
    cur = None
    for i, r in enumerate(rows):
        if cur is None or cur['title'] != r['section']:
            cur = {'title': r['section'], 'lessons': []}; sections.append(cur)
        short = re.sub(r'[:,(].*$', '', r['title']).strip()[:40]
        base, k = short, 2
        while short.lower() in shorts:
            short = f'{base} ({k})'; k += 1
        shorts.add(short.lower())
        if r['kind'] == 'mock':
            les = {'folder': r['folder'], 'title': r['title'], 'summary': r['note'] + '.', 'short': short, 'planned': True}
            cur['lessons'].append(les); continue
        les = {'folder': r['folder'], 'title': r['title'],
               'summary': (f"Covers official objectives {', '.join(r['objs'])}." if r['objs'] else (r['note'][:1].upper() + r['note'][1:] + '.' if r['note'] else 'Exam preparation.')),
               'short': short}
        if not r['recorded']:
            les['planned'] = True
        if i == 0:
            les['role'] = 'intro'; les['preview'] = True
        if i in (1, 3):
            les['preview'] = True
        cur['lessons'].append(les)
    desc = (f"**Coming soon.** You can read the full plan below and press Notify me to hear when it opens.\n\n"
            f"This course prepares you for the **{c['title'].replace('Prepare for the ', '').replace(' Exam', '')}** exam. It starts where the exam starts: "
            f"we open the official certification page and exam guide together, then teach **every published exam objective**, domain by domain, "
            f"with real demonstrations, a practice set after each domain and two timed mock exams written by us.\n\n"
            f"**Who it's for:** {c['audience']}\n\n**The exam (official facts, checked {CHECKED}):** {c['facts']}. Always confirm on the official page before you book.\n\n{DISCLAIMER}")
    return {
        'environment': 'staging', 'apiUrl': 'https://staging.ai-devopseasylearning.com/api',
        'environments': {'staging': {'apiUrl': 'https://staging.ai-devopseasylearning.com/api', 'priceCents': c['price']},
                         'production': {'apiUrl': 'https://ai-devopseasylearning.com/api', 'priceCents': c['price']}},
        'provider': 'DevOps Easy Learning', 'instructorName': 'DevOps Easy Learning',
        'sourceDir': '/mnt/c/Users/tiaje/Dropbox/AI-VIDEOS/ai-devops/videos',
        'intro': {'folderPattern': '(^|/)00-', 'section': 0, 'promo': True},
        'course': {'title': c['title'], 'subtitle': c['subtitle'], 'description': desc, 'level': c['level'], 'language': 'en',
                   'categorySlug': 'cloud-ai', 'taughtBy': 'Tia', 'quizzes': 'from-captions',
                   'objectives': [f"Know exactly what the official exam covers, from the official page and exam guide",
                                  f"Master every published objective, domain by domain",
                                  "Practise with domain question sets and two timed mock exams",
                                  "Walk into the exam with a checklist and a plan"],
                   'requirements': [c['audience'].split(':')[0] + ' level. ' + ('A free AWS account with a budget alert for the labs.' if exam.startswith('AI') and 'AWS' in c['title'] else 'A free Azure account with a budget alert for the labs.')],
                   'priceCents': c['price'], 'comingSoon': True},
        'related': [], 'notes': [f"Certification prep (owner 2026-11-28). Objective map: courses/certifications/OBJECTIVE_MAP_{exam}.md. "
                                 f"Module 0 = official-page walkthroughs (COURSE_STANDARD §4b). Category: proposal `certification-prep` (owner decision); `cloud-ai` until then."],
        'watchGroups': [c['group']], 'sections': sections}

for exam, c in COURSES.items():
    os.makedirs(f"courses/{c['slug']}", exist_ok=True)
    json.dump(plan(exam), open(f"courses/{c['slug']}/plan.json", 'w'), indent=2, ensure_ascii=False)

# ---------- prep plan doc + CR rows ----------
cr = 1100; crs = []; P = ['# Certification preparation courses: plan (owner 2026-11-28)', '',
     'Owner: the recommended prep courses "look great"; each must open with videos that walk through the **official** certification pages, '
     'and the curriculum must cover **every** published objective. Standard: docs/COURSE_STANDARD.md §4b, AGENTS rule 44.', '',
     f'Objectives extracted from the official pages on {CHECKED} (see OBJECTIVE_MAP_<exam>.md). Status legend: covered = a recorded lesson, '
     'partly = a recorded lesson missing part of the objective, planned = an approved planned lesson, gap = nothing yet.', '']
for exam, c in COURSES.items():
    per, tot = stats(exam); n = sum(tot.values()); rows = lesson_rows(exam)
    new = [r for r in rows if r['kind'] == 'new']; reuse = [r for r in rows if r['kind'] == 'reuse']
    P += [f"## {c['title']}", '', f"- Slug `{c['slug']}`, folder group `{c['group']}/`, price ${c['price']/100:.2f}, level {c['level']}.",
          f"- Official: {c['official']} · guide: {c['guide']}", f"- Exam facts ({CHECKED}): {c['facts']}.",
          f"- {n} objectives: {tot['C']} covered, {tot['P']} partly, {tot['L']} planned, {tot['G']} gaps before this course; after it, all {n} are taught.",
          f"- {len(rows)} video lessons: {len(new)} new, {len(reuse)} reused ({sum(1 for r in reuse if r['recorded'])} recorded, {sum(1 for r in reuse if not r['recorded'])} from approved plans).",
          f"- **Mock exams:** 4 distinct full-length timed mocks of {MOCK[exam]['questions']} questions / {MOCK[exam]['duration']} min, domain mix {split(exam)} "
          f"(by official weight), pass mark {MOCK[exam]['passing']} on {MOCK[exam]['scale']} (estimated scaled score), plus a {MOCK[exam]['pool']}-question practice pool for a random 5th exam. "
          f"Bank: {4*MOCK[exam]['questions']} + {MOCK[exam]['pool']} = {4*MOCK[exam]['questions']+MOCK[exam]['pool']} original questions. Source: {MOCK[exam]['src']}",
          '- Also: a practice set after each domain (module assessment) and an objective checklist PDF.', '',
          '| # | Section | Lesson | Folder | Objectives | Source |', '|---|---|---|---|---|---|']
    for i, r in enumerate(rows):
        src = 'new' if r['kind'] == 'new' else ('reuse (recorded)' if r['recorded'] else 'reuse (planned)')
        P.append(f"| {i} | {r['section']} | {r['title']} | `{r['folder']}` | {', '.join(r['objs']) or '—'} | {src} |")
        if r['kind'] == 'new':
            crs.append(f"| CR-{cr} | {c['title'].replace('Prepare for the ', 'Prep: ').replace(' Exam', '')} | {r['title']} | `{r['folder']}` | objectives {', '.join(r['objs']) or 'module 0 (official pages)'} | GEN | {CHECKED} | requested |"); cr += 1
    m = MOCK[exam]; nm = c['title'].replace('Prepare for the ', 'Prep: ').replace(' Exam', '')
    crs.append(f"| CR-{cr} | {nm} | Domain practice sets (one per domain) + objective checklist PDF | `{c['group']}/assessments/` | all objectives | GEN | {CHECKED} | requested |"); cr += 1
    for i in range(1, 5):
        crs.append(f"| CR-{cr} | {nm} | Mock exam {i}: {m['questions']} original questions, {m['duration']} min, domain mix {split(exam)} | `{c['group']}/mock-exams/mock-{i}.json` | every question tagged domain + objective id; distinct from the other mocks | GEN writes, UPLOAD validates | {CHECKED} | requested |"); cr += 1
    crs.append(f"| CR-{cr} | {nm} | Practice pool: {m['pool']} more original questions for the random 5th exam | `{c['group']}/mock-exams/pool.json` | all domains, no overlap with mocks 1–4 | GEN writes, UPLOAD validates | {CHECKED} | requested |"); cr += 1
    P.append('')
P += ['## Mock exams: rules (owner 2026-11-28)',
      '- At the end of every prep course, 4 different full-length mocks (at least 3–5), plus lesson quizzes and domain practice sets.',
      '- Original questions only, each tagged with its official domain and objective id (from OBJECTIVE_MAP_<exam>.md); never exam content or recalled questions.',
      '- Count, duration, difficulty and domain mix match the official structure (above, with sources). Microsoft publishes question counts only as "typically 40–60": we use 50 and say so.',
      '- Exam mode: timer, flag for review, no answers until submitted; randomised question and option order; review incorrect answers; retake.',
      '- Types: single answer, multiple response, scenario-based. Ordering / matching / interactive labs: future (when the platform supports them).',
      '- Every option explained (why right / why wrong) and a takeaway.',
      '- Results: per-domain breakdown against the passing score, scaled score shown as an **estimate**, and the lessons to revisit per weak objective (from the objective map).',
      '- Each mock is a distinct set: no question appears in two mocks; the pool feeds the random 5th exam only.',
      '- Who: GEN writes the banks; UPLOAD validates every question against the objective map (domain, objective id, distribution, no overlaps, explanations) before publishing.',
      '',
      '### Mock exam JSON (read by the platform exam mode)', '```json',
      '{"kind": "mock-exam", "exam": "AIF-C01", "title": "Mock exam 1", "durationMin": 90, "passingScore": 700, "scale": "100-1000",',
      ' "domainMix": {"D1": 13, "D2": 16, "D3": 18, "D4": 9, "D5": 9}, "randomizeQuestions": true, "randomizeOptions": true,',
      ' "questions": [{"id": "aif-m1-q001", "domain": "D1", "objective": "1.2.3", "type": "single",',
      '   "scenario": null, "q": "…", "options": ["…", "…", "…", "…"], "correct": 1,',
      '   "why": "…", "explanations": ["why A is wrong", "why B is right", "…", "…"], "takeaway": "…", "difficulty": "medium"}]}', '```',
      '`type` is `single` (correct = index), `multiple` (correct = array of indices) or `scenario` (a `scenario` text shared by one or more questions). Schema: `courses/certifications/mock-exam.schema.json`.', '',
      '## Timed mock exams (platform feature)', 'Assessments have no time limit today. The mocks need a per-assessment time limit (start time stored server-side, auto-submit at the end, '
      'remaining time shown, accessible extra-time setting). Small feature; build before the first prep course launches.', '',
      '## Waves', '1. AIF-C01 and AI-901 (most reuse, beginner demand).', '2. AIP-C01 (shares planned LLMOps / AI Ops lessons; record those first).', '3. AI-103 (most new vision, text, speech and extraction lessons).', '',
      '## Keeping it current', 'Re-check every objective on the official pages before recording, every 6 months, and whenever AWS or Microsoft announce a change '
      '(new version, retirement, weights, format, price). On a change: re-record the affected module-0 walkthroughs, update the objective map and the affected lessons '
      '(template row "official exam update" in CONTENT_REQUESTS).', '',
      '## Owner decisions', '- Category: new `certification-prep` or keep `cloud-ai`.', '- Approve the four courses (and prices $29.99 / $29.99 / $49.99 / $49.99).',
      '- Build the timed-mock feature.']
open('courses/certifications/PREP_COURSES_PLAN.md', 'w').write('\n'.join(P) + '\n')
crs.append(f"| CR-{cr} | (template) any prep course | **Official exam update**: AWS/Microsoft changed objectives, weights, format, price or retired the exam | module 0 lessons + affected lessons | re-check official pages; re-record module 0; update OBJECTIVE_MAP and lessons | UPLOAD → GEN | — | template |")
open(os.path.join(HERE, 'cr_rows.md'), 'w').write('\n'.join(crs) + '\n')

# ---------- owner HTML ----------
def e(s): return html.escape(str(s))
cards = []
for exam, c in COURSES.items():
    per, tot = stats(exam); n = sum(tot.values()); rows = lesson_rows(exam); asg = assigned(exam)
    bar = ''.join(f'<i class="s{s}" style="width:{tot[s]/n*100:.1f}%" title="{STATUS[s]}: {tot[s]}"></i>' for s in 'CPLG')
    doms = ''.join(f"<tr><td>{e(k)} {e(v['title'])}</td><td>{e(str(v['weight'])+'%' if isinstance(v['weight'], int) else v['weight'] or '—')}</td><td>{v['C']}</td><td>{v['P']}</td><td>{v['L']}</td><td>{v['G']}</td></tr>" for k, v in per.items())
    gaps = ''.join(f"<li><b>{e(o['id'])}</b> {e(short_quote(o['text'], 110))} → <span class='mut'>{e(', '.join(x['title'] for x in asg[o['id']]))}</span></li>"
                   for _, _, o in objectives(exam) if MAP[exam][o['id']][0] == 'G')
    secs = {}
    for r in rows: secs.setdefault(r['section'], []).append(r)
    cur = ''.join(f"<details><summary>{e(s)} <span class='mut'>· {len(rs)} lessons</span></summary><ol>" + ''.join(
        f"<li>{e(r['title'])} <span class='tag {'tn' if r['kind'] in ('new','mock') else ('tr' if r['recorded'] else 'tp')}'>{'mock exam' if r['kind']=='mock' else ('new' if r['kind']=='new' else ('reused' if r['recorded'] else 'planned'))}</span>"
        f"{' <span class=mut>· ' + e(', '.join(r['objs'])) + '</span>' if r['objs'] else ''}</li>" for r in rs) + '</ol></details>' for s, rs in secs.items())
    new = sum(1 for r in rows if r['kind'] == 'new')
    cards.append(f"""<section class="exam"><h2>{e(c['title'])}</h2>
<p class="meta">{e(c['facts'])} · <b>${c['price']/100:.2f}</b> · {e(c['level'])} · {len(rows)} lessons ({new} new)</p>
<div class="bar" aria-label="coverage">{bar}</div>
<p class="legend"><b>{n}</b> official objectives today: <span class="k sC"></span>{tot['C']} covered by recorded lessons · <span class="k sP"></span>{tot['P']} partly · <span class="k sL"></span>{tot['L']} in approved planned lessons · <span class="k sG"></span>{tot['G']} gaps. The prep course teaches all {n}.</p>
<div class="scroll"><table><thead><tr><th>Domain</th><th>Weight</th><th>Covered</th><th>Partly</th><th>Planned</th><th>Gap</th></tr></thead><tbody>{doms}</tbody></table></div>
<details><summary>The {tot['G']} gaps and the new lessons that close them</summary><ul class="gaps">{gaps or '<li>None</li>'}</ul></details>
<h3>Mock exams at the end</h3><p class="mut">4 distinct full-length timed mocks · {MOCK[exam]['questions']} questions · {MOCK[exam]['duration']} min · domain mix {e(', '.join(f'D{d} {q}' for d, q in split(exam).items()))} · pass {MOCK[exam]['passing']} on {MOCK[exam]['scale']} (estimate) · + a random 5th from a {MOCK[exam]['pool']}-question pool · bank {4*MOCK[exam]['questions']+MOCK[exam]['pool']} original questions.<br>Source: {e(MOCK[exam]['src'])}</p>
<h3>Curriculum</h3>{cur}
<p class="src">Official pages: {' · '.join(f'<a href="{e(u)}">{e(u.split("//")[1][:60])}</a>' for u in SOURCES[exam])} (checked {CHECKED})</p></section>""")
page = f"""<title>Certification Prep Plan</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Schibsted+Grotesk:wght@700;800&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#f4f5fa,#0c0f22);--s:light-dark(#fff,#141834);--l:light-dark(#d9dceb,#262c52);--ink:light-dark(#141833,#e8eaf7);--m:light-dark(#5a6079,#9599b8);--v:light-dark(#4f3fb0,#9d8fff);--c:light-dark(#1d7a4a,#5fd39a);--p:light-dark(#b07800,#f2b450);--pl:light-dark(#3b6fd4,#7fb0ff);--g:light-dark(#c2410c,#ff8a65)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:clip}}
.w{{max-width:1180px;margin:0 auto;padding-block:32px;padding-left:max(5vw,16px);padding-right:max(5vw,16px)}}
h1,h2,h3{{font-family:"Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.02em;line-height:1.15}}h1{{font-size:clamp(30px,4vw,44px);margin:0}}h2{{font-size:22px;margin:0 0 4px}}h3{{font-size:17px;margin:18px 0 6px}}
.lead{{color:var(--m);max-width:75ch}}.meta,.mut,.src{{color:var(--m);font-size:14.5px}}.src a{{color:var(--v)}}
.box,.exam{{background:var(--s);border:1px solid var(--l);border-radius:14px;padding:18px;margin-top:18px}}
.bar{{display:flex;height:14px;border-radius:99px;overflow:hidden;background:var(--l);margin-top:10px}}.bar i{{display:block}}
.sC{{background:var(--c)}}.sP{{background:var(--p)}}.sL{{background:var(--pl)}}.sG{{background:var(--g)}}.k{{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 4px 0 8px;vertical-align:middle}}
.scroll{{overflow-x:auto;margin-top:10px}}table{{border-collapse:collapse;width:100%;font-size:14.5px}}th,td{{text-align:left;padding:6px 8px;border-top:1px solid var(--l)}}th{{color:var(--m);font-size:13px}}
details{{margin-top:8px}}summary{{cursor:pointer;font-weight:700}}ol,ul{{margin:.4rem 0;padding-left:1.3rem}}li{{padding:2px 0;font-size:15px}}
.tag{{font-size:12px;font-weight:700;border-radius:99px;padding:0 7px}}.tn{{color:var(--g);background:color-mix(in srgb,var(--g) 13%,transparent)}}.tr{{color:var(--c);background:color-mix(in srgb,var(--c) 13%,transparent)}}.tp{{color:var(--pl);background:color-mix(in srgb,var(--pl) 13%,transparent)}}
.m0{{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));margin-top:10px}}.m0 div{{border:1px solid var(--l);border-radius:10px;padding:10px 12px}}
</style>
<div class="w"><h1>Certification prep: every official objective, mapped</h1>
<p class="lead">I read the official AWS exam guides and the Microsoft Learn study guides on {CHECKED} and mapped every published objective, one by one, to our lessons. The bars show real coverage today; each prep course then teaches every objective, adding new lessons for the gaps. Nothing is recorded or published until you approve.</p>
<div class="box"><h2>Module 0 in every prep course: the official exam, in the browser</h2>
<p class="mut">Real browser walkthroughs of the public official pages (no login), with the capture date shown, before any technical lesson. Re-recorded whenever AWS or Microsoft change the exam; re-checked before recording and every 6 months.</p>
<div class="m0"><div><b>0.1 The certification and who it is for</b><br><span class="mut">Purpose, target candidate, recommended knowledge, prerequisites</span></div>
<div><b>0.2 Objectives, domains and weights</b><br><span class="mut">Walked through on the official exam guide / study guide, in and out of scope</span></div>
<div><b>0.3 Format, scoring, registration, official resources</b><br><span class="mut">Duration, question types, passing score, Pearson VUE / online proctoring, retakes, official study guides</span></div>
<div><b>0.4 How this course maps to every objective</b><br><span class="mut">The objective checklist PDF with the official ids</span></div></div></div>
{''.join(cards)}
<div class="box"><h2>Decisions for you</h2><ul><li>Approve the four courses at $29.99 / $29.99 / $49.99 / $49.99 (they go on the site as Coming soon).</li>
<li>Category: a new "Certification prep" category, or keep them in Cloud AI.</li><li>The exam mode (timer, flag for review, per-domain results, recommended lessons) is being built for these mocks.</li></ul>
<p class="mut">Every course page carries: independent course, not affiliated with or endorsed by AWS or Microsoft; no logos or badges; no pass guarantee; all practice questions written by us.</p></div></div>"""
open(HTML_OUT, 'w').write(page)
json.dump({'$schema': 'https://json-schema.org/draft/2020-12/schema', 'title': 'DEL mock exam', 'type': 'object',
 'required': ['kind', 'durationMin', 'passingScore', 'scale', 'questions'],
 'properties': {'kind': {'const': 'mock-exam'}, 'exam': {'type': 'string'}, 'title': {'type': 'string'}, 'durationMin': {'type': 'integer', 'minimum': 1},
  'passingScore': {'type': 'integer'}, 'scale': {'type': 'string'}, 'domainMix': {'type': 'object'}, 'randomizeQuestions': {'type': 'boolean'}, 'randomizeOptions': {'type': 'boolean'},
  'questions': {'type': 'array', 'minItems': 1, 'items': {'type': 'object', 'required': ['id', 'domain', 'objective', 'type', 'q', 'options', 'correct', 'why', 'explanations', 'takeaway', 'difficulty'],
   'properties': {'id': {'type': 'string'}, 'domain': {'type': 'string'}, 'objective': {'type': 'string'}, 'type': {'enum': ['single', 'multiple', 'scenario']},
    'scenario': {'type': ['string', 'null']}, 'q': {'type': 'string'}, 'options': {'type': 'array', 'minItems': 2, 'items': {'type': 'string'}},
    'correct': {'oneOf': [{'type': 'integer'}, {'type': 'array', 'items': {'type': 'integer'}, 'minItems': 2}]},
    'why': {'type': 'string'}, 'explanations': {'type': 'array', 'items': {'type': 'string'}}, 'takeaway': {'type': 'string'},
    'difficulty': {'enum': ['easy', 'medium', 'hard']}}}}}}, open('courses/certifications/mock-exam.schema.json', 'w'), indent=1)
for exam in OBJ:
    per, tot = stats(exam); rows = lesson_rows(exam)
    print(exam, sum(tot.values()), tot, 'lessons', len(rows), 'new', sum(1 for r in rows if r['kind'] == 'new'))
