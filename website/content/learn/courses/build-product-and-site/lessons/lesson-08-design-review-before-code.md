---
module: 2
lesson_number: 8
course: build-product-and-site
template: v2
---

# Lesson 8: Design Review Before Code

:::video
id: bp-l8-overview
kind: overview
status: paused
src: /learn/video/build-product-and-site/bp-l8-overview.mp4
captions: /learn/video/build-product-and-site/bp-l8-overview.vtt
poster: /learn/video/build-product-and-site/bp-l8-overview.jpg
transcript: A design problem caught on the canvas costs one sentence to fix. The same problem caught after the page is built costs a pull request, and after it's live it costs customers. So before any design becomes code, it gets a review. In this lesson you'll run a ten-point check on the Rolling Ledger pricing page while it's still a Paper frame, have a fresh agent critique it with your brand and design skills, and write a short handoff note that becomes the agent's build spec.
:::

:::key-concept
A **design review** is a check of a screen against a short list of rules, done before it's built. Run it on the canvas, where every fix is cheap. Use **two reviewers**: a checklist you run yourself (phone width, contrast, one clear action, brand values) and a **fresh agent** with your design skills that hasn't seen the design being made, so it has no reason to defend it. Then write a **handoff note**: the frame, the decisions, and how you'll know the build matches.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 8 of 8
title: From "I like it" to "build it", through one gate
alt: A design problem caught on the canvas costs one sentence, after it's built a pull request, and after it's live it costs customers. The lesson runs a ten-point check at desktop and phone width, gets a critique from a fresh agent with your design skills, acts only on what serves the goal, and writes a handoff note that becomes the build spec.
start:
  title: '"I like it"'
  text: Agents build the broken parts too.
steps:
  - title: Ten-point check
    text: Desktop and 390 wide
  - title: A fresh reviewer
    text: Five biggest problems
  - title: The handoff note
    text: Becomes the build spec
end:
  big: Build it
  text: Every fix made while it cost one sentence.
source: Build the Product and the Site, Lesson 8
:::

## What you'll be able to do

- Run a ten-point design check on a screen before it's built
- Check contrast, tap sizes and phone width without design training
- Get an honest critique from a fresh agent with your design skills
- Decide which critique points to act on
- Write a handoff note that becomes the build spec

## Why this matters

Agents are eager. Ask one to build a design and it will, including the parts that don't work. Lesson 6 gave you four versions to choose from and Lesson 7 gave you references. This lesson is the gate between "I like it" and "build it." It's the design version of the pull request review you do on every code change.

## The ten-point check

Run these on the Paper frame, at desktop width and at 390 wide. Ask the agent to screenshot both, or look on the canvas yourself.

| # | Check | Pass when |
|---|---|---|
| 1 | One clear action | One button stands out; you can say what it does in three words |
| 2 | Phone first | At 390 wide, the main action is visible without scrolling |
| 3 | Tap size | Buttons and links are at least 44 pixels tall on a phone |
| 4 | Contrast | Body text passes 4.5 to 1 against its background |
| 5 | Brand values | Only colours and fonts from the design system skill |
| 6 | Voice | The words pass your voice skill: plain, short, no hype |
| 7 | Line length | Paragraphs under about 80 characters per line on desktop |
| 8 | Real content | Longest real plan name, price and question fit without breaking |
| 9 | States | Empty, error and loading versions exist where needed |
| 10 | Nothing extra | Remove one thing; if nobody would miss it, leave it out |

You don't need to measure contrast by eye. Ask the agent: "Check every text and background pair in frame E against a 4.5 to 1 contrast ratio and list any that fail." Rolling Ledger's coral on cream, for example, is fine for a big button but too light for small body text, so small text stays ink.

:::figure
id: contrast
kind: compare
eyebrow: Contrast
title: Coral on cream, where it works and where it doesn't
alt: Contrast rules are stricter for small text. Rolling Ledger's coral on cream passes for a big button, where large text needs 3 to 1. It fails for small body text, which needs 4.5 to 1, so small text stays in ink. Ask the agent to check every text and background pair rather than judging by eye.
before:
  label: Small body text
  title: Coral on cream fails
  items:
    - Needs 4.5 to 1
    - Set it in ink instead
after:
  label: A big button
  title: Coral on cream passes
  items:
    - Large text needs 3 to 1
    - Keeps the brand accent
source: Lesson 8, WCAG contrast
:::

:::figure
id: ten
kind: checklist
eyebrow: The ten-point check
title: Frame E at 390 wide, before code
alt: Rolling Ledger's frame E at phone width checked against ten points. One clear action passes. Phone first fails, the comparison table pushes Start below the fold. Tap size passes at 44 pixels. Contrast fails, coral body text is too light. Brand values, voice, line length, real content and states pass, and nothing extra is checked by removing one thing. The two failures are fixed on the canvas.
items:
  - status: pass
    title: 1. One clear action
  - status: fail
    title: 2. Phone first
    text: Table pushes Start below the fold
  - status: pass
    title: 3. Tap size, 44 px
  - status: fail
    title: 4. Contrast
    text: Coral body text too light, set it in ink
  - status: pass
    title: 5 to 9. Brand, voice, line length, content, states
  - status: check
    title: 10. Nothing extra
    text: Remove one thing. Missed?
