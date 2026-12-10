---
module: 1
lesson_number: 2
course: google-gemini
template: v3
---

# Exercise 2: Produce a Cited Competitor Brief

:::key-concept
At the end you have a "Competitor Brief" Google Doc. It holds a table of your competitors with prices you checked yourself, a link for every number and a list of open questions to ask customers.
:::

**Time:** 35 minutes · **You'll need:** the Gemini app, your Business Profile Doc from Exercise 1, Google Drive · **Builds on:** Lesson 2

## Warm-up

:::checkpoint
Q: What makes a Deep Research request produce a decision-ready report?
- [ ] Keeping it to one short question so Gemini has freedom
- [x] Naming the decision, the sub-questions, a date range and the output format
- [ ] Asking for the longest report possible
Why: A brief with a decision and a defined output shape keeps the research focused on what you'll actually do next.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a Business Profile and a guess about competitors. You finish with a Competitor Brief Doc in Drive with a competitor table, every price checked at the source with a date, weak or old claims marked, a three-sentence summary naming one gap to target, and five open questions to ask real customers.
before:
  label: Where you start
  title: A guess about competitors
  items:
    - Your Business Profile
    - No checked prices
after:
  label: What you'll have
  title: A cited Competitor Brief
  items:
    - A competitor table, prices dated
    - Weak claims marked
    - One gap to target
    - 5 questions for real customers
source: Exercise 2
:::

1. **Open your Business Profile Doc.** You will copy from it.

2. **Start Deep Research.** This is the Gemini feature that reads many web pages and writes a report. In the typing box, click **Add Files**, then **Deep Research**. Paste this brief and fill in the brackets, or keep the Rolling Ledger example:

```text
Research goal: Decide how to position [my offer] for [my customer] in [country].
Decision I'm making: which competitor gap to target and a sensible price range.
What I need:
1. The 5 to 8 most relevant competitors or alternatives (including "do it yourself" options), with name, URL, price, what's included.
2. What customers praise and complain about in reviews, forums and social posts.
3. Any market size or count of potential customers, with source and year.
Constraints: prefer 2025-2026 sources. Flag anything older than 2024.
Output: a one-paragraph answer, a competitor table, the top 3 gaps, risks, and 5 open questions to ask real customers.
```

3. **Edit the plan.** Click **Submit**, then **Edit plan**. Cut at least one step you do not need. Add one you do, such as "include one software tool customers use instead of hiring someone". Then click **Start research**.

4. **Let it run.** It takes a few minutes. Come back when it is done.

   You should see a report with a competitor table and a list of sources.

5. **Check the table.** Open the source for each competitor's price. Fix the number if it changed. Add a "checked on" date.

6. **Ask for a source check.** In the same chat, paste:

```text
List every number in this report with its source and source date. Mark anything inferred rather than read.
```

7. **Export to Google Docs.** In the Canvas panel, click **Share & export**, then **Export to Docs**. Rename it `Competitor Brief`. Move it next to your Business Profile.

8. **Add a summary at the top.** In your own words, write the one gap you would go after and why. Three sentences.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 35 minutes, step by step
alt: Paste the research brief into Deep Research. Edit the plan, cutting one step and adding one. Let it run for 5 to 10 minutes. Open the source for every competitor price and add a checked-on date. Ask for a source audit listing every number with its source and date. Export to Docs as Competitor Brief and add your three-sentence summary on top.
steps:
  - title: Paste the brief
    time: 5 min
    who: you
  - title: Edit the plan
    text: Cut one step, add one
    time: 3 min
    who: you
  - title: Let it run
    time: 10 min
  - title: Check every price
    text: Add a checked-on date
    time: 10 min
    who: you
  - title: Source audit, export, summary
    time: 7 min
    who: you
source: Exercise 2, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A price has no source.** Find it on the competitor's own site, or delete it.
- **The report covers the wrong country.** Add the country to the first line of the brief and run it again.
- **Deep Research is not in your menu.** Check you are signed in. The free plan allows only a few reports a month.

## Done when

- [ ] A "Competitor Brief" Doc exists in Drive with a competitor table
- [ ] Every price in the table has been checked at the source with a date
- [ ] The report's weak or old claims are marked
- [ ] Your three-sentence summary names one gap to target
- [ ] You have 5 open questions to ask real customers

:::figure
id: result
kind: table
eyebrow: What step 5 looks like
title: A competitor table with checked prices
alt: A sample of Rolling Ledger's verified competitor table. A national bookkeeping service lists a monthly plan, checked at its own pricing page with a date. A do-it-yourself software option is cheaper but needs the owner's time, also checked. A local accountant's price came only from a review site, so it is marked as a lead, not a fact. Your rows will differ.
columns: Competitor | Price source | Status
rows:
  - National bookkeeping service | Its own pricing page, dated | pass
  - DIY bookkeeping software | Its own pricing page, dated | pass
  - Local accountant | A review site only | maybe
takeaway: A price from a review site is a lead. Open the competitor's own page.
source: Exercise 2, sample result
:::

A patio builder's brief would compare three or four local firms: what they build, the areas they cover and what their reviews say.

:::coached
**For 1-on-1 coaching clients.** Go a level deeper on your own market:

1. Run a second Deep Research pass focused only on the gap you picked: who is already trying to fill it and how.
2. Turn on Drive or Gmail as a source (only if relevant) and ask: "How does what my existing contacts say compare with what the market offers?"
3. Build a one-page positioning statement: for [customer], who [problem], [business] is the [category] that [benefit], unlike [main alternative].

**Bring to your session:** both research reports, your verified competitor table, and your positioning statement.

**Your coach will:**
- Challenge the gap you chose and check whether the evidence supports it
- Spot competitors or substitutes the research missed
- Help you turn your open questions into an interview plan
:::
