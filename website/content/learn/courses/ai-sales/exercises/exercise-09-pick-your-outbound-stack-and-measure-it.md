---
module: 1
lesson_number: 9
course: ai-sales
template: v3
---

# Exercise 9: Your Outbound One-Pager and First Scorecard

:::key-concept
At the end you have a one-page plan for reaching new customers. Each channel has a tool, a sender, a daily limit and a rule for when to stop. You also have your first Friday scorecard, built from your own logs.
:::

**Time:** 35 minutes · **You'll need:** your Lead list file (Outreach queue and Test log tabs), your Pipeline from Exercise 3, Duet or a Claude Project that can read the sheet · **Builds on:** Lesson 9

:::video
id: sales-ex9-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-sales/sales-ex9-setup.mp4
captions: /learn/video/ai-sales/sales-ex9-setup.vtt
poster: /learn/video/ai-sales/sales-ex9-setup.jpg
transcript: One page, one row per channel, and a verdict every Friday. Let's score your outbound. In this exercise you'll write your plan and fill your first scorecard. Create an outbound plan doc with six columns: channel, tool, who sends, daily cap, lead source and stop rule. Fill one row for every channel you run. Compare your lead lists across tools and your do-not-contact tab, and remove any lead that appears in two cold channels. Add a source field to your CRM, and fill it for every lead from this module. Tag the link in your sequence with UTM codes. Build a scorecard tab, and enter this week's numbers. Give the Friday prompt to Duet or a Claude project, paste its answer under the scorecard, and check one of its claims. Then write keep, fix or stop next to each channel. So: which channel earns the most per hour of your time? Pause here and score your week.
:::

## Warm-up

:::checkpoint
Q: Your LinkedIn account is shared by two businesses you run. How should you set the daily connection-request cap?
- [ ] Give each business its own 10-a-day cap, for 20 total
- [x] Set one cap for the account and split it between the businesses in writing
- [ ] Skip the cap on days you're busy and catch up later
Why: LinkedIn sees one account, not two businesses. The cap protects the account, so it has to cover everything sent from it.
:::

## Steps

:::figure
id: start
kind: compare
track: sales
eyebrow: Exercise 9 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with logs from several outbound tools and no single view. You finish with a one-page Outbound plan giving every channel a tool, sender, cap, lead source and stop rule, no lead in two cold channels, a Source value on every lead, UTM-tagged links and a Scorecard tab with this week's numbers, a checked agent summary and a verdict per channel.
before:
  label: Where you start
  title: Several tools, no single view
  items:
    - Outreach queue and Test log from Exercises 7 and 8
    - Your CRM from Exercise 3
after:
  label: What you'll have
  title: A plan and your first scorecard
  items:
    - An Outbound plan, one row per channel
    - No lead in two cold channels
    - A Source on every lead, UTM-tagged links
    - A Scorecard with a verdict per channel
source: Exercise 9
:::

1. **Write the plan.** Create a doc called `Outbound plan` with a table: Channel, Tool, Who sends, Daily cap, Lead source, Stop rule. Fill one row for each channel you will run in the next 30 days. Leave out the rest.

2. **Check for overlap.** Compare the lead lists in Origami and Explee with each other and with your Do not contact tab. Remove any lead that shows up in two cold channels.

3. **Add a Source field.** In your Pipeline, add a Source column with these values: Origami email, Origami LinkedIn, Explee, Sales Bot, X, Inbound. Fill it for every lead so far.

4. **Tag your links.** A UTM tag is a short label on the end of a link that shows where a click came from. Add `utm_source=origami&utm_medium=email&utm_campaign=` plus your play name to the link in step 1 of your Origami sequence. Do the same for any link in Explee's template.

5. **Build the Scorecard tab.** Add columns: Week, Channel, Sent, Replies, Positive replies, Opt-outs or complaints, Calls booked, Spend, Cost per positive reply. Fill this week's rows from your Outreach queue and Test log.

   You should see one row per channel for this week.

6. **Get the Friday summary.** Give Duet or your Claude Project the Friday request from Lesson 9. Paste its answer under the scorecard. Check one of its numbers against the sheet.

7. **Judge each channel.** Next to each one write Keep, Fix (with the one thing you will change) or Stop.

:::figure
id: route
kind: flow
track: sales
eyebrow: Exercise 9 · route map
title: Your 35 minutes, step by step
alt: Eight minutes to write the Outbound plan, five to remove leads that appear in two cold channels, five to add and fill the Source field, three to tag links with UTM codes, seven to build the Scorecard from this week's logs, four to get the Friday summary and check one number, and three to give each channel a keep, fix or stop verdict.
steps:
  - title: Write the plan
    text: A row per channel you will run
    time: 8 min
    who: you
  - title: Check overlap
    text: One cold channel per lead
    time: 5 min
  - title: Source field
    text: Fill it for every lead
    time: 5 min
  - title: Tag links
    text: utm_source, medium, campaign
    time: 3 min
  - title: Build the Scorecard
    text: This week's numbers
    time: 7 min
  - title: Friday summary
    text: Check one number against the sheet
    time: 4 min
    who: you
  - title: Verdicts
    text: Keep, Fix with one change, or Stop
    time: 3 min
    who: you
