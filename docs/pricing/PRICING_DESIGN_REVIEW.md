# Pricing page: design review (prototypes, 2026-11-28)

Brief: `/home/tia/work/subcription.md` §11. Design-only prototypes, no payments, no production change.
Files: `design/pricing/01-modern-saas.html`, `02-dark-premium.html`, `03-editorial-marketplace.html` (self-contained;
open directly in a browser). Generator: `design/pricing/gen_pricing.py` (one `CONFIG` object per page holds every plan
price, the proposed launch offer and the live catalogue snapshot). Screenshots: `design/pricing/shoot.cjs` (Playwright).
Reference studied: https://kodekloud.com/pricing/ on 2026-11-28 (public HTML; patterns only: annual-first toggle,
"billed annually" wording, "cancel anytime", grouped feature lists, "local taxes may apply"; its countdown timer was NOT
copied). Catalogue: live public API on 2026-11-28 (25 courses: 6 published, 19 Coming soon).

## Changed from the brief, and why (owner: "if something does not make sense, improve or change it")
1. **All-Access shows today's real value.** Only 3 paid courses are published today (n8n $29.99, AI for DevOps on AWS
   $99.99, on Azure $99.99 = **$229.97**), which is **less than the $249.99 annual plan**. Every design states this on
   the All-Access card instead of implying broad savings.
2. **The calculator is honest.** It counts published courses only and tells the learner when Pay Per Course is cheaper
   (today: by $20.02 for all three). Coming soon courses appear only behind a "projection only" switch, labelled.
3. **Pay Per Course range from the live catalogue:** $29.99–$99.99 (the brief's $19.99 low end doesn't exist today).
4. **Mock exams = "Coming soon" in every plan** (exam mode isn't released; prep courses are Coming soon).
5. **Independent instructors' courses:** "only if the instructor opts in (later phase)" (brief §5 phase 2).
6. **Annual price is the headline** ($249.99 billed once a year); ~$20.83/month is secondary text only. The launch offer
   is hidden behind a "Show the proposed launch offer (not approved)" switch with its first-term/renewal terms.
7. Design 03 places the calculator **before** the plan cards, so learners see whether a membership makes sense first.

**Business recommendation from this review (for the owner):** don't launch All-Access at $249.99 while only three paid
courses are published. Either launch it when ~6+ premium courses are live (e.g., Terraform AWS/Azure + K9s/prep courses),
or start with monthly-only, or lower the first-year price. The pages are ready either way: prices live in `CONFIG`.

## QA (Playwright, file://, Chromium; 12 page loads: 3 designs × 390/1440 × light/dark)
| Check | Result |
|---|---|
| Horizontal scroll | none at 390 or 1440 (12/12) |
| Script errors | 0 |
| Monthly/annual toggle | annual $249.99 ↔ monthly $29.99; text "annual saves $109.89 a year at regular prices" (12 × 29.99 − 249.99) |
| Launch offer switch | $24.99/month, $199.99/year, terms shown; off by default |
| Calculator | published paid courses sum $229.97; verdict "Buying separately is cheaper by $20.02"; with projection 13 courses listed |
| Keyboard | all controls are buttons/inputs/details; visible focus ring; FAQ opens with Enter/Space |
| Reduced motion | no animations; smooth scroll disabled |
| Contrast (WCAG) | light: ink 15.96, muted 6.21/5.70, ok 5.43, soon 5.43, violet 7.86, button 7.86 · dark: ink 15.85, muted 6.22, ok 9.31, soon 9.44, violet 6.45, button 7.05 (all ≥ 4.5) |
| Theme | follows the system setting; Theme button toggles and remembers (localStorage, optional) |
| Demo CTAs | show "prototype only, nothing happens" |

Not covered: screen-reader pass with a real reader; 768/1920 widths (layouts are fluid; spot-check recommended).

## Comparison and recommendation
- **01 Modern SaaS:** light, centred, classic three cards with the emphasised middle card; clearest for first-time visitors.
- **02 Dark Premium:** dark-first, restrained glow on All-Access; most "premium" feel, but leans on the membership while
  the catalogue is small.
- **03 Editorial Marketplace (recommended now):** leads with "does All-Access save you money?" and real courses, then the
  plans in one ruled panel; the most honest fit for today's catalogue and closest to the site's light editorial style.
  Switch emphasis toward 01's layout once All-Access genuinely saves money for most learners.
