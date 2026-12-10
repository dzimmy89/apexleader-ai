---
module: 1
lesson_number: 7
course: build-product-and-site
template: v3
---

# Exercise 7: A Reference Folder and One Brief

:::key-concept
At the end you have a folder of six reference pictures, at least three from outside the web. Each is marked with the one to three things you like about it. You use three of them to brief your AI builder on one screen. You also send one marked-up bug report on your own site.
:::

**Time:** 45 minutes · **You'll need:** CleanShot X on a Mac (or Snipping Tool or ShareX on Windows), your phone's camera, your AI builder with the design system skill, Paper from Exercise 6 · **Builds on:** Lesson 7

:::figure
id: start
kind: compare
eyebrow: Exercise 7 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with a feel you can't put into words. You finish with six references in design/references, at least three from outside the web, each with one to three marks, a README listing what each is for, one screen drawn in Paper from three references with notes on how well it worked, and one annotated bug report turned into a pull request.
before:
  label: Where you start
  title: A feel you can't describe
  items:
    - Your phone's camera
    - A capture tool
after:
  label: What you'll have
  title: A reference folder
  items:
    - Six marked references
    - A README of what each is for
    - One screen drawn from three
    - One bug fixed by PR
source: Exercise 7
:::

:::video
id: bp-ex7-setup
kind: exercise-setup
status: paused
src: /learn/video/build-product-and-site/bp-ex7-setup.mp4
captions: /learn/video/build-product-and-site/bp-ex7-setup.vtt
poster: /learn/video/build-product-and-site/bp-ex7-setup.jpg
transcript: In this exercise you'll show, not tell. Collect six references, at least three from the physical world of your business. Mark one to three qualities on each. Brief your agent with three of them and your design system skill, and have it draw the result in Paper. Then capture one problem on your own site and report it the same way.
:::

## Warm-up

:::checkpoint
Q: What should you ask the agent to take from a reference?
- [ ] The layout
- [ ] The colours and images
- [x] Only the qualities you marked, using your own brand
Why: References are for a quality, like spacing or how numbers line up. Layout, words and images belong to whoever made them, and your brand comes from your design system skill.
:::

## Steps

1. **Make the folder.** Create `design/references/` in your project.

2. **Collect six references.** Take at least three from your business's own world: a menu, a receipt, a sign, a form, a package. Photograph or capture each.

3. **Mark each one.** Open it in your capture tool. Add one to three arrows with short notes. Blur anything private.

4. **Name them by purpose,** such as `numbers-right-aligned.png`. List them with their notes in `design/references/README.md`.

5. **Pick one screen** and the three references that fit it.

6. **Brief the builder.** Use the Lesson 7 request. Name the three references and what to take from each. Add "design-system skill wins", "don't copy layout, words or images" and "draw it in Paper first".

    You should see a new frame in Paper.

7. **Compare.** Put the frame next to the references. Did it take the things you marked? Is it still clearly your brand? Note the answer in the README.

8. **Send one bug.** Capture a real problem on your own site. Mark it with one arrow and what you expected. Blur anything private. Hand it to the builder with "Fix this and show me a screenshot at 390 wide."

    You should see a pull request with the fix.

:::figure
id: route
kind: flow
eyebrow: Exercise 7 · route map
title: Your 45 minutes, step by step
alt: Make the references folder. Collect six references, at least three from your business's world. Mark each with one to three arrows and blur anything private, then name them by purpose and list them in a README. Brief the agent with three references for one screen and have it draw in Paper first. Compare the result, then file one annotated bug on your own site.
steps:
  - title: Collect six
    text: Three from the real world
    time: 12 min
    who: you
  - title: Mark and blur
    time: 8 min
    who: you
  - title: Name and list
    time: 4 min
    who: you
  - title: Brief, draw in Paper
    time: 10 min
    who: agent
  - title: Compare, file a bug
    time: 11 min
    who: you
source: Exercise 7, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **You have only web pages as references.** Walk around your shop or van. Photograph a sign, a form and a receipt.
- **The frame copies a reference too closely.** Say again: "Take only the things I marked. Our design-system skill wins."
- **Your notes are vague.** Swap "I like this" for what exactly: "big total at the top", "amounts lined up on the right".

## Done when

- [ ] Six references are in `design/references/`, at least three from outside the web, each with one to three marks
- [ ] The README lists each one and what it's for
- [ ] One screen has been drawn in Paper from three references, and you've noted how well it worked
- [ ] One annotated bug report became a pull request

:::example
title: See an example result

For Rolling Ledger, the references were a chalkboard menu, a fuel receipt, a ticket stub, a banking app's month view, a calm pricing page and the founder's own site. The monthly summary brief used the receipt, the month view and the ticket stub. The Paper frame had one big coral total, receipts listed with amounts on the right, and small ink labels over each category total. No receipt textures, no copied layout. The bug report, a Start button below the fold on a phone, was fixed in one pull request.

:::video
id: bp-ex7-reveal
kind: exercise-reveal
status: paused
src: /learn/video/build-product-and-site/bp-ex7-reveal.mp4
captions: /learn/video/build-product-and-site/bp-ex7-reveal.vtt
poster: /learn/video/build-product-and-site/bp-ex7-reveal.jpg
transcript: Here's the Rolling Ledger reference folder: six images, each with two or three marks. The monthly summary drawn from three of them looks like Rolling Ledger, with the receipt's right-aligned numbers and the ticket stub's small label over a big number. And one annotated screenshot became a one-line fix for the phone layout.
:::

:::figure
id: result
kind: table
eyebrow: What the brief used
title: Three references, one monthly summary
alt: Rolling Ledger's monthly summary brief used three of the six references. The fuel receipt gave right-aligned numbers. The banking app's month view gave one total at the top with details below. The ticket stub gave a small label over a big number. The Paper frame showed one big coral total and still looked clearly like Rolling Ledger.
columns: Reference | Quality taken
rows:
  - Fuel receipt | Numbers on the right
  - Banking month view | One total at the top
  - Ticket stub | Small label, big number
takeaway: Three qualities borrowed, and it still looks like Rolling Ledger.
source: Exercise 7, Rolling Ledger example
:::

A patio builder's references might be a paver sample board, a supplier's price sheet, a yard sign and a hand-drawn site plan.
:::

:::coached
**For 1-on-1 coaching clients.** Build a lasting reference library.

1. Collect ten references from your customers' world.
2. Group them by quality: spacing, type, numbers, tone.
3. Add the best three qualities to your design system skill as rules.

**Bring to your session:** `design/references/` and the Paper frame.

**Your coach will:**
- Check your references are inspiration, not copies
- Help you turn marked qualities into design rules
- Review the frame against your brand
:::
