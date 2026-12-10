---
module: 1
lesson_number: 1
course: build-product-and-site
template: v3
checked: 2026-12
needs: build-product-and-site/0
pairs: claude-code/2, claude-for-founders/2
---

# Lesson 1: Specs a Coding Agent Can Follow

:::key-concept
An AI builder builds what you write down, not what you meant. A spec is a one-page written order in plain English, with a clear "done" test at the end. It is the biggest lever you have on what comes back. You write the spec. The AI writes the code.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 1 of 8
title: From "build me a website" to a one-page spec with a done test
alt: A coding agent builds what you write down, not what you meant. The lesson answers the five questions an agent needs, writes a one-page SPEC.md with goal, audience, sections, rules, out of scope and done when, has Claude interview you first, puts your real copy in a folder, and plans before building. If the plan is wrong, you fix the spec, not the code.
start:
  title: '"Build me a website"'
  text: The agent guesses.
steps:
  - title: Claude interviews you
    text: Fifteen minutes
  - title: Write SPEC.md
    text: Out of scope, done when
  - title: Plan before build
    text: Fix the spec, not the code
end:
  big: SPEC.md
  text: One page the agent can build from without guessing.
source: Build the Product and the Site, Lesson 1
:::

## What you'll be able to do

- Write a one-page spec for a landing page that an AI builder can follow without guessing
- Have Claude interview you, so the spec covers what you would forget
- Split "must have" from "out of scope", so the builder does not add extras
- End every spec with checks that prove the work is done

## Before you start

You need:

- The Claude app. Any plan works for this lesson.
- One sentence on what you sell and to whom
- About 25 minutes

## Why this matters

You are not going to read every line of code. That is fine. What you control is the order you give.

Owners who skip the spec get a site that looks right and is wrong in ten small ways. Owners who write one get a first draft that is close. They spend their time on taste, not repairs.

This course builds one real thing: a landing page for your business, live on your own web address. No business yet? Use our sample, **Rolling Ledger**, a monthly bookkeeping service for food truck owners.

## What the builder needs from you

A builder such as Claude Code can read files, run commands and check its own work. It cannot read your mind about your customer, your offer or your taste.

A good spec answers five questions.

| Question | What to write | Rolling Ledger example |
|---|---|---|
| Who is it for? | One sentence on the visitor | Food truck owners with 1 to 3 trucks, who do their own books at night |
| What must they do? | The one action that counts | Book a free 15-minute call |
| What goes on the page? | The sections, in order, with real words or a placeholder | Top banner, the problem, how it works, price, FAQ, button, footer |
| What are the rules? | Style and limits | Simple page, loads fast on a phone, no tracking |
| How do we know it is done? | Checks the builder can run | Works at phone width, every link works |

Look at the last row. Without it, the builder stops when the page "looks done". With it, the builder can test, read the result and fix what failed before it reports back.

:::figure
id: five
kind: table
eyebrow: What a coding agent needs from you
title: Five questions, answered for Rolling Ledger
alt: A spec answers five questions. Who it's for, food truck owners with 1 to 3 trucks. What they must do, book a free 15-minute call. What goes on the page, from hero to footer. The rules, plain HTML and CSS with no tracking. And how we know it's done, checks the agent can run, like a validator, a 375 pixel check and working links.
columns: Question | Rolling Ledger
rows:
  - Who is it for? | Food truck owners, 1 to 3 trucks
  - What must they do? | Book a free 15-minute call
  - What goes on the page? | Hero, problem, how, price, FAQ, footer
  - What are the rules? | Plain HTML and CSS, no tracking
  - How do we know it's done? | Validator, 375px, every link works
takeaway: Without the last row, the agent stops when it "looks done."
source: Lesson 1, What a coding agent needs
:::

## The shape of a good spec

Keep it to one page, with plain headings and short bullets. Save it as a file called SPEC.md. Here is one you can reuse.

