---
module: 1
lesson_number: 2
course: run-the-company
template: v3
---

# Exercise 2: Run Five Days From the Morning Brief

:::key-concept
At the end you have run your company for one working week from a short morning brief. You have five days of logged choices and a list of every correction you gave. You can see where your helpers and your brief need work.
:::

**Time:** 60 minutes · **You'll need:** Claude Duet (or a scheduled Claude, ChatGPT or Gemini task as a stand-in), your reports place and scorecard from Exercise 1, your AI helpers · **Builds on:** Lesson 2

## Warm-up

:::checkpoint
Q: Duet drafted a follow-up email to a prospect and you approved the wording. What still has to happen before it sends?
- [ ] Nothing; approving the wording approves the send
- [x] Check the recipient, subject, body and attachments, then approve the send itself
- [ ] Ask the Sales Bot to send it instead
Why: Approving draft wording isn't the same as approving a send. Each send is its own approval, and you check where it's going and what's attached.
:::

## Steps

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

The 60 minutes is your setup plus the first morning. After that, spend about 20 minutes each weekday.

1. **Shape your brief.** In Duet's thread, paste the brief format from Lesson 2 and this week's three priorities. No Duet yet? Set a scheduled task in Claude or ChatGPT to read your reports place, email and calendar each morning and write the same format. Let it read only.

2. **Turn on daily notes.** Ask each helper to post a three-line note by 8:00 AM on weekdays: done, next, needs you.

3. **Create two docs.** `Triage Log` with columns: Date | Item | Move (approve, decide, delegate, ignore) | Minutes. `Corrections` with columns: Date | Agent | What was wrong | What I told it.

4. **Day 1: sort the brief.** Read today's brief. Give every line a move and log it. Time yourself. Before you approve any send, check who it goes to, the subject, the body and the attachments.

5. **Day 1: the theme.** Do the day's themed block from the Lesson 2 table. Use at least one Duet request, such as:

   ```text
   Prep me for my next customer call: last email thread, notes in the Sales folder,
   invoice status. One page. Don't contact anyone.
   ```

6. **Close the day.** Ask:

   ```text
   What did I approve today, what's still waiting on me, and what will the agents
   do overnight? Flag anything that needs me before 10 AM tomorrow.
   ```

   You should see what you approved, what still waits on you and what runs overnight.

7. **Repeat for days 2 to 5.** Sort the brief, do the theme, close the day. Log every correction you give.

8. **Friday summary.** Ask Duet or your stand-in to sum up your Triage Log: total minutes, how many of each move and the three items that took longest. Save it for Lesson 3.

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

## If you get stuck

- **The brief is too long to read in ten minutes.** Tell it: "Ten lines at most. Needs-me items first."
- **You approved wording and want Duet to just send it.** Check the recipient and attachments first. Approving words is not approving the send.
- **You miss a day.** Carry on the next morning. Log the gap.

## Done when

- [ ] Five days of triage are logged, with a move and minutes for every item
- [ ] You did each day's themed block at least once
- [ ] Every send, payment or refund in the week was approved or done by you, by hand
- [ ] Your Corrections doc has every miss from Duet and the agents, with what you told them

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

A patio builder might read the brief in the truck at 6:45 AM: today's jobs, weather, who is waiting on a quote and what was paid.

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
