# 01 · Prompt Engineering Masterclass: From Beginner to Advanced AI Communication: lesson list (draft for owner review)

Approved shape (2026-12-02): 14 modules, ≈ 60 lessons, 12–15 h, $49.99, technical beginner → advanced, category AI
Engineering, cover `blueprint-ai-prompt` (pending cover approval). Every lesson: a complete on-screen demo in a fresh chat
(same model and settings when comparing), the weak and the improved prompt side by side, the real output, an independent
check, PROMPTS.md with the exact prompts, slides PDF, quiz with explained answers. Free path: every demo works in a
free chat tier or a local model (Ollama); paid tools are optional. Visuals follow COURSE_STANDARD §14 (2026-12-03):
animated diagrams and data flow revealed with the narration, never box or card grids.

Lesson 0 · Welcome: what you will be able to do, how the course works (in-course welcome, rule 36) · public trailer separate.

## Module 1 · How AI models read your words
1.1 What a language model really does: predicting text, not looking up facts
1.2 Chat apps vs the model underneath: settings, memory and why answers change
1.3 How a model interprets an instruction: literal, ambiguous, missing context
1.4 Your first measured comparison: the same question asked three ways
Exercise: compare two phrasings of your own question and explain the difference.

## Module 2 · Anatomy of a good prompt and common mistakes
2.1 The building blocks: role, objective, context, requirements, constraints, output, validation (optional, not a formula)
2.2 Seven common mistakes, fixed live (vague goal, hidden context, mixed tasks, no format…)
2.3 Rewriting a weak prompt step by step, measuring the result
2.4 When a short prompt is the right prompt
Exercise: diagnose and fix three supplied weak prompts.

## Module 3 · Roles, context and instructions
3.1 Role prompting: when it helps and when it is theatre
3.2 Giving context: audience, purpose, background documents
3.3 Separating instructions from data (and why it matters for safety)
3.4 Asking the model to ask you questions first
Exercise: brief the model for a real task with context it can't guess.

## Module 4 · Examples and few-shot
4.1 Zero-shot vs few-shot, shown on the same task
4.2 Choosing good examples: variety, edge cases, what not to copy
4.3 Examples for style and tone without copying content
Exercise: build a few-shot prompt that classifies support tickets.

## Module 5 · Constraints and output formats
5.1 Length, tone, reading level and audience constraints
5.2 Tables, bullet lists and Markdown that paste cleanly
5.3 JSON output that a program can read, and validating it
5.4 Saying what not to do without confusing the model
Exercise: produce validated JSON from a messy text.

## Module 6 · Iterate and refine
6.1 Reading an answer critically: what is wrong, missing or invented
6.2 Follow-up prompts that fix one thing at a time
6.3 Starting fresh vs continuing the chat
6.4 Keeping a prompt log: versions, results, what changed
Exercise: three rounds of refinement with a written log.

## Module 7 · Break big tasks into steps and chain prompts
7.1 Decomposition: plan first, then do
7.2 Chaining: the output of one prompt becomes the input of the next
7.3 Checkpoints: verify before the next step
Exercise: turn a one-shot request into a checked three-step chain.

## Module 8 · Structured prompts, system instructions and templates
8.1 Structured prompts with sections and delimiters
8.2 System instructions and custom instructions: what they are, where they live
8.3 Reusable templates with variables
8.4 A shared template library your team can trust
Exercise: write a template and test it with three inputs.

## Module 9 · Tokens, context windows and long documents
9.1 Tokens and context windows, made visible
9.2 Working with long documents: summarise, extract, cite
9.3 When the context is too long: chunking and asking the right part
Exercise: answer questions from a long report with quoted evidence.

## Module 10 · Hallucinations and verification
10.1 Why models invent things, shown live
10.2 Asking for sources and quotes, then checking them
10.3 Prompts that reduce invention: allow "I don't know", ground in provided text
10.4 An independent verification routine you can reuse
Exercise: verify five claims from an AI answer and report which hold.

## Module 11 · Multimodal prompting
11.1 Images and screenshots: describe, extract, compare
11.2 Diagrams and charts: what the model can and can't read reliably
11.3 Generating images: prompts, limits and honest use
Exercise: extract a table from a screenshot and check it.

## Module 12 · Prompts for work: business, research and teaching
12.1 Emails, reports and meeting notes
12.2 Research: questions, comparisons and summaries with evidence
12.3 Teaching and learning: explanations, quizzes and study plans
12.4 Data and spreadsheets: formulas and analysis you verify
Exercise: a business brief with sources and a checked summary.

## Module 13 · Prompts for software, UI and DevOps
13.1 Requirements to a small web page, checked in the browser
13.2 Reading and explaining code before changing it
13.3 Prompts for Dockerfiles, Terraform and CI, reviewed line by line (reuses the AI for DevOps "Prompt engineering for DevOps" module)
13.4 Troubleshooting with logs: give evidence, get hypotheses, test them
13.5 Master prompts for repeatable engineering tasks
Exercise: generate and verify a configuration from requirements.

## Module 14 · Evaluate and secure prompts
14.1 Test cases and a simple rubric for prompts
14.2 Regression testing: did the new version break the old cases?
14.3 Prompt injection and data leakage: what they look like, how to reduce them
14.4 What never goes in a prompt: secrets, personal data, confidential files
Exercise: a rubric, five test cases and an injection test for your template.

## Projects
P1 Productivity assistant (communication and research tasks with evidence) · P2 Requirements → a tested web page ·
P3 Team prompt library: versioned templates, regression cases, rubric and security notes.

## Assessments
Quiz after every lesson (rule 37: the lesson decides the count), a module assessment per module, a final assessment
(30–60 questions) and a graded project rubric. Free previews: 0, 1.1, 2.2, 10.1 (+ one project intro).

## Pilot lessons (for owner review before batches)
Beginner pilot: **2.3 Rewriting a weak prompt step by step**. Advanced pilot: **14.3 Prompt injection and data leakage**.
