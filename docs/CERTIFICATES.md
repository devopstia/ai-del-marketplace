# Certificates

Official design: **Academic Excellence** (owner's choice, 2026-11-27, from the five options in
`docs/research/certificates/options-2026-11-27.html`). Every course on the marketplace uses this one template.

## What a certificate is
A certificate of course **completion** from DevOps Easy Learning, never an accredited qualification ("certified" or
"accredited" never appear). One landscape page, US Letter or A4, fixed colours (ivory paper, navy, gold; never follows the
viewer's light/dark theme). It shows only:
- the DEL logo and name, "Certificate of Completion";
- the learner's full name and the course title (the two most prominent elements; they shrink, then wrap to two lines,
  and never overflow);
- "is hereby presented to" / "for successfully completing the course", the completion date and the total video length;
- the **institutional signature**: "Issued and verified by / Authorized Representative / DevOps Easy Learning" and the
  official DEL seal in the centre, applied automatically to every certificate (`SIGNATURE` in the renderer). Nobody signs
  anything and no person's handwriting is imitated;
- the certificate ID, the short verification address (`ai-devopseasylearning.com/certificates`) and a QR code that
  opens `https://ai-devopseasylearning.com/certificates/<ID>`.

## Lifecycle (automatic)
1. **Issued** the moment an enrolled learner has completed every lesson (`LearningService.issueIfComplete`, called after
   lesson progress and after a passed quiz). The learner may also press "Get your certificate"; both give the same one.
   Code `DEL-` + 9 random characters; unique per learner and course (database unique key: two requests at once still
   give one). Audit: `certificate.issued`. Eligibility: see "Course completion" below.
2. **Kept for good**: adding lessons to the course or the end of the 12-month access never removes or changes it.
3. **Verified** by anyone, without an account: scan the QR (opens `/certificates/<ID>`) or type the ID at
   `/certificates/verify` ("Verify a certificate" in the public footer, Learn column). Both read the database record:
   - **Valid**: green panel with the name, course, issuer, completion date and ID;
   - **Revoked**: red panel with the revocation date; the image and downloads carry a diagonal **REVOKED** mark
     (downloads stay possible so a holder can see what was revoked); LinkedIn sharing is hidden;
   - **Invalid**: no certificate has this ID (404).
   Never shown: email, quiz scores, payments, account details. The page is `noindex`.
4. **Revoked / restored** only by a super admin (Super Admin › Certificates): reason + authenticator code, audited
   (`certificate.revoked`, `certificate.restored`). The record is kept.
5. **Re-render** (Super Admin › Certificates): redraws with the current name, course title and template; the ID never
   changes (`certificate.rerendered`).

## Implementation
| Piece | Where |
|---|---|
| Renderer (single source of truth) | `apps/api/src/certificates/certificate-render.ts`: SVG with all text as paths (opentype.js, EB Garamond + Schibsted Grotesk from `apps/api/assets/fonts`), QR from `qrcode`; PNG at 300 dpi (resvg: 3300 px Letter, 3508 px A4); PDF = that PNG on one page of the exact size (792×612 pt / 841.89×595.28 pt), written without extra libraries. `RENDER_VERSION` = `a1` |
| Service | `certificates.service.ts`: data from the record, in-memory render cache (64 MB, keyed by code + paper + format + version + data hash), admin list/revoke/restore/re-render |
| Public endpoints (rate limited) | `GET /api/certificates/:code` (verification JSON: `status`, `valid`, `issuer`, `studentName`, `course`, `issuedAt`, `revokedAt`, `code`, `url`, `linkedInUrl`), `GET /api/certificates/:code/certificate.svg\|.png\|.pdf?paper=letter\|a4` (PNG/PDF as attachments named `DEL-certificate-<ID>[-A4].<ext>`) |
| Admin endpoints (super admin) | `GET /api/admin/certificates?q=` (student, course or ID), `GET /api/admin/certificates/template.svg` (sample data), `POST /api/admin/certificates/:code/revoke\|restore` `{reason, code}`, `POST …/rerender` |
| Database | `certificates`: `code`, `issuedAt`, `revokedAt`, `revokedReason`, `revokedById` (migration `20261127140000_certificate_revocation`); `celebratedAt`, `emailStatus` (queued/sent/failed/skipped), `emailQueuedAt`, `emailSentAt`, `emailError`, `emailResends`, `issuedBy` (`recovered` or null) (migration `20261128190000_certificate_completion`, additive) |
| Public page | `apps/web/src/app/(site)/certificates/[code]/page.tsx`: verification panel, the certificate image (`certificate.svg`), actions outside it (`components/CertificateActions.tsx`: PDF Letter, PDF A4, PNG, Print, Copy link, Add to LinkedIn) |
| Print | `/print/certificates/<ID>[?paper=a4]` (`app/print/…`): only the certificate, `@page` landscape with no margins, print dialog opens by itself |
| Student Studio | **My certificates** `/student/certificates` (menu: Learning › My certificates): every certificate earned, also for expired courses: the real certificate thumbnail, View, PDF, Copy verification link, Add to LinkedIn, WhatsApp, Open course; revoked ones marked Revoked with no sharing. Learning progress keeps "View certificate" per course and links here |
| Super Admin | `/admin/certificates` (menu: Platform › Certificates): completion figures, "Issue missing certificates", failed completion emails with Resend, template preview, search, email status per certificate, Resend email, revoke/restore, re-render |

