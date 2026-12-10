---
module: 1
lesson_number: 1
course: validate-the-idea
template: v3
---

# Exercise 1: Start Your Validated Offer Doc With a Market Scan

:::key-concept
At the end you have Part 1 of your Validated Offer Doc. It holds a competitor table, a rough first-year estimate built from real numbers and a ranked list of the risky guesses you will test in interviews.
:::

**Time:** 40 minutes · **You'll need:** a deep research tool (Gemini Deep Research works on any Google plan), Google Docs, your business idea or the Rolling Ledger sample · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Which research question is most likely to give you an honest picture?
- [ ] "Is there a big market for my idea?"
- [x] "Who already solves this, what do they charge, what do customers complain about, and what would make my idea fail?"
- [ ] "Write me a business plan for my idea."
Why: Asking for competitors, complaints and failure reasons pushes the research to test your idea instead of flattering it.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with an idea in one line, or the Rolling Ledger sample. You finish with a Validated Offer Doc whose Part 1 holds a competitor table with prices checked and dated, a bottom-up revenue estimate in low, middle and high cases, ranked risky assumptions with the top three highlighted, and a three-line verdict in your own words.
before:
  label: Where you start
  title: An idea in one line
  items:
    - '"[Offer] for [customer] in [place]"'
    - No numbers you can defend
after:
  label: What you'll have
  title: Part 1, Market
  items:
    - Competitor prices, checked and dated
    - Low, middle, high revenue cases
    - Top three risks highlighted
    - A three-line verdict
source: Exercise 1
:::

1. **Create the doc.** Make a Google Doc called "Validated Offer Doc: [idea name]". Add four headings: Part 1 Market, Part 2 Customer Evidence, Part 3 Offer and Price, Part 4 Name and Checks. You fill one in each exercise.

2. **Write your idea in one line.** Put it under the title: "[Offer] for [customer] in [place]." No idea yet? Use "Monthly bookkeeping for independent food truck owners in the US."

3. **Run Deep Research.** In the Gemini app, click **Add Files** in the typing box, then **Deep Research**. Paste the "honest case for and against" brief from Lesson 1 with your idea. Click **Submit**.

4. **Edit the plan.** Click **Edit plan**. Cut one step that does not help the decision. Add one that does. Click **Start research**.

   You should get a report with competitors, prices and sources.

5. **Check the numbers.** Open the source for each competitor price and each market number. Fix anything that has changed. Note the date you checked.

6. **Build the estimate.** In the same chat, paste:

```text
Using only numbers from your report, build a bottom-up estimate of year-one revenue for a solo founder.
One assumption per line with its source: number of potential customers, share that fit, share I can reach in year one, annual price.
Give low, middle and high cases in a table.
```

   Copy the table into Part 1. Change any guess that looks too rosy.

7. **List the risky guesses.** Ask:

```text
List the 8 assumptions this business depends on. For each, rate "how deadly if wrong" and "how much evidence we have" from 1 to 5.
Sort by highest risk first.
```

   Paste the list into Part 1. Highlight your top three. They drive Exercise 2.

8. **Write a three-line verdict.** Put it at the top of Part 1 in your own words: worth testing or not, why, and the biggest risk.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: Create the Validated Offer Doc with four part headings and your idea in one line. Run Deep Research with the for-and-against brief and edit the plan. While it runs, wait. Verify every competitor price and market number at the source. Build the bottom-up estimate, list and rank risky assumptions, then write a three-line verdict.
steps:
  - title: Create the Doc
    text: Four parts, one-line idea
    time: 4 min
    who: you
  - title: Brief and edit the plan
    time: 6 min
    who: you
  - title: Research runs
    time: 10 min
  - title: Verify the sources
    time: 10 min
    who: you
  - title: Estimate, risks, verdict
    time: 10 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The report only says good things.** Ask: "Now make the strongest case against this idea, with sources."
- **A market number has no source.** Delete it. A smaller number you can trace beats a big one you cannot.
- **The estimate is huge.** Cut the number of customers in year one to what one person can serve.

## Done when

- [ ] Your Validated Offer Doc exists with four part headings
- [ ] Part 1 has a competitor table with prices checked and dated
- [ ] Part 1 has a bottom-up revenue estimate with low, middle and high cases
- [ ] Part 1 lists ranked risky assumptions with the top three highlighted
- [ ] You've written a three-line verdict in your own words

:::figure
id: result
kind: table
eyebrow: What step 6 looks like
title: Four assumptions, each with a source and a sanity check
alt: The bottom-up estimate has four assumptions, each on its own line with a source. The count of potential customers comes from a cited business count with its year. The share that fit comes from your customer definition, such as 1 to 5 staff. The share reached in year one should stay at 1 to 3 percent for a solo founder. The annual price comes from competitors' own pricing pages.
columns: Assumption | Source | Too rosy if
rows:
  - Potential customers | A cited count, with its year | It's national when you sell locally
  - Share that fit | Your customer definition | It includes chains
  - Reached in year one | Your honest reach | Above 3% for a solo founder
  - Annual price | Competitors' own pricing pages | Above what anyone pays now
takeaway: Low, middle and high cases multiply these four lines.
source: Exercise 1, step 6
:::

A patio builder testing a new service, such as outdoor kitchens, would scan who offers it within 30 miles and at what price.

:::coached
**For 1-on-1 coaching clients.** Pressure-test your real idea:

1. Run a second research pass on your strongest competitor alone: their reviews, pricing history and who they ignore.
2. Run the same brief in a second AI research tool and compare the competitor lists. Note anything one tool missed.
3. Write a one-paragraph "why now" argument: what has changed recently that makes this idea more viable.

**Bring to your session:** Part 1 of your Validated Offer Doc, both research reports and your "why now" paragraph.

**Your coach will:**
- Challenge your top three assumptions and your year-one numbers
- Point out competitors or substitutes you haven't considered
- Agree with you on who to interview first in Exercise 2
:::
