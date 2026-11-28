"""Generates the three DEL pricing-page prototypes (design/pricing/*.html). Demo only: no payments, no network calls."""
import json

SP = '/tmp/claude-1000/-home-tia-work-ai-del-marketplace/13359087-cdf5-448c-b2c5-2b736e62e64f/scratchpad'
OUT = '/home/tia/work/ai-del-marketplace/design/pricing/'
courses = json.load(open(SP + '/catalog_img.json'))

CONFIG = {
    "note": "Illustrative prices pending owner approval. Demo prototype: no payment, no account is created.",
    "currency": "USD",
    "plans": {
        "free": {"name": "DEL Free", "price": 0},
        "allAccess": {"name": "DEL All-Access", "monthly": 29.99, "annual": 249.99,
                       "launch": {"monthly": 24.99, "annual": 199.99, "terms": "Proposed launch offer: applies to the first billing term only, then renews at the regular price. Not approved."}},
        "payPerCourse": {"name": "Pay Per Course", "accessMonths": 12},
    },
    "courses": courses,
}

LOGO = ('<svg viewBox="0 0 120 60" class="mark" aria-hidden="true" fill="none">'
        '<path d="M60,30 C48,14 34,8 22,10 C10,12 4,22 4,30 C4,38 10,48 22,50 C34,52 48,46 60,30" stroke="var(--violet)" stroke-width="10" stroke-linecap="round"/>'
        '<path d="M60,30 C72,46 86,52 98,50 C110,48 116,38 116,30 C116,22 110,12 98,10 C86,8 72,14 60,30" stroke="var(--cyan)" stroke-width="10" stroke-linecap="round"/>'
        '<path d="M50,17 L60,30" stroke="var(--violet)" stroke-width="10" stroke-linecap="round"/></svg>')