### Changing the template
Edit `renderCertificateSvg` (layout, colours `C`, `SIGNATURE`, seal), keep every element inside the inner frame (the unit
test checks each text box and the footer), bump `RENDER_VERSION`, run `npx jest src/certificates` in apps/api (renders
Letter and A4 with short and long names and decodes the QR from the PNG), look at the PNGs, and get the owner's approval.
Only one template exists; choosing between several templates in the admin is not built (the owner picked one).

## Course completion (owner 2026-11-28)
Brief "Fix and Improve Course Completion, Congratulations, and Certificate Issuance"; approved design: the sample with a
gold trophy, confetti, "Congratulations", certificate first, then what's next.

### Root cause of "Only enrolled students earn certificates" (fixed 2026-11-28, f789107)
The owner's local account (the seeded super admin) bought "AI for DevOps: from the vocabulary of AI to agents in
production" and finished 45 of 45 lessons, but got no certificate. Eligibility used `access()`, which answers `'admin'`
before it looks at the enrolment, so an admin or super admin never counted as "enrolled". Students were never affected;
production had the same bug for admin accounts (fixed there with `release-2026-11-28-recommendations`).

### Eligibility (`LearningService.earnsCertificate`)
- The learner's **own active enrolment** decides (free, purchase, manual or admin grant alike), whatever other roles they
  hold. `hasAccess`: not refunded/revoked and the 12 months not over.
- The course's **own instructor never** certifies themselves; an admin **without** an enrolment never gets one.
- Every lesson complete (videos, articles, quiz lessons; a quiz lesson completes on a pass, 70 %).
- A certificate already earned is kept for good: an expired or later refunded enrolment never removes it, and asking
  again returns the same record. Never weaken this to fix a display problem.

### The flow
1. The last lesson (progress `completed`) or the last passing quiz → `issueIfComplete` → `issue()`: certificate created,
   audit `certificate.issued`, completion email queued.
2. The lesson page (`components/learn/CompletionMoment.tsx`, in the Overview tab once progress is 100 %) asks
   `POST /api/courses/:slug/certificate` (idempotent; returns `{ code, issuedAt, celebratedAt, status }`).
   - `celebratedAt` empty → **the celebration**: confetti (canvas, `components/learn/Confetti.tsx`, no library), the
     animated trophy, "Congratulations, <first name>!", course title, completion date (= `issuedAt`), "N of N lessons ·
     100 %", "You've earned your certificate!", View my certificate, Download PDF, Share achievement (Add to LinkedIn,
     copy link, WhatsApp, LinkedIn post, X, Telegram, email), Rate it (if not reviewed), What's next (the
     recommendation engine, location `completion`, 3 courses, never owned), Return to my dashboard. It then calls
     `POST /api/courses/:slug/certificate/celebrated` (idempotent), so it plays **once on any device**.
   - Afterwards → the calm **"Course completed"** panel: static trophy, date, 100 %, the same actions and What's next.
   - Reduced motion: no confetti, no animation. Loading shows "Preparing your certificate…" (aria-live), an error offers
     Retry; neither can create a second certificate. The old end-of-course recommendation block is hidden once the
     course is complete (one recommendation block per screen, rule 34).
3. **Completion email** (`course-completed` in `email/templates.ts`, light design): subject "Congratulations! You've
   completed <course> 🎉", name, course, completion date, certificate ID, View your certificate, Download the PDF
   (`<API_URL>/api/certificates/<ID>/certificate.pdf`), Add to LinkedIn, My certificates, up to 3 next courses (engine,
   owned excluded, real prices), Rate the course (if not reviewed), the public verification link, Go to my dashboard.
   - **Once per certificate**: dedupe key `completed:<certificateId>` (BullMQ job id), so refreshes, double requests and
     queue retries never send it twice; a retry of the email never creates a certificate (issuing and sending are
     separate steps).
   - **Status** on the certificate: `queued` when queued; the email worker writes `sent` (+ `emailSentAt`) or, after the
     last of 4 attempts, `failed` (+ `emailError`); `skipped` for an inactive account. The queue being down marks
     `failed` immediately; the certificate is still issued.
