---
module: 2
lesson_number: 9
course: ai-sales
template: v3
checked: 2026-12
needs: ai-sales/3, ai-sales/7
pairs: ai-marketing/6, ai-accounting/5, get-found/12
---

# Lesson 9: Pick Your Outbound Stack and Measure It

:::video
id: sales-l9-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l9-overview.mp4
captions: /learn/video/ai-sales/sales-l9-overview.vtt
poster: /learn/video/ai-sales/sales-l9-overview.jpg
transcript: Adding tools is easy. Knowing which one is working is not. This is AI Sales, lesson nine: pick your outbound stack and measure it. In this lesson: compare the three tools, write a one-page plan, tag every lead with its channel, build a Friday scorecard, and give every channel a verdict. You now have three ways to do outbound. A Sales Bot that drafts while you send. Origami, running sequences with approval. And Explee, running on a capped budget. Each one gets one row in your plan: a tool, who sends, a daily cap, a lead source and a stop rule. No lead sits in two cold channels at once. Every lead carries a source that's never overwritten. And every Friday, an agent summarizes the scorecard, and you decide: keep, fix or stop. First, the comparison.
:::

:::key-concept
You now have three ways to reach strangers. A Sales Bot drafts while you send. Origami runs a sequence with your approval. Explee runs on a small capped budget. Give each channel one tool, one owner and one daily cap. Then the same few numbers every Friday tell you what to keep, fix or stop.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 9 of 9
title: From three tools on overlapping lists to one plan and a Friday scorecard
alt: Without a plan, three tools send to overlapping lists and you cannot tell which channel produced the good call. The lesson compares the Sales Bot, Origami and Explee, writes a one-page plan with one tool, owner and cap per channel, tags every lead with its source and builds a Friday scorecard. You finish giving each channel a keep, fix or stop verdict every week from your own numbers.
start:
  title: Three tools, no plan
  text: Overlapping lists, three bills, no idea what worked.
steps:
  - title: Compare the tools
    text: Job, sender, approval, risk
  - title: One page
    text: Tool, owner, cap, stop rule per channel
  - title: Tag and score
    text: Source field, UTM links, Friday scorecard
end:
  big: Keep, fix, stop
  text: One verdict per channel every Friday, from your own five numbers.
source: AI Sales, Lesson 9
:::

## What you'll be able to do

- Match each job to the right tool with a simple comparison
- Write a one-page plan with a tool, an owner and a cap for every channel
- Mark each lead with its channel, so you know where it came from
- Build a Friday scorecard and use it to decide next week's changes

## Before you start

You need:

- Your Lead list sheet and your customer list from Lesson 3
- At least one channel you have already tried, even for a week
- About 40 minutes

You do not need all three tools. The plan works with one.

## Why this matters

Adding tools is easy. Knowing which one works is not.

Without a plan, a one-person business ends up with three tools writing to the same people. You cannot tell which one produced the one good call. You pay for all three.

One page and one scorecard fix that.

## Step 1: Compare the three tools

| | Sales Bot (Lesson 2) | Origami (Lessons 6 and 7) | Explee (Lesson 8) |
|---|---|---|---|
| What it does | Drafts from your sheet; you send | Finds leads, runs email and LinkedIn sequences | Finds, writes, sends and follows up by itself |
| Channels | Email (you send) | Email and LinkedIn | Email only |
| Sends from | Your inbox, by hand | Your inboxes or ones it sets up; your LinkedIn profile | Explee's mailboxes |
| Approval | Always | Optional; turn it on | Autopilot on by default; turn it off |
| Cost model | Your AI plan | Monthly plan | Per email sent, daily cap |
| Best for | Few, high-value leads in your own voice | Local or niche buyers; a list you own | Quickly testing whether a new audience responds |
| Main risk | Slow | LinkedIn account restriction; credit spend | Sending before you've checked anything |

Here is a sensible start for Rolling Ledger. Origami builds the list and runs the email sequence. The Sales Bot drafts personal notes for the top 10 leads each week. Explee only tests one new audience at a time. X works like email: a bot finds and drafts, and you send.