BASE_CSS = r"""
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.6 "Atkinson Hyperlegible Next",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"Schibsted Grotesk",system-ui,sans-serif;letter-spacing:-.02em;line-height:1.12;margin:0}
a{color:var(--violet)}
.wrap{max-width:1200px;margin:0 auto;padding-left:max(4vw,16px);padding-right:max(4vw,16px)}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
:focus-visible{outline:3px solid color-mix(in srgb,var(--violet) 55%,transparent);outline-offset:2px;border-radius:6px}
header.site{border-bottom:1px solid var(--line);background:var(--surface)}
header.site .wrap{display:flex;align-items:center;gap:18px;min-height:64px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);font:800 1rem "Schibsted Grotesk"}
.mark{width:44px;height:22px}
nav.main{display:flex;gap:18px;margin-left:auto;align-items:center;flex-wrap:wrap}
nav.main a{color:var(--ink-2);text-decoration:none;font-weight:600;font-size:.95rem}
nav.main a[aria-current=page]{color:var(--violet)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 18px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:700 .95rem "Atkinson Hyperlegible Next",sans-serif;cursor:pointer;text-decoration:none}
.btn.primary{background:var(--violet);border-color:var(--violet);color:var(--on-violet)}
.btn:hover{border-color:var(--violet)}
.theme{min-height:36px;padding:0 12px;font-size:.85rem}
.demo-banner{background:var(--surface-2);color:var(--ink-2);font-size:.85rem;text-align:center;padding:6px 16px}
.toggle{display:inline-flex;border:1px solid var(--line);border-radius:999px;padding:4px;background:var(--surface)}
.toggle button{border:0;background:transparent;color:var(--ink-2);font:700 .92rem "Atkinson Hyperlegible Next";padding:8px 16px;border-radius:999px;cursor:pointer;min-height:40px}
.toggle button[aria-pressed=true]{background:var(--violet);color:var(--on-violet)}
.switch{display:inline-flex;align-items:center;gap:10px;font-size:.9rem;color:var(--ink-2);cursor:pointer}
.switch input{width:20px;height:20px;accent-color:var(--violet)}
.price{font:800 clamp(2rem,4vw,2.6rem)/1 "Schibsted Grotesk";letter-spacing:-.02em}
#ppRange{white-space:nowrap;font-size:clamp(1.5rem,2.6vw,2.1rem)}
.billing{font-size:.92rem;color:var(--ink-2)}
.muted{color:var(--muted)}
.pill{display:inline-block;font-size:.78rem;font-weight:700;border-radius:999px;padding:2px 10px;border:1px solid var(--line);color:var(--ink-2)}
.pill.inc{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,transparent)}
.pill.soon{color:var(--soon);border-color:color-mix(in srgb,var(--soon) 45%,transparent)}
.pill.free{color:var(--violet);border-color:color-mix(in srgb,var(--violet) 45%,transparent)}
ul.feat{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:8px}
ul.feat li{display:grid;grid-template-columns:20px minmax(0,1fr);gap:8px;font-size:.95rem}
ul.feat li::before{content:"✓";color:var(--ok);font-weight:800}
ul.feat li.no::before{content:"–";color:var(--muted)}
ul.feat li.later::before{content:"◷";color:var(--soon)}
table.cmp{width:100%;border-collapse:collapse;font-size:.95rem;background:var(--surface)}
table.cmp th,table.cmp td{border-top:1px solid var(--line);padding:11px 12px;text-align:left;vertical-align:top}
table.cmp thead th{border-top:0;font-size:.85rem;color:var(--muted)}
table.cmp td:not(:first-child){text-align:center}
.scroll{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
.courses{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))}
.ccard{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.ccard img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:var(--surface-2)}
.ccard .b{padding:10px 12px;display:grid;gap:6px;font-size:.9rem}
.ccard .t{font-weight:700;line-height:1.3}
.calc{display:grid;gap:18px}
.calc label.row{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface);cursor:pointer}
.calc input{width:20px;height:20px;accent-color:var(--violet)}
.result{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:18px}
.result .big{font:800 1.6rem "Schibsted Grotesk"}
details{border-top:1px solid var(--line);padding:4px 0}
details summary{cursor:pointer;font-weight:700;padding:12px 0;list-style:none;display:flex;justify-content:space-between;gap:12px}
details summary::after{content:"+";color:var(--violet);font-weight:800}
details[open] summary::after{content:"–"}
details p{margin:0 0 12px;color:var(--ink-2)}
footer.site{border-top:1px solid var(--line);margin-top:56px;background:var(--surface)}
footer.site .wrap{padding-block:26px;display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;color:var(--muted);font-size:.9rem}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--paper);padding:12px 18px;border-radius:12px;font-weight:700;max-width:min(92vw,520px);box-shadow:0 8px 30px rgba(0,0,0,.2)}
.toast[hidden]{display:none}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
"""

TOKENS_LIGHT = "--paper:#f4f5fa;--surface:#ffffff;--surface-2:#eceef6;--line:#d9dceb;--ink:#141833;--ink-2:#2d3252;--muted:#5a6079;--violet:#4f3fb0;--cyan:#1f8fc2;--on-violet:#ffffff;--ok:#16794a;--soon:#9a5b00;"
TOKENS_DARK = "--paper:#0c0f22;--surface:#141834;--surface-2:#1b2042;--line:#262c52;--ink:#e8eaf7;--ink-2:#c9cce3;--muted:#9599b8;--violet:#9d8fff;--cyan:#6fd3ff;--on-violet:#0c0f22;--ok:#5fd39a;--soon:#f2b450;"

def theme_css(light, dark, default_dark=False):
    first, second = (dark, light) if default_dark else (light, dark)
    alt = 'light' if default_dark else 'dark'
    q = '(prefers-color-scheme: light)' if default_dark else '(prefers-color-scheme: dark)'
    return (f":root{{color-scheme:{'dark' if default_dark else 'light'};{first}}}"
            f"@media {q}{{:root:not([data-theme=\"{'dark' if default_dark else 'light'}\"]){{color-scheme:{alt};{second}}}}}"
            f":root[data-theme=\"light\"]{{color-scheme:light;{light}}}:root[data-theme=\"dark\"]{{color-scheme:dark;{dark}}}")

