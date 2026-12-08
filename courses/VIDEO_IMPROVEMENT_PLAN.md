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
  speech check tightened; pilot of 3 videos (aie-1 ai-words, paif-cert-and-audience, n11 n8n AWS demo) **approved by the owner
  2026-12-08 ("Those looks great")**; rollout running, live courses first; RAG spelled R-A-G left as is; slide-scene pushes up to
  ~0.6 s allowed, live demos never pushed.

## Track 2: course introductions and trailers (AGENTS rule 52)
- **Owner decisions 2026-12-08:** every new trailer, cover video and welcome is animation-led (never a screenshot tour, any
  screenshot whole and readable, in sync, correct American English). After watching the first two (AWS and Azure for
  Beginners welcomes): **"These look great … we need to fix the ones that were published as well"**: all published intros
  are replaced in the new style; the current one stays online until the new one is approved.
- **Published intros to replace (25 in 17 live courses), in this order:** AI for DevOps AWS (welcome + trailer), AI for DevOps
  Azure (welcome + trailer), AIF-C01 prep (welcome/trailer 00a + promo trailer), AI-901 prep (welcome), n8n (welcome), Intro to AI
  for DevOps (welcome + trailer), Security Fundamentals (welcome + trailer), AI for Everyone 1, 2, 3 (welcome + trailer each),
  VS Code (welcome + trailer), K9s (welcome), How AI Works, Agents & MCP, RAG Explained, AI in Production (welcomes).
- **Status:** requested from the video team; gate `intro-visuals` (video rule 66) applies; each new intro scored ≥ 90 in
  `courses/INTRO_VIDEOS.md` and shown to the owner before it replaces the old one.

## Track 3: in-video quizzes that reveal the answer before the pause (AGENTS rule 53)
- **Correct order:** question and all choices, nothing highlighted → pause to think → reveal and highlight the correct answer
  → explain why.
- **Owner decision 2026-12-08:** find every affected video (published ones included), correct only the quiz segments, keep
  the existing videos online until the corrected versions are approved.
- **Found** (2026-12-08, read-only sweep with frame checks): **45 uploaded videos, all in live courses**; data and timestamps in
  `courses/quiz-reveal/`. Class A (19 videos, 76 quiz scenes, built before 2026-11-25): the correct option is drawn as a
  raised white card from the first frame and the answer comes 0.55 s after the question. Class B2 (19 AIF-C01 drills of
  2026-12-01): question 3 has no thinking time. Class B1 (3 AI-901 drills, waived 2026-12-02): cards flip to the answer while
  the question is read. Class C (4 Security Fundamentals practice scenes): answers 0.55 s after the question. The 1,084 quiz
  scenes built since the fix are clean.
- **Decision (owner's standing "go with recommendations", 2026-12-08):** fix all four classes by re-recording ONLY the quiz
  scene(s) and re-assembling (no new narration where avoidable: class A uses a two-line quiz variant with 5 s of silent
  thinking time on the existing audio; B1/B2 re-record one scene; C a small countdown change). The B1 waiver is lifted by the
  new rule 53. Pilot first (one class A, one B2, one C video) for the owner to watch; existing videos stay online until each
  corrected version is approved; captions re-uploaded with each video.

## Track 4: stale or contradictory scenes from partial re-records (R-STALETAKE-SYS-1)
- AIOps frameworks evidence (CR-1375): clean-up re-recorded, QA PASS, replaces the uploaded version at the next sign-in.
- AIOps ops review (CR-1376): clean-up re-recorded, QA PASS (minor R-1376-1: 6 s empty editor at 6:25, kit fix for new builds).
- AWS and Azure CLI setup (16-cloud-labs/01): fix parts 18–20 (owner's standing "go with recommendations", option a); the
  live Azure device-code step may need the owner to approve the code during recording.
- K9s 07, K9s 08, AI-901 speech: kept as they are (owner 2026-12-08).
