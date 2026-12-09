---
module: 1
lesson_number: 2
course: get-found
template: v3
checked: 2026-12
needs: get-found/1
pairs: validate-the-idea/1, ai-marketing/1
---

# Lesson 2: Find the Questions Buyers Ask

:::video
id: gf-l2-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l2-overview.mp4
captions: /learn/video/get-found/gf-l2-overview.vtt
poster: /learn/video/get-found/gf-l2-overview.jpg
transcript: People don't search in keywords anymore. They ask full questions, to Google and even more to AI assistants. So your research starts with the questions real buyers ask, in your inbox, your sales calls, Reddit threads and People Also Ask boxes. Then you check which ones have search demand, and group them into topics, so one strong page answers a whole family of questions. In this lesson you'll build a question bank and a topic map with Claude, Grok and free Google tools.
:::

:::key-concept
A keyword is a short label. A question is what a buyer really types or asks. Start from real questions. Then check that people search for them. Then group them. Each group gets one main page that answers the big question, plus a few smaller pages for the narrow ones. Do not make a page for every wording of the same question. Google treats that as spam.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 2 of 12 · 13 min read · 45 min exercise
title: From guessing what to write to a topic map built from real questions
alt: You start with a guess about what to write. You collect about 60 real buyer questions from five free sources, check rough demand, and group them with Claude. You finish with a topic map of about 40 sourced questions sorted into 5 to 8 main pages.
start:
  title: A blank page and a guess
  text: Posts get written and nobody comes, because nobody checked what buyers actually ask.
steps:
  - title: Collect about 60 real questions
    text: Inbox and calls, Search Console, People Also Ask, Reddit and X, competitor reviews
  - title: Check demand, roughly
    text: Mark each one High, Some or Unknown with free Google tools
  - title: Group them with Claude
    text: One main page per topic, plus 2 to 4 supporting questions
end:
  big: 5 to 8 topics
  text: About 40 real buyer questions, each with a source, sorted into the pages worth writing first.
source: Get Found, Lesson 2
note: Free to read
:::

## What you'll be able to do

- Collect real buyer questions from five free places
- Use Claude to find more, without inventing any
- Check rough demand with free tools
- Group the questions into a topic map, with one main page per topic

## Before you start

You need:

- Your email inbox and any notes from sales calls
- Claude, and a spreadsheet
- Search Console from Lesson 1. It helps, but a new site can skip it.
- About 40 minutes

## Why this matters

Most owners guess what to write. Then they wonder why nobody comes.

The questions your buyers ask are already written down. They are in emails to you, in reviews of your competitors and in online forums. Answering them well is the whole game, for search and for AI answers.

AI assistants get long, specific questions. The narrow, honest question a buyer asks is often easier to win than the short, crowded keyword.

## Step 1: Collect real questions

Open a new sheet with three columns: Question, Where it came from, Demand. Then work down this table.

| Source | How to collect | What it's best for |
|---|---|---|
| Your inbox and sales calls | Search email for "?" from prospects, and pull questions from call notes | The exact words buyers use, and the questions just before buying |
| Search Console queries | Performance → Queries, filtered to queries containing who, what, how, can, does | What already shows your site, often on page two |
| People Also Ask and autocomplete | Search your main topic in Google and open every question box | Questions Google sees often, and how they branch |
| Reddit, forums and X | Search `site:reddit.com your topic`, or ask Grok to search X and the web | Frustrations, comparisons, and the words people use when they complain |
| Competitor reviews | Read 2- and 3-star reviews of the tools your buyers use today | Gaps your page can fill |

You should have 20 or more questions in your sheet, each with its source.

:::figure
id: funnel
kind: funnel
track: marketing
eyebrow: Marketing · the question bank
title: Questions in, topics out
alt: Collect about 60 questions from five sources, clean them down to about 40 real questions with links, and group them into 5 to 8 topics, each with one main page.
sources:
  - {label: Inbox and calls, icon: inbox}
  - {label: Search Console, icon: chart-column}
  - {label: People Also Ask, icon: search}
  - {label: Reddit and X, icon: message-square}
  - {label: 2 and 3 star reviews, icon: star}