def header():
    return f'''<div class="demo-banner">Design prototype · prices are illustrative and pending owner approval · no payment or account is created</div>
<header class="site"><div class="wrap">
<a class="brand" href="#top" aria-label="DevOps Easy Learning home">{LOGO}<span>DevOps Easy Learning</span></a>
<nav class="main" aria-label="Main"><a href="#courses">Browse courses</a><a href="#top" aria-current="page">Pricing</a><a href="#faq">Help</a>
<button class="btn theme" type="button" id="themeBtn" aria-label="Switch colour theme">Theme</button>
<a class="btn" href="#plans" data-demo="Sign in (demo)">Log in</a></nav></div></header>'''

def faq():
    items = [
        ("What does All-Access include?", "Every eligible premium course while your membership is active, including new eligible releases. Free courses stay free for everyone. Courses marked \"Individual purchase only\" or \"Coming soon\" are not included until they are eligible and launched."),
        ("Monthly or annual: what is the difference?", "The benefits are the same. Monthly is billed every month; annual is billed once a year for the year ahead. The monthly figure shown under the annual plan is only a comparison, not a monthly charge."),
        ("How do I cancel, and what happens after?", "Cancel anytime from your account. You keep access until the end of the period you already paid for; nothing renews after that. Your progress is kept and comes back if you subscribe again."),
        ("Refunds", "Membership refunds follow the membership refund policy (to be approved). They are separate from the course refund rules for individual purchases."),
        ("I already bought a course. What changes?", "Nothing. Courses you bought keep their 12-month access whether or not you have a membership, and you are never charged twice for them."),
        ("Do I keep my certificates?", "Yes. A certificate you earned stays valid and verifiable even after a membership ends."),
        ("Are cloud, AI tool or exam fees included?", "No. Some labs use your own AWS or Azure account or an AI provider key, and certification exams are paid to AWS or Microsoft. Each course says what it needs and how to keep costs low."),
        ("Is a DEL certificate the same as an AWS or Microsoft certification?", "No. DEL certificates show you completed a DEL course. Vendor certifications are earned by passing the vendor's own exam; our prep courses help you prepare for it."),
    ]
    return '<div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in items) + '</div>'

COMPARE_ROWS = [
    ("Free courses", "yes", "yes", "yes"),
    ("Premium courses", "no", "Eligible courses while active", "The courses you buy"),
    ("Access length", "Unlimited", "While membership is active", "12 months per course"),
    ("Downloadable slides and labs", "In free courses", "Yes", "In purchased courses"),
    ("Quizzes and assessments", "Yes", "Yes", "Yes"),
    ("Certificates of completion", "Yes", "Yes", "Yes"),
    ("Certification mock exams", "—", "Coming soon", "Coming soon"),
    ("New eligible releases", "Free ones", "Included", "Buy separately"),
    ("Recurring billing", "None", "Monthly or annual", "None (one-time)"),
    ("Independent instructors' courses", "Their free courses", "Only if the instructor opts in (later phase)", "Yes"),
]

def compare():
    rows = ''.join(f'<tr><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>' for r in COMPARE_ROWS)
    return f'<div class="scroll"><table class="cmp"><caption class="sr">Plan comparison</caption><thead><tr><th scope="col">Feature</th><th scope="col">DEL Free</th><th scope="col">DEL All-Access</th><th scope="col">Pay Per Course</th></tr></thead><tbody>{rows}</tbody></table></div>'

