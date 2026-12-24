---
module: 1
lesson_number: 2
course: get-found
template: v3
---

# Exercise 2: Build a Question Bank and a Topic Map

:::key-concept
At the end you have a list of at least 40 real questions buyers ask, each with where it came from. You have grouped them into topics. That gives you the list of pages your site needs, in order.
:::

**Time:** 45 minutes · **You'll need:** your inbox, Search Console from Exercise 1, Grok or Claude, a Google Ads account for Keyword Planner (free, optional) · **Builds on:** Lesson 2

:::video
id: gf-ex2-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex2-setup.mp4
captions: /learn/video/get-found/gf-ex2-setup.vtt
poster: /learn/video/get-found/gf-ex2-setup.jpg
transcript: In this exercise you'll build the list of pages your site needs. Collect at least forty buyer questions from your inbox, Search Console, People Also Ask, Reddit and X, and competitor reviews, each with a source link. Mark rough demand, then have Claude group them into five to eight topics. Pick the topic you'll write first. No source, no row.
:::

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 2 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with page ideas from your own head and no idea which questions have demand. You finish with a question bank of 40 or more sourced questions, each marked by stage and demand, grouped into 5 to 8 topics with one priority 1 page.
before:
  label: Where you start
  title: Guessing what to write
  items:
    - Page ideas from your own head
    - No idea which questions have any demand
    - Tempted to write one post per keyword variation
after:
  label: What you'll have
  title: A topic map built from real questions
  items:
    - A `Question Bank` tab with 40 or more questions, each with a source
    - Every question marked by stage and demand
    - A `Topic Map` tab with 5 to 8 topics, one main page each
    - Priority 1 set on the page Module 2 builds first
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: Grok returns a question with no link. What do you do with it?
- [ ] Keep it, since Grok found it
- [x] Delete it, or find the source yourself before keeping it
- [ ] Rewrite it in better words
Why: The bank holds real questions only. A question with no source may be invented, and pages built on invented questions don't match what buyers ask.
:::

## Steps

1. **Create the sheet.** In your marketing sheet, add a `Question Bank` tab with these columns: Question | Source link | Date | Stage (problem, comparison, purchase) | Demand (High, Some, Unknown) | Topic | Target page.

2. **Inbox and calls (10 minutes).** Copy every question customers asked you in the last three months. Put "email" or "call notes" as the source.

3. **Search Console (5 minutes).** In Performance → Queries, filter for searches that contain `how`, `what`, `can` or `does`. Copy the questions. New site with no data? Skip this step.

4. **People Also Ask (5 minutes).** Search Google for your three main topics. Open the question boxes and copy the questions.

5. **Reddit, X and forums (10 minutes).** Paste the search request from Lesson 2 into Grok or Claude. Open three of the links yourself. Delete any row whose link does not show the question.

6. **Competitor reviews (5 minutes).** Read ten 2-star and 3-star reviews of what your buyers use today. Turn each complaint into the question behind it.

   You should have 40 rows or more by now.

7. **Mark demand.** Use Search Console, Keyword Planner or People Also Ask to mark each question High, Some or Unknown.

8. **Group them.** Paste the list into Claude with the grouping request from Lesson 2. Copy the result into a `Topic Map` tab: Topic | Main question | Supporting questions | Main page (planned) | Priority.

   You should see five to eight topics.

9. **Check the groups.** Merge two topics that would need the same page. Split a topic that tries to do two jobs.

10. **Pick a first topic.** Give priority 1 to the topic with the most purchase-stage questions and some demand.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 2 · route map
title: Your 45 minutes, step by step
alt: Two minutes to set up the sheet, about 35 minutes collecting questions from five sources, three minutes marking demand, two minutes grouping with Claude, two minutes checking the groups yourself, and one minute picking priority 1.
steps:
  - title: Set up the sheet
    text: Question Bank tab with seven columns
    time: 2 min
  - title: Collect from five sources
    text: Inbox 10, Search Console 5, People Also Ask 5, Reddit and X 10, reviews 5
    time: 35 min
  - title: Mark demand
    text: High, Some or Unknown
    time: 3 min
  - title: Group with Claude
    text: Paste the bank with the Lesson 2 prompt
    time: 2 min
  - title: Check the groups
    text: Merge topics that need the same page, split any that do two jobs
    time: 2 min
    who: you
  - title: Pick priority 1
    text: Most purchase-stage questions, some demand
    time: 1 min
    who: you
