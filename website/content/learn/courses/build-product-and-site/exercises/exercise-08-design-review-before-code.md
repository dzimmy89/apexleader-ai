---
module: 1
lesson_number: 8
course: build-product-and-site
template: v3
---

# Exercise 8: Review It, Then Build It

:::key-concept
At the end the design you chose in Exercise 6 is built and live. You run a ten-point check on it and get a second opinion from a fresh AI session. You fix the design, write a short handoff note and have your AI builder build it. Then you run the same ten checks on the built page.
:::

**Time:** 60 minutes · **You'll need:** Your Paper frame from Exercise 6, your AI builder with the `frontend-design`, design system and voice skills, your project with preview links · **Builds on:** Lesson 8

:::figure
id: start
kind: compare
eyebrow: Exercise 8 · 60 minutes
title: Where you start, and what you'll have in 60 minutes
alt: You start with version E on the Paper canvas. You finish with design/review.md holding the goal, the ten checks, a fresh critique and your decisions, every failed check fixed on the canvas before the build, a handoff note in the specs format, and a preview that passes the same ten checks and is merged.
before:
  label: Where you start
  title: Version E on the canvas
  items:
    - Your Paper frame
    - Design, voice and frontend skills
after:
  label: What you'll have
  title: Reviewed, then built
  items:
    - design/review.md
    - Failures fixed on the canvas
    - A handoff note
    - A merged preview that passes
source: Exercise 8
:::

:::video
id: bp-ex8-setup
kind: exercise-setup
status: paused
src: /learn/video/build-product-and-site/bp-ex8-setup.mp4
captions: /learn/video/build-product-and-site/bp-ex8-setup.vtt
poster: /learn/video/build-product-and-site/bp-ex8-setup.jpg
transcript: In this exercise your design goes through the gate. Run the ten-point check on version E at desktop and phone width. Start a fresh agent session for a critique of five problems. Fix what serves your goal, on the canvas. Write the handoff note, have the agent build it, and run the same ten checks on the preview.
:::

## Warm-up

:::checkpoint
Q: What's the minimum contrast for body text?
- [ ] 2 to 1
- [ ] 3 to 1
- [x] 4.5 to 1
Why: Body text needs at least 4.5 to 1 against its background. Large text can go down to 3 to 1, which is why a colour can pass on a big button and fail on small text.
:::

## Steps

1. **Write the goal.** One sentence, such as "A truck owner on a phone understands the price and starts in under ten seconds." Put it at the top of `design/review.md`.

2. **Run the ten-point check** from Lesson 8 on version E, at 1440 and 390 wide. Ask the builder to measure contrast for every pair of text and background. Contrast is how well text stands out. Mark each check pass or fail.

3. **Get a fresh opinion.** Start a new session with only the goal and two screenshots. Use the Lesson 8 request.

    You should see five points. Paste them into `design/review.md`.

4. **Decide.** For each point, write accept or skip, with a reason.

5. **Fix the design.** In the first session, have the builder fix the failed checks and accepted points in Paper. Run the failed checks again.

6. **Write the handoff note** in the Lesson 8 format: frame names, decisions, out of scope, done when.

7. **Build it.** Ask the builder to read the frames from Paper, build the screen from the note and open a pull request.

    You should see a pull request with a preview link.

8. **Check the preview.** Open it next to the frames at both widths. Run the ten checks again. Send back anything that drifted.

9. **Merge** when the preview passes.

:::figure
id: route
kind: flow
eyebrow: Exercise 8 · route map
title: Your 60 minutes, step by step
alt: Write the goal in one sentence. Run the ten-point check at 1440 and 390 wide with contrast measured. Get a fresh critique in a new session and decide on each point. Fix failures on the canvas and re-check. Write the handoff note. Have the agent build from the frames and note and open a pull request. Check the preview with the same ten checks and merge.
steps:
  - title: Goal and ten checks
    time: 12 min
    who: you
  - title: Fresh critique, decide
    time: 10 min
    who: you
  - title: Fix on the canvas
    time: 10 min
    who: agent
  - title: Handoff note
    time: 6 min
    who: you
  - title: Build and PR
    time: 12 min
    who: agent
  - title: Same ten checks, merge
    time: 10 min
    who: you
source: Exercise 8, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The fresh opinion repeats what you know.** Good. Two reviews agreeing means those points are real. Fix them first.
- **The built page drifts from the design.** Name the exact frame and the exact difference. Ask for that fix only.
- **There is no preview link.** Open the page from your computer and run the checks there.

## Done when

- [ ] `design/review.md` has the goal, the ten checks, the fresh critique and your decisions
- [ ] Every failed check is fixed on the canvas before the build
- [ ] A handoff note exists in the `specs` format
- [ ] The preview passes the same ten checks, and you've merged it

:::example
title: See an example result

For Rolling Ledger's pricing page, version E failed two checks: on a phone the Start button was below the fold, and the coral subtitle measured about 3 to 1 against cream, too light for small text. The fresh critique found both, plus three more; the founder accepted a shorter comparison on phones and skipped a testimonial carousel ("out of scope"). After fixes on the canvas, the build matched the frames, except the price wrapped on one phone width, which the agent fixed in the same pull request. All ten checks passed on the preview.

:::video
id: bp-ex8-reveal
kind: exercise-reveal
status: paused
src: /learn/video/build-product-and-site/bp-ex8-reveal.mp4
captions: /learn/video/build-product-and-site/bp-ex8-reveal.vtt
poster: /learn/video/build-product-and-site/bp-ex8-reveal.jpg
transcript: Here's the Rolling Ledger review. Two failed checks, caught on the canvas and fixed in a sentence each. A fresh critique with five points, three taken. A one-page handoff note. And a preview that passes all ten checks after one small fix. The design was settled before a line of code was written.
:::

:::figure
id: result
kind: stats
eyebrow: How the review went
title: Rolling Ledger's pricing page review
alt: Rolling Ledger's pricing page review. Version E failed two of ten checks, the Start button below the fold on a phone and the coral subtitle at about 3 to 1 against cream. The fresh critique raised five points and three were taken. After the build, the preview passed all ten checks after one small fix.
items:
  - value: 2 of 10
    label: Checks failed on the canvas
  - value: 3 of 5
    label: Critique points taken
  - value: 10 of 10
    label: Preview checks passed
source: Exercise 8, Rolling Ledger example
:::

A patio builder's goal might be: "A homeowner on a phone can ask for an estimate in under a minute."
:::

:::coached
**For 1-on-1 coaching clients.** Make the gate a habit.

1. Add the ten checks to your `specs` skill as a design section.
2. Decide which screens always get a fresh critique.
3. Review one of your live pages with the checklist.

**Bring to your session:** `design/review.md`, the handoff note and the merged pull request.

**Your coach will:**
- Review your accept and skip decisions
- Check the preview against your goal
- Help you tune the checklist for your product
:::