stages:
  - {n: "~60", label: raw questions, note: about 35 minutes across the five sources}
  - {n: "~40", label: real questions, note: duplicates and dead links removed}
  - {n: "5-8", label: topics, note: one main page each}
takeaway: Most of the work is collecting. Cleaning and grouping take minutes once the questions are in one sheet.
source: Lesson 2, Five places real questions live
:::

:::video
id: gf-l2-where-questions-live
kind: inline
status: paused
src: /learn/video/get-found/gf-l2-where-questions-live.mp4
captions: /learn/video/get-found/gf-l2-where-questions-live.vtt
poster: /learn/video/get-found/gf-l2-where-questions-live.jpg
transcript: Let's collect questions for Rolling Ledger. Our inbox has twelve, like "can I deduct my food truck?" Search Console shows eight we already appear for on page two. People Also Ask adds a branch of tax questions. Grok searches X and Reddit and finds food truck owners complaining about tracking cash sales and card payouts, with links to each post. Every question keeps its source, so nothing in the bank is made up.
:::

## Step 2: Use AI to find more, not to invent

Claude can search the web and read many pages. It is good at finding questions. It must not make them up. Ask for a link every time.

1. In Claude, turn on web search or Research.
2. Paste this, with your own details in the brackets:

```text
Search Reddit, X and industry forums for questions that [customer type]
ask about [your topic] in the last 12 months. Return a table: question
in the person's own words | link to where it was asked | date. Only
include questions you can link to. No paraphrased or invented questions.
```

You should see a table where every row has a link.

:::figure
id: prompt
kind: annotated
track: marketing
eyebrow: Prompt for Grok or Claude Research
title: Why each part of the search prompt is there
alt: The search prompt names the buyer and topic, asks for questions from the last 12 months in the buyer's own words with a link and date, and forbids any question it can't link to.
file: question-search prompt
code: |
  Search Reddit, X and industry forums for questions that [customer type] [1]
  ask about [your topic] in the last 12 months. Return a table: question [2]
  in the person's own words | link to where it was asked | date. Only
  include questions you can link to. No paraphrased or invented questions. [3]
notes:
  - title: Who and what
    text: Naming the buyer and the topic points the search at their forums, not yours.
  - title: Recent, in their words
    text: 12 months keeps it current. Their exact words become your page headings later.
  - title: The rule that stops invention
    text: No link, no row. AI is good at finding questions and just as good at making them up.
action: Open two or three links yourself. If a link doesn't show the question, delete the row.
source: Lesson 2, Use AI to find more
:::

3. Open two or three of the links yourself. If a link does not show the question, delete the row.
4. Add the rows that pass to your sheet.

## Step 3: Check demand, roughly

You do not need exact numbers. You need to know which questions many people ask and which are only yours.