4. **Recovery** (`recoverCertificates`): learners with an active enrolment who completed every lesson but have no
   certificate (e.g. admins before the fix). Super Admin › Certificates › "Issue missing certificates", or
   `npm run certificates:recover -w apps/api [-- --dry-run]` on a server (after `npm run build`). Each recovered
   certificate is dated when the learner finished (their last completed lesson), marked `issuedBy = recovered`, audited
   `certificate.recovered` (plus `certificate.recovery_run`), and gets the completion email once. Running it again issues
   nothing. The course's own instructor and ended enrolments are never candidates.
5. **Resend** (super admin): `POST /api/admin/certificates/:code/resend-email` queues the email again with the key
   `completed:<id>:resend:<n>` (`emailResends` counts them), audited `certificate.email_resent`; refused for a revoked
   certificate; the certificate never changes.

### Endpoints (added 2026-11-28)
| Method | Path | Who | Notes |
|---|---|---|---|
| POST | `/api/courses/:slug/certificate` | learner | `{ code, issuedAt, celebratedAt, status }`; `403 not_enrolled`, `409 not_complete` |
| POST | `/api/courses/:slug/certificate/celebrated` | the certificate's owner | `{ celebratedAt }`, idempotent; `404` without a certificate |
| GET | `/api/me/certificates` | learner | `{ items: [{ code, issuedAt, status, url, linkedInUrl (null when revoked), course: { slug, title, thumbnailUrl } }] }` |
| GET | `/api/admin/certificates/summary?days=30` | super admin | `{ certificates: { total, recent, revoked, recovered, celebrated }, email: { sent, queued, failed, skipped, unknown }, missing, failedEmails: [...] }` |
| POST | `/api/admin/certificates/recover` | super admin | `{ dryRun? }` → `{ found, issued, codes }` |
| POST | `/api/admin/certificates/:code/resend-email` | super admin | `{ code, queued, resend }` |
`GET /api/admin/certificates` rows also carry `emailStatus`, `emailSentAt`, `recovered`.

### Tests
- Unit: `apps/api/src/learning/learning.service.spec.ts` (eligibility: enrolled admin, admin without enrolment, own
  instructor, refunded, expired; one email; queue down; resend keys; revoked; celebration once; recovery dry run, dating,
  ended access), `src/learning/nudges.spec.ts` (email content).
- API e2e: `test/growth.e2e-spec.ts` "completion: …" (paid course finished by a super admin, double requests, one email,
  celebration once, other users, My certificates links, public verification signed out, expired access keeps it; the
  last passing quiz issues it and the own instructor never gets one; summary, recovery once, resend, 403 for admins
  without super admin).
- Browser: `apps/web/e2e/completion.spec.ts` (celebration then calm panel after reload, My certificates actions, Super
  Admin page). The QR → verification URL check is `src/certificates/certificate-render.spec.ts`.
- By hand on a test stack: finish a course → celebration with confetti once; reload → calm panel; Mailpit shows one
  email; My certificates; Super Admin › Certificates figures; `node scripts/qa-dark.mjs` (light and dark) on
  `/learn/<slug>`, `/student/certificates`, `/admin/certificates` at 390/768/1440/1920.

## PDF digital signature (investigated, not built)
A PDF signature (PAdES) proves the file wasn't changed, but readers only show it as trusted when the signing certificate
chains to Adobe's trust list (AATL) or a CA the reader trusts. Options:
1. **AATL document-signing certificate** (e.g. from a public CA, roughly USD 300–600 a year, delivered on a hardware token
   or a cloud HSM such as AWS KMS-backed signing): Acrobat shows "Signed by DevOps Easy Learning, valid". Needs the owner
   to buy and verify the organisation; signing would run in the API with the key in KMS, never in the repo.
2. **Self-signed certificate**: free, but Acrobat shows "validity unknown", which looks worse to an employer than no
   signature.
Recommendation: rely on the QR / ID check against the database (it is the authority and also shows revocations); add an
AATL signature later only if employers ask for signed PDFs.

## QA (every change to certificates)
`npx jest src/certificates src/learning` (apps/api) · the certificates e2e tests in `test/app.e2e-spec.ts` and the
completion tests in `test/growth.e2e-spec.ts` · `apps/web/e2e/completion.spec.ts` · on a test stack: a
learner completes a course → the certificate appears automatically; open `/certificates/<ID>` (valid), revoke it in Super
Admin (revoked, REVOKED mark), restore it; `/certificates/verify?code=DEL-NOPE` (invalid); download PDF Letter and A4
(`pdfinfo`: 1 page, 792×612 / 842×595 pt) and PNG; print preview shows one page with nothing from the site; scan the QR
with a phone; `node scripts/qa-dark.mjs /certificates/<ID>` light and dark.
