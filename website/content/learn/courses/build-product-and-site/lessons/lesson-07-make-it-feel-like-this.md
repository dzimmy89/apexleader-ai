---
module: 2
lesson_number: 7
course: build-product-and-site
template: v2
checked: 2026-12
---

# Lesson 7: "Make It Feel Like This"

:::video
id: bp-l7-overview
kind: overview
status: paused
src: /learn/video/build-product-and-site/bp-l7-overview.mp4
captions: /learn/video/build-product-and-site/bp-l7-overview.vtt
poster: /learn/video/build-product-and-site/bp-l7-overview.jpg
transcript: The fastest way to tell an agent what you want is to show it. A screenshot with three arrows on it says more than a paragraph of adjectives. CleanShot X is a Mac screenshot tool that makes that quick: capture a whole page, draw arrows, write a note, blur anything private, and drop it straight into your agent. In this lesson you'll build a small folder of references for the Rolling Ledger site, mark what you like about each one, and ask the agent to take the feel, not the design, and keep your brand.
:::

:::key-concept
A **reference** is a picture of something whose feel you want: a site, an app, a printed menu, a receipt. An **annotated** reference has arrows and notes saying exactly what you like ("this much space", "labels this small"). Give the agent references **with** your design system skill, and ask it to take the **qualities** you marked, never the layout, words or images. **CleanShot X** is a Mac tool that makes capturing and marking up references fast; any screenshot tool with arrows and text works.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 7 of 8
title: From "make it feel more premium" to a picture with three arrows
alt: Make it feel more premium means nothing to an agent, but a picture with arrows saying this much space or labels this small does. The lesson captures references with CleanShot X or a free tool, marks one to three qualities on each, blurs anything private, and briefs the agent with references and your design system skill together, asking for the quality, never the copy.
start:
  title: '"More premium"'
  text: An agent can't act on adjectives.
steps:
  - title: Capture references
    text: Mostly from the real world
  - title: Mark one to three things
    text: Blur anything private
  - title: Brief with your skill
    text: The quality, not the copy
end:
  big: Felt, not copied
  text: Your brand, with the qualities you pointed at.
source: Build the Product and the Site, Lesson 7
:::

## What you'll be able to do

- Capture full pages, parts of screens and your own site with CleanShot X or a free alternative
- Annotate a reference so the agent knows exactly what you like about it
- Blur anything private before a screenshot goes to an agent
- Brief an agent with references and your design system skill together
- Use the same method to report bugs on your own site

## Why this matters

"Make it feel more premium" means nothing to an agent, or to a designer. "Make the spacing like this, the labels this size, and only one colour accent, like here," with a picture, is something it can act on. Annotated references are how designers brief each other, and they work the same way with agents, which can read images.

There's a line to hold, though. "Feel like" is fine. "Copy this" isn't: other companies' layouts, words, photos and logos are theirs.

## Capture with CleanShot X

CleanShot X runs on Mac only. As of November 2026 it's sold as a one-time purchase (about $35, with a year of updates) or a Pro subscription with more cloud storage; check cleanshot.com on the day. The parts that matter here:

- **Area capture**: drag a box around part of the screen.
- **Scrolling capture**: one image of a whole long page, top to bottom.
- **Annotate**: arrows, boxes, numbered steps and text, straight after the capture.
- **Blur or pixelate**: hide names, emails and numbers before you share.
- **Capture text**: copy the words out of any screenshot.
- **Screen recording**: a short clip when a bug only shows up while you click.

Every capture can be dragged straight from its preview into a Claude Code, Codex or Cursor window.

**Not on a Mac?** Windows' Snipping Tool captures and marks up screens, and ShareX (free) adds scrolling capture. On a Mac without CleanShot, `Cmd+Shift+5` captures and the preview window has basic markup.

## Build a reference folder

Make a folder in your repo, `design/references/`. For Rolling Ledger, the founder collected six:

| Reference | What she marked |
|---|---|
| A chalkboard menu outside a taco truck | "Prices this big, items this short" |
| A paper fuel receipt | "Numbers line up on the right" |
| A banking app's month view | "One total at the top, details below" |
| A calm software pricing page | "This much white space between sections" |
| A ticket stub | "Small label, big number under it" |
| Her own current site | "This button is too far down on a phone" |

Notice that only two are websites. The best references for a food truck business come from the food truck world, which is the same advice the `frontend-design` skill gives.

:::figure
id: refs
kind: table
eyebrow: Build a reference folder
title: Rolling Ledger's six references, and what she marked
alt: The Rolling Ledger founder collected six references, only two of them websites. A taco truck chalkboard menu, prices big and items short. A fuel receipt, numbers on the right. A banking app, one total on top. A calm pricing page, white space. A ticket stub, small label over a big number. And her own site, the button too low on a phone.
columns: Reference | What she marked
rows:
  - A taco truck chalkboard menu | Prices this big, items this short
  - A paper fuel receipt | Numbers line up on the right
  - A banking app's month view | One total at the top
  - A calm pricing page | This much white space
  - A ticket stub | Small label, big number under it
  - Her own current site | Button too far down on a phone
takeaway: The best references for a food truck business come from the food truck world.
source: Lesson 7, Rolling Ledger's reference folder
:::

For each one: capture it, then annotate it with **one to three** arrows and short notes. More than three and the agent can't tell what matters. Save it with a name that says what it's for: `numbers-right-aligned.png`.