source: Exercise 9, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **You only ran one channel.** That is fine. Write a one-row plan and a one-row scorecard.
- **The summary's numbers do not match the sheet.** Trust the sheet. Tell the helper which cell range to read and ask again.
- **Two businesses share one LinkedIn account.** Give LinkedIn to one business only in the plan.

## Done when

- [ ] Your Outbound plan has a tool, sender, daily cap, lead source and stop rule for every channel you run
- [ ] No lead is in two cold channels at once
- [ ] Every lead from this module has a Source value in the CRM
- [ ] Your sequence links carry UTM tags
- [ ] The Scorecard tab has this week's numbers, an agent summary you checked, and a verdict per channel

:::example
title: See an example result
Here is the outbound one-pager and first Friday scorecard for the sample business, Rolling Ledger.

:::video
id: sales-ex9-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-sales/sales-ex9-reveal.mp4
captions: /learn/video/ai-sales/sales-ex9-reveal.vtt
poster: /learn/video/ai-sales/sales-ex9-reveal.jpg
transcript: For Rolling Ledger, the first scorecard named a clear winner, and one channel to fix. Here's the example. The plan has four channels: Origami cold email, Sales Bot personal email, the Explee test, and X. The overlap check found three trucks in both the Origami and Explee lists, so they were removed from Explee. Forty-five leads now carry a source. This week, Origami email sent fifty, with three positive replies and two calls booked, at about eight dollars a positive reply. The Sales Bot's personal emails sent twenty-five, with four positive replies and three calls, at no extra cost. Explee sent two hundred fifty, with one positive reply and no calls, for ten dollars. X sent ten messages, with one positive reply. The agent's summary said personal email produced the most positive replies per hour, and the founder checked that against the sheet. Verdicts: keep Origami, keep the Sales Bot, keep X, and fix Explee with a tighter audience.
:::

:::figure
id: result
kind: bars
track: sales
eyebrow: Example result · Rolling Ledger
title: Week of Nov 9, positive replies by channel
alt: Rolling Ledger's first Friday scorecard. The Sales Bot's personal email got 4 positive replies from 25 sent and 3 calls booked, the most per hour of the founder's time. Origami email got 3 from 50 sent at 8.33 dollars each. Explee got 1 from 250 sent at 10 dollars. X got 1 from 10 DMs. Verdicts were keep the Sales Bot, Origami and X, and fix Explee's audience.
unit: positive replies
items:
  - label: Sales Bot, personal email
    value: 4
    note: 25 sent, 3 calls booked. Keep.
    key: true
  - label: Origami email
    value: 3
    note: 50 sent, $8.33 each. Keep.
  - label: Explee
    value: 1
    note: 250 sent, $10 each. Fix the audience.
    tone: muted
  - label: X
    value: 1
    note: 10 DMs. Keep.
takeaway: 3 trucks were in both the Origami and Explee lists, so they came off Explee before anything sent.
source: Exercise 9, example result
note: Example numbers
:::

| Channel | Tool | Who sends | Daily cap | Lead source | Stop rule |
|---|---|---|---|---|---|
| Cold email | Origami Sequencer | Tool, after my approval | 10 per inbox | Origami hiring-signal play | Bounces over 2% or any spam complaint |
| Personal email | Sales Bot | Me | 5 | Top-scored Lead list rows | None, low volume |
| New-audience test | Explee | Tool, after my review | $10 a day | Explee suggestion, pruned | No positive reply after $50 |
| X | Grok Bot finds and drafts | Me | 10 DMs | Public posts with a buying signal | Any X warning |

**Overlap:** 3 trucks were in both the Origami and Explee lists, so they were removed from Explee. **Source:** filled for all 45 leads from this module. **Link:** `?utm_source=origami&utm_medium=email&utm_campaign=hiring-signal`.

| Week | Channel | Sent | Replies | Positive | Opt-outs | Calls booked | Spend | Cost per positive reply |
|---|---|---|---|---|---|---|---|---|
| Nov 9 | Origami email | 50 | 6 | 3 | 1 | 2 | $25 (plan share) | $8.33 |
| Nov 9 | Sales Bot | 25 | 7 | 4 | 0 | 3 | $0 extra | $0 |
| Nov 9 | Explee | 250 | 6 | 1 | 2 | 0 | $10 | $10 |
| Nov 9 | X | 10 | 2 | 1 | 0 | 0 | $0 | $0 |

**Agent summary (checked):** personal email produced the most positive replies per hour of the founder's time; no channel hit its stop rule; test a shorter first line in Origami step 1. **Verdicts:** Origami Keep, Sales Bot Keep, X Keep, Explee Fix (audience: trucks with a review in the last 90 days).

A patio builder's plan might have two rows: emails to pool builders, and replies to quote requests from the website.
:::

:::coached
**For 1-on-1 coaching clients.** Set a 30-day outbound experiment.

1. Pick one channel to improve and write one hypothesis (for example "a shorter step 1 gets more positive replies").
2. Define the measure and the stop rule before you start.
3. Schedule the Friday summary as a weekly routine in Duet or your Claude Project.

**Bring to your session:** your Outbound plan, scorecard and hypothesis.

**Your coach will:**
- Pressure-test the plan against your offer and the hours you have
- Check caps and stop rules, especially on shared accounts
- Agree the 30-day experiment and how you'll review it
:::
