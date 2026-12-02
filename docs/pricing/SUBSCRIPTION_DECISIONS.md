# Subscription and pricing decisions (log)

## 2026-11-28: planning
- Owner: "Please review the existing and do not just go with everything in this file … If something does not make sense
  to you please improve or change it." Audit and proposal in docs/pricing/ (BRIEF_REVIEW.md first). Nothing changed live.

## Proposed (awaiting the owner)
1. **Timing:** build membership behind `membership.enabled` (off); launch when ≥ 8 paid published courses / ≥ 60 h.
   Brief: launch now. Why changed: 3 paid courses today; membership would mostly cannibalise direct sales.
2. **Structure:** Free / All-Access / Pay per course (brief) — agreed; **annual first**, monthly added at launch threshold.
3. **Prices:** All-Access $249.99/yr (optional first-year promo $199.99, renewal at $249.99 shown plainly), $29.99/month
   later. Individual: AWS/Azure $79.99 (from $99.99), n8n $49.99 (from $29.99), others unchanged (PRICING_INVENTORY).
4. **Bundles (new):** AWS+Azure pair bundles at −25% as an interim option (needs a small bundle feature).
5. **Instructor pool:** off in Phase 1; Phase 2 all-eligible denominator.
6. **Membership refund policy:** cancel anytime; annual 14 days if < 25% watched; legal review.
7. **Merchant of record / tax:** decide before membership (Stripe Tax vs current setup) — HANDOFF already lists tax advice
   before live payments as open.

## Open questions for the owner
- Approve the two price changes (AWS/Azure → $79.99, n8n → $49.99)? Existing buyers keep their purchase; price drops
  are not refunded retroactively (state on the pricing page).
- Which competitor is "GoCloud"?
- Pick a pricing-page design from the three mockups.


