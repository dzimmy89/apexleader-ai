---
module: 1
lesson_number: 6
course: ai-marketing
template: v3
checked: 2026-12
needs: ai-marketing/4
pairs: ai-sales/9
---

# Lesson 6: Ads With Approval Gates

:::video
id: mkt-l6-overview
kind: overview
status: paused
src: /learn/video/ai-marketing/mkt-l6-overview.mp4
captions: /learn/video/ai-marketing/mkt-l6-overview.vtt
poster: /learn/video/ai-marketing/mkt-l6-overview.jpg
transcript: Ads are the one marketing job where a mistake costs money by the hour. This is AI Marketing, lesson six: ads with approval gates. In this lesson: hard caps, the right access, your launch click, a daily check, and when to scale. Let agents do the research, the copy variations and the daily reporting. Keep three gates in human hands. Gate one: a hard spending ceiling, set in the ad platform itself, before anything runs. Gate two: the agent's access, usually read-only, and never billing. Gate three: the click that turns a campaign on is yours. Then the agent checks results every morning, and recommends a pause when spend or cost runs high. It never changes a budget, a bid or a campaign itself. Start with an amount you'd be fine losing while you learn, and run for two weeks. First, the caps.
:::

:::key-concept
Ads are the one marketing job where a mistake costs money by the hour. Let AI do the research, the wording options and the daily report. Keep three gates in your own hands: the hard spending cap you set in the ad platform, the click that turns a campaign on and any change to the budget.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: AI Marketing · Lesson 6 of 6
title: From a budget that spends by the hour to three gates you hold
alt: You start with ad platforms built to spend and no time to watch them. The lesson sets hard caps in the platform, gives the agent the smallest access role, keeps the launch click yours, and sets a daily check with pause rules. You finish with agents that advise and report while you hold the money.
start:
  title: Built to spend
  text: A mistake here costs money by the hour.
steps:
  - title: Gate 1, hard caps
    text: A ceiling in the platform, before anything else
  - title: Gate 2, the smallest role
    text: Read-only, no billing
  - title: Gate 3, the launch click
    text: Plus a daily check that only recommends
end:
  big: Agents never move money
  text: Spending ad budget is moving money. You set caps and press go.
source: AI Marketing, Lesson 6
:::

## What you'll be able to do

- Set a hard spending cap before any campaign runs
- Give an AI helper the right level of access, which is usually look-only
- Have AI draft a campaign plan and ad wording that you approve, then launch it yourself
- Run a daily ads check with clear "pause" and "ask me" rules

## Before you start

You need:

- An ad account on one platform: Meta, Google or X. Pick the one your customers use most.
- Your Offer Facts page from Lesson 4
- An amount you would be fine losing while you learn. For many owners that is a few hundred dollars.
- About 45 minutes

## Why this matters

Ad platforms are built to spend. Their own AI features are good at finding buyers. They are also good at using up your whole budget.

You cannot watch a dashboard all day, so handing it to AI is tempting. But one rule holds through this whole program: AI never moves money. Spending ad budget is moving money. So the AI advises and reports. You set the caps and press go.

## Gate 1: A hard cap in the platform, first

A budget you set in a campaign is a target. A spending limit is a ceiling. Set the ceiling first, in the platform, so no AI, no setting and no typo can go past it.

| Platform | Caps to know | Where to look |
|---|---|---|
| Meta (Facebook, Instagram) | **Account spending limit**: a lifetime ceiling across every campaign in the ad account; when hit, all ads stop. **Campaign spending limit**: a ceiling on one campaign | Billing and payments settings in Ads Manager; the campaign setup screen |
| Google Ads | **Average daily budget**: Google may spend up to twice it on a busy day, but over a month you're not charged more than about 30.4 times the daily amount | Campaign settings; check Google's help page on budgets |
| X (Twitter) Ads | **Daily budget** and **total budget** per campaign, so the campaign stops when the total is spent | Campaign setup in X Ads Manager |

Menu names move. Check the platform's help page, linked at the end, if you cannot find the setting.

1. Open your ad platform.
2. Find the limit from the table.
3. Set it to the amount you would be fine losing. Save.

You should see your limit shown in the billing or campaign settings.

:::figure
id: ceiling
kind: compare
track: marketing
eyebrow: Gate 1 · caps
title: A budget is a target. A spending limit is a ceiling
alt: A campaign budget is a target the platform aims at, and Google may spend up to twice the daily budget on a busy day. A spending limit is a ceiling, such as Meta's account spending limit, that stops all ads when hit. Set the ceiling first, to an amount you'd be fine losing while you learn, and run two weeks.
before:
  label: A target
  title: Campaign budget
  items:
    - The platform aims at it
    - Google may spend up to twice the daily budget on a busy day
    - About 30.4 times the daily amount over a month
after:
  label: A ceiling
  title: Spending limit
  items:
    - Meta account limit stops every ad when hit
    - X total budget stops the campaign
    - Set first, in the platform, before any agent
    - An amount you'd be fine losing, for two weeks
