# Brief review: /home/tia/work/subcription.md vs reality (2026-11-28)

The brief was written without access to the code. Point by point:

| # | Brief says | Reality (evidence) | Recommendation |
|---|---|---|---|
| 1 | Launch Free / All-Access / Pay per course now | Only **3 paid courses** are available (AWS, Azure, n8n; ~23 h, $229.97 total). 16 courses are Coming soon and can't be sold or included (rule 39). A $249.99 annual pass costs more than buying everything available. | **Changed:** build it now behind a flag, **launch when ≥ 8 paid published courses / ≥ 60 h** (likely after Terraform ×2, AI Ops ×2, prep ×2 are complete). Until then keep Pay per course. |
| 2 | $29.99/month and $249.99/year | Market: Pluralsight $299–449/yr, Coursera $399/yr, KodeKloud Pro ≈ $250/yr, LinkedIn ≈ $240/yr (COMPETITOR_RESEARCH). Monthly cannibalises direct sales while the catalogue is small (FINANCIAL_MODEL). | Keep $249.99/yr; **launch annual first**, add monthly at $29.99 once the catalogue passes the threshold; launch promo optional ($199.99 first year) with clear renewal price. |
| 3 | AI for DevOps AWS/Azure $79.99 | Live $99.99; 8.4/8.6 h recorded, labs, assessments, premium intros. | **Agree:** $79.99 (8–15 h band); revisit at 15 h. |
| 4 | n8n $49.99 | Live $29.99; prior plan "$49.99 after the AI lessons", which are now delivered (6 h, 22 lessons, 20 labs). | **Agree:** $49.99 (matches the earlier decision). |
| 5 | Terraform $49.99 | Owner approved $49.99 at launch, $69.99 once complete (~19 h). | Keep the owner's decision. |
| 6 | DevSecOps $99.99 | Approved $99.99, ~34 h. | Agree. |
| 7 | (missing) | AI Ops AWS/Azure approved at $99.99, ~16 h. | Add to the inventory; keep $99.99. |
| 8 | Agents & CLI $39.99 | Plan: $49.99 with a $29.99 launch sale, 39 lessons / ~9 h. | $49.99 + time-limited launch sale (existing CourseSale/Promotion feature). |
| 9 | Cert prep: fundamentals $29.99, associate $49.99, professional $69.99 | Approved today: AIF-C01 $29.99, AI-901 $29.99, AI-103 (associate) $49.99, AIP-C01 (professional) **$49.99**. | Keep the approval ($49.99) unless the owner re-decides AIP-C01. |
| 10 | Eight beginner AI courses | = AI for Everyone 0–7, all free (owner). | Free; 6 and 7 revisited after launch (owner note). |
| 11 | 80/20 direct split "illustrative" | Implemented: 80% of the **net after Stripe's fee**, snapshotted per line; agreed rates possible. | No change. |
| 12 | 70/30 instructor pool | No independent instructors exist. | **Changed:** Phase 1 no pool; Phase 2 pool with all-eligible denominator (INSTRUCTOR_COMPENSATION). |
| 13 | Individual purchase = 12 months | Implemented (rule 20). | Keep; membership access = while subscribed. |
| 14 | Refunds | Versioned watch-time policy for purchases. | **New** membership policy: cancel anytime (access to period end); annual refundable within 14 days if < 25% of eligible paid video watched; monthly not refunded except where law requires. Legal review. |
| 15 | Stripe Billing + Connect | Checkout, webhooks, Connect exist; no Billing. Live mode on. | Stripe Billing subscriptions; Phase 1 no Connect transfers (DEL-owned). Test on staging first. |
| 16 | "GoCloud" competitor | Only GoCloud consulting found, no training plans. | Owner to confirm which provider. |
| 17 | Three HTML mockups by a UI/UX agent | — | Being built by a separate design agent; owner picks one before any frontend work. |
| 18 | Certificates retained, progress restored | Certificates kept for good (rule 31); progress never deleted. | Agree. |
| 19 | Bundles not mentioned | Buying AWS + Azure costs $199.98 today with no discount. | **New option:** a simple "pair bundle" (both clouds −25%) as an alternative to membership while the catalogue is small. |