def cards(style):
    free = '''<article class="plan" aria-labelledby="pf"><h3 id="pf">DEL Free</h3><p class="muted">Start learning with no payment.</p>
<div><span class="price">$0</span></div><p class="billing">No card needed</p>
<a class="btn" href="#courses" data-demo="Sign up free (demo)">Sign up free</a>
<ul class="feat"><li>All free courses, including AI for Everyone</li><li>Quizzes, slides and certificates in free courses</li><li class="no">Premium courses</li></ul></article>'''
    aa = '''<article class="plan featured" aria-labelledby="pa"><div class="tag">Best for several courses</div><h3 id="pa">DEL All-Access</h3><p class="muted">Every eligible premium course while you're a member.</p>
<div><span class="price" id="aaPrice">$249.99</span> <span class="billing" id="aaUnit">/year</span></div><p class="billing" id="aaBill">Billed $249.99 once a year · about $20.83 a month</p>
<p class="billing" id="aaLaunch" hidden></p>
<a class="btn primary" href="#calc" data-demo="Start All-Access (demo, no payment)">Start All-Access</a>
<ul class="feat"><li>Eligible premium courses and new eligible releases</li><li>Labs, slides, quizzes and assessments</li><li>Certificates you keep</li><li class="later">Certification mock exams (coming soon)</li></ul>
<p class="billing honest" id="aaHonest"></p></article>'''
    ppc = '''<article class="plan" aria-labelledby="pp"><h3 id="pp">Pay Per Course</h3><p class="muted">Buy only the course you need.</p>
<div><span class="price" id="ppRange">$29.99–$99.99</span></div><p class="billing">One-time price per course · 12 months access</p>
<a class="btn" href="#courses" data-demo="Browse courses (demo)">Browse courses</a>
<ul class="feat"><li>12 months of access per course</li><li>No recurring payment</li><li>Courses from independent instructors too</li></ul></article>'''
    return f'<div class="plans">{free}{aa}{ppc}</div>'

def billing_controls():
    return '''<div class="controls"><div class="toggle" role="group" aria-label="All-Access billing"><button type="button" id="bMonthly" aria-pressed="false">Monthly</button><button type="button" id="bAnnual" aria-pressed="true">Annual</button></div>
<label class="switch"><input type="checkbox" id="launchSw"> Show the proposed launch offer (not approved)</label></div>'''

def courses_section():
    return '''<h2 id="courses-h">Courses</h2><p class="muted">Live catalogue on 2026-11-28. Only published courses count toward what's included today.</p>
<h3 class="sub">Available now</h3><div class="courses" id="liveCourses"></div>
<h3 class="sub">Coming soon <span class="muted" style="font-weight:600;font-size:.9rem">not counted, not for sale yet</span></h3><div class="courses" id="soonCourses"></div>'''

def calc_section():
    return '''<h2 id="calc-h">Does All-Access save you money?</h2>
<p class="muted">Tick the courses you'd take in a year. Prices are today's individual prices (illustrative, pending owner approval).</p>
<div class="calc"><div class="calcGrid"><div id="calcList" role="group" aria-labelledby="calc-h"></div>
<div class="result" aria-live="polite"><div class="muted">Buying these separately</div><div class="big" id="sumBuy">$0.00</div>
<div class="muted" style="margin-top:8px">All-Access for a year</div><div class="big" id="sumAA">$249.99</div>
<p id="verdict" style="margin:12px 0 0;font-weight:700"></p>
<label class="switch" style="margin-top:12px"><input type="checkbox" id="incSoon"> Also show Coming soon courses (projection only)</label>
<p class="muted" style="font-size:.85rem;margin:10px 0 0">Individual purchases give 12 months of access per course; All-Access gives access while your membership is active.</p></div></div></div>'''