## Owner decision 2026-11-28: pricing page design and timing
- **Design chosen: 01 · Modern SaaS** (`design/pricing/01-modern-saas.html`; review page https://claude.ai/artifact/3wZnPXJVPAWnX82jzorC2t).
  Owner: "let plan for Modern SaaS. We will not build it now, only when we have courses published. Please take note future work."
- **Not built now.** No /pricing page, no membership, no Stripe Billing work until the catalogue has enough PUBLISHED paid
  courses (planning threshold from the review: about 8 paid courses / 60+ hours live, so All-Access genuinely saves money).
- **When the threshold is reached:** re-run the price audit (docs/pricing/PRICING_INVENTORY.md) against the live catalogue,
  present the membership launch plan and the 01 design with real numbers for approval, then build on a feature branch
  (architecture: docs/pricing/SUBSCRIPTION_ARCHITECTURE.md; tests: docs/pricing/TEST_PLAN.md).
- Still open (owner): the two individual price changes (AI for DevOps $99.99 → $79.99; n8n $29.99 → $49.99), the AIP-C01
  prep price ($49.99 vs $69.99), the AWS+Azure pair bundle, the phase-2 instructor pool model, "GoCloud".


## Owner decision 2026-11-28: "go with recommendations"
- AI for DevOps on AWS and on Azure: $99.99 → **$79.99** (about 8.5 recorded hours each; paired, same price).
- AI-Powered DevOps Automation with n8n: $29.99 → **$49.99** (the owner's earlier plan once the AI lessons were done; existing
  buyers keep their 12-month access).
- AI Agents & CLI Masterclass: **$49.99** list with a time-limited **$29.99 launch sale** when it launches (sale feature).
- AIP-C01 prep stays at the approved **$49.99** (no change recommended).
- Membership: launch at the threshold (≈8 published paid courses / 60 h), annual first + monthly, design 01.
- AWS + Azure pair bundle (25% off): approved as an idea, but the platform has no bundle feature yet → future work, not built.
- Phase-2 instructor pool: share of ALL eligible engagement (recommended model), only when independent instructors exist.
Live price changes go through each course's reviewed revision (publisher + approve) at the next sign-in.

## Homepage placement (proposal for when membership is built; owner asked 2026-11-28)
Keep the approved homepage; add only: a "Pricing" link in the header; ONE compact All-Access band after "Start here" /
course sections (annual $249.99 headline, ~$20.83/mo secondary, "See pricing" + "Browse courses"), never in the hero;
"Included with All-Access" labels on eligible paid course cards/pages and a short line under the course price; a footer link.
No pop-ups, no countdowns, nothing on free courses, Coming soon never counted. Mock the homepage with the band (390/1440/1920,
light/dark) for owner approval before building.

## Owner decision 2026-11-28: pricing on the homepage too (supersedes the "compact band" proposal above)
Owner: "I would like that on the home page as well and more to read me here ai-devopseasylearning.com/pricing".
When membership is built (still only at the published-course threshold):
- **Homepage:** a pricing section in the design-01 Modern SaaS style: the three choices (DEL Free · DEL All-Access, emphasised ·
  Pay Per Course) with the monthly/annual toggle, the key benefits per choice, and a "See full pricing" link (plus a Pricing
  link in the header and footer). Placed below "Start here" / the course sections, not in the hero. Same honesty rules: annual
  price headline, no countdowns, Coming soon never counted, free courses never show membership messages.
- **/pricing:** the full design-01 page (comparison table, included courses, savings calculator, FAQ, policies).
- Both read the same backend plan configuration (no prices hard-coded on either). Mock the homepage section and /pricing
  (390/1440/1920, light/dark) for owner approval before building.

## Owner decision 2026-11-28: build now, switched off
Owner: "that looks good. Can we build it now if it does not have any effect on the existing structure?" → build the membership,
/pricing (design 01) and the homepage section now, entirely behind `membership.enabled` = OFF in every environment, so the live
site is unchanged. Launch (switch ON, live Stripe products) remains an owner decision at the published-course threshold.

## Owner decision 2026-11-28: pricing page live now with Free + Pay Per Course; membership later
Owner: "we will turn it on later" / "only Pay Per Course will be on now" → chose "Free + Pay Per Course". Two switches:
`pricing.page.enabled` ON (the /pricing page, homepage section and header/footer link go live with two choices: DEL Free and
Pay Per Course) and `membership.enabled` OFF (All-Access, toggle, badges, checkout appear only when the owner turns it on).
Screenshots of the two-choice page go to the owner before release.

## Owner approval 2026-11-28: membership receipt
The DEL All-Access receipt sample (annual $249.99 and monthly $29.99, official "Corporate Professional" receipt with service period, billing interval, next-renewal box and cancellation note; https://claude.ai/artifact/BK932xHyK1yJJqn6JBgv8m) is approved ("This look good"). Built and released with the membership (switch off); course receipts unchanged.

## Owner decision 2026-11-28: immediate-access consent wording (all paid checkouts)
Second checkbox, its own unticked box, separate from the Terms box, on membership (monthly/annual) and course checkout:
> **Start my access now.** I understand I can't use the legal 14-day cancellation right once my access begins. DEL's refund policy still applies.
Owner chose the short version (over "where the law gives me a 14-day right … (for example in the EU or UK)"). Building it means bumping TERMS_VERSION in web and API; the receipt / welcome email should confirm the consent in writing (EU/UK). Legal adviser review recommended. Checkout window design (A/B/C): awaiting the owner's pick.

## 2026-12-02: owner decisions (replace the 2026-11-28 price proposals)
- **Course prices lowered** for a new platform, no course shortened (applied on production, docs/DECISIONS.md):
  $99.99 → $49.99, $79.99 → $39.99, $49.99 → $29.99, $29.99 → $19.99. Rule of thumb for new courses: about $4–5 per hour
  of hands-on video, floor $19.99, ceiling ≈ $59.99; masterclasses launch only when complete (15–25 h).
- **Membership price grows with the catalogue** (owner: "keep the subscription as the courses will grow"). It replaces
  $29.99/month and $249.99/year, which cost more than buying the paid catalogue ($129.96 on 2026-12-02):

  | Stage | Published paid courses | Monthly | Annual |
  |---|---|---|---|
  | Launch (threshold) | ≈ 8 | $14.99 | $119.99 (founding members: $79.99 first year) |
  | Middle | ≈ 14 | $19.99 | $159.99 |
  | Full plan | 21 (buy-all ≈ $839.79) | $24.99 | $199.99 |

  Each step is announced in advance; members keep the price they joined at while they stay subscribed. Monthly must stay
  below the price of a typical single course and annual below about four courses. The launch threshold (≈ 8 paid
  published courses) is unchanged; membership stays OFF until then. Re-run financial_model.py with these prices before launch.
- **Don't modify /pricing now** (owner 2026-12-02: "We should not modify this … as the courses will grow"). The live page
  still shows the earlier All-Access figures ($249.99/yr, $29.99/mo) and its own comparison tells visitors that buying
  separately is cheaper. Leave it as it is; the staged membership prices go on the page only when membership is switched on.