:::figure
id: receipt
kind: annotated
eyebrow: An annotated reference
title: A fuel receipt, three marks
alt: A fuel receipt used as a reference with three marks. The numbers line up on the right. The total is the biggest number on the page. And there is space above the total so it stands apart. The note says to take these qualities into the monthly summary, not the receipt's design.
lang: text
code: |
  DIESEL 18.4 GAL ............... 71.38 [1]
  TAX ............................ 5.71
  TOTAL ......................... 77.09 [2]
  (a blank line above the total)  [3]
notes:
  - title: Numbers on the right
    text: Easy to scan down a column.
  - title: The total is biggest
    text: One number that matters.
  - title: Space above it
    text: So it stands apart.
takeaway: Take the quality, not the design. Three marks at most.
source: Lesson 7, fuel receipt reference
:::

## Brief the agent

Drop two or three references into the chat with your request. Name the quality, the brand rule and the limit:

```text
Here are three references. From each, take only what's marked:
1. numbers-right-aligned.png - numbers line up on the right
2. one-total-at-top.png - one total at the top, details below
3. ticket-label.png - small label over a big number
Apply those qualities to the monthly summary page in the portal.
Use our design-system skill for every colour and font; it wins over
anything in the references. Don't copy any layout, words or images from
them. Draw it in Paper first so I can compare it with the references.
```

The last line links this lesson to Lesson 6: the agent draws on the Paper canvas, you look at the frame next to the references, and only then does it build.

:::figure
id: brief
kind: compare
eyebrow: Brief the agent
title: Feel like, not copy
alt: Briefing with a reference can go two ways. Asking the agent to make the page look like another company's, or to use its layout, words, images or logo, copies work that isn't yours. Instead, name the marked quality from each reference, say your design system skill wins over anything in them, forbid copying layout, words or images, and have it draw in Paper first to compare.
before:
  label: Copy this
  title: Someone else's work
  items:
    - '"Make it look like their page"'
    - Their layout, words, images, logo
after:
  label: Feel like this
  title: Only the marked qualities
  items:
    - Numbers on the right, one total on top
    - Your design system skill wins
    - Drawn in Paper first to compare
source: Lesson 7, Brief the agent
:::

:::video
id: bp-l7-references
kind: inline
status: paused
src: /learn/video/build-product-and-site/bp-l7-references.mp4
captions: /learn/video/build-product-and-site/bp-l7-references.vtt
poster: /learn/video/build-product-and-site/bp-l7-references.jpg
transcript: Here the Rolling Ledger founder takes a photo of a fuel receipt, opens it in CleanShot, and draws two arrows: numbers on the right, total biggest. She drags it into Claude Code with two more references. The agent draws the monthly summary in Paper: one big total at the top in coral, receipts listed below with amounts lined up on the right, in the brand's own fonts. It looks like Rolling Ledger, not like a receipt.
:::

## The same trick for bugs

Annotated screenshots are the best bug reports too. On your own site:

1. Capture the problem (scrolling capture for a whole page, a short recording for something that happens on click).
2. Draw one arrow and write what's wrong and what you expected: "Button is below the fold on a phone; should be visible without scrolling."
3. Blur any real customer details.
4. Drop it into the agent with "Fix this. Show me a screenshot of the fix at 390 wide."

:::figure
id: flow
kind: flow
eyebrow: Capture, mark, brief
title: The same method for references and bugs
alt: Capture the reference or the bug, with a scrolling capture for a whole page or a short recording for a click. Mark one to three things you like, or one arrow with what's wrong and what you expected. Blur names, emails and numbers. Then brief the agent together with your design system skill, asking for a screenshot of the result at 390 wide.
steps:
  - title: Capture
    text: Scrolling or recording
    icon: scan
    who: you
  - title: Mark one to three things
    icon: pen-line
    who: you
  - title: Blur anything private
    icon: eye-off
    who: you
  - title: Brief with your skill
    text: Screenshot back at 390 wide
    icon: send
    who: agent
source: Lesson 7, The same trick for bugs
:::

:::warning
Screenshots go to the model, so blur names, emails, account numbers and anything from a customer's screen before you share them. And keep references as inspiration: never ask an agent to recreate another company's page, or to use its images, logo or words. "Feel like" a calm pricing page is fine; "make ours look exactly like theirs" is not.
:::

:::try-it
Find one thing in the physical world of your business, a menu, a receipt, a sign, a form, and take a photo. Mark one quality you'd want on your site. That's your first reference.
:::

:::checkpoint
Q: How many things should you mark on one reference?
- [ ] As many as you can see
- [x] One to three
- [ ] None; the agent will work it out
Why: With one to three marks the agent knows exactly what matters. More than that and it has to guess which ones you care about.
:::

:::checkpoint
Q: Your reference uses green, and your brand is ink, coral and cream. What should the agent do?
- [ ] Use green, since you liked the reference
- [x] Take only the marked qualities, and use the design system skill's colours
- [ ] Mix green into the brand
Why: The brief says the design system skill wins over anything in the references. You're borrowing a quality, not a palette.
:::

:::takeaways
- An annotated reference with one to three marks tells an agent more than a paragraph of adjectives.
- CleanShot X captures, scrolls, annotates and blurs on a Mac; Snipping Tool or ShareX do the job on Windows.
- Brief with references and your design system skill together, and ask for the quality, not the copy.
- Use the same method for bug reports, and blur anything private first.
:::

## Go deeper

- [CleanShot X](https://cleanshot.com) - features and pricing
- [ShareX](https://getsharex.com) - a free alternative for Windows
- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) - why references from your subject's own world work better