:::figure
id: tools
kind: table
track: sales
eyebrow: Step 1 · Compare the three tools
title: Same job, very different risks
alt: The Sales Bot drafts and you send from your inbox, approval always on, best for a few high-value leads, risk slow. Origami runs email and LinkedIn sequences with optional approval on a monthly plan, best for local or niche buyers, risk LinkedIn and credits. Explee sends from its own mailboxes per email with Autopilot on by default, best for testing an audience.
columns: " | Sales Bot | Origami | Explee"
rows:
  - Sends from | Your inbox, by hand | Your inboxes, your LinkedIn | Explee's mailboxes
  - Approval | Always | Optional, turn it on | Autopilot on, turn it off
  - Cost | Your AI plan | Monthly plan | Per email, daily cap
  - Best for | Few high-value leads | Local or niche buyers | Testing a new audience
  - Main risk | Slow | LinkedIn, credits | Sending unchecked
highlight: Main risk
source: Lessons 2, 6, 7 and 8
:::

## Step 2: One channel, one owner, one cap

1. Add a tab called **Outbound plan** to your sheet.
2. Paste this header row:

```text
Channel | Tool | Who sends (me or tool with approval) | Daily cap | Lead source | Stop rule
```

3. Fill one row for each channel you use. Here is Rolling Ledger's.

| Channel | Tool | Who sends | Daily cap | Lead source | Stop rule |
|---|---|---|---|---|---|
| Cold email | Origami Sequencer | Tool, after my approval | 10 per inbox | Origami signal play | Bounces over 2% or any spam complaint |
| Personal email | Sales Bot | Me | 5 | Top-scored Lead list rows | None, low volume |
| LinkedIn | Origami Sequencer | Tool, after my approval | 10 requests a weekday | Same list as cold email | Any LinkedIn warning: pause 2 weeks |
| New-audience test | Explee | Tool, after my review | $10 a day | Explee suggestion, pruned | No positive reply after $50 |
| X | Grok Bot finds and drafts | Me | 10 DMs | Public posts with a buying signal | Any X warning |

You should have one row per channel, each with a cap and a stop rule.

Two rules make this work.

:::figure
id: plan
kind: table
track: sales
eyebrow: Step 2 · The one-page plan
title: Rolling Ledger's channels, each with one owner and a stop rule
alt: Rolling Ledger's plan. Cold email in Origami after approval, 10 per inbox, stops on bounces over 2 percent or a complaint. Personal email by the Sales Bot, sent by the founder, 5 a day. LinkedIn in Origami, 10 a weekday, pauses on a warning. Explee at 10 dollars a day, stops after 50 dollars with no positive reply. X DMs sent by the founder, 10 a day.
columns: Channel | Who sends | Daily cap | Stop rule
rows:
  - Cold email (Origami) | Tool, after approval | 10 per inbox | Bounces over 2% or a complaint
  - Personal email (Sales Bot) | You | 5 | None, low volume
  - LinkedIn (Origami) | Tool, after approval | 10 a weekday | Any warning, pause 2 weeks
  - New audience (Explee) | Tool, after review | $10 a day | No positive reply after $50
  - X (Grok Bot drafts) | You | 10 DMs | Any X warning
highlight: New audience
takeaway: One cold channel per lead. Shared LinkedIn or X accounts share one cap, split in writing.
source: Lesson 9, Step 2
note: Rolling Ledger example
:::

1. **No lead in two cold channels at once.** Before you load a list into a tool, check it against the others and your "Do not contact" tab. The same pitch from two tools in one week is how complaints start.
2. **Shared accounts share caps.** If you run two businesses from one LinkedIn or X account, the cap is for the account. Split it in writing.

