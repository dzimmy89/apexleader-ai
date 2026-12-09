---
module: 3
lesson_number: 10
course: get-found
template: v3
checked: 2026-12
needs: get-found/6
pairs: get-found/9
---

# Lesson 10: Pages That Get Cited

:::video
id: gf-l10-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l10-overview.mp4
captions: /learn/video/get-found/gf-l10-overview.vtt
poster: /learn/video/get-found/gf-l10-overview.jpg
transcript: When an assistant writes an answer, it looks for passages that settle a claim: a direct answer, a number, a clear comparison. Pages that say something specific get quoted. Pages that say what everyone says get skipped. In this lesson you'll learn the shape of a citable page, and build the two kinds that small businesses win with most: an honest comparison with real specifics, and a page of your own original data. A one-person company can't outspend anyone, but it can out-specific them.
:::

:::key-concept
A page gets quoted when it gives an AI assistant something it can stand behind. The answer comes in the first sentences. It has specifics: numbers, prices, dates and named options. Each section answers one smaller question. The author and the "last updated" date are easy to see. And it holds something nobody else has, such as your own numbers. A small business wins most often with two kinds of page: an honest comparison, and a page with its own data.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 10 of 12 · free
title: From general advice to a page an assistant can quote
alt: You start with pages of general advice that support no claim in particular. The lesson shows the shape of a citable page, builds an honest comparison page, and turns your own numbers into original data. You finish with pages that give assistants something specific to quote.
start:
  title: General advice
  text: It supports nothing in particular, so nothing cites it.
steps:
  - title: The shape of a citable page
    text: Answer first, one sub-question per section, specifics
  - title: An honest comparison page
    text: Real attributes, the date checked, fair to competitors
  - title: Original data
    text: Small, honest numbers nobody else has
end:
  big: Specifics
  text: The cheapest advantage a small business has.
source: Get Found, Lesson 10
note: Free to read
:::

## What you'll be able to do

- Spot what makes a passage easy to quote
- Reshape a page so each section answers one smaller question
- Build an honest comparison page with a table of specifics
- Publish numbers from your own business, safely

## Before you start

You need:

- One page you wrote in Lesson 6
- Claude
- About 40 minutes

## Why this matters

An assistant links only a few sources per answer. It picks the ones that back its sentences best.

A page of general advice backs nothing in particular. A table that says app A handles cash sales and app B does not, checked on a date, backs a precise claim.

One study of Bing's numbers found that a detailed comparison page earned most of one site's mentions in Copilot. It had prices, features and named sellers. Specifics are the cheapest edge a small business has.

## The shape of a page that gets quoted

1. **The question as the main heading**, in the buyer's words.
2. **The answer in two or three sentences**, before anything else. Someone who read only this would have the answer.
3. **One section per smaller question.** Put the answer at the top of each section.
4. **Specifics everywhere.** Numbers with units. Prices with dates. Named options. Real examples.
5. **A table** where you compare things on the same points.
6. **Author and date.** Who wrote it, why they know and when it was last checked.
7. **Sources** linked for any fact that is not yours.

All of this must be text on the page. Do not put key facts only in a picture or a video.

:::figure
id: anatomy
kind: annotated
track: marketing
eyebrow: Anatomy of a citable page
title: What gets quoted, line by line
alt: A citable page puts the buyer's question in the H1, a two or three sentence answer first, one sub-question per H2 with its answer at the top, specifics such as a price with a date, a comparison table in real HTML, and an author line with a last checked date and linked sources.
file: page outline
code: |
  # What bookkeeping software should a food truck owner use? [1]
  Short answer: two or three sentences a reader could stop at. [2]
  ## Which apps handle cash sales? [3]
  Answer first, then the detail.
  App A: fuel tracked automatically, $15 a month, checked 1 Nov 2026. [4]
  | App | Cash sales | Fuel | Quarterly estimates | Best for | [5]
  By the founder, 9 years keeping truck books. Last checked 1 Nov 2026. [6]
