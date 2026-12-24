---
module: 1
lesson_number: 3
course: run-the-company
template: v3
---

# Exercise 3: Run the Friday Review and Set Next Week

:::key-concept
At the end you have a one-page review of the week and a report card for each AI helper. Every correction has a fix. You have decided, in writing, whether each helper does more, stays the same or stops. Next Monday starts from there.
:::

**Time:** 45 minutes · **You'll need:** your Scorecard, Decision Log, Triage Log and Corrections doc from Exercises 1 and 2, access to each helper's settings and history · **Builds on:** Lesson 3

## Warm-up

:::checkpoint
Q: Your research agent saves you about 30 minutes a week, but you spend about 90 minutes a week correcting and approving its work, three weeks in a row. What's the call?
- [ ] Scale it up so it has more chances to save time
- [ ] Keep it and hope it improves
- [x] Pause or retire it: stop its routines, remove its access and keep its job description for later
Why: An agent that costs more of your time than it saves for three weeks is a net loss. Retire it cleanly and revisit when you can write a tighter job.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with the week's Scorecard, Decision Log, Triage Log and Corrections doc. You finish with a report card row and verdict for every agent, every correction labeled with a fix applied and tested, a current access table with unused access removed, and next Monday's starting point written where the session will see it.
before:
  label: Where you start
  title: A week of logs
  items:
    - Scorecard, Decision Log
    - Triage Log, Corrections
after:
  label: What you'll have
  title: A better company next week
  items:
    - A verdict per agent
    - Every correction fixed and tested
    - Unused access removed
    - Next Monday's starting point
source: Exercise 3
:::

1. **Draft the review.** Give Duet or your chat the four docs and the review request from Lesson 3. Check every number against its source before you trust it.

2. **Score each helper.** Copy this table into a `Report Cards` doc. Fill one row per helper:

   ```text
   Agent | Output | Accuracy (corrections) | Boundaries (any out-of-scope action?) |
   Your time (approval + fix minutes) | Cost this week | Verdict
   ```

3. **Sort your corrections.** Label each line in Corrections as instruction, access or process.

4. **Fix the instructions.** For each helper, use the Lesson 3 request to have it propose new lines. Edit them. Approve the full job description and update it in the tool: the Grok Bot description or skill, the Dot's Custom Rules or the Claude project instructions.

5. **Test the fixes.** Run each changed job once on a safe input. Use Test run for Grok Bot routines, a sample task for a Dot or a practice run in chat.

   You should see it stop and ask at the approval point.

6. **Check access.** Make a table: Agent | Account or tool | Role | Last used | Keep or remove. Remove anything unused. Sign out of sites no helper needs. Replace any password or key that was ever pasted into a chat or a doc.

7. **Decide on each helper.** Apply the scale, add and retire rules from Lesson 3. Write each decision in your Decision Log with one line of reasoning. Approvals on public actions and on money never go away.

8. **Set next Monday.** At the top of your reports place, write what changed in each helper, what you are testing, any new targets and next week's draft priorities.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 45 minutes, step by step
alt: Have Duet draft the review and check every number. Score each agent on the report card. Label each correction as instruction, access or process. Have agents propose instruction fixes, edit and approve them, then test each on a safe input. Audit access and remove anything unused. Make the scale calls by your written rules and write next Monday's starting point.
steps:
  - title: Draft the review
    time: 6 min
  - title: Report cards
    time: 8 min
    who: you
  - title: Label corrections
    time: 4 min
    who: you
  - title: Fix and test
    text: Safe input first
    time: 12 min
  - title: Access audit
    time: 7 min
    who: you
  - title: Scale calls, next Monday
    time: 8 min
    who: you
source: Exercise 3, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A helper costs you more time than it saves.** That is a retire or fix verdict. Write it down and act on it.
- **You cannot tell why a mistake happened.** Ask the helper to show the instruction it followed. Then label the correction.
- **A fix did not hold in the test.** Move the rule to the first line of the job description and test again.

## Done when

- [ ] Every agent has a report card row with a verdict
- [ ] Every correction is labeled and has a fix applied and tested
- [ ] Your access table is current, with unused access removed
- [ ] Next Monday's starting point is written where Monday's session will see it

:::figure
id: result
kind: table
eyebrow: What step 2 looks like
title: Report cards with verdicts
alt: Sample report cards for Rolling Ledger. The Expense Bot had clean output and boundaries with corrections falling, so it scales by one step. The Marketing Bot had strong output but posted one comment reply without approval, a boundary problem, so it gets an instruction and Ask first fix and no new scope this week. The Sales Bot needed a process fix to report before the brief.
columns: Agent | Boundaries | Verdict
rows:
  - Expense Bot | pass | Scale one step
  - Marketing Bot | fail | Fix, no new scope
  - Sales Bot | pass | Process fix, keep
takeaway: A boundary problem means no new scope this week, however good the results.
source: Exercise 3, sample report cards
:::

A patio builder with one helper that answers quote requests would score just that one: how many replies needed fixing this week?

:::coached
**For 1-on-1 coaching clients.** Make this your graduation review:

1. Run three consecutive weeks of the full rhythm (Monday session, daily briefs, Friday review) on your real business.
2. Build a trend view: each agent's report card over the three weeks, plus your total founder hours on approvals and fixes.
3. Draft a 90-day plan: which agent to scale first, which job to hire an agent for next, and what the scorecard targets should be.

**Bring to your session:** three weeks of report cards, your access table, your founder-hours trend and the 90-day plan.

**Your coach will:**
- Review the trend and confirm (or challenge) your first scaling move
- Check your access table and approval rules one last time for gaps
- Pressure-test the 90-day plan against your scorecard and cash
:::