- **Search Console** is your best signal. It shows real searches that led to your own site.
- **[Google Keyword Planner](https://ads.google.com/home/tools/keyword-planner/)** is free with a Google Ads account. It shows ranges such as "100 to 1K". That is enough.
- **People Also Ask** boxes on Google show that Google sees a question often.

Mark each question High, Some or Unknown in the Demand column.

Do not throw out an Unknown question that came from a real buyer. AI assistants get long questions that never show up in keyword tools.

:::figure
id: demand
kind: table
track: marketing
eyebrow: Example rows · Rolling Ledger
title: Four rows from the bank, with demand marked
alt: Four example questions from Rolling Ledger's bank, each with its source, buying stage, the demand signal found and the mark given. The question nobody's keyword tool shows is marked Unknown and kept.
columns: Question | Source | Stage | Demand signal | Mark
rows:
  - Can food truck owners deduct their truck? | Email from a prospect | Problem | People Also Ask box | High
  - QuickBooks or a food truck app? | Reddit thread | Comparison | Keyword Planner 100 to 1K | High
  - How do I track cash sales at events? | Sales call notes | Problem | 40 impressions in Search Console | Some
  - Is there bookkeeping software that handles tips? | 2 star competitor review | Purchase | Not in any keyword tool | Unknown
highlight: 3
takeaway: Keyword tools miss the long, specific questions buyers ask AI assistants, so a real question with no data still counts.
action: Keep Unknown rows that came from real buyers. Only delete questions nobody actually asked.
source: Lesson 2, Check demand, roughly
note: Example rows and numbers
:::

## Step 4: Group into a topic map

A topic map has one row per topic. Each row holds the main question, the page that answers it and the smaller questions under it.

Paste your sheet into Claude with this:

```text
Here is our question bank (pasted below, with sources). Group the questions
into 5 to 8 topics. For each topic give: a main question that a single page
can answer well, 2 to 4 supporting questions that need their own short page
or a section of the main page, and which questions are near-duplicates that
belong on the same page. Don't add questions that aren't in the bank.
```

You should see five to eight topics, each with a main question and a few smaller ones. Save it. Lesson 5 turns each topic into a page plan.

:::figure
id: cluster
kind: org
track: marketing
eyebrow: One topic from the map · Rolling Ledger example
title: One main page, a few supporting questions, no duplicates
alt: A topic cluster. The main page answers whether a food truck owner can deduct the truck. A near-duplicate question becomes a line on the same page. Three narrower questions become sections or short supporting pages linked to it.
top:
  title: "Main page: Can a food truck owner deduct the truck?"
  text: The big question one strong page answers
  icon: file-text
nodes:
  - role: Same question, other words
    name: Is a food truck tax deductible?
    text: Answered on the main page
    gate: No new page
    tone: muted
  - role: Supporting
    name: Mileage or actual costs for a truck?
    text: Needs its own worked example
    gate: Short linked page
  - role: Supporting
    name: Can I deduct generator fuel?
    text: Narrow enough to sit under the main answer
    gate: Section of main page
  - role: Supporting
    name: What records do I need to keep?
    text: Asked just before buying software
    gate: Short linked page
takeaway: Three ways of asking the same thing still get one page. Google understands synonyms.
source: Lesson 2, Group into a topic map
note: Example topic
:::

:::video
id: gf-l2-clustering
kind: inline
status: paused
src: /learn/video/get-found/gf-l2-clustering.mp4
captions: /learn/video/get-found/gf-l2-clustering.vtt
poster: /learn/video/get-found/gf-l2-clustering.jpg
transcript: Now Claude groups forty questions into six topics. "Can I deduct my truck", "is fuel deductible for food truck owners" and "truck expenses for food truck owners" become one topic with one main page, because they're the same question in different words. A comparison topic, "QuickBooks or a food truck app", gets its own page. We check every grouping, merge one more pair by hand, and the topic map is ready for Lesson 5.
:::

:::warning
Do not plan a page for every wording of a question. Google says it understands words that mean the same thing. It also says that mass-producing pages for small differences can break its spam rules. One strong page per topic beats ten thin ones.
:::

:::try-it
Open your email for the last three months and search for "?". Copy every question a prospect or customer asked into a sheet. Most owners find 15 or more in ten minutes.
:::

## If it goes wrong

- **Your inbox has few questions.** Read competitor reviews and forums first. Or ask your next three customers what they searched for.
- **Claude's links do not show the question.** Delete those rows. Ask again and say: "Quote the exact sentence from each page."
- **Keyword Planner asks you to start an ad.** Look for the link to skip ad setup, or switch to expert mode. You do not have to pay.
- **Claude made 20 topics.** Say: "Merge these into eight at most."

:::checkpoint
Q: Three questions in your bank are "Can food truck owners deduct their truck?", "Is a food truck tax deductible?" and "Truck write-off for food truck owners". How many pages should they get?
- [x] One page that answers all three
- [ ] Three pages, one per question
- [ ] None, because they have low search volume
Why: They're the same question in different words. Google understands synonyms, and one strong page serves the topic better than three thin ones.
:::

:::takeaways
- Start from real questions with sources, not invented keywords.
- Claude is good at finding questions. Make it link to every one.
- Rough demand is enough.
- Group questions into topics. One main page per topic, never one page per wording.
:::

## Go deeper

- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) - what Google's ranking systems reward
- [Google: Spam policies, scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content) - what not to mass-produce
- [Google Keyword Planner](https://ads.google.com/home/tools/keyword-planner/) - free demand ranges with a Google Ads account