JS = r"""
const CONFIG = __CONFIG__;
(function(){
  const $ = (id) => document.getElementById(id);
  const money = (n) => '$' + n.toFixed(2);
  const A = CONFIG.plans.allAccess;
  let annual = true, launch = false;
  const live = CONFIG.courses.filter(c => c.status === 'live');
  const soon = CONFIG.courses.filter(c => c.status === 'soon');
  const paidLive = live.filter(c => !c.free);
  const esc = (s) => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function priceText(c){ return c.free ? 'Free' : money(c.price); }
  function badge(c){ if (c.status==='soon') return '<span class="pill soon">Coming soon</span>'; if (c.free) return '<span class="pill free">Free</span>'; return '<span class="pill inc">Included with All-Access</span>'; }
  function card(c){ return `<article class="ccard">${c.cover?`<img src="${c.cover}" alt="" loading="lazy">`:''}<div class="b"><div class="t">${esc(c.title)}</div><div>${badge(c)}</div><div class="muted">${c.status==='soon'?'Proposed price ':''}${priceText(c)}${c.status==='live'&&!c.free?' · or included':''}</div></div></article>`; }
  $('liveCourses').innerHTML = live.map(card).join('');
  $('soonCourses').innerHTML = soon.map(card).join('');
  const prices = paidLive.map(c=>c.price); if (prices.length) $('ppRange').textContent = money(Math.min(...prices)) + '–' + money(Math.max(...prices));
  function aaYear(){ const m = launch ? A.launch.monthly : A.monthly, y = launch ? A.launch.annual : A.annual; return annual ? y : m*12; }
  function render(){
    const m = launch ? A.launch.monthly : A.monthly, y = launch ? A.launch.annual : A.annual;
    $('bMonthly').setAttribute('aria-pressed', String(!annual)); $('bAnnual').setAttribute('aria-pressed', String(annual));
    if (annual){ $('aaPrice').textContent = money(y); $('aaUnit').textContent = '/year'; $('aaBill').textContent = `Billed ${money(y)} once a year · about ${money(y/12)} a month`; }
    else { $('aaPrice').textContent = money(m); $('aaUnit').textContent = '/month'; const save = A.monthly*12 - A.annual; $('aaBill').textContent = `Billed ${money(m)} every month · annual saves ${money(save)} a year at regular prices`; }
    $('aaLaunch').hidden = !launch; $('aaLaunch').textContent = launch ? A.launch.terms + ` Regular price ${annual?money(A.annual)+'/year':money(A.monthly)+'/month'}.` : '';
    const liveSum = paidLive.reduce((s,c)=>s+c.price,0);
    $('aaHonest').textContent = `Today ${paidLive.length} premium courses are published (${money(liveSum)} if bought separately). More are coming soon.`;
    calc();
  }
  function calc(){
    const inc = $('incSoon').checked;
    const pool = paidLive.concat(inc ? soon.filter(c=>!c.free) : []);
    const prev = new Set([...document.querySelectorAll('#calcList input:checked')].map(i=>i.value));
    const first = !document.querySelector('#calcList input');
    $('calcList').innerHTML = pool.map(c => `<label class="row"><input type="checkbox" value="${esc(c.slug)}" ${(first||prev.has(c.slug))&&c.status==='live'||prev.has(c.slug)?'checked':''}><span>${esc(c.title)}${c.status==='soon'?' <span class="pill soon">Coming soon</span>':''}</span><b>${money(c.price)}</b></label>`).join('');
    $('calcList').querySelectorAll('input').forEach(i => i.addEventListener('change', sums));
    sums();
  }
  function sums(){
    const sel = new Set([...document.querySelectorAll('#calcList input:checked')].map(i=>i.value));
    const buy = CONFIG.courses.filter(c=>sel.has(c.slug)).reduce((s,c)=>s+c.price,0);
    const aa = aaYear();
    $('sumBuy').textContent = money(buy); $('sumAA').textContent = money(aa) + (annual?'':' (12 monthly payments)');
    const soonSel = CONFIG.courses.some(c=>sel.has(c.slug)&&c.status==='soon');
    const d = buy - aa;
    $('verdict').textContent = sel.size===0 ? 'Tick at least one course.' : d > 0 ? `All-Access would save about ${money(d)}${soonSel?' (projection: includes courses that are not available yet)':''}.` : `Buying separately is cheaper by ${money(-d)}. Pay Per Course is the better choice for these.`;
  }
  $('bMonthly').addEventListener('click', ()=>{annual=false;render();});
  $('bAnnual').addEventListener('click', ()=>{annual=true;render();});
  $('launchSw').addEventListener('change', e=>{launch=e.target.checked;render();});
  $('incSoon').addEventListener('change', calc);
  const toast = $('toast'); let t;
  document.querySelectorAll('[data-demo]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); toast.textContent = a.dataset.demo + ' — prototype only, nothing happens.'; toast.hidden = false; clearTimeout(t); t = setTimeout(()=>toast.hidden = true, 3200); }));
  const root = document.documentElement;
  try { const s = localStorage.getItem('del-pricing-theme'); if (s) root.dataset.theme = s; } catch(e){}
  $('themeBtn').addEventListener('click', () => { const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; root.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('del-pricing-theme', root.dataset.theme); } catch(e){} });
  render();
})();
"""

