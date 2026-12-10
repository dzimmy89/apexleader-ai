---
module: 1
lesson_number: 6
course: ai-marketing
template: v3
---

# Exercise 6: Set Up a Capped Test Campaign With Three Gates

:::key-concept
At the end you have a small ad test that cannot overspend. You set a hard limit first. Your AI helper can look at the ad account but cannot change it. It drafts a two-week plan that you approve, and a daily check is in place. The ads start only when you click.
:::

**Time:** 35 minutes · **You'll need:** an ad account on Meta, Google Ads or X (making one is free), your Offer Facts page from Exercise 4, your Marketing Bot or another AI helper · **Builds on:** Lesson 6

:::video
id: mkt-ex6-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-marketing/mkt-ex6-setup.mp4
captions: /learn/video/ai-marketing/mkt-ex6-setup.vtt
poster: /learn/video/ai-marketing/mkt-ex6-setup.jpg
transcript: One platform, one ceiling, and a campaign that waits for your click. Let's set your gates. In this exercise you'll build an ad test that can't overspend. Pick the one platform where your customers spend time. Decide the amount you'd accept losing while you learn, and set it as a hard limit in the platform first. Invite your agent's own email with a read-only role, and no billing access. Add Ask first or Custom Rules for turning campaigns on, changing budgets or bids, and billing. Ask for a two-week campaign brief that uses only claims from your Offer Facts. Check every claim, and cut anything unsupported. Build the campaign paused, and confirm the budget matches your plan. Write the daily check with your own target numbers. Then launch it yourself, when you're ready. So: what stops spending if nobody's watching? Pause here and set your gates.
:::

## Warm-up

:::checkpoint
Q: You set a Google Ads campaign to a $20 average daily budget. On a busy Tuesday it spends $38. What happened?
- [ ] A bug; Google never spends above the daily budget
- [ ] Your agent changed the budget
- [x] Normal behavior; Google can spend up to twice the daily budget on a given day while keeping the month near 30.4 times the daily amount
Why: Google's average daily budget is a monthly average, not a daily ceiling. That's why you set and watch the overall cap yourself.
:::

## Steps

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 6 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with an ad account and no limits. You finish with a hard ceiling set in the platform, an agent with read-only access, a campaign brief with every claim checked against Offer Facts, a campaign built paused, a daily check with pause rules, and a launch on your own click.
before:
  label: Where you start
  title: An ad account built to spend
  items:
    - No ceiling set
    - Copy ideas, no check against your facts
after:
  label: What you'll have
  title: A capped test with three gates
  items:
    - A hard ceiling in the platform, in Ads Plan
    - An agent that can read, never spend
    - Every claim checked against Offer Facts
    - A paused campaign, and a daily check
source: Exercise 6
:::

1. **Pick one platform.** Choose where your customers spend time.

2. **Set the limit first.** Decide what you can accept losing while you learn. Write that number at the top of a new doc called `Ads Plan`. Then set it as a hard limit:
   - Meta: the account spending limit under Billing and payments
   - X: a campaign total budget
   - Google: a daily budget, where a month's worst case is about 30.4 times the daily figure

   You should see the limit saved in the ad account.

3. **Add the helper as read-only.** Invite its separate email with a view-only role. No billing access. Add rules that it must ask before turning ads on, changing budgets or touching billing.

4. **Draft the plan.** Ask your helper, or Claude with Offer Facts attached:

   ```text
   Draft a two-week test campaign brief for [platform]. Goal: [signups or calls].
   Audience: [who]. Budget: [daily] per day, hard cap [total]. Do not propose
   more. Give 5 headlines and 3 body texts in our voice, the landing page for each,
   success numbers, and a stop rule. Use only claims from Offer Facts. Flag any
   wording that could break ad policies.
   ```

5. **Approve the claims.** Check every claim against Offer Facts. Cut anything you cannot back up. Pick two headlines and two body texts to test.

6. **Build it paused.** Create the campaign yourself and leave it off. Check the budget and limit match `Ads Plan`. Not spending yet? Stop here with the plan ready.

7. **Write the daily check.** Give the helper the daily ads check from Lesson 6 with your own target numbers. Ask it to save the check as a skill and run it daily.

8. **Launch on your click.** When you are ready, turn the campaign on yourself. Note the date in `Ads Plan`.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 6 · route map
title: Your 35 minutes, step by step
alt: Two minutes to pick one platform, four to set the ceiling first, four to add the agent read-only, six to draft the brief, six to approve every claim, eight to build it paused, and five to write the daily check. Then you launch on your own click.
steps:
  - title: Pick one platform
    text: Where your customers are
    time: 2 min
  - title: Set the ceiling first
    text: An amount you'd accept losing
    time: 4 min
    who: you
  - title: Agent read-only
    text: No billing, Ask first rules
    time: 4 min
  - title: Draft the brief
    text: Claims only from Offer Facts
    time: 6 min
  - title: Approve the claims
    text: Cut anything unsupported
    time: 6 min
    who: you
  - title: Build it paused
    text: Budget and cap match Ads Plan
    time: 8 min
  - title: Daily check, then your click
    text: RECOMMEND PAUSE rules, saved as a skill
    time: 5 min
    who: you