notes:
  - title: The question as the H1
    text: In the buyer's own words.
  - title: The answer first
    text: What gets quoted.
  - title: One sub-question per section
    text: Each H2 answers one thing, answer on top.
  - title: Specifics
    text: A price with a date, a number with a unit, named options.
  - title: A real table
    text: Text, not an image of a table.
  - title: Author, date, sources
    text: Who knows, when it was checked, links for facts that aren't yours.
takeaway: Keep key facts in text. Not only in images, video, or tabs that need a click.
source: Lesson 10, The shape of a citable page
note: Example app and price
:::

:::video
id: gf-l10-answer-first
kind: inline
status: paused
src: /learn/video/get-found/gf-l10-answer-first.mp4
captions: /learn/video/get-found/gf-l10-answer-first.vtt
poster: /learn/video/get-found/gf-l10-answer-first.jpg
transcript: Here's a Rolling Ledger page before and after. Before, the first paragraph talks about how busy food truck owners are. The answer is in paragraph four. After, the first two sentences say which app fits a food truck owner and why, with the price and date. Each section opens with its own answer. We asked Perplexity the same question a few weeks later, and the opening sentence was the passage it quoted.
:::

## Step 1: Fix your opening

1. Open your page from Lesson 6.
2. Read only the first two sentences.
3. Ask: do they fully answer the main question, with at least one specific?
4. If not, rewrite them now.

You should have an opening that would make sense quoted alone.

## Step 2: Build an honest comparison

Buyers ask assistants "X or Y?" and "best X for Y" all the time. A comparison page answers that. It gets quoted when it is specific and fair.

- **Compare on what buyers decide on.** Use your question list, not what flatters you.
- **One row per option, one column per point.** Give units and the date you checked.
- **Include yourself honestly.** Say who each option is best for, even when it is not you.
- **Link each seller's pricing page.** Check the prices again when you refresh.

Paste the sellers' pricing pages into Claude with this:

```text
Build a comparison table for "[question]". Options: [list, including us].
Attributes: [the 4 to 6 things buyers decide on]. Use only facts from the
sources I paste below and our own product facts. Add a "Best for" row.
Write "not stated" where a source doesn't say. Add the date checked.
Then write a 2-sentence verdict per type of buyer. Be fair to competitors.
```

You should see a table and a short verdict for each kind of buyer.

Check every cell against the seller's own page before you publish. One wrong fact about a competitor costs you more trust than the page will ever earn.

:::figure
id: comparison
kind: checklist
track: marketing
eyebrow: The honest comparison page
title: Five rules that keep a comparison citable
alt: Compare on what buyers decide on, not what flatters you. One row per option and one column per attribute, with units and the date checked. Include yourself honestly with who each option is best for. Link every vendor's pricing page. Write not stated where a source doesn't say.
items:
  - title: Buyers' attributes, not flattering ones
    text: From your question bank
  - title: One row per option, units and date
    text: One column per attribute
  - title: Include yourself honestly
    text: Say who each option is best for, even when it isn't you
  - title: Link each vendor's pricing page
    text: Re-check when you refresh
  - title: '"Not stated" beats a guess'
    text: One wrong fact about a competitor costs more than it earns
    status: ask
    tag: Always
source: Lesson 10, The honest comparison page
:::

## Step 3: Publish your own numbers

Assistants and reporters love numbers nobody else has. You have some.

- **From your work:** "Across 40 trucks, month-end close took a median of 6 hours before switching and 1.8 after."
- **From a small survey:** ask 50 customers three questions. Publish the results and how you asked.
- **From a test:** time five tools doing the same task. Publish how you tested and what you found.

Follow four rules. Get consent. Never publish anything that could identify a customer without their say-so. Say how many people or cases the number covers. Say in one sentence how you got it.

Small, honest numbers beat big, vague claims.

:::figure
id: original-data
kind: cards
track: marketing
eyebrow: Original data
title: Three kinds of numbers nobody else has
alt: Three sources of original data. Your operations, such as a median month-end close of 6 hours before switching and 1.8 after across 40 trucks. A small survey of 50 customers with three questions. A benchmark timing five tools on the same task. Each needs consent, a count and a one-line method.
items:
  - title: Your operations
    text: '"Across 40 trucks, month-end close took a median of 6 hours before switching and 1.8 after."'
    icon: chart-no-axes-column
    key: true
  - title: A small survey
    text: Three questions to 50 customers, published with the method
    icon: clipboard-list
  - title: A benchmark
    text: Five tools timed on the same task, method included
    icon: timer