source: Exercise 2, steps 1 to 10
note: Collecting times are from the steps, the rest are estimates
:::

## If you get stuck

- **You have fewer than 40.** Text three customers: "What did you want to know before you hired us?"
- **The AI gives a question with no link.** Delete it. A question with no source may be made up.
- **Every topic looks like priority 1.** Pick the one closest to a sale.

## Done when

- [ ] Your `Question Bank` has at least 40 questions, each with a source
- [ ] Every question has a stage and a demand mark
- [ ] Your `Topic Map` has 5 to 8 topics, each with one main question and page
- [ ] One topic is marked priority 1

:::example
title: See an example result

Rolling Ledger collected 58 questions and kept 43 after removing duplicates and two Grok rows with dead links. Claude grouped them into 6 topics: truck and fuel deductions, tracking cash sales, choosing bookkeeping software, quarterly taxes for food truck owners, pricing food truck services, and hiring a first assistant. Priority 1 went to "choosing bookkeeping software" because it held 9 purchase-stage questions, including "QuickBooks or a food truck app?"

:::video
id: gf-ex2-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex2-reveal.mp4
captions: /learn/video/get-found/gf-ex2-reveal.vtt
poster: /learn/video/get-found/gf-ex2-reveal.jpg
transcript: Here's the Rolling Ledger result. Fifty-eight questions came in and forty-three stayed, every one with a source. Claude grouped them into six topics, and we merged two by hand. Priority one is choosing bookkeeping software, because it holds nine purchase-stage questions like "QuickBooks or a food truck app?" That's the page we'll brief and write in Module 2.
:::

:::figure
id: result
kind: bars
track: marketing
eyebrow: Example result · Rolling Ledger
title: "Rolling Ledger's topic map: 43 questions, 6 topics"
alt: Rolling Ledger's 43 questions in six topics. Choosing bookkeeping software has 9 questions and is priority 1 because they are purchase-stage questions. Quarterly taxes has 8, truck and fuel deductions 7, pricing food truck services 7, tracking cash sales 6, and hiring a first assistant 6.
unit: questions
items:
  - label: Choosing bookkeeping software
    value: 9
    key: true
    note: Priority 1, all purchase-stage, including "QuickBooks or a food truck app?"
  - label: Quarterly taxes for food truck owners
    value: 8
  - label: Truck and fuel deductions
    value: 7
  - label: Pricing food truck services
    value: 7
  - label: Tracking cash sales
    value: 6
  - label: Hiring a first assistant
    value: 6
takeaway: 58 questions collected, 43 kept after removing duplicates and two Grok rows with dead links.
source: Exercise 2, example result
note: Example business
:::

A patio builder's bank would fill fast: "How long does a paver patio last?", "Pavers or concrete?", "Do I need a permit?", "How soon can I park on a new driveway?"

A patio builder's bank would fill fast: "How long does a paver patio last?", "Pavers or concrete?", "Do I need a permit?", "How soon can I park on a new driveway?"
:::

:::coached
**For 1-on-1 coaching clients.** Map your whole market.

1. Grow the bank to 80 questions, with at least 20 at the comparison stage ("X vs Y", "best X for Y").
2. For your top three topics, search each main question in Google, ChatGPT and Perplexity, and note who answers it today.
3. Draft a 12-week publishing order for your topics.

**Bring to your session:** your question bank, topic map, the competitor notes and your publishing order.

**Your coach will:**
- Check that your topics match how your buyers decide
- Spot topics where a competitor is weak and you can win fast
- Agree your first three pages and their order
:::
