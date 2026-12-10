---
module: 1
lesson_number: 3
course: claude-code
template: v3
checked: 2026-12
needs: claude-code/2
pairs: build-product-and-site/1
---

# Lesson 3: Build a Feature End to End

:::key-concept
A feature is done when it works, not when the code is written. The loop is simple. Plan. Build in small steps. Have Claude prove its work with a check it can run. Look at the result yourself. Then save.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Lesson 3 of 5
title: From "looks done" to proven done
alt: The risk is a feature that looks done and isn't, like a calculator with wrong numbers or a page that breaks on a phone. The lesson builds a Pricing page and savings calculator in small steps, gives Claude known answers to test against, checks it at phone width, reviews the diff and recovers with Esc and rewind. You finish with evidence it works.
start:
  title: Looks done, isn't
  text: Wrong numbers, or broken on a phone.
steps:
  - title: Build in small steps
    text: From the approved plan
  - title: Give Claude a check
    text: Known answers, a test, a width
  - title: Review and recover
    text: Diff view, Esc, rewind
end:
  big: Proven
  text: A Pricing page and calculator with test output you've read.
source: Claude Code, Lesson 3
:::

## What you'll be able to do

- Turn an approved plan into a working page in small steps
- Give Claude known answers so it checks its own work
- Review what changed and give feedback that gets the fix
- Undo a bad turn

## Before you start

You need:

- Your project with a CLAUDE.md, from Lesson 2
- The pricing page plan you saved in the Lesson 2 exercise. If you do not have one, ask for it again in plan mode first.
- About 30 minutes

## Why this matters

Claude Code writes a lot of code fast. The risk is not that it cannot build. The risk is that it builds something that looks done and is not. A calculator that gives wrong numbers. A page that breaks on a phone.

Your job is to say what "done" means and to check the proof.

## The feature: a pricing page with a savings calculator

You will build what you planned in Lesson 2: a Pricing page with three plans and an FAQ. You will add a small calculator.

For Rolling Ledger, the calculator answers a truck owner's real question: "Is it worth paying someone to do my books?" The owner types in hours spent on books each month and what an hour of their time is worth. The page shows what doing it themselves costs, next to the flat fee.

This is a good first feature. It has words, layout and math. Each needs its own kind of check.

:::figure
id: checks
kind: table
eyebrow: The feature
title: Three parts, three kinds of check
alt: The pricing page feature has three parts and each needs its own check. Copy is checked by you reading it against your voice and approved prices. Layout is checked at 375px phone width and on desktop, by you and by Claude. The calculator logic is checked by a test file with known answers, such as 10 hours at 50 dollars equals 500 dollars a month.
columns: Part | Example | How you check it
rows:
  - Words (copy) | Plan names, FAQ answers | You read it against your voice and prices
  - Layout (design) | Plan cards, nav link | 375px and desktop, you and Claude
  - Logic (math) | Savings calculator | A test file with known answers
source: Lesson 3, The feature
:::

## Step 1: Start from the plan

Open your project and type:

```text
Read CLAUDE.md and PLAN-pricing.md. Build step 1 only: the Pricing page
structure and copy with placeholder prices. Link it from the home page nav.
Stop when step 1 is done and show me what changed.
```

You should see a new pricing page file and a short list of what changed.

Small steps beat one giant request. You can check each piece. If one goes wrong, you only redo that piece.

Pick how close you want to stay. **Auto** lets Claude work while safety checks run behind it. **Accept edits** changes files without asking, and still asks before it runs other commands. **Manual** asks before every edit. For your first features, use Accept edits or Manual.

:::figure
id: modes
kind: compare
eyebrow: Permission mode for building
title: How close do you want to stay?
alt: For your first features, stay close. Manual asks before every edit and command. Accept edits, shown as Edit automatically in the terminal, applies file edits without asking but still asks before other commands. Auto lets Claude work with background safety checks. Move toward Auto as your tests and rules mature.
before:
  label: Your first features
  title: Manual or Accept edits
  items:
    - Manual asks before every edit
    - Accept edits applies edits, asks before commands
after:
  label: Once tests and rules are in place
  title: Auto
  items:
    - Works with background safety checks
    - You review the diff and evidence at the end
source: Lesson 3, Step 1
:::

## Step 2: Give Claude a way to check its work

This is Anthropic's top tip for Claude Code. Without a check, "looks done" is all you have, and you become the tester. With a check, Claude builds, runs the check, reads the result and fixes things until it passes.

For the calculator, the check is a set of known answers. Type:

```text
Now build step 2: the savings calculator on the Pricing page, in plain JavaScript.
Inputs: hours per month (0 to 100) and value of my hour in dollars (0 to 500).
Output: "Doing it yourself costs about $X per month" and the difference vs our fee.
Use a fee constant at the top of the script so I can change it later.

These must be true:
- 10 hours at $50 = $500 per month
- 0 hours = $0, and no error
- Empty or negative inputs show a friendly message, not NaN
- Numbers display with a $ and commas, like $1,250

Write a small test file that checks these cases, run it, and fix anything
that fails. Show me the test output.
```

You should see a list of test cases, each marked as passed.

Look at the last line of the request. Ask for proof, not just "it works". Reading proof is faster than testing it all yourself.

:::figure
id: verify
kind: table
eyebrow: Step 2 · a check Claude can run
title: The known answers for the savings calculator
alt: The calculator test cases. Ten hours at 50 dollars shows 500 dollars a month. Zero hours shows 0 dollars with no error. Empty or negative inputs show a friendly message, not NaN. Large numbers show a dollar sign and commas, like 1,250 dollars. Claude writes a test file for these, runs it, fixes failures and shows you the output.
columns: Input | Must show | Check
rows:
  - 10 hours at $50 | $500 per month | pass
  - 0 hours | $0, and no error | pass
  - Empty or negative | A friendly message, not NaN | pass
  - 25 hours at $50 | $1,250, with $ and commas | pass
