---
module: 3
lesson_number: 12
course: get-found
template: v3
checked: 2026-12
needs: get-found/9
pairs: get-found/8, ai-marketing/2
---

# Lesson 12: Measure AI Visibility

:::video
id: gf-l12-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l12-overview.mp4
captions: /learn/video/get-found/gf-l12-overview.vtt
poster: /learn/video/get-found/gf-l12-overview.jpg
transcript: You can't see inside ChatGPT or Gemini, but you can measure enough to make good decisions. Four free sources cover most of it: a fixed panel of buyer questions you ask the assistants every month, Search Console's Generative AI report, Bing's AI Performance report, and AI referrals in your analytics. Paid trackers automate the panel when it gets big. In this lesson you'll build one dashboard from all four, and decide whether a paid tracker is worth it yet.
:::

:::key-concept
AI visibility is how often AI assistants mention you, link to you and send you visitors, for the questions your buyers ask. Measure it from four places. A fixed list of questions you ask every month. Google's AI report in Search Console. Bing's AI report. Visits from AI assistants in your site's visitor numbers. Answers change from one run to the next, so watch trends over months, not single answers.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 12 of 12 · free
title: From guessing about GEO to a monthly dashboard you trust
alt: You start unable to tell whether any GEO work is paying off. The lesson builds a monthly prompt panel, adds the two free AI reports and AI referrals in analytics, and decides when a paid tracker is worth it. You finish with one monthly dashboard read as trends, not single answers.
start:
  title: Guessing, and buying tools
  text: No way to tell which pages and mentions move citations.
steps:
  - title: A prompt panel
    text: The same 10 to 20 questions, five assistants, every month
  - title: The free reports and referrals
    text: Search Console, Bing AI Performance, analytics
  - title: Decide on a paid tracker
    text: Only when the panel stops fitting in an hour
end:
  big: One hour a month
  text: A dashboard read as trends over months.
source: Get Found, Lesson 12
note: Free to read
:::

## What you'll be able to do

- Build a fixed question list and run it the same way each month
- Read the two free AI reports side by side
- Find visits from AI assistants in your visitor numbers
- Decide whether to pay for a tracker, and which one

## Before you start

You need:

- 10 to 20 buyer questions, from Lesson 2
- Search Console and Bing Webmaster Tools, from Lesson 1
- A spreadsheet
- About 45 minutes the first time, then an hour a month

## Why this matters

Without measuring, this work turns into guessing and buying tools. With a simple monthly sheet, you see which pages and mentions really move the numbers. You stop spending time on what does not.

It also protects you from sellers. Google says no outside tool can see inside its ranking or AI systems. Any tracker's numbers are samples, not truth.

## Step 1: Build your question list

People call this a prompt panel. It is a fixed list of buyer questions that you ask each assistant the same way every month.

1. In a sheet, list 10 to 20 questions. Mix early questions, comparisons and ready-to-buy questions.
2. Add columns: Assistant, Mentioned (yes or no), Linked (yes or no), Place in the answer, Who else was named.
3. Open a fresh chat in ChatGPT with search on. Ask the first question. Fill in the row.
4. Repeat in Gemini, Perplexity, Claude with web search on, and Copilot.

You should have one filled row for each question and each assistant.

Five rules make the list a real measure:

- **Use the same wording every time.** Change a question and you have started a new series.
- **Use a fresh chat** each time, so old chats do not bend the result.
- **Use the same five assistants.**
- **Run each question twice** if you can. Answers vary.
- **Trust only a change that holds for two months.**

:::figure
id: panel
kind: checklist
track: marketing
eyebrow: Source 1 · the prompt panel
title: Five rules that make a panel a measurement
alt: A prompt panel uses 10 to 20 questions from your bank across stages, the same wording every time, five assistants, fresh sessions with memory off, and records whether you were mentioned, linked, where in the answer and who else was cited. Only trust a change that holds for two months.
items:
  - title: 10 to 20 questions
    text: Problem, comparison and purchase stages
  - title: The same wording every time
    text: New wording starts a new series
  - title: Five assistants
    text: ChatGPT, Gemini, Perplexity, Claude, Copilot
  - title: Fresh sessions
    text: Signed out or memory off
  - title: Record four things
    text: Mentioned, linked, position, who else was cited
action: Run each question twice if you can. Trust a change only when it holds for two months.
source: Lesson 12, Source 1
:::

## Step 2: Read the free AI reports

| Report | What it shows | What it doesn't |
|---|---|---|
| Search Console: Generative AI performance (June 2026) | Impressions for your pages in AI Overviews, AI Mode and Discover AI features, by page, country, device and date | Which question was asked; other assistants |
| Search Console: Performance (Web) | Clicks from AI Overviews and AI Mode, counted with normal web clicks | AI clicks on their own |
| Bing Webmaster Tools: AI Performance (Feb 2026) | Citations in Copilot and Bing AI answers, cited pages, and grounding queries | Clicks; other assistants |

