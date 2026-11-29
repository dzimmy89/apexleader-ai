---
module: 1
lesson_number: 2
course: run-the-company
template: v2
---

# Exercise 2: Run Five Days From the Morning Brief

:::key-concept
You'll run your company for one working week from the morning brief: triage each morning, take one themed deep look each day, and close each day with a check. At the end you'll have five triage logs, a Corrections doc and a clear picture of where your agents and your brief need work.
:::

**Time:** 60 minutes · **You'll need:** Claude Duet (or a scheduled Claude, ChatGPT or Gemini task as a stand-in), your reports place and scorecard from Exercise 1, your department agents · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · about 60 minutes across a week
title: Where you start, and what you'll have by Friday
alt: You start with a scorecard, a reports place and the week's priorities from Monday. By Friday you have five days of triage logged with a move and minutes for every item, each themed block done at least once, every send, payment and refund approved or done by you, and a Corrections doc of every miss with what you told the agent.
before:
  label: Where you start
  title: Monday's plan
  items:
    - Scorecard and reports place
    - Three priorities
after:
  label: What you'll have
  title: A week run from the brief
  items:
    - Five days of triage, timed
    - Each themed block done
    - Every send and refund by you
    - A Corrections doc for Friday
source: Exercise 2
:::

The 60 minutes is your setup plus the first morning. Then spend about 20 minutes each following weekday.

## Warm-up

:::checkpoint
Q: Duet drafted a follow-up email to a prospect and you approved the wording. What still has to happen before it sends?
- [ ] Nothing; approving the wording approves the send
- [x] Check the recipient, subject, body and attachments, then approve the send itself
- [ ] Ask the Sales Bot to send it instead
Why: Approving draft wording isn't the same as approving a send. Each send is its own approval, and you check where it's going and what's attached.
:::

## Steps

1. **Shape your brief.** In Duet's thread, paste the brief format from Lesson 2 and this week's three priorities from your Monday session. No Duet access yet? Set a scheduled task in Claude or ChatGPT (or ask your Grok Bot chief-of-staff routine) to read your reports place, email and calendar each morning and produce the same format. Keep it read-only.

2. **Turn on daily notes.** Ask each department agent to post a three-line daily note (done, next, needs you) to the reports place by 8:00 AM on weekdays.

3. **Create two docs.** `Triage Log` with columns: Date | Item | Move (approve, decide, delegate, ignore) | Minutes. `Corrections` with columns: Date | Agent | What was wrong | What I told it.

4. **Day 1 triage.** Read today's brief. Give every line a move and log it. Time yourself. Before any approval of a send, check the recipient, subject, body and attachments.

5. **Day 1 theme.** Do the day's themed block from the Lesson 2 table. Use at least one Duet request, for example:

   ```text
   Prep me for my next customer call: last email thread, notes in the Sales folder,
   invoice status. One page. Don't contact anyone.
   ```

6. **Close the day.** Ask:

   ```text
   What did I approve today, what's still waiting on me, and what will the agents
   do overnight? Flag anything that needs me before 10 AM tomorrow.
   ```

7. **Repeat for days 2 to 5.** Same triage, the day's theme, the close. Log every correction you give Duet or an agent.

8. **Friday summary.** Ask Duet (or your stand-in) to summarize your Triage Log: total minutes, how many of each move, and the three items that took longest. Save it for Lesson 3.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: The daily loop, five days running
alt: Shape Duet's brief with this week's priorities, or set a scheduled task as a stand-in. Turn on three-line daily notes from each agent. Create the Triage Log and Corrections docs. Each day, triage the brief with four moves and time it, do the day's themed block, and close the day with one question. On Friday, summarize the Triage Log for Lesson 3.
steps:
  - title: Shape the brief
    who: you
  - title: Daily notes on
    text: Done, next, needs you
    who: agent
  - title: Triage, timed
    text: Four moves, logged
    who: you
  - title: Themed block
    who: you
  - title: Close the day
    text: Days 1 to 5
    who: you
  - title: Friday summary
    who: agent
source: Exercise 2, steps 1 to 8
:::

## Done when

- [ ] Five days of triage are logged, with a move and minutes for every item
- [ ] You did each day's themed block at least once
- [ ] Every send, payment or refund in the week was approved or done by you, by hand
- [ ] Your Corrections doc has every miss from Duet and the agents, with what you told them

:::coached
**For 1-on-1 coaching clients.** Make the week count on your real business:

1. Add a "time saved" estimate to each delegated item in your Triage Log.
2. Ask Duet for one forecast or dashboard during the week (for example, next month's revenue from your pipeline) and check its inputs against source data.
3. Note every moment you felt tempted to say "just send it from now on," and why.

**Bring to your session:** your Triage Log, Corrections doc, the Friday summary and the forecast or dashboard.

**Your coach will:**
- Find the triage items that should never reach you and fix their source
- Check the forecast's assumptions with you
- Turn your "just send it" moments into safer standing rules, or keep them human
:::

:::figure
id: result
kind: stats
eyebrow: What step 8 looks like
title: A Friday summary of the Triage Log
alt: A sample Friday summary from Rolling Ledger's Triage Log. Triage averaged 18 minutes a day against a 20-minute target. Of 64 items in the week, 21 were approved, 9 decided, 14 delegated and 20 ignored. 6 corrections were logged for Friday's review. Your numbers will differ.
items:
  - value: 18 min
    label: Average daily triage
  - value: "64"
    label: Items, 21 approved, 14 delegated
  - value: "6"
    label: Corrections for Friday
source: Exercise 2, sample summary
:::