takeaway: Ask for the evidence, the command and its output, not "it works".
source: Lesson 3, Step 2
:::

## Step 3: Check it like a customer

Tests catch wrong math. They do not catch an ugly page. For layout and words, look for yourself.

1. Open the page in your browser.
2. Type 10 hours and $50. You should see $500.
3. Make the browser window as narrow as a phone. Or ask Claude to check:

```text
Check the Pricing page at 375px wide. List anything that overflows, overlaps,
or has text smaller than 16px, then fix those issues.
```

4. If something looks wrong, drag a screenshot into the typing box and say what is wrong: "The three plan cards stack in the wrong order on a phone. Standard should be first."

Say what you see and what "fixed" looks like. "Make it better" gets you a guess. "The FAQ answers are too long. Cut each to under 40 words and keep the tone warm" gets you what you want.

:::figure
id: feedback
kind: compare
eyebrow: Step 3 · check it like a customer
title: Feedback that gets you a guess, and feedback that gets the fix
alt: Vague feedback such as make it better or the mobile looks off gets you a guess. Specific feedback names the symptom and what fixed looks like, for example the three plan cards stack in the wrong order on mobile, Standard should be first, or cut each FAQ answer to under 40 words and keep the tone warm, ideally with a screenshot pasted in.
before:
  label: Gets you a guess
  title: '"Make it better"'
  items:
    - '"The mobile looks off"'
    - '"Tidy up the FAQ"'
after:
  label: Gets you the fix
  title: Symptom plus what fixed looks like
  items:
    - Cards stack wrong on mobile. Standard first.
    - Each FAQ answer under 40 words, warm tone
    - A screenshot dragged into the prompt
source: Lesson 3, Step 3
:::

## Step 4: Review the changes

Before you accept a feature, look at what changed.

- **Desktop app:** a marker like `+48 -3` appears. Click it to see each changed file. You can leave a comment on a line. Claude reads it and revises.
- **Terminal:** ask "List every file you changed in this task and why, in plain English."

You are not checking the code line by line. You are checking three things:

1. Did it touch files it should not have?
2. Did it add something you did not ask for, such as a tracking script?
3. Did it change prices or words you did not approve?

## Step 5: Finish cleanly

When the feature works, type:

```text
Final check for the Pricing page: run the tests again, confirm the page works
at phone and desktop width, confirm the home page links to it, and list anything
left as a placeholder that I need to fill in. Then update CLAUDE.md if we
learned a rule worth keeping.
```

You should see the tests pass again and a short list of placeholders for you to fill in.

Then type `/clear` before you start the next feature. The next job starts clean.

:::warning
Customers rely on a calculator, a quote form or a pricing page. Never let Claude publish prices, payment links or checkout code until you have checked every number. Keep payments on your payment provider's own checkout page. Claude does not handle card details and never moves money.
:::

## If it goes wrong

It will go wrong sometimes. That is normal. Here are four ways back, from smallest to biggest.

- **Stop.** Press **Esc**, or click the stop button in the desktop app. Then say what you wanted.
- **"Undo that."** Claude reverses its last change.
- **Rewind.** Press Esc twice or type `/rewind`. Pick an earlier point. Claude saves one each time you send a message.
- **Start clean.** Have you corrected Claude more than twice on the same thing? Type `/clear`. Ask again with a better request that says what you learned.

Rewind is a safety net, not a backup. It only tracks edits Claude made to files. Real history comes in Lesson 4.

:::figure
id: recover
kind: table
eyebrow: Step 5 · when it goes wrong
title: Four ways back, from smallest to biggest
alt: When a build goes wrong, Esc stops Claude immediately and keeps context so you can redirect. Saying undo that asks Claude to revert its last change. Esc twice or /rewind restores the conversation, the code or both to an earlier checkpoint. /clear resets the conversation, best after correcting the same thing more than twice. Checkpoints only track Claude's file edits; git is real history.
columns: Tool | What it does | Use it when
rows:
  - Esc | Stops now, keeps context | It's heading the wrong way
  - '"Undo that" | Reverts the last change | One step was wrong'
  - Esc twice or /rewind | Restores chat, code, or both | Several steps went wrong
  - /clear | Fresh conversation | You've corrected it twice already
takeaway: Checkpoints track Claude's file edits only. Git, in Lesson 4, is your real history.
source: Lesson 3, Step 5
:::

:::try-it
Ask Claude: "What is one way this calculator could give a customer a wrong or confusing answer? Write a test for it and fix it if it fails." This builds the habit of asking for proof.
:::

:::checkpoint
Q: Claude says "The calculator is done and working." What should you do next?
- [ ] Accept it, since Claude has checked it
- [x] Ask for proof: the test cases, the command it ran and the output. Then try it yourself at phone width
- [ ] Rewrite the calculator yourself
Why: Saying it works is not proof. Test output plus your own customer's-eye check confirms the feature works.
:::

:::takeaways
- Build from an approved plan, one small step at a time.
- Give Claude known answers to check against, and ask to see the proof.
- Review what changed: surprise files, scripts, prices or words.
- Stop, undo, rewind or start clean to recover fast.
:::

## Go deeper

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - checks, planning and changing course
- [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart) - reviewing changes and steering
- [Common workflows](https://code.claude.com/docs/en/common-workflows) - request recipes for building, fixing and testing
