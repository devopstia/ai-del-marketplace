# Grand Launch campaign: design prototypes and proposal

**Status: design for the owner's review (2026-12-02). Nothing is implemented.** The prototypes run entirely in the
browser with demonstration data; they connect to no database, sign-in, Stripe or real accounts.

## Open the prototypes

| File | Design |
|---|---|
| `01-grand-launch-modern-saas.html` | A · Modern SaaS: the live site's own colours and fonts (recommended) |
| `02-grand-launch-premium-ai.html` | B · Premium AI: night-blueprint hero like our course covers |
| `03-grand-launch-learning-marketplace.html` | C · Learning marketplace: search and categories first |
| `prototype.html` | The same prototype; the three files above are copies that open on their design |

Open any file in a browser. The dark **Simulator** bar at the top controls everything:

- **Design**: A, B or C. Every screen follows the chosen design.
- **Stage**: Before launch · Active · Ending soon · Expired · Normal paid. The banners, countdown, prices, course buttons,
  Student Studio and admin status all change with it. The countdown runs from the saved end date and never resets.
- **Screen**: 0 = my recommendation, 1–20 = the screens in the brief (public, student, Super Admin).
- **Theme**: Auto, Light or Dark.

Things to try: create an account (5) → pick interests and press Start (6) → Mark complete in the learning screen (8) →
switch Stage to Expired and open Studio (10) → the locked course keeps its progress (11) → Buy and continue resumes at the
same lesson. In admin: the wizard (14–17) changes the model, permissions, budget and courses; Active campaign (18) has
Pause new sign-ups, Extend (with the number of affected learners) and End early; every action is added to the audit log.

## 1. What the platform already has (reviewed in del-release)

- `Enrollment` has one row per learner and course with a `source` (`purchase`, `free`, `admin`, `manual`, `membership`)
  and `accessExpiresAt`; `AccessPeriod` keeps each period of access; `hasAccess()` is enforced in the API.
- Assigned courses (Users & Roles) already reuse `ManualEnrollment` + `AccessPeriod` with no Order.
- Membership exists behind a switch (off); the /pricing page shows Free + Pay per course.
- Coming soon courses can't be bought, enrolled or advertised as available (AGENTS rule 39).
- Video is served through CloudFront with signed, short-lived URLs; 720p/480p versions exist.
- One EC2 `t3a.medium` runs production and staging; the database is RDS `db.t4g.micro`.

## 2. Recommended access model

**Model A (one shared end date) for the Grand Launch.** Simple to explain, honest urgency, a fixed cost window. Model B
(personal 7/14/30-day trial) is in the same design for later campaigns.

## 3. Proposed entitlement architecture

- New table `campaigns` (name, slug, model, start/end, trial days, status, audience, permissions, budget, cap, offer) and
  `campaign_courses` (course list, or "all DEL premium courses" with "add courses that launch during the campaign").
- New `EnrollmentSource` value `campaign` and an `AccessPeriod.campaignId`. A learner can open a course when **any**
  valid period exists (purchase, assigned, membership, campaign, free). The enrollment row is created only when the
  learner presses **Start**, so nothing fills their dashboard.
- Model A: the period ends at the campaign's end date. Model B: at join + trial days. Extending a campaign moves the end of
  every open campaign period; an announced date is never shortened (only "End early", with a code, a reason and emails).
- Expiry is checked on every request and media URLs stay short-lived, so access stops on time even for a signed-in learner.
- Progress, quiz attempts, mock exam results, notes and certificates are keyed by learner and course, never by source,
  so they survive the end of the campaign and continue after a purchase.
- **No Order, receipt, Stripe session, payout or price change is ever created.** Campaign access is reported separately.
- Independent instructors' courses are excluded unless the instructor has agreed in writing (stored on the course).
- Super Admin permission `campaigns.manage`; activate, extend and end need the step-up code and are audited.

## 4. Infrastructure and cost

| Item | Assessment |
|---|---|
| Video streaming | The real cost. CloudFront: first 1 TB a month free, then about $0.085/GB (US/EU) and $0.11/GB (Africa). 1,000 active learners × 10 h ≈ 5–20 TB ≈ **$350–1,700 a month** (docs/AWS_COSTS.md). |
| Cost guard (recommended) | Monthly streaming budget (e.g. $150) and a learner cap. When reached, **new** campaign sign-ups pause automatically and the owner is emailed; learners already in keep access. Campaign playback at up to 720p. |
| AI study assistant | Off for campaign learners by default (the only per-question cost). |
| Server and database | Fine for a few hundred concurrent learners; add CloudWatch alarms on CPU, DB connections and 5xx before launch. A larger DB class is a one-click change if needed. |
| Email (SES) | Welcome + 3 reminders + ended ≈ 5 emails per learner: well within SES limits, pennies per thousand. |
| Abuse | Existing sign-in code step, rate limits, one session per account; campaign access once per account. |

## 5. Design comparison

| | A · Modern SaaS | B · Premium AI | C · Learning marketplace |
|---|---|---|---|
| Fits the live site | Exactly (same tokens and fonts) | Dark hero on a light site | Different heading font |
| Campaign clarity | Strongest countdown and calls to action | Strong | Search first, offer second |
| With 4 premium courses | Works | Works | Looks thin |
| Social sharing | Good | Best | Good |

**Recommendation: A for every page, B's hero for the sharing banner.**

## 6. Other recommendations

1. Advertise only what is live: today 4 premium courses (~31 h, $129.96) + 6 free courses. Coming soon courses are
   listed as "joins if it opens before the end date".
2. Consider starting the campaign when 6–8 premium courses are live (AI-901, Terraform, Kubernetes); build it now, off.
3. After-launch offer: 30% off any course for 14 days (works today). Membership founding prices follow the approved plan
   ($79.99 first year then $119.99; $14.99 a month) and appear only when membership is switched on. The brief's
   $19.99 / $149.99 predate the 2026-12-02 price change.
4. Certificates: yes, for courses finished during the campaign.
5. Reviews only from learners who studied; never required for access. Referral links attribute sign-ups only.

## 7. Roadmap after approval

1. Backend: campaigns, campaign access periods, eligibility, scheduler, permissions, audit (feature branch, tests).
2. Public and student: banner, homepage hero, /grand-launch with sharing metadata, course badges, Studio banner, locked state.
3. Super Admin: Campaigns & Promotions section, wizard, lifecycle controls, analytics, report.
4. Emails and offer: welcome, 7/3/1-day reminders, ended, the course discount.
5. QA: the 30 scenarios in the brief on the isolated test stack, both themes, 390/768/1440/1920 px; staging; owner approval;
   production with the campaign scheduled but OFF until the owner switches it on.

## 8. Risks

- Streaming cost if the campaign goes viral (mitigated by the budget guard and cap).
- Expectation gap if the page promises masterclasses that are still Coming soon (mitigated by showing only live courses).
- Few conversions if the catalogue is small at the end date (mitigated by timing and the 14-day offer).
- Shared server: a traffic spike also affects paying learners (alarms; scale the DB/instance for the campaign month).
