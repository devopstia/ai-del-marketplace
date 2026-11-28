# Coming soon courses

Owner, 2026-11-28: "Courses that are already planned should be seen at the frontend as coming soon." (AGENTS rule 39.)
A planned course is public before its videos exist: listed on /courses with the label **Coming soon · being recorded**,
its planned roadmap, the lessons recorded so far, and **Notify me**. Nothing can be bought or enrolled in until a super
admin launches it.

## What a visitor sees

| Place | Coming soon course |
|---|---|
| /courses, search, topic pages | Card with the cover, title, the label (instead of rating, "New" or a sale), and the planned price: "Free" or "Launch price $49.99" |
| Course page hero | Title, subtitle, "Coming soon · being recorded" badge (no rating, no duration), share buttons |
| Course page side card | Cover (a recorded free-preview lesson plays from it), the badge, the planned price, one honest sentence, **Notify me**, and "The plan" facts (modules, lessons planned, lessons recorded so far) |
| Course page body | What you'll learn, **The plan** (every planned module and lesson title; a lesson already recorded is marked Recorded), **Recorded so far** (the real lessons; free previews play), requirements, description, instructor. No reviews and no FAQ (they are about buying and access) |
| Preview player | "Notify me" instead of Enroll |
| Link previews | The course's own sharing banner with a **COMING SOON** badge and "Notify me" (rule 35) |
| Structured data | schema.org Course with `availability: PreSale`, no workload |

## Status and enforcement

- Course status `coming_soon` (Prisma enum, migration `20261128200000_coming_soon`). The catalogue lists `published` and
  `coming_soon`; drafts, review and unpublished courses stay hidden.
- Every purchase and enrolment path requires `status = 'published'`: cart add, checkout, manual enrollment, free
  enrolment (it goes through checkout), reviews, certificates, paid lesson playback, promotions and sales. A coming-soon
  course is refused by all of them by default. **Never add a buy or enrol path that accepts `coming_soon`.**
- Recommendations, related-course blocks, paths and the marketplace banner's back cards use published courses only.
- An instructor can't submit a coming-soon course; only a super admin shows it, edits its roadmap, takes it back to
  draft, or launches it. The studio edits its fields and lessons directly (as for a draft); recorded lessons appear on
  the public page as they are uploaded.

## Planned lessons (owner 2026-11-28, "course planning and progressive content development")

A planned course is created **in full** in advance: every module and every lesson exists as a real lesson row with its
title and summary. In a Coming soon course, a video lesson whose video hasn't arrived yet is a **planned lesson**
(derived, no extra column: `type = video` and no `videoAssetId`): the curriculum shows it with "Coming soon", it is
never playable and never a free preview (the API forces `isPreview: false` and sends `planned: true`). When the video
is delivered, the publisher attaches it, with captions, slides, lab and quiz, to **that same lesson** (same id, recorded
in `state.<env>.json`), so the course structure is never recreated. Recorded lessons can be free previews.
`totals.plannedLectures` counts what is still missing.

Launch (Coming soon → Published) is refused while any video lesson has no video (`409 lessons_missing_video`): a
published course never shows an empty lesson. Planned lessons exist only in Coming soon courses (the publisher refuses
`planned: true` without `course.comingSoon`).

## Roadmap (optional, older plans)

`courses.roadmap` (JSON): `[{ "module": "Module 1: Get started", "lessons": ["…", "…"] }]`, up to 40 modules of up to 80
lesson titles. Text only, shown only while the course has no lessons at all; plans now use planned lessons instead.

## Notify me (the waitlist)

Table `course_waitlist` (one row per course and email address).

- **Signed in:** one click puts the learner on the list (confirmed at once) and sends "You're on the list" once.
- **Guest:** email address → a confirmation email ("Yes, notify me"). Nothing else is ever sent without that click.
  Asking again for an address already confirmed sends nothing (no repeated mail to someone else's address); the reply
  is the same either way.
- Tokens (confirm, manage) are random, single purpose and stored hashed (sha256). Links open `/waitlist?t=…&a=confirm|stop`,
  a page that acts only after a button press (mail scanners that open links change nothing).
- Every waitlist email carries a one-click **stop** link; the signed-in learner can also stop from the course page.
- Rate limits: joining 20 per 10 minutes per IP (a repeat for the same address sends nothing); confirm/stop 20 per minute.
- Audit: `waitlist.joined`, `waitlist.left`, `course.coming_soon_on/off`, `course.roadmap_updated`, `course.launch_notified`.

## Launch

Super Admin › Courses › the course › **Coming soon › Launch now** (= `POST /admin/courses/:id/publish`). The course is
published and every confirmed, still-subscribed entry gets **one** "is now open" email (`notifiedAt` is claimed row by
row before the email is queued, and the job's dedupe key is `launch:<waitlistId>`): a second click, a retried job or a
crash halfway never emails anyone twice. Launch needs at least one lesson (the existing publish rule).

## Super Admin

- Courses list: status filter "coming soon"; the Students column shows "N waiting" for coming-soon courses.
- Course page › **Coming soon** box: the roadmap editor ("# Module" lines, then one lesson per line), Show as Coming
  soon, Save the plan, Launch now, Take it off the catalogue; counts on the list / waiting to confirm.

## Publisher (tools/mcp-server)

Plan fields: `course.comingSoon: true`, and lessons `{ folder, title, summary, planned: true }` for the ones not recorded
yet (their folder may not exist: not an error). Session mode only (super admin). Idempotent: the course is switched to
Coming soon once (never a published course); a planned lesson is created once and filled in place when its folder gets
a video (the run logs "recorded now"). A lesson without a video that isn't marked planned is reported. The publisher
never launches a course. The optional top-level `roadmap` is still accepted.

## API

| Method | Path | Who |
|---|---|---|
| GET | `/api/courses/:slug/waitlist` | anyone (signed in: `{ onList }`) |
| POST | `/api/courses/:slug/waitlist` `{ email? }` | anyone; guests give an email |
| DELETE | `/api/courses/:slug/waitlist` | signed in |
| POST | `/api/waitlist/confirm` `{ token }` | link holder |
| POST | `/api/waitlist/stop` `{ token }` | link holder |
| GET | `/api/admin/courses/:id/coming-soon` | super admin |
| POST | `/api/admin/courses/:id/coming-soon` `{ on, roadmap?, reason? }` | super admin |
| PUT | `/api/admin/courses/:id/roadmap` `{ roadmap }` | super admin |
| POST | `/api/admin/courses/:id/publish` | super admin (launch) |

Course card: `comingSoon: true` (sale removed, `priceCents` = planned price). Course detail: `status`, `roadmap`.

## Tests

`apps/api/test/coming-soon.e2e-spec.ts` (status change and audit, listing and detail, every purchase/enrol/review/
certificate path refused, preview playable, recommendations exclude it, waitlist signed-in/guest/double opt-in/stop/
no repeats, launch emails once), `apps/api/src/social/share-render.spec.ts` (banner label, safe area, size), the
publisher tests (`roadmapErrors`, `comingSoon` validation, admin routes in session mode) and
`apps/web/e2e/coming-soon.spec.ts` (card label, page, notify flow).