DESIGNS = {
 "01-modern-saas.html": dict(title="Pricing · Modern SaaS", default_dark=False, css=r"""
.hero{padding:56px 0 24px;text-align:center}.hero h1{font-size:clamp(2rem,4.6vw,3.2rem);font-weight:800}.hero p{max-width:62ch;margin:14px auto 0;color:var(--ink-2);font-size:1.08rem}
.controls{display:flex;flex-direction:column;align-items:center;gap:12px;margin:26px 0 30px}
.plans{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:stretch}
.plan{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:6px;position:relative}
.plan .btn{margin-top:12px}.plan.featured{border:2px solid var(--violet)}
.tag{position:absolute;top:-12px;left:24px;background:var(--violet);color:var(--on-violet);font-size:.78rem;font-weight:800;padding:3px 10px;border-radius:999px}
.honest{margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}
section{margin-top:64px}h2{font-size:clamp(1.5rem,2.6vw,2rem)}h3.sub{font-size:1.1rem;margin:22px 0 12px}
.calcGrid{display:grid;gap:18px;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start}#calcList{display:grid;gap:8px}
@media(max-width:760px){.calcGrid{grid-template-columns:minmax(0,1fr)}}
""", order=["hero","controls","cards","compare","courses","calc","faq"]),
 "02-dark-premium.html": dict(title="Pricing · Dark Premium", default_dark=True, css=r"""
body{background:radial-gradient(1200px 500px at 50% -120px,color-mix(in srgb,var(--violet) 18%,transparent),transparent 70%) var(--paper)}
.hero{padding:64px 0 18px}.hero h1{font-size:clamp(2.1rem,5vw,3.5rem);font-weight:800;max-width:18ch}.hero p{max-width:60ch;color:var(--ink-2);font-size:1.08rem;margin-top:14px}
.controls{display:flex;flex-wrap:wrap;align-items:center;gap:16px;margin:26px 0}
.plans{display:grid;gap:16px;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr);align-items:stretch}
@media(max-width:900px){.plans{grid-template-columns:minmax(0,1fr)}}
.plan{background:color-mix(in srgb,var(--surface) 92%,transparent);border:1px solid var(--line);border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:6px}
.plan.featured{border-color:color-mix(in srgb,var(--violet) 70%,var(--line));box-shadow:0 0 0 1px color-mix(in srgb,var(--violet) 40%,transparent),0 18px 50px -20px color-mix(in srgb,var(--violet) 55%,transparent)}
.plan .btn{margin-top:12px}.tag{align-self:flex-start;font-size:.78rem;font-weight:800;color:var(--violet);border:1px solid color-mix(in srgb,var(--violet) 50%,transparent);padding:2px 10px;border-radius:999px;margin-bottom:6px}
.honest{margin-top:auto;padding-top:12px;border-top:1px dashed var(--line)}
section{margin-top:60px}h2{font-size:clamp(1.5rem,2.6vw,2rem)}h3.sub{font-size:1.1rem;margin:22px 0 12px}
.calcGrid{display:grid;gap:18px;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start}#calcList{display:grid;gap:8px}
@media(max-width:760px){.calcGrid{grid-template-columns:minmax(0,1fr)}}
""", order=["hero","controls","cards","courses","calc","compare","faq"]),
 "03-editorial-marketplace.html": dict(title="Pricing · Editorial Marketplace", default_dark=False, css=r"""
.hero{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:28px;align-items:end;padding:52px 0 18px;border-bottom:1px solid var(--line)}
.hero h1{font-size:clamp(2rem,4.4vw,3.1rem);font-weight:800}.hero p{color:var(--ink-2);font-size:1.05rem;margin:0}
@media(max-width:820px){.hero{grid-template-columns:minmax(0,1fr)}}
.controls{display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:22px 0}
.plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--line);border-radius:16px;background:var(--surface);overflow:hidden}
@media(max-width:900px){.plans{grid-template-columns:minmax(0,1fr)}}
.plan{padding:24px;display:flex;flex-direction:column;gap:6px;border-left:1px solid var(--line)}.plan:first-child{border-left:0}
@media(max-width:900px){.plan{border-left:0;border-top:1px solid var(--line)}.plan:first-child{border-top:0}}
.plan.featured{background:color-mix(in srgb,var(--violet) 7%,var(--surface))}.plan .btn{margin-top:12px}
.tag{font-size:.8rem;font-weight:800;color:var(--violet)}.honest{margin-top:auto;padding-top:12px}
section{margin-top:56px}h2{font-size:clamp(1.5rem,2.6vw,2rem)}h3.sub{font-size:1.1rem;margin:22px 0 12px}
.calcGrid{display:grid;gap:18px;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:start}#calcList{display:grid;gap:8px}
@media(max-width:760px){.calcGrid{grid-template-columns:minmax(0,1fr)}}
""", order=["hero","calc","controls","cards","courses","compare","faq"]),
}

