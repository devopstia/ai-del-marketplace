# Membership financial model (planning only)

Script: `docs/pricing/financial_model.py` (edit the assumptions at the top and re-run). No revenue is promised; every
input is an assumption to replace with real data.

## Assumptions
- Prices tax-exclusive (tax passes through; who is merchant of record is an open decision, see SUBSCRIPTION_DECISIONS).
- Stripe card fee 2.9% + $0.30 per charge (US standard; verify) + Stripe Billing 0.7% of billing volume (pay-as-you-go,
  per third-party sources; verify on stripe.com/billing/pricing).
- Refunds 3% of charges; video delivery $0.30 and support $0.50 per active member per month; fixed AWS ≈ $52/month
  (docs/AWS_COSTS.md). **Course production cost is not in the model** (it is the largest cost and is sunk/planned anyway).
- 50/50 monthly/annual mix.

## Results (from the script)

| Per member per month | Monthly $29.99 | Annual $249.99 (= $20.83/mo) |
|---|---:|---:|
| Net to DEL, no instructor pool | $26.91 | $18.63 |
| Net with a 30% instructor pool on everything | $18.60 | $12.80 |

| Members | Contribution / month (no pool) | with 30% pool | Cash collected in month 1 | Revenue earned in month 1 |
|---:|---:|---:|---:|---:|
| 25 | $517 | $341 | $3,500 | $635 |
| 100 | $2,225 | $1,518 | $13,999 | $2,541 |
| 250 | $5,641 | $3,873 | $34,998 | $6,353 |
| 1,000 | $22,720 | $15,648 | $139,990 | $25,411 |

- Break-even on running cost alone: ~3 members (production cost excluded).
- **Cash ≠ revenue:** annual payments arrive up front but are earned over 12 months (deferred revenue); refunds and the
  instructor pool must follow the earned months, not the cash.
- **Churn:** 100 monthly members become 54 / 28 / 14 after 12 months at 5% / 10% / 15% monthly churn. Annual members renew
  once a year (model 40–80% renewal).

## Cannibalisation (the main risk today)
With 3 paid courses (AWS $99.99, Azure $99.99, n8n $29.99), a learner can pay **one month at $29.99**, watch what they
need and cancel, instead of buying a $99.99 course. Each such switch loses ~$70 of direct revenue. Until the catalogue is
large enough that a month is not enough to consume what a learner wants, a monthly plan mostly converts direct sales into
cheaper one-month access. See the recommendation in SUBSCRIPTION_DECISIONS (launch threshold, annual-first).