Each month, put them side by side. Which pages showed up more in Google's AI answers? Which were quoted more by Bing?

When both move for the same page, it is likely the page and not chance.

:::figure
id: sources
kind: org
track: marketing
eyebrow: Four sources, one picture
title: Everything feeds one monthly dashboard
alt: Four sources feed one monthly dashboard. The prompt panel shows mentions and links across five assistants. Search Console's Generative AI report shows impressions in AI Overviews, AI Mode and Discover. Bing AI Performance shows Copilot citations and grounding queries. Analytics shows visits from assistant referrers.
top:
  title: Monthly AI-visibility dashboard
  text: Trends over months, not single answers
  icon: layout-dashboard
nodes:
  - role: Source 1
    name: Prompt panel
    text: Mentions and links across five assistants
    gate: You run it
  - role: Source 2
    name: Search Console, Generative AI
    text: Impressions in AI Overviews, AI Mode, Discover
    gate: Free
  - role: Source 3
    name: Bing AI Performance
    text: Copilot citations and grounding queries
    gate: Free
  - role: Source 4
    name: Analytics referrals
    text: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai
    gate: Undercounts
takeaway: When Google AI impressions and Bing citations both move for the same page, it's probably the page, not noise.
source: Lesson 12, Sources 1 to 4
:::

:::video
id: gf-l12-prompt-panel
kind: inline
status: paused
src: /learn/video/get-found/gf-l12-prompt-panel.mp4
captions: /learn/video/get-found/gf-l12-prompt-panel.vtt
poster: /learn/video/get-found/gf-l12-prompt-panel.jpg
transcript: Here's the Rolling Ledger panel run. Twelve questions, five assistants, fresh sessions, same wording as last month. For "best bookkeeping app for a food truck owner", Perplexity now cites the comparison page, and ChatGPT mentions Rolling Ledger without a link. Gemini and Claude don't mention it yet. Each answer goes into the sheet as a row: mentioned, linked, position, and who else was cited. It takes about forty minutes a month.
:::

## Step 3: Find AI visits in your visitor numbers

When an assistant sends someone to your site, your visitor tool usually records where they came from.

1. Open Google Analytics, if your site uses it.
2. Open the traffic acquisition report. Show **Session source**.
3. Look for `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com` and `claude.ai`.

You should see a row for each assistant that has sent you a visitor.

Some AI visits arrive with no source and get counted as direct visits. So this number runs low. It is still your best sign of which assistants send people who go on to do something, such as book a call.

## Step 4: Decide about a paid tracker

A paid tracker runs your question list for you every day and charts the results. These were the entry prices in late 2026. Check before you buy.