source: Exercise 6, steps 1 to 8
note: Not spending yet? Stop after building it paused
:::

## If you get stuck

- **You cannot find a hard limit.** On Google there is none for the account. Keep the daily budget low enough that 30 days stays inside your number.
- **The helper wants edit access to pause bad ads.** Say no. It recommends a pause. You click it.
- **You do not know what to spend.** Start with what one new customer is worth to you, and no more.

## Done when

- [ ] A hard ceiling is set in the platform and written in `Ads Plan`
- [ ] The agent has read-only access and no billing role
- [ ] Every ad claim traces to a line in Offer Facts
- [ ] The campaign is built and paused (or launched by you), with a scheduled daily check

:::example
title: See an example result
Here is the ads plan for the sample business, Rolling Ledger, built paused and then launched by the founder.

:::video
id: mkt-ex6-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-marketing/mkt-ex6-reveal.mp4
captions: /learn/video/ai-marketing/mkt-ex6-reveal.vtt
poster: /learn/video/ai-marketing/mkt-ex6-reveal.jpg
transcript: For Rolling Ledger, the test can't spend more than three hundred dollars, and the agent can't spend anything. Here's the example. The platform is Google Search, for people searching bookkeeping for food truck owners. The plan: twenty dollars a day, an end date fourteen days out, and a three hundred dollar cap written in the Ads Plan. The goal is booked fifteen-minute calls, at a target of forty dollars each. The agent's email has read-only access, and no billing role. The brief offered five headlines and three body texts. The founder cut one headline that promised to save four thousand dollars on taxes, because it isn't in Offer Facts, and one body line that said guaranteed. She picked two headlines and two body texts, and built the campaign paused. The daily check flags a pause above twenty-four dollars a day, or above eighty dollars a call for two days. The founder pressed go herself.
:::

:::figure
id: result
kind: table
track: marketing
eyebrow: Example result · Rolling Ledger
title: Five lines from the brief, two cut
alt: Rolling Ledger's Google Search test runs at 20 dollars a day for 14 days with a 300 dollar cap and a target of 40 dollars per booked call. Two lines were cut. Save 4,000 dollars on taxes, an unsupported finance claim, and guaranteed savings or your money back, a guarantee that doesn't exist. The agent is read-only and the founder launched it.
columns: Line from the brief | Decision | Why
rows:
  - Bookkeeping for Food Trucks, $149 a Month | ok, kept | Offer Facts, Plans
  - Your Truck's Books, Done Every Month | ok, kept | Offer Facts, Included
  - Save $4,000 on Taxes This Year | fail, cut | Not in Offer Facts, a finance claim
  - "Body: Photo your receipts, we do the rest. | ok, kept | Offer Facts, Features"
  - "Body: Guaranteed savings or your money back. | fail, cut | No such guarantee"
takeaway: "$20 a day, 14 days, $300 cap, $40 target per call. RECOMMEND PAUSE over $24 a day or $80 a call for two days."
source: Exercise 6, example result
note: Example numbers
:::

```text
ADS PLAN (example, Rolling Ledger)
Platform: Google Search. Keywords: "bookkeeping for food trucks", "food truck bookkeeper"
Budget: $20 average daily budget, campaign end date 14 days after launch
Ceiling: $300 total (Google may spend up to $40 on a busy day; the end date and
the founder's weekly check keep the total under $300)
Goal: booked 15-minute calls. Target: $40 per call. Stop rule: no calls after $150 spent
Agent access: read-only Google Ads user, separate email, no billing role
Ask first: enabling campaigns, changing budgets or bids, billing
```

| Line from the brief | Decision | Why |
|---|---|---|
| Bookkeeping for Food Trucks, $149 a Month | Kept | Offer Facts: Plans |
| Your Truck's Books, Done Every Month | Kept | Offer Facts: Included |
| Save $4,000 on Taxes This Year | Cut | Not in Offer Facts, and a finance claim |
| Body: "Photo your receipts, we do the rest. Cancel any month." | Kept | Offer Facts: Features, Guarantee |
| Body: "Guaranteed savings or your money back." | Cut | No such guarantee in Offer Facts |

**Daily check:** 9:00 AM, read-only. RECOMMEND PAUSE if spend is over $24 in a day, or cost per call is over $80 for two days running. Saved as a skill and scheduled daily. The campaign was built paused, and the founder turned it on herself on Monday, November 16.

A patio builder would likely test Google Search for "paver patio" plus the town, limited to their service area.
:::

:::coached
**For 1-on-1 coaching clients.** Run a real two-week test:

1. Launch the campaign with your approved cap and two ad variations.
2. Keep the daily reports and log every decision you made (pause, keep, change) and why.
3. At the end, have the agent draft a one-page results summary with cost per result, best ad and a recommendation.

**Bring to your session:** `Ads Plan`, the 14 daily reports, your decision log and the results summary.

**Your coach will:**
- Check the agent's numbers against the platform's own reports
- Decide with you whether to stop, rerun or scale, and by how much
- Tighten your pause rules based on what happened
:::