source: Lesson 6, Gate 1
asof: Nov 2026
:::

:::video
id: mkt-l6-caps
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l6-caps.mp4
captions: /learn/video/ai-marketing/mkt-l6-caps.vtt
poster: /learn/video/ai-marketing/mkt-l6-caps.jpg
transcript: A budget you set in a campaign is a target. A spending limit is a ceiling. Set the ceiling first. On Meta, an account spending limit is a lifetime ceiling across every campaign. When it's hit, all ads stop. A campaign spending limit caps one campaign. On Google Ads, the average daily budget isn't a ceiling. Google may spend up to twice it on a busy day, but over a month you're not charged more than about thirty point four times the daily amount. On X, a campaign total budget stops the campaign when it's spent. Menu names move, so check each platform's current help pages. For a first test, pick the amount you'd accept losing entirely while you learn. For many founders, that's a few hundred dollars. Set the ceiling to that, and run for two weeks. And never give an agent your payment method or billing role. Next: the agent's access.
:::

:::warning
Never give an AI helper your ad account's payment method, a billing admin role or your own login. Every payment confirmation should land on your own screen. Keep it that way.
:::

## Gate 2: The right access for the helper

You can do this whole lesson with no helper in your ad account. Export yesterday's results and paste them into Claude.

If you use an always-on helper such as your Marketing Bot, give it the smallest role that does the job.

- **For reports only.** This is the usual choice. Give it look-only access. It reads numbers and writes the brief.
- **For drafting campaigns.** Do this later, if you trust it. Give it a role that can build campaigns and cannot manage billing. It builds a campaign in a paused state. You turn it on.

Give the helper its own email login. Add an Ask first rule for "turn on a campaign", "change a budget" and "change billing". The platform role is the hard lock. The helper's rules are the second lock.

:::figure
id: access
kind: picker
track: marketing
eyebrow: Gate 2 · the agent's access
title: The smallest role that does the job
alt: Two access levels. Reporting only is the usual choice, read-only access so the agent reads numbers and writes the brief. Drafting campaigns comes later, a role that can create campaigns paused but never manage billing, so you turn them on. Either way the agent gets its own email login and Ask first rules.
question: Start with reporting only
options:
  - name: Reporting only
    tag: Usual choice
    when: you're running your first campaigns
    text: Google Ads read-only, a Meta view-performance role. It reads and writes the brief
    pick: true
  - name: Drafting campaigns
    when: you trust the routine after clean weeks
    text: Creates and edits campaigns, paused, with no billing role. You turn them on
action: "Add Ask first rules for turning a campaign on, changing a budget or bid, and changing billing."
source: Lesson 6, Gate 2
:::

:::figure
id: gates
kind: flow
track: marketing
eyebrow: Three gates stay human
title: The agent advises. You hold the money
alt: Three gates stay in human hands, a hard spending cap set in the ad platform, the agent's access kept read-only with no billing role, and the click that turns a campaign on. Agents do the research, the copy variations and the daily reports.
steps:
  - title: Agent researches and drafts
    text: Audiences, copy variations, a one-page brief
    icon: sparkles
  - title: "Gate 1: hard cap"
    text: Set in the platform, by you
    who: you
  - title: "Gate 2: agent access"
    text: Read-only or paused drafts, never billing
    icon: lock
  - title: "Gate 3: the launch click"
    text: Every claim checked against Offer Facts
    who: you
  - title: Agent reports daily
    text: Looks, recommends, never changes
    icon: file-text
source: Lesson 6, Gates 1 to 3
:::

## Gate 3: The launch click is yours

1. In Claude, paste this. Fill in the brackets.

```text
Draft a two-week test campaign brief for [platform].
Goal: [e.g. newsletter signups / booked calls].
Audience: [who], based on our customer profile.
Budget: [daily] per day, hard cap [total]. Do not propose more.
Include: 5 headline options and 3 body text options in our brand voice, which
landing page each points to, what success looks like in numbers, and when we
stop. Only use claims that appear in our Offer Facts page. Flag any wording that
may break the platform's ad policies (health, finance, before-and-after claims).
```

You should see a one-page plan with five headlines and three body texts.

2. Check every claim against your Offer Facts page. The platform reviews ads against its rules, but you answer for what your ads say.
3. Build the campaign in the platform from the plan. Then press go yourself.

For topics with special rules, such as money, health or law, check with a professional before you run the ad.

## The daily ads check

Once a campaign runs, the AI's daily job is to look and report. Each morning, give it yesterday's numbers with this request, or set it as your helper's daily job:

```text
Every day at 9:00 AM, read yesterday's results for our active campaigns
(read-only). Report: spend vs cap, cost per result, best and worst ad, anything
unusual. Rules:
- If spend is above 120% of the daily budget, or cost per result is more than
  double our target for 2 days, say "RECOMMEND PAUSE" at the top and explain.
- Never change budgets, bids, audiences or campaign status yourself.
- Put all recommendations under "Needs your decision."
```