| Tracker | Entry plan | What it covers |
|---|---|---|
| [Otterly.AI](https://otterly.ai/) | Lite, $29/mo, 15 prompts | ChatGPT, Google AI Overviews, Perplexity and Copilot; others as paid add-ons |
| [Peec AI](https://peec.ai/) | About $95/mo, 50 prompts | 3 assistants of your choice, with citation sources |
| [Semrush AI Visibility Toolkit](https://www.semrush.com/) | $99/mo per domain, 25 prompts | ChatGPT, AI Overviews, Gemini and Perplexity |
| [Ahrefs Brand Radar](https://ahrefs.com/) | With Ahrefs Lite at $129/mo, 5 custom prompts | AI Overviews, AI Mode, Gemini, ChatGPT, Perplexity and Copilot |

A simple rule for a one-person company: **stay with the hand-run list until it no longer fits in an hour a month.** That is usually past about 20 questions, or when you need daily numbers for a launch.

Then start with the cheapest tracker that covers the assistants your buyers use. Keep running five of your questions by hand to check it.

:::figure
id: trackers
kind: picker
track: marketing
eyebrow: Paid trackers · as of November 2026
title: Stay manual, or pay for a tracker?
alt: Stay manual until the panel no longer fits in an hour a month, usually past about 20 questions. Then the entry plans are Otterly.AI Lite at 29 dollars a month for 15 prompts, Peec AI at about 95 dollars for 50 prompts, Semrush AI Visibility Toolkit at 99 dollars per domain for 25 prompts, and Ahrefs Brand Radar with Ahrefs Lite at 129 dollars for 5 custom prompts.
question: Stay manual until the panel stops fitting in an hour a month
options:
  - name: Manual panel
    tag: Start here
    when: you have up to about 20 questions
    text: $0, an hour a month, and you see every answer yourself
    pick: true
  - name: Otterly.AI Lite
    when: you want the cheapest automated panel
    text: $29/mo, 15 prompts. ChatGPT, AI Overviews, Perplexity, Copilot
  - name: Peec AI
    when: you want citation sources for 3 assistants
    text: About $95/mo, 50 prompts
  - name: Semrush AI Visibility Toolkit
    when: you want Gemini covered too
    text: $99/mo per domain, 25 prompts
  - name: Ahrefs Brand Radar
    when: you already pay for Ahrefs Lite
    text: With Lite at $129/mo, 5 custom prompts, six assistants
action: Whatever you buy, keep running five panel questions by hand to check it. No tracker can see inside the assistants.
source: Lesson 12, Do you need a paid tracker?
asof: Nov 2026
:::

## Step 5: Put it on one page

Make one sheet tab with four blocks: your question list results, Google's AI numbers, Bing's AI numbers and AI visits. Add one line: what you will do next month.

You should have a one-page view you can update in an hour.

:::figure
id: dashboard
kind: cards
track: marketing
eyebrow: The monthly dashboard
title: Four blocks and one note, on one page
alt: The monthly dashboard has four blocks. The panel score, mentions and links out of 60 answers for 12 questions across 5 assistants, with a three-month trend. Google AI impressions for the top 5 pages. Bing citations and top grounding queries. AI referral visits by assistant with trial sign-ups. A note records what changed this month.
items:
  - title: Panel score
    text: Mentions and links out of 60 answers (12 questions x 5 assistants), three-month trend
    icon: message-square-quote
  - title: Google AI impressions
    text: Your top 5 pages
    icon: search
  - title: Bing citations
    text: Plus the top grounding queries
    icon: quote
  - title: AI referral visits
    text: By assistant, with trial sign-ups
    icon: mouse-pointer-click
  - title: What we changed this month
    text: So next month you can tell what moved the numbers
    icon: notebook-pen
    key: true
action: Act only on changes that hold for two monthly runs and show up in more than one source.
source: Lesson 12
:::

:::video
id: gf-l12-free-reports
kind: inline
status: paused
src: /learn/video/get-found/gf-l12-free-reports.mp4
captions: /learn/video/get-found/gf-l12-free-reports.vtt
poster: /learn/video/get-found/gf-l12-free-reports.jpg
transcript: Now the free reports side by side. Search Console's Generative AI report shows the comparison page gaining impressions in AI Mode since it went live. Bing's AI Performance shows Copilot citing the same page, with grounding queries like "bookkeeping app for food trucks fuel". Analytics shows eleven visits from perplexity.ai and four trial sign-ups. Same page, three signals. That's the change worth repeating.
:::

:::warning
Do not change your site every time one answer changes. Answers vary from run to run and from day to day. Act on a change that holds for at least two monthly runs and shows up in more than one of your four places.
:::

:::try-it
Open your visitor numbers and look for `chatgpt.com` and `perplexity.ai` as a source over the last 90 days. Which pages did those visitors land on?
:::

## If it goes wrong

- **No assistant mentions you.** That is a normal starting point. It is your baseline. Go back to Lessons 10 and 11.
- **The answers differ each time you ask.** That is expected. Run each question twice and record both.
- **You have no Generative AI report.** Google has not turned it on for your site yet. Use the other three places.
- **Your site has no visitor tool.** Ask your AI builder to add one in a pull request. Skip step 3 for now.

:::checkpoint
Q: A vendor says its tracker shows "exactly how Google's AI ranks you". What should you think?
- [ ] It's probably right, since it costs money
- [x] Be sceptical. Google says no third-party tool has access to its internal ranking or AI systems; trackers sample answers
- [ ] Only trust it if it covers more assistants
Why: Trackers run prompts and record answers, like your panel but at scale. That's useful, but it's a sample, not a view inside Google.
:::

:::checkpoint
Q: When does a paid tracker start to make sense for a solo founder?
- [ ] From day one, before running any panel by hand
- [x] When the panel no longer fits in about an hour a month, or you need daily data, such as around a launch
- [ ] Never, because the free reports cover everything
Why: The manual panel teaches you what matters and costs nothing. A tracker pays off once the panel is too big to run by hand.
:::

:::takeaways
- Measure from four places: your question list, Google's AI report, Bing's AI report and AI visits.
- Keep the wording fixed. Read trends over months.
- Act on a change that holds for two runs and shows up in more than one place.
- Run the list by hand until it no longer fits in an hour. Then pick the cheapest tracker that covers your buyers' assistants.
:::

## Go deeper

- [Google: Search Generative AI performance reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) - what the Search Console report shows
- [Bing's AI Performance dashboard](https://explodingtopics.com/blog/bing-ai-performance) - what its numbers mean
- [AI visibility tools pricing compared](https://www.get-ryze.ai/blog/ai-visibility-tools-pricing-compared-2026) - entry prices and question allowances
- [Semrush AI Toolkit vs Ahrefs Brand Radar](https://resources.rework.com/tools/aeo-ai-visibility/semrush-ai-toolkit-vs-ahrefs-brand-radar) - a price comparison