:::video
id: sales-l9-plan
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l9-plan.mp4
captions: /learn/video/ai-sales/sales-l9-plan.vtt
poster: /learn/video/ai-sales/sales-l9-plan.jpg
transcript: Write a one-page outbound plan, with one row for each channel. Six columns: channel, tool, who sends, daily cap, lead source and stop rule. For Rolling Ledger, cold email runs on Origami's Sequencer, sent after approval, ten per inbox, with a stop rule at bounces over two percent or any spam complaint. Personal email runs through the Sales Bot, five a day, and the founder sends. The new-audience test runs on Explee, at ten dollars a day, and stops if there's no positive reply after fifty dollars. And X runs through a Grok Bot that finds and drafts, while the founder sends ten messages a day. Two rules make this work. One: no lead in two cold channels at once. Check every list against the others, and your do-not-contact tab, before you import it. Two: shared accounts share caps. If two businesses use one profile, the cap is per account. Next: tagging every lead.
:::

## Step 3: Mark every lead with its channel

Your customer list from Lesson 3 needs to know where each lead came from.

1. Add one column to it.

| Field | Allowed values | Rule |
|---|---|---|
| Source | Origami email, Origami LinkedIn, Explee, Sales Bot, X, Inbound | Set once, when the lead enters the CRM. Never overwritten. |

2. For links in your messages, add a short tag on the end. It tells your website's visitor report which channel sent the click.

```text
https://rollingledger.example/pricing?utm_source=origami&utm_medium=email&utm_campaign=new-location
```

3. Use a different `utm_source` for each tool. Use a short `utm_campaign` name for each play or audience.

You should see the Source column filled in for every new lead.

:::figure
id: utm
kind: annotated
track: sales
eyebrow: Step 3 · Tag every lead
title: The Source field and a tagged link say where a lead came from
alt: Add a Source field to the CRM with values Origami email, Origami LinkedIn, Explee, Sales Bot, X or Inbound, set once when the lead enters and never overwritten. Tag links in your messages with UTM parameters. utm_source names the tool, utm_medium the channel and utm_campaign the play or audience, so your site analytics shows the channel too.
file: CRM Source field and a tagged link
code: |
  Source: Origami email  [1]
  rollingledger.example/pricing
    ?utm_source=origami  [2]
    &utm_medium=email  [3]
    &utm_campaign=new-location  [4]
notes:
  - title: Source field
    text: Set once when the lead enters the CRM. Never overwritten.
  - title: utm_source
    text: A different value for each tool
  - title: utm_medium
    text: The channel, such as email or linkedin
  - title: utm_campaign
    text: A short name for each play or audience
source: Lesson 9, Step 3. Google Analytics UTM help
:::

## Step 4: Build the Friday scorecard

1. Add a tab called **Scorecard** with this header row:

```text
Week | Channel | Sent | Replies | Positive replies | Opt-outs or complaints | Calls booked | Spend | Cost per positive reply
```

2. Every Friday, fill one row per channel.
3. Give the sheet to your AI assistant. Use Duet, or a Claude Project that can read the sheet. Paste this:

```text
Read the Scorecard tab and the Test log tab. For each channel, compare this week
with the last two weeks. Tell me in under 150 words:
1. Which channel produced the most positive replies per hour of my time
2. Any channel that hit its stop rule
3. One change to test next week
Use only the numbers in the sheet. Don't estimate revenue.
```

You should get a short answer with one change to test.

The last line of the request matters. Your scorecard counts messages and replies. It does not predict income, and your assistant should not either.

:::figure
id: scorecard
kind: loop
track: sales
eyebrow: Step 4 · The Friday scorecard
title: Same numbers, same day, every week
alt: "Every Friday, fill one Scorecard row per channel: sent, replies, positive replies, opt-outs, calls booked, spend and cost per positive reply. Your chief of staff agent compares three weeks and reports in under 150 words, using only sheet numbers. You give each channel a verdict, change one thing and the loop repeats. It never estimates revenue."
center: Every Friday
steps:
  - title: Fill the Scorecard
    text: One row per channel per week
  - title: Agent compares 3 weeks
    text: Under 150 words, sheet numbers only
  - title: You give each a verdict
    text: Keep, fix or stop
    who: you
  - title: Run next week
    text: One change at a time
takeaway: The scorecard measures activity and replies. It does not predict income, and neither should your agent.
source: Lesson 9, Step 4
:::

