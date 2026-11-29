---
module: 1
lesson_number: 4
course: claude-for-founders
template: v2
---

# Exercise 4: Package a Recurring Task as a Skill and Ship a Sales Deck

:::key-concept
You'll turn one task you repeat every week into a working Claude skill, then use Slides to build a short sales deck for your business. At the end you have an installed skill you can reuse forever and a deck exported to PowerPoint or PDF.
:::

**Time:** 30 minutes · **You'll need:** A Claude account with code execution turned on, your Company HQ Project, a zip tool (built into Mac and Windows) · **Builds on:** Lesson 4

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a recurring task you explain from scratch every time. You finish with your own skill installed and tested both ways, labeled DRAFT FOR FOUNDER APPROVAL, and a 6-slide sales deck with speaker notes you checked for anything internal, exported to PowerPoint or PDF.
before:
  label: Where you start
  title: A task you re-explain each time
  items:
    - Your Company HQ Project
    - Code execution turned on
after:
  label: What you'll have
  title: A skill and a deck
  items:
    - Your own skill, installed and tested both ways
    - Every output labeled DRAFT FOR FOUNDER APPROVAL
    - A 6-slide sales deck, two slides edited by you
    - The deck exported to PowerPoint or PDF
source: Exercise 4
:::

## Warm-up

:::checkpoint
Q: Which part of a skill does Claude read first to decide whether to use it?
- [ ] The example at the bottom
- [ ] The scripts folder
- [x] The name and description in the header
Why: Claude loads the header up front and reads the full instructions only when the description matches your request.
:::

## Steps

1. Pick one recurring task: a client update, a proposal, a weekly social post, or a reply to a common question. If you're using the sample business, use the monthly client update.
2. Check **Settings > Capabilities** and make sure **Code execution and file creation** is on.
3. In your Company HQ Project, ask Claude to draft the skill:

```text
Help me write a Claude skill for this recurring task: [describe the task and how
you do it today]. Output a SKILL.md with a header containing name (lowercase,
hyphens) and description (under 200 characters, saying what it does and when to
use it). Then sections: Inputs to ask for if missing, Steps, Rules, and one Example.
Include a rule that the output is labeled DRAFT FOR FOUNDER APPROVAL.
```

4. Read the draft carefully. Cut anything vague. Make sure there are no passwords, keys or customer personal data in it.
5. On your computer, create a folder with the same name as the skill, save the text as `SKILL.md` inside it, and zip the folder.
6. Go to **Customize > Skills**, click **+**, **+ Create skill**, **Upload a skill**, and upload the zip. Make sure it is on.
7. Test it in a new chat with a realistic request that should trigger it. Then test one request that should not trigger it. If the skill misfires, edit the description and re-upload.
8. Now build the deck:

```text
Create a Slides deck: a 6-slide sales deck for my business aimed at my ideal
customer. Use project knowledge for the offer, price and voice. One idea per slide,
speaker notes on each, last slide is the call to action. Don't invent customer
quotes or results.
```

9. Edit at least two slides yourself in the Slides editor. Check the speaker notes for anything internal you would not want a prospect to see.
10. Export the deck to PowerPoint or PDF and save it.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 30 minutes, step by step
alt: Three minutes to pick the task and check code execution, five for Claude to draft the SKILL.md, four to read and cut anything vague or secret, four to zip and upload it, four to test it with one request that should trigger it and one that should not, five to build the deck, and five to edit two slides, check the speaker notes and export.
steps:
  - title: Pick the task
    text: Check code execution is on
    time: 3 min
  - title: Draft the SKILL.md
    text: Inputs, steps, rules, example
    time: 5 min
  - title: Read and cut
    text: Nothing vague, no secrets
    time: 4 min
    who: you
  - title: Zip and upload
    text: Customize, Skills
    time: 4 min
  - title: Test both ways
    text: Should trigger, shouldn't trigger
    time: 4 min
    who: you
  - title: Build the deck
    text: Six slides from project knowledge
    time: 5 min
  - title: Edit, check, export
    text: Two slides, speaker notes, PDF
    time: 5 min
    who: you
source: Exercise 4, steps 1 to 10
note: Times are estimates
:::

## Done when

- [ ] Your skill is uploaded, switched on, and triggered correctly on a test request
- [ ] The skill includes inputs, steps, rules, an example and the approval label
- [ ] A 6-slide deck exists with no invented quotes or numbers
- [ ] The deck is exported and saved on your computer

:::coached
**For 1-on-1 coaching clients.** Build a small skill library for your real business:

1. Write three skills for your three most frequent tasks.
2. Build one Design artifact (a one-pager or landing page mockup) using the same voice rules.
3. Track how long each task takes with and without the skill over one week.

**Bring to your session:** your three SKILL.md files, the deck, the one-pager, and your time log.

**Your coach will:**
- Review each skill's description and rules for clarity and safety
- Critique the deck's story and call to action
- Help you pick the next process worth turning into a skill
:::

:::figure
id: result
kind: cards
eyebrow: Example deck · Rolling Ledger
title: Six slides, one idea each
alt: An example six-slide Rolling Ledger deck. Slide 1 names the shoebox of receipts. Slide 2 shows the Sunday nights spent on books. Slide 3 gives the offer, books closed by the 10th and a one-page profit report. Slide 4 lists what is included and not. Slide 5 is one flat fee. Slide 6 offers a free 15-minute books check.
items:
  - title: 1. The shoebox
    text: Receipts, a card reader and no time
    icon: package-open
  - title: 2. What it costs you
    text: Sunday nights spent on books
    icon: clock
  - title: 3. The offer
    text: Books closed by the 10th, a one-page profit report
    icon: file-check
  - title: 4. Included, and not
    text: Tax filing goes to your CPA
    icon: list-checks
  - title: 5. One flat fee
    text: No hourly surprises
    icon: tag
  - title: 6. A free books check
    text: 15 minutes, reply "yes"
    icon: phone
    key: true
takeaway: Check the speaker notes before sending. Internal pricing notes travel with the deck.
source: Exercise 4, step 8
note: Illustrative Rolling Ledger deck
:::

