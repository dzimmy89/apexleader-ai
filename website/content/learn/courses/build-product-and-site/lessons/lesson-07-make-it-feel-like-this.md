---
module: 2
lesson_number: 7
course: build-product-and-site
template: v3
checked: 2026-12
needs: build-product-and-site/6
pairs: brand-in-a-day/3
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
A **reference** is a picture of something whose feel you want: a site, an app, a printed menu, a receipt. A **marked-up** reference has arrows and notes that say just what you like, such as "this much space" or "labels this small". Give your builder the references and your brand rules together. Ask it to take the **qualities** you marked, never the layout, words or pictures.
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

- Capture whole pages, parts of a screen and your own site
- Mark up a reference, so the builder knows just what you like about it
- Blur anything private before a screenshot goes to an AI
- Brief the builder with references and your brand rules together
- Use the same method to report bugs on your own site

## Before you start

You need:

- A screenshot tool with arrows and text. On a Mac, CleanShot X costs about $35 once. Free options work too: Snipping Tool on Windows, or `Cmd+Shift+5` on a Mac.
- Your site folder and Claude Code
- About 30 minutes

## Why this matters

"Make it feel more premium" means nothing to an AI, or to a designer.

"Make the spacing like this, the labels this size, and only one accent color, like here", with a picture, is something it can act on. Designers brief each other this way. It works the same with AI builders, which can read pictures.

There is a line to hold. "Feel like" is fine. "Copy this" is not. Another company's layout, words, photos and logo belong to them.

## Step 1: Learn your capture tool

These are the parts of CleanShot X that matter here. Other tools have most of them.

- **Area capture.** Drag a box around part of the screen.
- **Scrolling capture.** One picture of a whole long page, top to bottom.
- **Annotate.** Add arrows, boxes, numbers and text right after the capture.
- **Blur.** Hide names, emails and numbers before you share.
- **Screen recording.** A short clip, for a bug that only shows when you click.

Try it now. Capture part of any web page and draw one arrow on it.

You should see a picture with your arrow. You can drag it straight into Claude Code.

## Step 2: Build a reference folder

1. Make a folder in your site folder called `design/references`.
2. Collect five or six things whose feel you like. For Rolling Ledger, the founder chose these:

| Reference | What she marked |
|---|---|
| A chalkboard menu outside a taco truck | "Prices this big, items this short" |
| A paper fuel receipt | "Numbers line up on the right" |
| A banking app's month view | "One total at the top, details below" |
| A calm software pricing page | "This much white space between sections" |
| A ticket stub | "Small label, big number under it" |
| Her own current site | "This button is too far down on a phone" |

Only two are websites. The best references for a food truck business come from the food truck world. A hardscape company might use a paver catalog, a job sign or a quote sheet.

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

3. Capture each one. Add **one to three** arrows with short notes. With more than three, the builder cannot tell what matters.
4. Save each with a name that says what it is for, such as `numbers-right-aligned.png`.

You should see five or six marked-up pictures in the folder.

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

## Step 3: Brief the builder

Drag two or three references into the chat with your request. Name the quality, the brand rule and the limit:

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

You should see a new design on the Paper canvas. Look at it next to the references. Only then does the builder build.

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

## Step 4: Use the same trick for bugs

A marked-up screenshot is the best bug report too. On your own site:

1. Capture the problem. Use scrolling capture for a whole page, or a short recording for something that happens on a click.
2. Draw one arrow. Write what is wrong and what you expected: "Button is too low on a phone. It should show without scrolling."
3. Blur any real customer details.
4. Drag it into the chat with: "Fix this. Show me a screenshot of the fix at 390 wide."

You should see a screenshot with the problem fixed.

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
Screenshots go to the AI. Blur names, emails, account numbers and anything from a customer's screen before you share. Keep references as inspiration. Never ask a builder to remake another company's page, or to use its pictures, logo or words. "Feel like a calm pricing page" is fine. "Make ours look just like theirs" is not.
:::

:::try-it
Find one thing in the physical world of your business: a menu, a receipt, a sign or a form. Take a photo. Mark one quality you would want on your site. That is your first reference.
:::

## If it goes wrong

- **The builder copied the reference's layout.** Say: "Take only the marked qualities. Keep our own layout."
- **The result uses the reference's colors.** Say: "Our brand colors win. Redo it with them."
- **The builder missed what you marked.** Use fewer marks, bigger arrows and shorter notes.
- **Your screenshot shows private details.** Delete it from the chat, blur it and send it again.

:::checkpoint
Q: How many things should you mark on one reference?
- [ ] As many as you can see
- [x] One to three
- [ ] None; the agent will work it out
Why: With one to three marks the agent knows just what matters. With more, it has to guess which ones you care about.
:::

:::checkpoint
Q: Your reference uses green, and your brand is ink, coral and cream. What should the agent do?
- [ ] Use green, since you liked the reference
- [x] Take only the marked qualities, and use the design system skill's colours
- [ ] Mix green into the brand
Why: The brief says the brand rules win over anything in the references. You are borrowing a quality, not a set of colors.
:::

:::takeaways
- A reference with one to three marks tells a builder more than a paragraph of adjectives.
- Any tool that captures, marks up and blurs will do.
- Brief with references and your brand rules together. Ask for the quality, not the copy.
- Use the same method for bug reports, and blur anything private first.
:::

## Go deeper

- [CleanShot X](https://cleanshot.com) - features and pricing
- [ShareX](https://getsharex.com) - a free option for Windows
- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) - why references from your own trade work better