:::video
id: sales-l9-scorecard
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l9-scorecard.mp4
captions: /learn/video/ai-sales/sales-l9-scorecard.vtt
poster: /learn/video/ai-sales/sales-l9-scorecard.jpg
transcript: Every Friday, one row per channel goes into a scorecard. The columns: week, channel, sent, replies, positive replies, opt-outs or complaints, calls booked, spend, and cost per positive reply. Then hand it to your chief of staff agent, Duet or a Claude project with access to the sheet. Ask it, in under a hundred and fifty words, which channel produced the most positive replies per hour of your time, which channel hit its stop rule, and one change to test next week. Use only the numbers in the sheet, and don't estimate revenue. Check one of its claims against the sheet. Then give each channel one verdict. Keep: replies are steady or rising, and no stop rule fired. Change nothing for a week. Fix: replies are flat but the channel is clean, so change one thing. Stop: a stop rule fired, or two fixes didn't help. Raise a cap only after two clean weeks, and by no more than half. In the exercise, you'll score your first week.
:::

## Step 5: Keep, fix or stop

Every Friday, give each channel one verdict.

- **Keep.** Positive replies are steady or rising and no stop rule fired. Change nothing for one more week.
- **Fix.** Replies are flat but the channel is clean. Change one thing, such as the first line, the play or the audience. Measure again.
- **Stop.** A stop rule fired, or two fixes in a row did not help. Pause the channel. Cancel the tool if nothing else uses it.

Raise a cap only after two clean weeks, and by no more than half at a time.

:::figure
id: verdict
kind: picker
track: sales
eyebrow: Step 5 · Keep, fix or stop
title: One verdict per channel, every Friday
alt: Keep a channel when positive replies are steady or rising and no stop rule fired. Fix it when replies are flat but clean, by changing one thing such as the first line, play or audience. Stop it when a stop rule fired or two fixes failed, and cancel the tool if nothing else uses it. Raise caps only after two clean weeks, by 50 percent at most.
question: Did a stop rule fire, and are positive replies rising?
options:
  - name: Keep
    when: Steady or rising, no stop rule fired
    text: Change nothing for one more week
  - name: Fix
    when: Flat, but clean
    text: Change one thing, the first line, play or audience
  - name: Stop
    when: A stop rule fired, or two fixes failed
    text: Pause it, cancel the tool if nothing else uses it
takeaway: Raise a cap only after two clean weeks, and by no more than 50% at a time.
source: Lesson 9, Step 5
:::

:::try-it
Fill in just the first row of your outbound plan: your main channel, its tool, who sends, the cap and the stop rule. If you cannot write the stop rule, you are not ready to turn the channel on.
:::

## If it goes wrong

- **You cannot tell where a lead came from.** The Source column was skipped. Fill it in the moment a lead is added.
- **Two tools wrote to the same person.** Say sorry once, by hand. Then remove them from one tool.
- **The assistant guessed at income.** Add "Use only the numbers in the sheet" back to your request.
- **Every channel looks flat.** Go back to your Lesson 1 profile. The list is usually the problem, not the tool.

:::checkpoint
Q: Origami and Explee both found the same 15 food trucks this week. What should you do?
- [ ] Let both tools contact them, since more touches mean more replies
- [x] Keep those trucks in one channel only and remove them from the other tool's list
- [ ] Delete them from both tools to be safe
Why: Getting the same cold pitch from two tools in one week reads as spam and invites complaints. One lead belongs to one cold channel at a time.
:::

:::takeaways
- Compare tools by job, sender, approval and risk. Give each channel one tool.
- One page: channel, tool, who sends, daily cap, lead source, stop rule.
- One cold channel per lead. Shared accounts share caps.
- Mark each lead with a Source and tag your links.
- Every Friday: keep, fix or stop each channel, using your own numbers.
:::

## Go deeper

- [Google Analytics: URL builders and UTM parameters](https://support.google.com/analytics/answer/10917952) - how link tags show up in your reports
- [Origami](https://origami.chat/) and [Explee](https://explee.com/) - check current plans before you commit
