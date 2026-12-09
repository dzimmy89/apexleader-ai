---
module: 3
lesson_number: 12
course: get-found
template: v2
checked: 2026-12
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
AI visibility is how often assistants mention, cite and send visitors to you for the questions your buyers ask. Measure it from four sources: a prompt panel (the same questions, asked the same way, every month), Search Console's Generative AI performance report, Bing Webmaster Tools' AI Performance report, and AI-assistant referrals in your analytics. Answers vary from run to run, so watch trends over months, not single answers. Paid trackers run the panel for you at scale; none can see inside the assistants' systems.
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

- Build a prompt panel and run it consistently
- Read the two free AI reports side by side
- Find AI-assistant visits in your analytics
- Decide whether, and which, paid tracker to use

## Why this matters

Without measurement, GEO turns into guessing and buying tools. With a simple monthly dashboard you'll see which pages and mentions actually move citations, and you'll stop spending time on what doesn't. It also protects you from vendors: Google says no third-party tool has access to its internal ranking or AI systems, so any tracker's numbers are samples, not truth.

## Source 1: the prompt panel

A prompt panel is a fixed list of buyer questions you ask each assistant the same way every month. You started one in AI Marketing Exercise 2. Make it a measurement tool:

- **10 to 20 questions** across problem, comparison and purchase stages, from your question bank.
- **The same wording every time.** Change a question and you've started a new series.
- **Five assistants:** ChatGPT (search on), Gemini, Perplexity, Claude (web search on) and Copilot. Add Google AI Mode if your buyers use it.
- **Fresh sessions,** signed out or with memory off where you can, so past chats don't skew results.
- **Record:** mentioned (Y/N), linked (Y/N), position in the answer (first, middle, last), and who else was cited.

Answers vary between runs. Run each question twice if you can, and only trust a change that holds for two months.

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

## Source 2 and 3: the free AI reports

| Report | What it shows | What it doesn't |
|---|---|---|
| Search Console: Generative AI performance (June 2026) | Impressions for your pages in AI Overviews, AI Mode and Discover AI features, by page, country, device and date | Which question was asked; other assistants |
| Search Console: Performance (Web) | Clicks from AI Overviews and AI Mode, counted with normal web clicks | AI clicks on their own |
| Bing Webmaster Tools: AI Performance (Feb 2026) | Citations in Copilot and Bing AI answers, cited pages, and grounding queries | Clicks; other assistants |

Put them side by side each month: which pages gained AI impressions in Google, and which gained citations in Bing. When both move for the same page, it's probably the page, not noise.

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

## Source 4: AI referrals in analytics

When an assistant sends someone to your site, analytics usually records the referrer. In Google Analytics, open the traffic acquisition report, show **Session source**, and look for sources such as `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com` and `claude.ai`. ChatGPT adds `utm_source=chatgpt.com` to many of the links it shows.

Some AI visits arrive with no referrer and show up as direct traffic, so this undercounts. It's still the best signal of which assistants send people who actually do something, such as start a trial.

## Do you need a paid tracker?

Paid trackers run your prompt panel automatically, every day, across assistants, and chart mentions, citations and competitors. Entry prices as of November 2026 (check before you buy):

| Tracker | Entry plan | What it covers |
|---|---|---|
| [Otterly.AI](https://otterly.ai/) | Lite, $29/mo, 15 prompts | ChatGPT, Google AI Overviews, Perplexity and Copilot; others as paid add-ons |
| [Peec AI](https://peec.ai/) | About $95/mo, 50 prompts | 3 assistants of your choice, with citation sources |
| [Semrush AI Visibility Toolkit](https://www.semrush.com/) | $99/mo per domain, 25 prompts | ChatGPT, AI Overviews, Gemini and Perplexity |
| [Ahrefs Brand Radar](https://ahrefs.com/) | With Ahrefs Lite at $129/mo, 5 custom prompts | AI Overviews, AI Mode, Gemini, ChatGPT, Perplexity and Copilot |

A simple rule for a one-person company: **stay manual until the panel stops fitting in an hour a month,** usually past about 20 questions, or until you need daily data for a launch. Then start with the cheapest tracker that covers the assistants your buyers use, and keep running five of your panel questions by hand to check it.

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
Don't change your site every time one answer changes. Assistant answers vary from run to run and day to day. Act on changes that hold for at least two monthly runs and show up in more than one source.
:::

:::try-it
Open your analytics and filter session source for `chatgpt.com` and `perplexity.ai` over the last 90 days. Which landing pages did those visitors arrive on?
:::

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
- Measure AI visibility from four sources: prompt panel, Search Console's Generative AI report, Bing's AI Performance and analytics referrals.
- Keep the panel's wording fixed and read trends over months.
- Act on changes that hold for two runs and show up in more than one source.
- Stay manual until the panel stops fitting in an hour; then pick the cheapest tracker that covers your buyers' assistants.
:::

## Go deeper

- [Google: Search Generative AI performance reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) - what the Search Console report shows
- [Bing's AI Performance dashboard](https://explodingtopics.com/blog/bing-ai-performance) - citations and grounding queries explained
- [AI visibility tools pricing compared](https://www.get-ryze.ai/blog/ai-visibility-tools-pricing-compared-2026) - entry prices and prompt allowances, August 2026
- [Semrush AI Toolkit vs Ahrefs Brand Radar](https://resources.rework.com/tools/aeo-ai-visibility/semrush-ai-toolkit-vs-ahrefs-brand-radar) - a pricing comparison, October 2026