```text
# SPEC: Rolling Ledger landing page

## Goal
One page that gets independent food truck owners to book a free 15-minute call.

## Audience
Food truck owners running 1 to 3 trucks. They read on a phone between services.
They hate jargon and have been burned by software that promised to "automate" things.

## Sections (in this order)
1. Hero: headline, one-line subhead, button "Book a free call"
2. The problem: three short pain points (receipts in a shoebox, tax panic, no idea what they made last month)
3. How it works: three steps
4. Price: one plan, monthly, link to the booking page
5. FAQ: five questions (copy in /content/faq.md)
6. Footer: business name, email, privacy note, year

## Rules
- Plain HTML and CSS only. One index.html, one styles.css, images in /images.
- Mobile first. Must look right at 375px and 1280px wide.
- No analytics, cookies or third-party scripts in version 1.
- Use the copy in /content exactly. If copy is missing, write [TODO] and list it at the end.
- Colors and fonts: see /brand/colors.md (if it doesn't exist yet, use one dark text color, one accent, white background).

## Out of scope
- No login, no payments, no blog, no CMS.
- No contact form that stores data. The button links to our booking page.

## Done when
- index.html passes the W3C HTML validator with no errors
- Screenshots at 375px and 1280px show every section, nothing overflows
- Every link and button goes somewhere real (list any that don't)
- Images have alt text and are under 300 KB each
- You list every [TODO] and every assumption you made
```

Two parts do most of the work. "Out of scope" stops the builder from adding a newsletter popup you did not ask for. "Done when" turns a vague goal into pass or fail.

:::figure
id: spec
kind: annotated
eyebrow: The shape of a good SPEC.md
title: The four lines that do most of the work
alt: In Rolling Ledger's spec, the goal names one page and one action, booking a free 15-minute call. The rules line says use the copy in the content folder exactly and write TODO if copy is missing. Out of scope lists no login, payments, blog or CMS, which stops gold-plating. And done when says the page passes the W3C validator, a pass or fail check the agent can run.
lang: text
code: |
  Goal: one page that gets food truck owners to book a free call. [1]
  Use the copy in /content exactly. If missing, write [TODO]. [2]
  Out of scope: no login, no payments, no blog, no CMS. [3]
  Done when: index.html passes the W3C validator with no errors. [4]
notes:
  - title: One action
    text: Everything on the page serves it.
  - title: Real copy only
    text: No invented testimonials or prices.
  - title: Out of scope
    text: Stops the popup and dark mode you didn't ask for.
  - title: Done when
    text: Turns a vague goal into pass or fail.
source: Lesson 1, SPEC.md skeleton
:::

## Let Claude interview you first

You will forget things. That is normal. The fix is to have Claude ask you questions before it writes anything.

1. Open Claude. If you made a Project for your business, open a chat inside it.
2. Paste this, with your own sentence in the brackets:

```text
I'm a non-technical founder. I want a one-page landing page for my business:
[one sentence on what you sell and to whom].

Interview me, one question at a time, until you can write a complete spec a coding
agent could build without guessing. Cover: the visitor, the single action I want,
every section and its copy, the tone, technical rules, what is out of scope,
and how we will check it is done. Don't ask obvious questions. Push on the parts
I haven't thought about, like what happens on a phone and what the button links to.

When we're done, write the spec as SPEC.md using these headings:
Goal, Audience, Sections, Rules, Out of scope, Done when.
Keep it under one page.
```

You should see one question, not a list.

3. Answer in plain words. If you do not know, say "I don't know yet. Suggest two options." Then pick one.
4. Keep going until Claude writes the spec. This takes about 15 minutes.

You should see a one-page spec with the six headings. Save it. You will hand it to your builder in Lesson 2.

:::figure
id: interview
kind: flow
eyebrow: Let Claude interview you first
title: Fifteen minutes that save hours of rework
alt: Give Claude one sentence on what you sell and to whom. Claude interviews you one question at a time, pushing on what you haven't thought about, like the phone layout and where the button links. When you don't know, ask for two options and pick one. Claude then writes SPEC.md under the six headings, kept to one page.
steps:
  - title: One sentence
    text: What you sell, to whom
    icon: message-square
    who: you
  - title: One question at a time
    text: Pushes on the gaps
    icon: circle-question-mark
    who: agent
  - title: Two options when unsure
    text: You pick one
    icon: split
    who: you
  - title: SPEC.md, one page
    icon: file-text
    who: agent
source: Lesson 1, Let Claude interview you first
:::

## Write your words before the code

AI is good at layout and fair at wording. It is bad at knowing your customer.

