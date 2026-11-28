# Subscription architecture (proposal; nothing built)

## What exists today (checked in code, main = production)
- Stripe Checkout (hosted), signature-verified idempotent webhooks, enrolment only after `checkout.session.completed`;
  a return-page safety net confirms the session (docs/PAYMENTS.md). Payments are **live** (`/api/payments/mode`).
- `Order` / `OrderLine` with fee, net, `commissionBps` snapshot (platform share, 10000 = DEL's own course), payee,
  Stripe Connect transfers after the 14-day refund hold, ledger entries, disputes, receipts (`DEL-RCP-…`).
- `Enrollment` with `source` and `accessExpiresAt` (12 months for purchases; null for free/admin/instructor) and
  server-side `hasAccess` (AGENTS rule 20). Versioned `RefundPolicy` (14 days / 25% watch; never hard-coded).
- Sales: `CourseSale` (instructor) and `Promotion` (marketplace-wide), applied at checkout and snapshotted on the line.
- Coming soon courses refused by every purchase path (rule 39). Certificates kept for good (rule 31).
- **No subscription/membership code exists.** No Stripe Billing usage.

## Proposed additions (Phase 1 = DEL-owned courses only)
1. **Config, not code:** `MembershipPlan` (name, interval month/year, Stripe price id, amount, currency, active,
   benefits text) with **versioned prices** (`MembershipPrice`: amount, effectiveFrom, promo flag, promo terms);
   `CourseMembershipEligibility` (course, eligible, from/until; default: DEL-owned published paid courses eligible).
   Managed in Super Admin with diff preview, typed confirmation + authenticator for price changes, audit log.
2. **Subscriptions:** `Subscription` (user, plan, Stripe subscription/customer ids, status, currentPeriodStart/End,
   cancelAtPeriodEnd, priceVersion) and `SubscriptionInvoice` (Stripe invoice id, amount, fee, tax, net, period,
   paid/refunded) — Stripe Billing Checkout in `subscription` mode, Customer Portal for cancel/payment method.
3. **Entitlement:** extend `hasAccess(user, course)` = individual enrolment (unchanged) **OR** (active subscription whose
   period covers now **AND** course eligible **AND** published). Membership access never writes 12-month enrolments; a
   lightweight `Enrollment` with `source: membership` may track progress/dashboards, with access computed live. Owned
   courses always win ("Continue learning"); certificates stay earned. Grace on `past_due` per Stripe dunning setting.
4. **Webhooks:** `checkout.session.completed` (mode subscription), `customer.subscription.created/updated/deleted`,
   `invoice.paid`, `invoice.payment_failed`, `charge.refunded`, `charge.dispute.*` — same signature check, idempotency
   table, out-of-order safety (compare Stripe `created` and status), reconciliation job against the Stripe API daily.
5. **Ledger:** subscription revenue in its own ledger stream (never mixed with direct-sale lines); annual invoices
   recognised 1/12 per month for reporting and for any Phase 2 pool.
6. **Dashboards (rule 33 components):** MRR, ARR, active members, churn, conversions, deferred revenue, failed payments,
   refunds; student "Membership" page (status, renewal date, invoices, cancel); instructor view only in Phase 2.
7. **Pricing page** `/pricing` (owner picks one of the three mockups first).

## Migration and rollback
Additive migrations only; feature flag `membership.enabled` (off by default); test-mode prices first on staging;
production launch = create live Stripe prices + flip the flag (owner); rollback = flag off (existing members keep access
to period end; no data deleted).
