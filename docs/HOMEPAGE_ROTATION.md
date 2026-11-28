# Homepage course rotation

Owner brief 2026-11-28 ("Implement Dynamic Course Rotation on the Homepage"). The homepage design is unchanged; only
the logic that chooses the featured courses, and how they change, is new.

## Why the same courses stuck there (root cause)
The three featured places were filled from `GET /courses?sort=rating` (hero card and "Our pick to start with" = the
first result, the two side cards = results 2–3). Rating order is `ratingAvg desc, ratingCount desc, id asc`. With no
reviews yet every course ties at 0, so the order fell back to the course **id**: a fixed, arbitrary list that only
changed when a new course happened to get a "smaller" id. In production that put three Coming soon courses (Terraform
Azure, Terraform AWS, K9s) in all three places, including "Our pick to start with" for a non-beginner course, and the
hero card showed a plain price and "Free preview available" for a course that can't be bought yet.

## The three places
| Place | Who can appear | Queue |
|---|---|---|
| Hero banner card | any listed course, balanced free/paid and published/coming soon | up to 5 |
| Start here: "Our pick to start with" | beginner-friendly only (level beginner and free, or in `ai-for-everyone` / `ai-foundations` / `developer-tools`); **published first**, Coming soon only after them | up to 4 |
| Start here: the two small cards | beginner-friendly first, then beginner level, then the rest; balanced | up to 3 pairs |

"Beginner-friendly" follows the learner levels (docs/COURSE_STANDARD.md §1a): Start here is for absolute and technical
beginners. The queues are **disjoint**: a course is in at most one place, so it can never be shown twice at once.

## Fair exposure
`apps/api/src/catalogue/home-rotation.ts` (pure, unit tested):
1. Pool = every listed course (status `published` or `coming_soon`, not archived; drafts, reviews, private and deleted
   courses never appear), minus exclusions, limited to the eligible list if one is set, Coming soon only if enabled.
   New courses join automatically.
2. A **weighted random order** (Efraimidis–Spirakis) with a fresh seed per page view, so refreshes and return visits
   differ. The weight favours courses that led a place less often than average (`fairWeight`, 0.34–3), counted in the
   API process (reset on deploy, which only makes the rotation fresh again). Age plays no part: old and new courses have
   the same chance.
3. Pins (with an optional end date) are reserved first and lead their place.
4. Places are filled in the order Start here → hero → side cards, each with `balancedTake`: toward the configured free
   share, alternating published/coming soon, and avoiding the same category twice in a row.

## In the browser
`components/home/Rotator.tsx`: the server renders every item of a queue, stacked in one grid cell, so the box always has
the size of the tallest item (no layout shift) and each cover is loaded before its turn. A soft 0.5 s cross-fade; the
active item only is visible, focusable and announced (`aria-roledescription="carousel"`). It pauses while the pointer,
keyboard focus or a finger is on it and while the tab is hidden; small previous / next / pause controls; with
`prefers-reduced-motion` it never moves by itself (manual only). Prices, the Coming soon label, "Launch price" and
"N lessons planned" come from each course's own card data.

## Super Admin › Homepage rotation (`/admin/home-rotation`)
Enable/disable, seconds per place (4–120), include Coming soon, eligible courses ("every listed course, automatically"
by default, or chosen by hand), exclusions, pins with an end date, free share in the banner and side cards, and a live
preview of unsaved settings ("Another visitor" reshuffles). Stored in `platform_settings.home_rotation`, validated
(`.strict()` zod), super admin only, audited (`home_rotation.settings_updated`).

## API
- `GET /api/home/featured` (public) → `{ enabled, intervals: {hero,start,side}, hero: Card[], start: Card[], side: Card[][] }`.
  `?seed=` only for tests (stable selection).
- `GET /api/admin/home-rotation` → `{ settings, courses }`; `PUT` saves; `POST /api/admin/home-rotation/preview`
  (`settings + seed`) previews without saving. Super admin only.

## Performance
The pool (one query with the card include + current prices) and the settings are cached in memory for 60 s; a page view
is one in-memory selection. If the rotation API is unreachable the homepage falls back to the old top-rated choice.
