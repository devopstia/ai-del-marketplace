# Membership test plan (for the build phase; staging / Stripe test mode only)

Checkout and billing: monthly and annual checkout; promo first term then renewal at the regular price; renewal success;
failed payment → past_due → recovery and → cancelled; cancel at period end (access until end); resubscribe (progress
restored); plan change monthly↔annual (proration as configured); duplicate and out-of-order webhooks; replayed events;
daily reconciliation finds a missed event.

Entitlement: member sees eligible published courses; not Coming soon, not ineligible or independent opted-out courses; owned
course shows "Continue learning" and keeps its own 12-month expiry; membership ending doesn't touch owned courses; free
courses for everyone; certificates earned while a member stay valid; API refuses lessons after the period ends (server-side).

Refunds and disputes: annual refund inside 14 days with < 25% watched (automatic), above → person; chargeback freezes and
ends access; refund recorded in the membership ledger only.

Money: fees, tax lines, net; annual recognised 1/12 per month; reports (MRR/ARR/churn/deferred) match Stripe; rounding to
the cent with reconciliation; Phase 2 pool calculation with zero, low and mixed engagement, opt-in/out mid-month.

UX: pricing page monthly/annual toggle shows the billed total, monthly equivalent labelled, renewal and promo end;
light/dark, 390/768/1440/1920, keyboard and screen reader; no misleading savings; receipts for invoices.