HERO = {
 "01-modern-saas.html": '<div class="hero"><h1>Learn AI, DevOps and cloud by doing</h1><p>Start free, buy a single course, or join All-Access for every eligible premium course. Pick what fits how much you plan to learn.</p></div>',
 "02-dark-premium.html": '<div class="hero"><h1>One membership for AI, DevOps and cloud</h1><p>Hands-on labs, real projects and certificates. Free courses for everyone, single courses with 12 months of access, or All-Access while you learn.</p></div>',
 "03-editorial-marketplace.html": '<div class="hero"><div><h1>Choose how you learn, not how much you spend</h1></div><p>Most people start free. If you plan to take several premium courses this year, All-Access may cost less; the calculator below shows when it does and when it doesn\'t.</p></div>',
}

for fname, d in DESIGNS.items():
    parts = {
        "hero": HERO[fname],
        "controls": billing_controls(),
        "cards": f'<section id="plans" aria-label="Plans" style="margin-top:0">{cards(d)}</section>',
        "compare": f'<section aria-labelledby="cmp-h"><h2 id="cmp-h">Compare the three choices</h2><p class="muted">"Coming soon" rows aren\'t available yet in any plan.</p>{compare()}</section>',
        "courses": f'<section id="courses" aria-labelledby="courses-h">{courses_section()}</section>',
        "calc": f'<section id="calc" aria-labelledby="calc-h">{calc_section()}</section>',
        "faq": f'<section id="faq" aria-labelledby="faq-h"><h2 id="faq-h">Questions</h2>{faq()}</section>',
    }
    body = ''.join(parts[k] for k in d["order"])
    html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DEL {d["title"]} (prototype)</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Schibsted+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">
<style>{theme_css(TOKENS_LIGHT, TOKENS_DARK, d["default_dark"])}{BASE_CSS}{d["css"]}</style></head>
<body id="top">{header()}<main class="wrap">{body}</main>
<footer class="site"><div class="wrap"><span>© DevOps Easy Learning · Prototype {fname}</span><span>Prices illustrative, pending owner approval · Local taxes may apply</span></div></footer>
<div class="toast" id="toast" role="status" hidden></div>
<script>{JS.replace("__CONFIG__", json.dumps(CONFIG))}</script></body></html>'''
    open(OUT + fname, 'w').write(html)
    print(fname, len(html) // 1024, 'KB')