You should see a short report. If something is off, it says RECOMMEND PAUSE at the top.

You read it in two minutes. If it says pause, you pause.

:::figure
id: daily
kind: checklist
track: marketing
eyebrow: The daily ads check
title: Two triggers for RECOMMEND PAUSE
alt: The daily ads check flags RECOMMEND PAUSE when spend is above 120 percent of the daily budget, or cost per result is more than double the target for two days. Otherwise it reports. The agent never changes budgets, bids, audiences or campaign status itself. If it says pause, you pause.
items:
  - title: Spend above 120% of the daily budget
    status: fail
    tag: Recommend pause
  - title: Cost per result over double target, 2 days
    status: fail
    tag: Recommend pause
  - title: Otherwise
    text: Spend, results, cost per result, one note
    status: ok
    tag: Report
  - title: Budgets, bids, audiences, status
    text: The agent never changes these
    status: no
    tag: Never
action: You read it in two minutes. If it says pause, you pause.
source: Lesson 6, The daily ads check
:::

:::video
id: mkt-l6-daily-check
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l6-daily-check.mp4
captions: /learn/video/ai-marketing/mkt-l6-daily-check.vtt
poster: /learn/video/ai-marketing/mkt-l6-daily-check.jpg
transcript: Once a campaign runs, the agent looks and reports, with rules you agreed in advance. Every morning at nine, it reads yesterday's results, read-only. It reports spend against the cap, cost per result, the best and worst ad, and anything unusual. Two rules trigger a flag. If spend is above one hundred twenty percent of the daily budget, or cost per result is more than double your target for two days, it writes recommend pause at the top, and explains why. It never changes budgets, bids, audiences or campaign status itself. Every recommendation goes under needs your decision. You read it in two minutes. If it says pause, you pause. Scale only after two clean weeks: results at or under target, reports that match the platform, and no surprises. Then raise the cap in steps you choose, like twenty-five percent at a time. In the exercise, you'll set your gates.
:::

:::try-it
Open the ad platform you are most likely to use. Find where the account spending limit or the campaign total budget lives. Do not launch anything. Just find the ceiling, so you know where it is before you need it.
:::

## When to spend more

Only after two clean weeks. That means results at or under your target cost, reports that match the platform's numbers and no surprises.

Then raise the cap in steps you choose, such as 25 percent at a time. Keep the same gates. Spending more means you approve a bigger number. It does not mean you stop approving.

:::figure
id: scale
kind: timeline
track: marketing
eyebrow: When to scale
title: Bigger numbers, same gates
alt: Run two clean weeks first, with results at or under target, reports matching the platform and no surprises. Then raise the cap in steps you choose, such as 25 percent at a time, keeping the same gates. Budget control never moves to the agent.
items:
  - when: Weeks 1-2
    title: Two clean weeks
    text: At or under target cost, reports match, no surprises
  - when: Then
    title: Raise the cap a step
    text: For example 25 percent at a time
    you: true
  - when: Always
    title: Same three gates
    text: Budget control never moves to the agent
source: Lesson 6, When to scale
:::

## If it goes wrong

- **Money is going faster than planned.** Pause the campaign first. Look for the cause second.
- **The platform rejected your ad.** Read the reason it gives. Paste it into Claude and ask for wording that fits the rule.
- **No results after a week.** Do not raise the budget. Change one thing: the headline, the picture or the audience.
- **The report's numbers do not match the platform.** Trust the platform. Tell the AI which number was wrong and where to read it.
- **You cannot find the spending limit.** Use the platform's help search for "spending limit". Do not launch until you have set it.

:::checkpoint
Q: Your agent's daily report shows one ad converting at half your target cost. It recommends doubling the budget today. What do you do?
- [ ] Let the agent raise the budget, since the numbers support it
- [ ] Raise the account spending limit so the agent has room to act
- [x] Decide yourself, and if you agree, raise the budget in a step you choose while keeping the hard cap in place
Why: Budget changes move money, so they stay a human decision. The agent's job is the recommendation; the cap and the click stay with you.
:::

:::takeaways
- Set a hard ceiling in the platform before any campaign runs.
- Give AI look-only access unless you have a reason. Billing and payment never go to AI.
- AI drafts the plan and the wording. You approve the claims and press go.
- The daily check reports and recommends. You pause, raise or stop.
:::

## Go deeper

- [Jon Loomer: Campaign, account and daily spending limits on Meta](https://www.jonloomer.com/campaign-spending-limits-account-spending-limits-daily-spending-limits/) - what each Meta limit does and where to set it
- [Google Ads Help: About average daily budgets](https://support.google.com/google-ads/answer/6385083) - how daily budgets and monthly charges work
- [X Ads campaigns 101](https://business.x.com/en/help/campaign-setup/campaigns-101) - campaign setup basics, with budgets
- [Grok Bot: Manage and protect](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Takeover for payment steps and Ask first rules
