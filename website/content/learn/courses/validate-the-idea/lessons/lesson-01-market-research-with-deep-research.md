---
module: 1
lesson_number: 1
course: validate-the-idea
template: v3
checked: 2026-12
needs: ai-basics/5
pairs: google-gemini/2, validate-the-idea/2
---

# Lesson 1: Market Research With Deep Research

:::key-concept
Before you build anything, find out three things. Who already solves this problem? What do they charge? What do customers complain about? A Deep Research tool can do the first pass in minutes. You then check its sources and turn what is still unsure into questions for real customers.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Validate the Idea · Lesson 1 of 4
title: From a hopeful idea to the three assumptions that could kill it
alt: Most new businesses fail because not enough people wanted the thing at that price, and research is the cheapest place to find that out. The lesson writes a Deep Research brief that tries to kill the idea, sizes the market from the bottom up with numbers you can defend, checks every source, and ends with a ranked list of risky assumptions to test with real customers in Lesson 2.
start:
  title: A hopeful idea
  text: Nobody has told you why it won't work.
steps:
  - title: A brief that tries to kill it
    text: The case against, too
  - title: Size it bottom-up
    text: Numbers you can defend
  - title: Check every source
    text: Open it, date it, count it
end:
  big: Top 3 risks
  text: The assumptions to test in customer interviews.
source: Validate the Idea, Lesson 1
:::

## What you'll be able to do

- Write a research brief that tests your idea, not one that flatters it
- Run a Deep Research pass and edit its plan before it starts
- Estimate your first-year sales with numbers you can defend
- Turn the research into a short list of risky beliefs to test with customers

## Before you start

You need:

- A business idea. If you have none, use the course sample: **Rolling Ledger**, monthly bookkeeping for independent food truck owners in the US.
- A free Google account, for Gemini
- About an hour

You will carry one idea through all four lessons. You finish with one document, your **Validated Offer Doc**.

## Why this matters

Most new businesses do not fail because the founder could not build the thing. They fail because too few people wanted it at that price.

Research is the cheapest place to find that out. An afternoon with a Deep Research tool replaces weeks of opening browser tabs.

But AI research tells you what is written online. It does not tell you what your future customers will do. Treat it as the map. In Lesson 2 you go and walk the ground.

## Step 1: Write a brief that tries to kill the idea

The most common mistake is a question that invites a yes. "Is there a market for bookkeeping for food truck owners?" gets you a cheerful report. Ask the AI to look for reasons the idea will not work.

1. Open a blank note.
2. Paste this brief and change it to fit your idea:

```text
I'm testing a business idea and I want the honest case for and against.
Idea: monthly bookkeeping for independent food truck owners in the US (1 to 5 staff).
Research:
1. Who already serves this customer? Include niche competitors, general small-business bookkeepers, software (QuickBooks, Xero, booking apps with reports), and "do it yourself."
   For each: name, URL, price, what's included, who it's aimed at.
2. What do food truck owners say about money admin? Look at forums, Reddit, Facebook group posts, app reviews. Quote short phrases and link them.
3. How many potential customers exist? Find counts of food truck businesses or establishments, with source and year.
4. What would make this idea fail? Name the strongest reasons.
Constraints: prefer 2025-2026 sources; flag anything older than 2024.
Output: one-paragraph verdict, competitor table, customer quotes, market count with sources, top 5 risks, and 8 questions I should ask real food truck owners.
```

You should have a brief that names your customer and asks for the case against.

:::figure
id: brief
kind: compare
eyebrow: Write a brief that tries to kill the idea
title: A question that invites yes, or a brief that tests the idea
alt: Asking whether there's a market for bookkeeping for food truck owners invites an enthusiastic yes. A brief that tests the idea asks who already serves the customer and at what price, what owners say about money admin in their own words, how many potential customers exist with a source and year, and the strongest reasons the idea would fail, ending in eight questions for real owners.
before:
  label: Invites a yes
  title: '"Is there a market for this?"'
  items:
    - An enthusiastic report
    - Nothing to test
after:
  label: Tests the idea
  title: The case for and against
  items:
    - Competitors with prices
    - Owners' words, quoted and linked
    - Customer counts with source and year
    - The strongest reasons it fails
source: Lesson 1, Write a brief
:::

## Step 2: Run Deep Research and edit the plan

This lesson uses Gemini Deep Research. It is on every Google plan, including Free, and it exports to Google Docs. ChatGPT and Claude have a similar research feature, and the same brief works there.

1. Open the Gemini app on the web.
2. In the text box, click **Add Files**, then **Deep Research**.
3. Paste your brief and click **Submit**.

You should see a research plan.

4. Click **Edit plan**. Cut anything that does not help you decide, such as "history of food trucks". Add anything missing, such as "find two business coaches for food truck owners and the tools they recommend".
5. Click **Start research**.

You should get a report with sources in about 5 to 10 minutes.

## Step 3: Estimate your first-year sales

AI reports love one big number: "the food truck market is worth billions". That number will not help you. Build your own estimate from small numbers you can explain.

| Step | Example (check every number yourself) |
|---|---|
| How many potential customers exist? | Count of food truck businesses in your target area, from a cited source |
| What share fit your offer? | e.g. independent shops with 1 to 5 staff, not chains |
| What share could you realistically reach in year one? | Be honest: 1 to 3 percent is normal for a solo founder |
| What would each pay per year? | From competitor prices, later tested in interviews |
| Year-one revenue range | customers reached x annual price |

1. In the same chat, paste this:

```text
Using only numbers from your report, build a bottom-up estimate of year-one revenue for a solo founder.
Show each assumption on its own line with its source, and give a low, middle and high case.
```