action: Get consent, never identify a customer without permission, say how many cases the number covers, and describe the method in a sentence.
source: Lesson 10, Original data
:::

:::figure
id: vague
kind: compare
track: marketing
eyebrow: Vague versus specific
title: Which sentence would an assistant quote?
alt: A vague sentence saying many apps can help food truck owners with taxes and are affordable gets skipped. A specific one saying App A tracks fuel and mileage automatically and costs 15 dollars a month, checked on 1 November 2026, while App B needs manual entries, gets cited.
before:
  label: Skipped
  title: '"Many apps can help food truck owners with taxes and are affordable."'
  items:
    - No app named
    - No feature, no price, no date
after:
  label: Cited
  title: '"App A tracks fuel and mileage automatically and costs $15 a month (checked 1 Nov 2026). App B needs manual entries."'
  items:
    - Named options
    - A feature, a price and the date checked
    - A precise claim an answer can stand behind
source: Lesson 10
note: Example apps
:::

:::video
id: gf-l10-comparison-table
kind: inline
status: paused
src: /learn/video/get-found/gf-l10-comparison-table.mp4
captions: /learn/video/get-found/gf-l10-comparison-table.vtt
poster: /learn/video/get-found/gf-l10-comparison-table.jpg
transcript: Now the comparison table. We give Claude the four apps' pricing and feature pages and our own facts. It builds a table on cash sales, fuel, quarterly estimates and price, with "not stated" where a vendor doesn't say. Then we check every cell against the vendor pages ourselves, fix one wrong price, and add the date checked. The verdict names the best fit for single-truck, multi-truck and catering owners, and for one of them, it isn't us.
:::

## Step 4: Make it clear to machines too

Ask your AI builder to do three things in one pull request:

- Add Article structured data with the author and the date, matching what the page shows. Lesson 3 covers this.
- Make every table a real table, not a picture of one.
- Keep the page's address the same. Refresh the page. Do not publish a new "2027 edition" copy.

You should see a pull request that touches only that page.

:::warning
Never invent numbers, quotes or "studies" to look quotable. Never publish a false claim about a competitor. Assistants and readers both check, and a false claim about a rival can bring a legal complaint. If you cannot confirm a cell, write "not stated".
:::

:::try-it
Take your main page from Exercise 6 and read only its first two sentences. Do they fully answer the main question, with at least one specific? If not, rewrite them now.
:::

## If it goes wrong

- **Claude filled a cell you cannot confirm.** Change it to "not stated".
- **The table makes you look worse than a rival on one point.** Leave it. That honesty is why people trust the rest.
- **You have no numbers of your own.** Start counting one thing this month: jobs, hours saved or days to finish.
- **The comparison is out of date in three months.** Add it to your refresh list from Lesson 7.

:::checkpoint
Q: Which passage is most likely to be cited by an assistant?
- [ ] "There are lots of great options, and the best one depends on your needs."
- [x] "For food truck owners, App A is the best fit: it logs fuel and mileage automatically and costs $15 a month (checked November 2026)."
- [ ] "Click here to learn more about our amazing app."
Why: It answers directly with specifics an assistant can stand behind: who it's for, the feature, the price and the date.
:::

:::takeaways
- Put the answer first. Then give one smaller question per section, as text.
- Specifics win: numbers, prices with dates, named options and tables.
- Honest comparisons and your own numbers are a small business's best bets.
- Check every fact, most of all about competitors. Write "not stated" when unsure.
:::

## Go deeper

- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) - original information and first-hand knowledge
- [What 20,000 Copilot citations taught us](https://www.searchinfluence.com/blog/bing-ai-performance-report-copilot-citations/) - why one specific comparison page won most of a site's mentions
- [Google: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article) - labels for author and date
