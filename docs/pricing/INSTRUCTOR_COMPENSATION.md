# Instructor compensation (proposal)

## Today (facts)
- Direct sales: instructor gets 80% of the **net after Stripe's fee**, DEL 20%, or a super-admin agreed rate
  (`commissionBps` snapshotted per order line); Connect transfers after the 14-day refund hold (docs/PAYMENTS.md).
  Official DEL instructors and the platform brand exist (`official`, `isPlatform`); DEL-owned courses use 10000 bps (no
  transfer).
- **The live catalogue has no independent instructor courses.** All 25 courses are DEL-owned.

## Brief's proposal
70% DEL / 30% "participating instructor pool" of net subscription revenue, split by qualified engagement.

## Changed from the brief — why
1. **Phase 1 needs no pool.** With only DEL-owned courses, a pool pays nobody; build the accounting fields, keep the pool
   off. (Brief also says phase 1 = DEL-owned, but still models a pool.)
2. **Pool denominator = all eligible engagement, not independent-only.** If the 30% pool were split only among independent
   courses, one small independent course could receive the whole 30% of DEL's membership revenue while learners mostly
   watch DEL's courses. Proposed: `instructor payout = 30% × net subscription revenue (earned in the month) × (that
   course's qualified minutes ÷ ALL eligible qualified minutes)`; the DEL-owned share of the pool stays with DEL. Model both
   in `financial_model.py` before deciding; zero/low engagement then pays fairly little.
3. **Qualified activity reuses what exists:** the merged playback ranges already recorded for refunds (unique seconds per
   learner and lesson, docs/ACCESS_AND_REFUNDS.md › Consumption). Count unique seconds of paid (non-preview) video per
   learner/course/month, capped per learner (e.g., 20 h/month), excluding previews, free courses, the instructor's own and
   staff accounts, and support sessions. Speed doesn't add seconds (unique seconds). Assessments/resources not counted in v1.
4. **Settlement:** monthly, 30-day review window, minimum payout (e.g., $25) carried forward, statements with the formula
   version; corrections as new adjustment entries (immutable ledger); disputes reviewed by a super admin.
5. **Participation:** independent instructors opt in per course (direct-only, membership-only or both), effective from the
   next month, 30 days' notice to leave; learners already in a course keep access to the end of their current period.

Requires accounting/legal review before Phase 2. Never automatic external payouts before approval.