source: Lesson 8, The ten-point check
:::

## A second reviewer that wasn't in the room

The agent that drew the design has spent an hour agreeing with you. Start a **new session** for the critique, with your `frontend-design` and design system skills, and give it only the screenshots and the goal:

```text
You're reviewing a design before it's built. Goal: a truck owner on a
phone understands the price and starts in under ten seconds.
Here are frame E at 1440 and 390 wide. Use the frontend-design and
rolling-ledger-design-system skills. List the five biggest problems, most
important first, each with one concrete fix. Don't redesign it.
```

"Don't redesign it" matters: you want a list of problems, not version F. Then decide. Take the points that serve the goal, skip the ones that are just taste, and write down why you skipped any.

:::figure
id: fresh
kind: compare
eyebrow: A second reviewer
title: Why the critique comes from a new session
alt: The agent that drew the design has spent an hour agreeing with you and has reasons to defend it. A fresh session with your frontend-design and design system skills sees only the screenshots and the goal, so it spots problems the first agent talked itself past. Ask for the five biggest problems with one fix each, and tell it not to redesign.
before:
  label: The agent that drew it
  title: An hour agreeing with you
  items:
    - Defends its choices
    - Talks itself past problems
after:
  label: A fresh session
  title: Screenshots and the goal only
  items:
    - Five biggest problems, one fix each
    - '"Don''t redesign it"'
    - You keep what serves the goal
source: Lesson 8, A second reviewer
:::

:::video
id: bp-l8-fresh-review
kind: inline
status: paused
src: /learn/video/build-product-and-site/bp-l8-fresh-review.mp4
captions: /learn/video/build-product-and-site/bp-l8-fresh-review.vtt
poster: /learn/video/build-product-and-site/bp-l8-fresh-review.jpg
transcript: Here a fresh Claude Code session reviews the Rolling Ledger pricing page from two screenshots. Its first point: on the phone, the comparison table pushes the Start button below the fold. Second: the coral body text under the price is too light to read. The founder accepts both, skips a suggestion to add a testimonial carousel, and the drawing agent fixes the frame in two minutes.
:::

## The handoff note

When the frame passes, write the note that becomes the build spec. Keep it to the `specs` format and under a page:

```markdown
# Build: pricing page (frame E)
Frame: Paper file pricing-page, frames "E" and "E-390"
Decisions: comparison table collapses to two rows on phone; small text in ink, not coral
Out of scope: testimonials, annual plan
Done when:
- Preview matches both frames side by side
- Ten-point check passes on the preview at 1440 and 390
- Start button opens the Stripe sandbox checkout
```

The agent builds from the frame and the note, opens a pull request, and you run the same ten checks on the preview. If the build and the frame disagree, the frame wins unless the note says otherwise.

:::figure
id: gate
kind: flow
eyebrow: The design gate
title: From merged frame to pull request
alt: The merged frame passes your ten-point check and a fresh agent's critique. Fixes are made on the canvas where they cost a sentence. You write a handoff note under a page, the frame, decisions, out of scope and done when, which becomes the build spec. The agent builds and opens a pull request, and you run the same ten checks on the preview.
steps:
  - title: Ten-point check
    icon: list-checks
    who: you
  - title: Fresh critique
    icon: eye
    who: agent
  - title: Fix on the canvas
    icon: pen-tool
    who: agent
  - title: Handoff note
    text: The build spec
    icon: file-text
    who: you
  - title: Build, PR, same ten checks
    icon: git-pull-request
    who: agent
takeaway: If the build and the frame disagree, the frame wins.
source: Lesson 8, The handoff note
:::

:::warning
A critique agent will always find something; that's its job. Don't let the list grow into a redesign. Act on what serves the goal you wrote, and stop. And a design review doesn't replace the preview review: check the built page too, because builds drift from frames.
:::

:::try-it
Open your live site on your phone. Run checks 1 to 4 from the table on your home page. Note how many pass. That's your baseline before you design anything new.
:::

:::checkpoint
Q: Why use a fresh agent session for the critique?
- [ ] Fresh sessions are cheaper
- [x] The agent that drew the design has spent the session agreeing with you; a new one only sees the result
- [ ] The first agent can't take screenshots
Why: A reviewer that wasn't part of making the design has no reason to defend it, so it spots problems the first agent talked itself past.
:::

:::checkpoint
Q: Coral on cream passes contrast for a big button but fails for small body text. What do you do?
- [ ] Use coral everywhere for brand consistency
- [x] Keep coral for the button and set small text in ink
- [ ] Change the brand colours
Why: Contrast rules are stricter for small text. Using the darker brand colour for body text keeps the brand and keeps the page readable.
:::

:::takeaways
- Review designs on the canvas, before code, where every fix is one sentence.
- Run the ten-point check at desktop and phone width; ask the agent to measure contrast.
- Get a critique from a fresh agent with your design skills, then act only on what serves the goal.
- A short handoff note turns the frame into the build spec, and the preview gets the same check.
:::

## Go deeper

- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/) - check any two colours
- [WCAG 2.2 at a glance](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) - the accessibility rules behind checks 3 and 4
- [Paper MCP](https://paper.design/docs/mcp) - screenshots and reading frames as code
