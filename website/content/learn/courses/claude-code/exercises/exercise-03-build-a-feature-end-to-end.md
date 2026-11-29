---
module: 1
lesson_number: 3
course: claude-code
template: v2
---

# Exercise 3: Ship a Pricing Page with a Working Savings Calculator

:::key-concept
You'll build the Pricing page you planned in Exercise 2, including an interactive calculator with tests that prove the math, and check it like a customer on phone and desktop. At the end your site has a real, tested feature and a list of placeholders you need to fill in.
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

1. Open the project in Claude Code. Choose **Accept edits** (Edit automatically) or **Manual** mode for this first feature.
2. Build step 1:

```text
Read CLAUDE.md and PLAN-pricing.md. Build step 1 only: the Pricing page
structure and copy with placeholder prices, and a nav link from the home page.
Stop when done and summarize what changed in plain English.
```

3. Open the page in your browser. Give at least two pieces of specific feedback on copy or layout.
4. Build step 2, the calculator, with checks. Use the sample (bookkeeping hours vs flat fee) or adapt it to your business (for example, "cost of a missed booking" or "hours saved per week"):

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

5. Read the test output. Then try the calculator yourself with the same numbers and two numbers of your own.
6. Check mobile:

```text
Check the Pricing page at 375px wide. List anything that overflows, overlaps,
or has text under 16px, then fix it and tell me what you changed.
```

7. Practice recovery: ask for a change you don't like (for example "make the page dark purple"), then use Esc twice or `/rewind` to restore the code to the checkpoint before it.
8. Review all changes: open the diff view in the desktop app, or ask "List every file you changed in this task and why." Confirm nothing unexpected was added (tracking, new libraries, changed prices).
9. Run the finish prompt from Lesson 3 and save the list of placeholders it gives you.
10. Run `/clear` to end the task.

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

## Done when

- [ ] The Pricing page exists, is linked from the home page and reads well on a phone
- [ ] The calculator passes tests for your known cases, and you saw the test output
- [ ] You used rewind or undo at least once
- [ ] You reviewed every changed file and have a written list of placeholders to fill in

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

