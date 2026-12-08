# Video improvement plan (owner 2026-12-08)

One place for every correction of delivered or published videos. Rules: AGENTS 52 (new introductions), 53 (quiz reveal
order and targeted corrections), video repository rules 57 (owner reviews findings first), 64 (pronunciation), 66, 67.

**How every correction works**
1. Assess read-only and list the affected videos with timestamps; the owner reviews the list (rule 57).
2. Correct only the affected scene, sentence or segment; keep the rest of the video (narration, animations, demonstrations).
   A full regeneration needs a stated reason.
3. A pilot of a few videos first; the owner listens or watches and approves.
4. The published video stays online until its corrected version is approved; then it replaces the old file in the same
   lesson (same lesson id, progress kept) in every course that uses it, captions and slides re-synced.
5. Live courses first (worst first), then Coming soon courses before each launch.

## Track 1: pronunciation of technical terms (AI, AWS, API, IAM…)
- **Found** (2026-12-08, read-only sweep): 120 uploaded videos (78 in live courses), 807 sentences, 1,004 wrong readings,
  mostly "AI" voiced "uh-eye". Data: `courses/pronunciation/` (per line, per video, with timestamps). Report:
  https://claude.ai/artifact/ACQHke42ZhMnGq4JT9Q4ks
- **Owner decision 2026-12-08:** approved "replace only the wrong sentences, keep the picture".
- **Status:** video team building the sentence-only correction tool; older sources forced onto the shared dictionary and the
  speech check tightened; **pilot of 3 videos** (aie-1 ai-words, paif-cert-and-audience, one AWS demo) goes to the owner first.

## Track 2: course introductions and trailers (AGENTS rule 52)
- **Owner decision 2026-12-08:** every NEW trailer, cover video and welcome is animation-led, never a screenshot tour, any
  screenshot whole and readable, in sync with the narration, correct American English. **Existing intros are kept unchanged.**
- **Status:** in the standards (marketplace rule 52, COURSE_STANDARD §4a; video rule 66, standards §19); the video team is
  adding an `intro-visuals` gate. Applies now to the beginner and free tool course welcomes being made.

## Track 3: in-video quizzes that reveal the answer before the pause (AGENTS rule 53)
- **Correct order:** question and all choices, nothing highlighted → pause to think → reveal and highlight the correct answer
  → explain why.
- **Owner decision 2026-12-08:** find every affected video (published ones included), correct only the quiz segments, keep
  the existing videos online until the corrected versions are approved.
- **Status:** read-only assessment running; the list and the targeted-fix approach go to the owner before any change.

## Track 4: stale or contradictory scenes from partial re-records (R-STALETAKE-SYS-1)
- AIOps frameworks evidence (CR-1375): clean-up re-recorded, QA PASS, replaces the uploaded version at the next sign-in.
- AIOps ops review (CR-1376): clean-up re-recorded, in QA.
- AWS and Azure CLI setup (16-cloud-labs/01): fix needs parts 18–20 (live Azure device-code sign-in); **owner to choose (a)
  fix or (b) keep**.
- K9s 07, K9s 08, AI-901 speech: kept as they are (owner 2026-12-08).
