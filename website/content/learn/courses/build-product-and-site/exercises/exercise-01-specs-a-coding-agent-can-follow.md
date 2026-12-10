---
module: 1
lesson_number: 1
course: build-product-and-site
template: v3
---

# Exercise 1: Write the SPEC.md for Your Landing Page

:::key-concept
At the end you have a project folder for your site and a one-page plan called SPEC.md. A spec is a written description of what to build. Your real words for the page sit in a /content folder. An AI builder can build from it without guessing, and every later exercise in this course uses it.
:::

**Time:** 30 minutes · **You'll need:** a Claude account (any plan), a text editor, your Validated Offer Doc from Find and Validate the Idea if you have it · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a business in one sentence and no written brief. You finish with a project folder holding a one-page SPEC.md with all six headings, a content folder with hero, problem, how-it-works, price and FAQ copy in your words, rules that forbid invented testimonials, numbers and tracking, done-when checks that return pass or fail, and no more than two minor ambiguities.
before:
  label: Where you start
  title: An idea and a sentence
  items:
    - Your offer, or Rolling Ledger
    - Nothing written for an agent
after:
  label: What you'll have
  title: A spec an agent can follow
  items:
    - SPEC.md, six headings, one page
    - Your real copy in content/
    - Guardrails against invented proof
    - Pass or fail done checks
source: Exercise 1
:::

## Warm-up

:::checkpoint
Q: Which line belongs in the "Done when" section of a spec?
- [ ] The page should feel modern and trustworthy
- [x] Screenshots at 375px and 1280px wide show every section with nothing cut off
- [ ] Use a nice blue for the buttons
Why: "Done when" items must be checks an agent can run and report pass or fail on. Feelings and colors belong in other sections.
:::

## Steps

1. **Pick your business.** Use your own, or the sample: Rolling Ledger, monthly bookkeeping for food truck owners, $149 a month, with a booked 15-minute call as the goal. Write one sentence: who it is for, what they get and the one action you want.

2. **Make the folder.** Name it after your business plus `-site`, such as `rolling-ledger-site`. Inside it, make a folder called `content`. Keep it away from folders that hold personal or money files.

3. **Get interviewed.** Open Claude and paste:

    ```text
    I'm a non-technical founder. I want a one-page landing page for my business:
    [your one sentence].

    Interview me one question at a time until you can write a complete spec a coding
    agent could build without guessing. Cover: the visitor and where they'll read it,
    the single action I want, every section and its copy, tone, technical rules,
    what's out of scope, and how we'll check it's done.
    Skip obvious questions. Push on what I haven't thought about.
    When done, write SPEC.md with these headings: Goal, Audience, Sections, Rules,
    Out of scope, Done when. Under one page.
    ```

    Answer honestly. When you do not know, ask Claude for two options and pick one.

    You should see a SPEC.md with six headings, under one page.

4. **Draft the words.** Ask Claude:

    ```text
    Using SPEC.md and what I told you, draft these files as plain text:
    content/hero.md (headline under 10 words, subhead under 25 words, button text),
    content/problem.md (three pains in my customer's words),
    content/how-it-works.md (three steps),
    content/price.md (only the price I gave you; if I didn't give one, write [TODO]),
    content/faq.md (five questions and short answers).
    Do not invent testimonials, client names, numbers or guarantees.
    ```

5. **Make them yours.** Save each file into `content/`. Rewrite anything that does not sound like you.

6. **Add three safety lines.** Check the Rules section of SPEC.md says:
    - "Use the copy in /content exactly. If copy is missing, write [TODO] and list it."
    - "No testimonials, logos or numbers that aren't real."
    - "No analytics, cookies or third-party scripts in version 1."

7. **Stress-test it.** In a new Claude chat, attach SPEC.md and paste:

    ```text
    You are a coding agent about to build this. Don't build. List every assumption
    you'd have to make, every ambiguous line, and anything missing to meet "Done when."
    ```

    You should see a list of gaps and guesses.

8. **Fix what matters.** Change SPEC.md for each real gap. Run step 7 once more.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 30 minutes, step by step
alt: Pick your business and write one sentence on who it's for and what they should do. Make a project folder with a content subfolder. Run the Claude interview to write SPEC.md. Draft each copy file with Claude, then rewrite it in your own words. Add the guardrail lines to the rules. Then stress-test the spec in a fresh chat for ambiguities.
steps:
  - title: One sentence
    time: 3 min
    who: you
  - title: Folder and content/
    time: 2 min
    who: you
  - title: The interview
    text: SPEC.md written
    time: 12 min
  - title: Copy in your words
    time: 7 min
    who: you
  - title: Guardrails, stress test
    time: 6 min
source: Exercise 1, steps 1 to 6
note: Times are estimates
:::

## If you get stuck

- **The interview goes on too long.** Say "Two more questions, then write the spec."
- **Claude invents a testimonial or a number.** Delete it. Check the safety lines in step 6 are in the spec.
- **You have no price yet.** Leave [TODO] in price.md. Do not guess.

## Done when

- [ ] A project folder exists with SPEC.md and a content/ folder holding at least hero, problem, how-it-works, price and faq files
- [ ] SPEC.md fits on one page and has all six headings: Goal, Audience, Sections, Rules, Out of scope, Done when
- [ ] Every "Done when" item is a check that returns pass or fail
- [ ] The Rules section forbids invented testimonials, numbers and tracking scripts
- [ ] A fresh Claude chat finds no more than two minor ambiguities

:::coached
**For 1-on-1 coaching clients.** Spec your real page against a real competitor.

1. Find the two competitors your customers mentioned most and screenshot their landing pages on a phone.
2. Ask Claude to compare those pages to your SPEC.md: what they promise, what proof they show, what the call to action is. Add a "Positioning" section to SPEC.md with the one thing your page says that theirs don't.
3. Rewrite your hero copy three ways, each anchored to a different pain from your interview notes, and keep all three in content/hero-options.md.
4. Add a second page to scope or explicitly rule it out (for example a short "About" page), and justify the choice in SPEC.md.

**Bring to your session:** SPEC.md, your content/ folder, the competitor screenshots and the three hero options.

**Your coach will:**
- Red-pen the spec for gaps an agent would fill with guesses
- Pick the strongest hero option with you and test it out loud against your customer
- Check that every claim on the page is one you can back up
:::

:::figure
id: result
kind: org
eyebrow: What you'll have
title: The rolling-ledger-site folder after Exercise 1
alt: After Exercise 1, the rolling-ledger-site folder holds SPEC.md, one page with goal, audience, sections, rules, out of scope and done when, and a content folder with five copy files in your words, hero, problem, how it works, price at 149 dollars a month, and FAQ. The images folder stays empty until Exercise 3.
top:
  title: rolling-ledger-site/
  text: Out of any folder with personal or financial files
  icon: folder
nodes:
  - name: SPEC.md
    role: Six headings, one page
  - name: content/hero.md
    role: Headline, button
  - name: content/problem.md
    role: Three pains
  - name: content/price.md
    role: $149 a month
  - name: content/faq.md
    role: Five questions
source: Exercise 1, Rolling Ledger example
:::

A patio builder's one sentence might be: "Homeowners in our area get a paver patio built right, and the one action is to request a free estimate."
