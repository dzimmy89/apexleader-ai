---
module: 1
lesson_number: 4
course: claude-for-founders
template: v3
---

# Exercise 4: Package a Recurring Task as a Skill and Ship a Sales Deck

:::key-concept
At the end you have two things. A skill: a saved set of steps Claude follows for one task you repeat every week. And a short sales deck for your business, saved as PowerPoint or PDF.
:::

**Time:** 30 minutes · **You'll need:** A Claude account with code execution turned on, your Company HQ Project, a computer (zipping a folder is built into Mac and Windows) · **Builds on:** Lesson 4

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

1. **Pick one repeat task.** A client update, a proposal, a weekly post or a reply to a common question. The sample business uses the monthly client update.

2. **Check one setting.** Open **Settings > Capabilities**. Make sure **Code execution and file creation** is on.

3. **Ask Claude to draft the skill.** In Company HQ, send:

```text
Help me write a Claude skill for this recurring task: [describe the task and how
you do it today]. Output a SKILL.md with a header containing name (lowercase,
hyphens) and description (under 200 characters, saying what it does and when to
use it). Then sections: Inputs to ask for if missing, Steps, Rules, and one Example.
Include a rule that the output is labeled DRAFT FOR FOUNDER APPROVAL.
```

   You should see the text of a file called SKILL.md.

4. **Read the draft.** Cut anything vague. Make sure it holds no passwords, keys or customer details.

5. **Make the folder.** On your computer, make a folder with the same name as the skill. Save the text inside it as `SKILL.md`. Then zip the folder: right-click it and choose Compress or Send to zip.

6. **Upload it.** Go to **Customize > Skills**. Click **+**, then **+ Create skill**, then **Upload a skill**. Pick the zip. Make sure the skill is switched on.

   You should see your skill in the list.

7. **Test it twice.** In a new chat, ask for something that should use the skill. Then ask for something that should not. If it fires at the wrong time, edit the description and upload again.

8. **Build the deck.** Send:

```text
Create a Slides deck: a 6-slide sales deck for my business aimed at my ideal
customer. Use project knowledge for the offer, price and voice. One idea per slide,
speaker notes on each, last slide is the call to action. Don't invent customer
quotes or results.
```

   You should see six slides open in the Slides editor.

9. **Edit two slides yourself.** Read the speaker notes. Remove anything you would not want a customer to see.

10. **Export it.** Save the deck as PowerPoint or PDF.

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

## If you get stuck

- **The upload is refused.** The file inside must be named exactly `SKILL.md`, and the folder name must match the skill name.
- **The skill never fires.** The description is too vague. Start it with "Use when" and name the task.
- **The deck invents a quote or a number.** Say "Remove anything not in project knowledge."

## Done when

- [ ] Your skill is uploaded, switched on and used on a test request
- [ ] The skill has inputs, steps, rules, an example and the approval label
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

A patio builder's first skill might be "write the quote follow-up". Its deck might show three finished patios and how a job runs from site visit to final sweep.