Put your real words where the builder can read them. Use the phrases your customers use. "I do my books at 11pm after I hose down the truck" beats anything an AI will invent.

Keep this line in your spec: "Use the copy in /content exactly. If copy is missing, write [TODO]." It stops made-up reviews, fake customer counts and invented prices. Those are the most common ways an AI-built page embarrasses an owner.

:::figure
id: proof
kind: checklist
eyebrow: Never let an agent invent social proof
title: What the agent may never make up
alt: An agent filling gaps tends to invent the things that embarrass a founder most and can break consumer protection rules. Ban made-up testimonials, client logos, star ratings, customer counts like trusted by 500 food truck owners, and invented prices. Write in the spec, no testimonials until we have real ones, and have the agent mark missing copy TODO.
items:
  - status: no
    title: Made-up testimonials
  - status: no
    title: Client logos or star ratings
  - status: no
    title: '"Trusted by 500 food truck owners"'
  - status: no
    title: Invented prices
  - status: pass
    title: '[TODO] where copy is missing'
    text: Listed at the end for you
source: Lesson 1, Write copy before code
:::

:::warning
Never let AI invent proof. No made-up reviews, logos, star ratings or "trusted by 500 food truck owners". It is embarrassing, and fake reviews can break consumer protection rules. Put "No testimonials until we have real ones" in your spec.
:::

## Ask for a plan before the build

When you hand the spec to a builder in Lesson 2, you will ask for a plan first. The builder reads the spec and says what it will do, and changes nothing yet.

If the plan is wrong, the spec was unclear. Fix the spec, not the code.

One more question gets you a better spec today. Ask Claude:

```text
Before you build: list every assumption you are making that is not in SPEC.md,
and every place where the spec is ambiguous. Don't build yet.
```

You should see a short list. Each item is either a sentence you add to the spec or a choice you make on the spot.

:::figure
id: plan
kind: loop
eyebrow: Plan first, then build
title: If the plan is wrong, the spec was unclear
alt: In Plan mode, Shift+Tab in Claude Code or Grok Build, the agent reads the spec and proposes a plan without editing anything. Ask it to list every assumption and ambiguity. Each item becomes a sentence you add to the spec or a decision you make. Then it re-plans from the better spec. Only build once the plan is right.
steps:
  - title: Agent plans, edits nothing
    icon: map
  - title: Lists assumptions and gaps
    icon: list
  - title: You fix the spec
    icon: pen-line
  - title: It re-plans
    icon: refresh-cw
center: Then build
source: Lesson 1, Plan first
:::

:::try-it
Open Claude and paste: "Here is my business in one sentence: [your sentence]. List the six sections a landing page for it needs, in order, with a one-line purpose for each. Then list three things that should be explicitly out of scope for version 1." Keep the answer. It is the start of your spec.
:::

## If it goes wrong

- **Claude asks ten questions at once.** Say: "One question at a time, please."
- **The spec runs to three pages.** Say: "Cut this to one page. Keep all six headings."
- **Claude wrote wording you would never say.** Give it two real sentences from a customer and say: "Use this voice."
- **You do not know what to put out of scope.** Start with: no login, no payments, no blog.

:::checkpoint
Q: Your agent built your landing page and added a pricing table with three tiers you never mentioned. What is the best fix?
- [ ] Ask the agent to delete the extra tiers and move on
- [x] Add the real price and "one plan only, no tiers" to SPEC.md, then have the agent rebuild that section from the spec
- [ ] Switch to a different coding agent that guesses better
Why: The agent filled a gap in the spec. Fixing the spec makes the rule stick for every later change. A one-off correction gets lost the next time you ask for edits.
:::

:::takeaways
- A spec is one page: goal, audience, sections, rules, out of scope, done when.
- Have Claude interview you first, then save the spec as SPEC.md.
- Give the builder your real words. Forbid invented reviews, prices and numbers.
- Plan before you build. If the plan is wrong, fix the spec, not the code.
:::

## Go deeper

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - plan first, let Claude interview you, and give the builder a way to check its work
- [mattpocock/skills](https://github.com/mattpocock/skills) - its `/grill-me` command runs this interview for you every time
- [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) - install and first session, if you want to run the interview inside Claude Code
