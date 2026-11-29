---
module: 1
lesson_number: 4
course: codex
template: v2
---

# Exercise 4: Automate Your Monday Money Check

:::key-concept
You'll write an approval rule into your agent brief, run one tightly scoped computer use task on a spreadsheet, then turn a proven task into a weekly automation that flags transactions and drafts (but never sends) follow-ups. At the end you'll have a Monday report that writes itself and waits for your review.
:::

**Time:** 35 minutes · **You'll need:** Codex on Mac or Windows 11 (computer use isn't available everywhere; check your region), your tools project, a sample bank export CSV (instructions below) · **Builds on:** Lesson 4

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start by checking the bank export by hand every Monday. You finish with an approval rule in AGENTS.md, a sample CSV of made-up data marked SAMPLE, one computer use task run with allow-once approval, and a weekly Monday automation that writes a flagged report and draft questions, sends nothing, and waits for your review.
before:
  label: Where you start
  title: A Monday check by hand
  items:
    - The tools project
    - Codex on Mac or Windows 11
after:
  label: What you'll have
  title: A Monday report that writes itself
  items:
    - The approval rule in AGENTS.md
    - A SAMPLE CSV, no real data
    - One allow-once computer use run
    - A weekly automation that sends nothing
source: Exercise 4
:::

## Warm-up

:::checkpoint
Q: Codex asks to use your banking app during a spreadsheet task. Which answer fits your approval rule?
- [ ] Always allow, so future runs don't stop
- [ ] Allow once, since you're watching
- [x] Deny, and stop the task; banking apps are off limits for agents
Why: Agents never move money or log into banking. Work from an exported file instead, which gives read-only data without access to the account.
:::

## Steps

1. **Add the approval rule.** Append this to `AGENTS.md` in your tools project:

```text
## Approval rule
Prepare, don't send. You may read files and draft documents, emails and
posts. You may not send emails, publish posts, submit forms to outside
services, change prices, or make or approve any payment. Never open
banking, payment or email apps. Put drafts in /drafts and say they're ready.
```

2. **Make a sample export.** Never use real client data for practice. Ask Codex:

```text
Create /exports/bank/2026-10-19.csv with 40 made-up transactions for a
small bookkeeping business: date, description, amount, category. Include
4 over $500, 3 with blank descriptions, and 2 duplicates. Mark the file
SAMPLE in the first row.
```

3. **Set up computer use (optional but recommended).** Open Codex settings, find **Computer Use**, install it, and grant the operating system permissions it asks for (on Mac: Screen Recording and Accessibility). Close email, banking and messaging apps first.

4. **Run one scoped computer use task.** Open the CSV in your spreadsheet app, then:

```text
@Numbers (or @Excel) In the open file 2026-10-19.csv, add a column
"Flag" and mark rows over $500 "LARGE", blank descriptions "MISSING",
and exact duplicates "DUPLICATE". Don't change any other cells. Don't
open any other app. Save as /reports/flagged-sample.csv and stop.
```

When asked to approve the app, choose allow once. Watch it work. Cancel if it touches another window.

5. **Prove the task in chat first.** Now do the same job without computer use, which is more reliable for files:

```text
Read the newest CSV in /exports/bank. Flag transactions over $500, blank
descriptions and duplicates. Write /reports/weekly-<date>.md with a
summary table and counts. For each blank description, draft a one-line
note to myself in /drafts/questions-<date>.md asking what it was.
Don't change the CSV. Don't email anyone. End with "Ready for review."
```

Check the report against the CSV for two flagged rows.

6. **Turn it into an automation.** Once the output is right, ask Codex to make it a weekly automation for Monday at 8:00, using the same prompt. Confirm it's scheduled and note that it needs your computer awake and the app running.

7. **Run it once now** (or wait for Monday) and review the report and drafts. Nothing should have been sent anywhere.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 35 minutes, step by step
alt: Append the approval rule to AGENTS.md. Have Codex create a sample CSV of made-up transactions. Optionally install computer use with sensitive apps closed and run one scoped flagging task in your spreadsheet app with allow once. Then prove the same job in chat and check two flagged rows. Turn it into a Monday 8:00 automation and run it once.
steps:
  - title: Approval rule
    time: 3 min
    who: you
  - title: Sample CSV
    text: Made-up, marked SAMPLE
    time: 3 min
  - title: Computer use, allow once
    text: Optional. Close sensitive apps.
    time: 10 min
  - title: Prove it in chat
    text: Check two rows by hand
    time: 8 min
    who: you
  - title: Monday 8:00 automation
    time: 4 min
  - title: Run once, review
    text: Nothing sent
    time: 7 min
    who: you
source: Exercise 4, steps 1 to 7
note: Times are estimates
:::

## Done when

- [ ] `AGENTS.md` includes the approval rule
- [ ] A sample CSV with made-up data exists, marked SAMPLE
- [ ] You ran one computer use task with allow-once approval, or noted why it isn't available to you
- [ ] A weekly automation produces a report and drafts, and sends nothing
- [ ] You checked at least two flagged rows by hand

:::coached
**For 1-on-1 coaching clients.** Automate one real weekly routine safely.

1. List your three most repetitive weekly admin tasks and mark which have an export or file you can give Codex instead of an app login.
2. Build the best candidate as a chat task on real but exported data, check it twice by hand, then schedule it.
3. Write the access map for it: which folders it reads, where drafts go, and which apps and accounts it must never touch.

**Bring to your session:** the task list, the first two automation outputs, and the access map.

**Your coach will:**
- Check the output against your real numbers for errors
- Review the access map for anything that could send, post or pay
- Decide with you whether this belongs in Codex or in an always-on agent
:::

:::figure
id: result
kind: stats
eyebrow: Finished example
title: What the sample Monday report should flag
alt: Run against the sample export of 40 made-up transactions, the weekly report should flag 4 transactions over 500 dollars, 3 with blank descriptions, each with a drafted question to yourself in /drafts, and 2 duplicates. Nothing is sent, and the report ends with Ready for review.
items:
  - value: "4"
    label: Over $500
  - value: "3"
    label: Blank descriptions, with draft questions
  - value: "2"
    label: Duplicates
  - value: "0"
    label: Messages sent
takeaway: Check two flagged rows against the CSV before you trust the routine.
source: Exercise 4, sample export of 40 transactions
:::

