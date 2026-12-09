# Course QA checklist (permanent, every course, every update)

A course is not complete because its videos are uploaded. Tick every line (or write why it doesn't apply) in the
course's report before saying "done", submitting for review, or closing a content request. Standard:
`docs/COURSE_STANDARD.md`; how things work: `docs/COURSE_PLATFORM_REFERENCE.md`.

## Content (as an instructor)
- [ ] Every lesson studied from its captions, slides and lab; titles and summaries match what the video does.
- [ ] Learning order makes sense; vocabulary before use; prerequisites before the lessons that need them.
- [ ] Intro first (or its slot reserved and a request open); conclusion last (or requested).
- [ ] Gaps checked (standard §7): fundamentals, demos, real-world use cases, troubleshooting, best practices, advanced
      topics, assessments. Each justified gap is a request in `CONTENT_REQUESTS.md` with the full brief (template there).
- [ ] Nothing claims a topic no video teaches.

## Materials (per lesson, against the source folder)
- [ ] Video processed and plays; captions uploaded (off until CC).
- [ ] Slides PDF attached ("Slides (PDF)"); never a PowerPoint.
- [ ] Lab ZIP attached ("Hands-on lab (ZIP)") where the lesson is hands-on; scanned for secrets first.
- [ ] Quiz after the lesson ("Quiz: …"); module assessment and final assessment where delivered.
- [ ] Missing material → a request, never skipped silently.

## Course page (as a prospective student; standard §3a)
- [ ] Title, subtitle, objectives, requirements, description written to §3a; no banned phrases; no repetition between parts.
- [ ] Two free previews: the intro (or overview) and the most convincing hands-on demo; they play signed out.
- [ ] Introduction video meets standard §4a: scored ≥ 90/100 in `courses/INTRO_VIDEOS.md`, covers the current curriculum, plays signed out as the first preview with the enrol / start-free action.
- [ ] **New** trailer / cover video / welcome (planned from 2026-12-08; AGENTS rule 52, §4a visual standard): animation-led, not a screenshot tour; any screenshot shows the whole page, scaled and readable, never cut off; visuals in sync with the narration; value and outcomes clear; American English with every acronym pronounced correctly (pronunciation gate PASS and listened to). Existing intros are replaced to this standard too (owner 2026-12-08).
- [ ] In-video questions (AGENTS rule 53): question and all choices first with nothing highlighted or hinted; a real pause to think; the correct answer highlighted only AFTER the pause; then the explanation. Check by pausing at the start of the pause: the correct choice must not stand out.
- [ ] A corrected video (rule 53 / §8h) changed only the affected scene or sentence, was approved by the owner, and replaced the old file in the same lesson in every course that uses it.
- [ ] Quizzes meet §8a: question count fits each lesson's content and length, every option explained, timestamps valid, module and final assessments present (`courses/QUIZ_AUDIT.md`).
- [ ] Cover from a matching template; readable; nothing covers its title.
- [ ] Price right (owner's decision); category right.

## Student experience (in a real browser)
- [ ] As an enrolled student: play the first seconds of every video; Previous/Next; full screen; autoplay to the next lesson.
- [ ] Open "Files for this lesson" under a video and download one PDF and one ZIP per module; they open and hold the right files.
- [ ] Take one quiz; answers and explanations show; progress updates.
- [ ] 390, 768, 1440 and 1920 px; light and dark; `node scripts/qa-dark.mjs` passes on the course page.
- [ ] Certificate: finish the course as a test student (staging); the certificate appears by itself; download the PDF
      (one page) and PNG; scan the QR with a phone and see "Valid" (docs/CERTIFICATES.md).
- [ ] Completion: finishing the last lesson shows the celebration once (trophy, confetti, name, date, 100 %, View my
      certificate, Download PDF, Share achievement, What's next); a reload shows the calm "Course completed" panel; one
      completion email; the certificate is in Student Studio › My certificates (docs/CERTIFICATES.md › Course completion).
- [ ] Nothing broken elsewhere: home, catalogue, cart, checkout page load.

## Close-out
- [ ] Report written (`reports/<env>-*.md`) with what was actually checked.
- [ ] `COURSE_STATUS.md`, request statuses, `LESSONS_LEARNED.md`, `HANDOVER.md` "Now" updated; committed.
- [ ] Sessions signed out, scratchpad credentials deleted.

## Complete step-by-step videos (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Hands-on lessons are uploaded only when they pass the video repository's `docs/VIDEO_PRODUCTION_STANDARDS.md` §6 checklist and
§7 independent reproducibility test (Video QA agent, recorded in `docs/VIDEO_REVIEW_REPORT.md` there). Corrected videos replace the published ones (owner 2026-11-28) once the gate row shows §6 PASS + §7 PASS or "N/A: concept"; same lesson id, progress kept. Before uploading a hands-on lesson, confirm: QA verdict PASS with the reproducibility test,
lifecycle shown (intro → prerequisites → setup → implementation → verification → clean-up), secrets/webhooks shown masked, lab ZIP
with code + README + `.env.example`, slides, quiz.

## Pacing (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Before uploading a hands-on lesson, confirm its gate row includes the pacing items: commands explained, typed readably, held on screen 3–5 s (5–10 s if long), output readable and explained, pauses; files and console navigation shown at readable size; `COMMANDS.md` in the lab ZIP. Expect older terminal scenes to be re-recorded for pacing; replacements follow the usual gate.

## Simple demonstrations (owner 2026-11-28, PERMANENT; AGENTS rule 48)
Code labelled application (developers, high level) / DevOps (step by step) / shared; simplest app for the objective; simple → intermediate → advanced; simplicity checklist in the §6 gate. A published video replaced for a SIMPLIFICATION or RESTRUCTURING correction needs the owner's approval of the correction plan first; other corrections still replace once the gate passes.

- **No social-media videos** (owner 2026-12-07, PERMANENT; AGENTS rule 51, COURSE_STANDARD §17): never upload or keep a vertical 9:16 video or anything from `videos/social/` in any course (trailer, cover video, intro or lesson, free or paid). Every lesson video is 16:9. The publisher refuses `social/` folders; plan a 16:9 replacement lesson instead.
- **Console first, Terraform second** (owner 2026-12-08, PERMANENT; COURSE_STANDARD §18, video rule 68): a NEW cloud lab in a non-Terraform, non-certification course has a complete, tested console path (explain, create, verify, clean up) and an optional tested Terraform path with downloadable code; the ZIP has both sets of steps, a diagram, permissions, troubleshooting and clean-up. FAIL without a complete console path. Existing and published labs are unchanged.
