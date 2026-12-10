---
module: 1
lesson_number: 1
course: run-the-company
template: v3
---

# Exercise 1: Run Your First Monday Operating Session

:::key-concept
At the end you have run one Monday session for your company. Each AI helper files a weekly report. You have a scorecard built from those reports, a log of your decisions and one written assignment per helper for the week.
:::

**Time:** 40 minutes · **You'll need:** your AI helpers from the Run the Business courses (or the sample Rolling Ledger setup), Google Drive, email or Slack for reports, Claude Duet if you have it (any Claude, ChatGPT or Gemini chat if not) · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Five agents each send you a report. Two include "needs your decision" items with no recommendation attached. What's the best fix?
- [ ] Make the decisions yourself without asking
- [x] Update the report format so every decision item must come with a recommendation, and send it to all agents
- [ ] Drop those two agents from the Monday session
Why: A fixed format is what keeps Monday to 90 minutes. Fix the template once and every future report improves.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 40 minutes, plus a 90-minute session
title: Where you start, and what you'll have
alt: You start with department agents that each work but report nowhere in particular. You finish with every report in one place and one format, a scorecard of five to seven numbers each with an owner, target and red line, a Decision Log with every item answered, a written assignment per agent with its approval point, and the Monday and Friday rhythm booked.
before:
  label: Where you start
  title: Agents with no rhythm
  items:
    - Department agents, or samples
    - Pings at random hours
after:
  label: What you'll have
  title: A Monday rhythm
  items:
    - One reports place, one format
    - A 5 to 7 number scorecard
    - A Decision Log, every item answered
    - Assignments with approval points
source: Exercise 1
:::

1. **Pick your reports place.** Create a `Reports` folder in Google Drive, an email label or a `#reports` Slack channel. Share it only with you and your helpers' own logins. If you use Duet, check that app is connected to your Claude account.

2. **Send the report format.** Paste the weekly report template from Lesson 1 to each helper, with the numbers that helper owns. Ask each to save it as a job that runs Mondays at 8:00 AM. Missing some helpers? Write those reports yourself this week, or ask Claude for samples:

   ```text
   Draft five sample weekly reports (marketing, sales, accounting, builder,
   research) for Rolling Ledger, a $149/month bookkeeping service for food truck owners
   with 18 customers. Use the report template below. Make the numbers realistic
   and include 2 decision items per report, each with a recommendation. Mark the
   whole thing SAMPLE DATA.
   ```

3. **Collect this week's reports.** Check each one landed in the reports place and follows the format.

4. **Build the scorecard.** In Duet or your chat, point to the reports and use the scorecard request from Lesson 1.

   You should see one table with each area's numbers. Check three of them against their source links.

5. **Run the session.** Set a 90-minute timer. Follow the agenda: scorecard, decisions, three priorities, assignments, access check. Record each decision in a `Decision Log` doc: date | item | decision | owner.

6. **Write the assignments.** Write one per helper in the Lesson 1 shape: what, by when, what done looks like, where it must ask you, and what is not for this week. Send each one where that helper works.

7. **Brief Duet.** Tell Duet this week's three priorities and the standing rule: do not send, pay, sign or delete without asking. No Duet? Write both at the top of your scorecard.

8. **Book the rhythm.** Add a Monday 9:00 to 10:30 AM calendar event that repeats, with the agenda in it. Add a Friday afternoon slot for the review in Lesson 3.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: From reports place to booked rhythm
alt: Create one reports place shared only with you and your agents' scoped logins. Send every agent the report format, or draft marked sample reports. Collect this week's reports. Build the scorecard and check three numbers against their sources. Run the 90-minute session and log decisions. Write and send assignments, brief Duet on the priorities, and book the recurring Monday and Friday slots.
steps:
  - title: One reports place
    who: you
  - title: Report format to agents
    who: you
  - title: Scorecard, three numbers checked
    who: agent
  - title: The 90-minute session
    text: Decision Log
    who: you
  - title: Assignments, then book it
    who: you
source: Exercise 1, steps 1 to 8
:::

## If you get stuck

- **A report does not follow the format.** Send the template back with "use these headings exactly".
- **Two reports ask for the same hour of your time.** Pick by your three priorities. Log the other as "next week".
- **The session runs long.** Stop at 90 minutes. Move what is left to the Decision Log as open items.

## Done when

- [ ] Every agent's report (or a sample stand-in) is in one reports place, in one format
- [ ] Your scorecard has five to seven numbers, each with an owner, a target and a red line
- [ ] Your Decision Log has every decision item from this week, each answered
- [ ] Each agent has a written assignment with its approval point and "not this week" list

:::figure
id: result
kind: annotated
eyebrow: What step 6 looks like
title: An assignment an agent can act on
alt: A sample assignment for Rolling Ledger's Marketing Bot. What and by when, queue the nine approved posts for Monday to Friday. What done looks like, drafts in the scheduler and the sheet updated. The approval point, the founder publishes. And not this week, no new channels, no replies to comments, no ads changes.
lang: text
code: |
  Marketing Bot: queue the 9 approved posts for Mon to Fri. [1]
  Done = drafts in the scheduler, sheet updated. [2]
  Approval point: I publish. [3]
  Not this week: no new channels, no comment replies, no ads. [4]
notes:
  - title: What, by when
    text: One job per line.
  - title: Done looks like
    text: Something you can check.
  - title: Approval point
    text: Where it stops for you.
  - title: Not this week
    text: Fences it can't guess.
source: Exercise 1, Lesson 1 shape
:::

A patio builder's scorecard might have five numbers: quote requests, site visits, quotes sent, jobs won and cash in the bank.

:::coached
**For 1-on-1 coaching clients.** Run the session live on your real business:

1. Use real reports from every agent, no samples.
2. Time each agenda block and note where you ran over.
3. After the session, list every approval you expect to give this week and estimate the time.

**Bring to your session:** your scorecard, Decision Log, the five assignments and your timing notes.

**Your coach will:**
- Review your scorecard and cut or replace any number that doesn't drive a decision
- Sit in on (or replay) your decisions block and challenge the slow ones
- Help you trim the approval load to under four hours a week
:::
