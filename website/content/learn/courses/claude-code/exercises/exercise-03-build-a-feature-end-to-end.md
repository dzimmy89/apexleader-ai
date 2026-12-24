---
module: 1
lesson_number: 3
course: claude-code
template: v3
---

# Exercise 3: Ship a Pricing Page with a Working Savings Calculator

:::key-concept
At the end your site has the Pricing page you planned, with a working calculator on it. Tests prove the maths is right. You have checked the page on a phone and a desktop, and you have a list of blanks you still need to fill in.
:::

**Time:** 45 minutes · **You'll need:** Claude Code, your website project with CLAUDE.md and PLAN-pricing.md from Exercise 2 · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with CLAUDE.md and PLAN-pricing.md from Exercise 2 and no Pricing page. You finish with a Pricing page linked from the home page that reads well on a phone, a savings calculator that passes tests for your known cases with output you saw, one practiced rewind, and a written list of placeholders to fill in.
before:
  label: Where you start
  title: A plan, no page
  items:
    - CLAUDE.md and PLAN-pricing.md
    - A one-page site
after:
  label: What you'll have
  title: A tested feature
  items:
    - Pricing page, linked and phone-ready
    - A calculator with passing tests
    - A rewind practiced
    - A placeholder list to fill in
source: Exercise 3
:::

## Warm-up

:::checkpoint
Q: What makes it safe to let Claude work on the calculator with fewer interruptions?
- [ ] A longer prompt
- [x] A set of known answers and a test Claude can run to check itself
- [ ] Turning off CLAUDE.md
Why: A runnable check lets Claude iterate until the result is right, instead of stopping when the code merely looks done.
:::

## Steps

1. **Open the project.** Choose **Manual** mode for this first feature.

2. **Build the page:**

```text
Read CLAUDE.md and PLAN-pricing.md. Build step 1 only: the Pricing page
structure and copy with placeholder prices, and a nav link from the home page.
Stop when done and summarize what changed in plain English.
```

3. **Look at it.** Open the page in your browser. Give two exact notes on the words or layout.

4. **Build the calculator, with checks.** Use the sample (bookkeeping hours against a flat fee) or your own, such as "hours saved a week":

```text
Build the calculator on the Pricing page in plain JavaScript.
Inputs: [input 1 with range], [input 2 with range].
Output: [what it shows]. Put any fee or rate in a constant at the top of the script.
These must be true:
- [known case 1, e.g. 10 hours at $50 = $500]
- [zero case gives $0 with no error]
- [empty or negative input shows a friendly message, never NaN]
- [money shows with $ and commas]
Write a small test file for these cases, run it, fix any failures,
and show me the test output.
```

   You should see test results that list each case as passed.

5. **Try it yourself.** Type the same numbers into the calculator, then two of your own.

6. **Check it on a phone's width:**

```text
Check the Pricing page at 375px wide. List anything that overflows, overlaps,
or has text under 16px, then fix it and tell me what you changed.
```

7. **Practise undo.** Ask for a change you will not like, such as "make the page dark purple". Then press Esc twice, or type `/rewind`, and go back to the point before it.

   You should see the page as it was.

8. **Review every change.** Open the changes view, or ask "List every file you changed in this task and why." Check nothing was added that you did not ask for.

9. **Get your list of blanks.** Run the finish request from Lesson 3. Save the list it gives you.

10. **End the job.** Type `/clear`.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 45 minutes, step by step
alt: Build step 1, the page structure and copy, then give two pieces of specific feedback. Build the calculator with known answers and a test file, then read the output and try it yourself. Check it at 375px. Ask for a change you dislike and rewind it. Review every changed file, run the finish prompt to get the placeholder list, and /clear.
steps:
  - title: Step 1, page and copy
    text: Then two specific notes
    time: 10 min
  - title: Step 2, the calculator
    text: Known answers and a test file
    time: 12 min
  - title: Read the output, try it
    text: Same numbers, plus two of yours
    time: 5 min
    who: you
  - title: Check at 375px
    text: Overflow, overlap, small text
    time: 5 min
  - title: Practice a rewind
    text: Esc twice or /rewind
    time: 4 min
    who: you
  - title: Review, finish, /clear
    text: Save the placeholder list
    time: 9 min
    who: you
source: Exercise 3, steps 1 to 10
note: Times are estimates
:::

## If you get stuck

- **A test fails.** Ask "Explain the failing test in plain words. Fix the code, not the test."
- **The calculator gives a wrong answer.** Give Claude one worked example with the right answer and ask it to add that as a test.
- **Rewind is not offered.** Ask "Undo the last change and show me the file list."

## Done when

- [ ] The Pricing page exists, is linked from the home page and reads well on a phone
- [ ] The calculator passes tests for your known cases, and you saw the results
- [ ] You used rewind or undo at least once
- [ ] You reviewed every changed file and have a written list of blanks to fill in

:::coached
**For 1-on-1 coaching clients.** Build a feature your real business needs:

1. Choose one: a quote estimator, a booking request form that emails you (no payments), or an FAQ search.
2. Use the "interview me" prompt to write SPEC.md, plan it in plan mode, then build it in steps with tests.
3. Ask a subagent-style review: "Review this feature against SPEC.md and list gaps that affect correctness, not style."

**Bring to your session:** SPEC.md, the test output, screenshots at phone and desktop width, and the review findings.

**Your coach will:**
- Test the feature live like a customer would
- Check the numbers, copy and any data the feature collects
- Help you decide what is ready to go live and what needs another pass
:::

:::figure
id: result
kind: annotated
eyebrow: Finished example
title: The evidence Rolling Ledger's calculator should show you
alt: The finished test output for the Rolling Ledger savings calculator shows four passing cases. Ten hours at 50 dollars gives 500 dollars a month. Zero hours gives 0 dollars with no error. An empty input shows a friendly message. Twenty-five hours at 50 dollars shows 1,250 dollars with a comma. Four of four tests pass and the fee constant sits at the top of the script.
lang: text
code: |
  PASS 10 hours at $50 -> $500 per month [1]
  PASS 0 hours -> $0, no error [2]
  PASS empty input -> "Enter your hours to see the cost" [3]
  PASS 25 hours at $50 -> $1,250 [4]
  4 of 4 tests passed [5]
notes:
  - title: The known answer
    text: The case you'd check by hand first.
  - title: Zero is safe
    text: No error, no blank.
  - title: Never NaN
    text: A customer sees a sentence, not a glitch.
  - title: Money formatting
    text: Dollar sign and commas.
  - title: The proof
    text: Read this line before you accept "it works".
source: Exercise 3, Rolling Ledger example
:::

A patio builder's calculator might turn square feet and paver type into a rough materials list, with no price shown.