2. Copy each line it assumed into your notes, so you can change the numbers later.

You should see a low, middle and high case.

If the high case cannot pay you a wage, you have learned something useful for free.

:::figure
id: size
kind: funnel
eyebrow: Size the market from the bottom up
title: From every food truck to your year-one revenue
alt: Start from a cited count of food truck businesses in your target area. Narrow to the share that fit, such as independent trucks with 1 to 5 staff, not chains. Then the share you can realistically reach in year one, 1 to 3 percent for a solo founder. Multiply those customers by the annual price from competitor research. Write each assumption down so you can change it.
sources:
  - label: Business counts
    icon: building-2
  - label: Competitor prices
    icon: tag
stages:
  - n: All
    label: Food trucks in your area
    note: From a cited source, with its year
  - n: Fit
    label: Independent, 1 to 5 staff
    note: Not chains
  - n: 1 to 3%
    label: Reached in year one
    note: Honest for a solo founder
  - n: x price
    label: Year-one revenue range
    note: Low, middle and high case
action: If the high case can't pay you a salary, you've learned something for free.
source: Lesson 1, Size the market
:::

## Step 4: Check before you believe

Every claim you will use in your Validated Offer Doc must pass three checks.

1. **Open the source.** Does it really say that?
2. **Check the date.** Prices and counts from 2022 are leads, not facts.
3. **Count the sources.** One blog post is not a trend.

Then ask the tool to check itself. Paste this:

```text
List every number and every customer quote in your report with its source link and date.
Mark anything you inferred rather than read directly.
```

You should get a list where each number has a link and a date.

Competitor prices change. Open each pricing page yourself and write down the date you checked.

:::figure
id: check
kind: checklist
eyebrow: Check before you believe
title: Three checks for every claim you'll use
alt: Every claim headed for your Validated Offer Doc passes three checks. Open the source and confirm it really says that. Check the date, because prices and counts from 2022 are leads, not facts. Count the sources, because one blog post isn't a trend. Then ask the tool to list every number and quote with its link and date, marking anything inferred.
items:
  - status: check
    title: Open the source
    text: Does it really say that?
  - status: check
    title: Check the date
    text: 2022 numbers are leads, not facts
  - status: check
    title: Count the sources
    text: One blog post isn't a trend
  - status: ask
    title: Ask it to audit itself
    text: Every number with link and date
source: Lesson 1, Check before you believe
:::

## Step 5: Turn research into risky beliefs

The real result of research is not the report. It is a list of your **riskiest beliefs**. These are the things that, if wrong, kill the business. For Rolling Ledger they might be:

- Food truck owners find bookkeeping painful enough to pay someone.
- They do not already have a relative or a cheap bookkeeper doing it.
- They will pay at least what general bookkeepers charge.
- You can reach them through food truck owner groups.

1. Write your own list.
2. Rank each belief on two things: how deadly it is if wrong, and how little proof you have.
3. Mark the top three.
4. Start a document called "Validated Offer Doc". Paste in the competitor table, your estimate and the top three beliefs.

You should have three risky beliefs to test in Lesson 2.

:::figure
id: risks
kind: table
eyebrow: From research to assumptions
title: Rolling Ledger's riskiest assumptions, ranked
alt: Rolling Ledger's riskiest assumptions, ranked by how deadly if wrong and how little evidence there is. Owners find bookkeeping painful enough to pay someone is deadly and weakly evidenced. That they don't already have a relative or cheap bookkeeper is also deadly with little evidence. Paying at least general bookkeeper rates is deadly with some evidence. Reaching them through owner communities is serious but partly evidenced.
columns: Assumption | Deadly if wrong | Evidence so far
rows:
  - Painful enough to pay someone | yes | no
  - No relative or cheap bookkeeper already | yes | no
  - Will pay general bookkeeper rates | yes | maybe
  - Reachable through owner communities | maybe | maybe
takeaway: The top three become the focus of your customer interviews.
source: Lesson 1, From research to assumptions
:::

:::try-it
Open Deep Research and type only the first line of the brief with your own idea. Before you start it, read the plan. Write down one thing you would cut and one you would add. That habit improves every report.
:::

## If it goes wrong

- **The report is all good news.** Your brief invited a yes. Add "What would make this idea fail?" and run it again.
- **A source link is dead or says something else.** Drop that claim.
- **You cannot find Deep Research in Gemini.** The menu may have moved. Check Google's help page in Go deeper.
- **The report has no customer counts.** Ask for counts in one state or city. Small areas are easier to find.

:::checkpoint
Q: Your research says "the global food truck market is worth tens of billions." What do you do with that number?
- [ ] Put it on slide one; it proves demand
- [x] Set it aside and build a bottom-up estimate from local business counts, realistic reach and real prices
- [ ] Divide it by 1,000 and call that your revenue target
Why: Top-down market totals don't tell you how many customers a solo founder can reach or what they'll pay. Bottom-up numbers do.
:::

:::takeaways
- Ask your research tool for the case against your idea, not just the case for it.
- Edit the plan. Then check sources, dates and how many sources agree.
- Build your sales estimate from small numbers you can change.
- The real result is a ranked list of risky beliefs to test with customers.
:::

## Go deeper

- [Use Deep Research in Gemini Apps](https://support.google.com/gemini/answer/15719111?hl=en&co=GENIE.Platform%3DDesktop) - Google's current steps, sources and export options
- [Google AI plans](https://gemini.google/subscriptions/) - Deep Research limits by plan
- [Gemini Apps release notes](https://gemini.google/release-notes/) - recent changes to Gemini's research tools
