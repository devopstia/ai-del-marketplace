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
