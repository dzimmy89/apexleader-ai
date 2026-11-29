---
module: 1
lesson_number: 2
course: ai-marketing
template: v2
---

# Lesson 2: SEO and AI-Search Visibility

:::video
id: mkt-l2-overview
kind: overview
status: paused
src: /learn/video/ai-marketing/mkt-l2-overview.mp4
captions: /learn/video/ai-marketing/mkt-l2-overview.vtt
poster: /learn/video/ai-marketing/mkt-l2-overview.jpg
transcript: Your next customer may never see ten blue links. They'll ask an assistant, and get an answer that cites a few sources. This is AI Marketing, lesson two: SEO and AI search visibility. In this lesson: let the right crawlers in, write answer pages, get mentioned where assistants look, and measure every month. First, check that the search crawlers behind Google, ChatGPT, Claude and Perplexity can reach your site. Training crawlers are a separate choice. Then write answer pages: one customer question, a short direct answer at the top, the detail, who wrote it, and one next step. Get listed in the directories and review sites your buyers already trust. And once a month, ask each assistant the same five buyer questions, and log who gets cited. The work is mostly ordinary good SEO, done on purpose. First, the crawlers.
:::

:::key-concept
Your next customer may never see a list of ten blue links. They will ask ChatGPT, Gemini, Claude or Perplexity, and get an answer that cites a few sources. You show up in those answers the same way you show up in search: let the right crawlers in, publish clear pages that directly answer real questions, and be mentioned in places the assistants trust.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: AI Marketing · Lesson 2 of 6
title: From invisible to cited when buyers ask an assistant
alt: You start invisible in AI answers for boring reasons, a blocked bot, a page that hides the answer, or no outside mentions. The lesson lets the right crawlers in, writes answer pages, gets you mentioned where assistants look and measures it monthly. You finish with a plan that compounds in search and in AI answers.
start:
  title: Missing from the answer
  text: A blocked bot, a buried answer, no outside mentions.
steps:
  - title: Let the right crawlers in
    text: Search crawlers yes, training on purpose
  - title: Write answer pages
    text: One question, answered early, in text
  - title: Get mentioned, measure monthly
    text: Directories, reviews, podcasts, and a five-question check
end:
  big: Compounds
  text: The same work earns rankings and citations.
source: AI Marketing, Lesson 2
:::

## What you'll be able to do

- Check that the crawlers behind Google AI Overviews, ChatGPT search, Claude and Perplexity can reach your site
- Write "answer pages" that an assistant can quote and link
- Run a monthly visibility check: ask the assistants your customers' questions and log who gets cited
- Use Search Console and Bing Webmaster Tools to see what is working

## Why this matters

A solo founder can't outspend anyone on ads for long. Organic visibility compounds. In 2026 that means two overlapping games: classic search rankings and being cited inside AI answers. The good news is that the work is mostly the same. Google says plainly that there are no extra requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible to show a snippet. The assistants that run their own search (ChatGPT, Perplexity, Claude) need their crawlers allowed in. Most small sites lose visibility for boring reasons: a blocked bot, a page that hides the answer, or no third-party mentions at all.

## Step 1: Let the right crawlers in

Each AI company uses separate bots for separate jobs. The useful split is "search" (shows your pages in answers) versus "training" (uses your pages to train models). You can allow one and block the other.

| Assistant | Crawler that affects whether you're cited | Training crawler (separate choice) |
|---|---|---|
| Google AI Overviews and AI Mode | Googlebot (normal Search) | Google-Extended controls use in Gemini models and grounding outside Search, not Search itself |
| ChatGPT search | OAI-SearchBot | GPTBot |
| Perplexity | PerplexityBot | Perplexity says PerplexityBot is not used for model training |
| Claude | Claude-SearchBot | ClaudeBot |

There are also "user" agents (ChatGPT-User, Perplexity-User, Claude-User) that fetch a page when someone asks about it directly. OpenAI and Perplexity note that robots.txt may not apply to those visits, because a person started them.

:::figure
id: crawlers
kind: table
track: marketing
eyebrow: Step 1 · robots.txt
title: Search crawlers decide if you're cited. Training is a separate choice
alt: Allow the search crawlers so assistants can cite you. Googlebot for Google AI Overviews and AI Mode, OAI-SearchBot for ChatGPT search, PerplexityBot for Perplexity and Claude-SearchBot for Claude. Training crawlers, Google-Extended, GPTBot and ClaudeBot, are a separate business choice.
columns: Assistant | Allow, to be cited | Your call, for training
rows:
  - Google AI Overviews, AI Mode | Googlebot | Google-Extended
  - ChatGPT search | OAI-SearchBot | GPTBot
  - Perplexity | PerplexityBot | Not used for training, it says
  - Claude | Claude-SearchBot | ClaudeBot
action: Check your host or CDN too. Some firewalls block AI bots by default. Change it through a pull request you approve.
source: Lesson 2, Step 1
asof: Nov 2026
:::

Your job: open `yoursite.com/robots.txt` and make sure the search crawlers are not blocked. Also check your host or CDN. Some firewalls block AI bots by default, and Perplexity's docs specifically say to allow its bots in any web application firewall. OpenAI notes robots.txt changes can take about 24 hours to affect ChatGPT search.

Ask your builder agent to check it for you:

```text
Read our robots.txt and any bot-blocking settings in our hosting config. Tell me,
for each of these user agents, whether it is allowed or blocked: Googlebot,
Google-Extended, OAI-SearchBot, GPTBot, PerplexityBot, Claude-SearchBot, ClaudeBot,
Bingbot. Do not change anything. Propose the edit you recommend and explain it in
plain English. I'll approve before you commit.
```

:::warning
Robots.txt and firewall changes affect your whole site. Make them through a pull request you approve (GitHub for Non-Developers, Lesson 2), never by giving an agent your hosting password. Deciding whether to allow training crawlers is a business choice; there's no wrong answer, but make it on purpose.
:::

:::video
id: mkt-l2-crawlers
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l2-crawlers.mp4
captions: /learn/video/ai-marketing/mkt-l2-crawlers.vtt
poster: /learn/video/ai-marketing/mkt-l2-crawlers.jpg
transcript: Each AI company runs separate bots for separate jobs. The useful split is search versus training. Search crawlers decide whether your pages can be cited in answers. For Google's AI Overviews, that's plain Googlebot. For ChatGPT search, it's OAI-SearchBot. For Claude, Claude-SearchBot. And for Perplexity, PerplexityBot. Training crawlers, like GPTBot and ClaudeBot, decide whether your pages train future models. You can allow search and block training. Those are independent settings. Then check two places. Your robots.txt file, and your host or firewall, because some block AI bots by default. Ask your builder agent to report each bot as allowed or blocked, change nothing, and propose an edit. Then you approve the change in a pull request. The training choice is a business decision. There's no wrong answer, but make it on purpose. Next: pages worth citing.
:::

## Step 2: Write answer pages

Assistants cite pages that answer one question clearly, early and in text. Google's own guidance for AI features is ordinary good SEO: crawlable pages, internal links, important content in text (not only in images or video), structured data that matches what's visible, and an up-to-date Business Profile. Google says you do not need special AI files or markup.

An answer page has a shape:

1. **The question as the title**, in the customer's words: "Do food truck owners need to track mileage?"
2. **A two or three sentence direct answer** at the top.
3. **The detail**: steps, a short table, an example with real numbers you can stand behind.
4. **Who wrote it and why they know**: your name, your experience, the date it was last checked.
5. **One next step**: a link to your offer or a related answer page.

:::figure
id: answer-page
kind: annotated
track: marketing
eyebrow: Step 2 · the shape of an answer page
title: Five parts assistants can quote
alt: An answer page puts the customer's question as the title, a direct answer of two or three sentences at the top, the detail with steps, a table or an example, who wrote it and when it was last checked, and one next step.
file: answer page
code: |
  # Do food truck owners need to track mileage? [1]
  Two or three sentences that answer it directly, up top. [2]
  ## How to track it: steps, a short table, a real example [3]
  By the founder, who keeps truck books. Last checked Nov 2026. [4]
  Next: How Rolling Ledger handles mileage for you [5]
notes:
  - title: The question as the title
    text: In the customer's words.
  - title: A direct answer first
    text: Two or three sentences.
  - title: The detail
    text: Steps, a table, numbers you can stand behind.
  - title: Who and when
    text: Your name, your experience, the date checked.
  - title: One next step
    text: Your offer, or a related answer page.
action: Add one answer page a week to your content calendar, and repurpose it into posts.
source: Lesson 2, Step 2
:::

Find the questions from real sources: your inbox, sales calls, review sites, Reddit threads and the "People also ask" boxes in Google. Then draft:

```text
Here are 20 questions our customers have asked us (pasted below). Group them into
8 answer pages. For each page give: the title as a question, a 50-word direct
answer, an outline of 4 to 6 sections, and which facts I need to supply or check.
Do not invent statistics. Mark anything that needs an accountant's review.
```

Add one answer page a week to your content calendar from Lesson 1. Repurpose each one into social posts.

:::video
id: mkt-l2-answer-pages
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l2-answer-pages.mp4
captions: /learn/video/ai-marketing/mkt-l2-answer-pages.vtt
poster: /learn/video/ai-marketing/mkt-l2-answer-pages.jpg
transcript: Assistants cite pages that answer one question clearly, early, and in text. So write answer pages, in five parts. One: the question as the title, in your customer's words. Two: a direct answer of two or three sentences, right at the top. Three: the detail, with steps, a short table, or an example with numbers you can stand behind. Four: who wrote it and why they know, with the date it was last checked. And five: one next step, a link to your offer or a related answer. Find the questions in real places: your inbox, sales calls, review sites, and the People also ask boxes in Google. Ask Claude to group twenty questions into eight pages, with outlines, and to list every fact you need to supply. No invented statistics. Then add one answer page a week to your calendar. In the exercise, you'll write your first.
:::

## Step 3: Get mentioned where assistants look

Assistants lean on sources they already trust: review sites, industry directories, partner pages, podcasts, community threads and news coverage. A mention there often matters as much as your own page. Practical moves for a one-person company:

- Claim and complete your Google Business Profile and Bing Places listing, if you serve customers locally or by region.
- Get listed in the two or three directories your customers actually use (for Rolling Ledger, food truck associations and their vendor lists).
- Ask happy customers for reviews on the platform your buyers check.
- Offer to answer questions on a niche podcast or newsletter. Bring one specific, quotable idea.
- Keep your name, description and offer consistent everywhere, so assistants connect the mentions to you.

:::figure
id: mentions
kind: checklist
track: marketing
eyebrow: Step 3 · mentions
title: Get mentioned where assistants already look
alt: Five moves for a one-person company. Claim Google Business Profile and Bing Places if you serve customers locally. Get listed in the two or three directories customers use. Ask happy customers for reviews. Answer questions on a niche podcast or newsletter. Keep your name, description and offer consistent everywhere.
items:
  - title: Business Profile and Bing Places
    text: If you serve customers locally or by region
  - title: Two or three directories
    text: For Rolling Ledger, food truck associations
  - title: Reviews
    text: On the platform your buyers check
  - title: A niche podcast or newsletter
    text: Bring one specific, quotable idea
  - title: The same details everywhere
    text: So assistants connect the mentions to you
source: Lesson 2, Step 3
:::

## Step 4: Measure monthly

Two free tools show part of the picture. Google says AI Overviews and AI Mode clicks are included in the Search Console Performance report under the "Web" search type, and its Generative AI performance report, added in June 2026, shows impressions in AI Overviews, AI Mode and Discover. Bing Webmaster Tools added an AI Performance report that shows how often your pages are cited in Copilot answers. Verify your site in both.

Then run your own "AI visibility check" once a month. Ask each assistant the same five questions your buyers ask, and log the results.

```text
Act as a buyer looking for [your category] for [your customer type] in [region].
Question: [buyer question]. Answer as you normally would and list the sources you used.
```

Record, for each assistant and question: were you mentioned, were you linked, who was cited instead. Over a few months you'll see which answer pages and mentions move the needle. You can hand this check to a research agent later, as long as it only reads and reports.

:::figure
id: measure
kind: loop
track: marketing
eyebrow: Step 4 · measure monthly
title: The monthly AI visibility check
alt: Once a month, ask each assistant the same five buyer questions, log whether you were mentioned, linked or who was cited instead, read Search Console and Bing's AI reports, and change one page or chase one mention. Over a few months you see what moves the needle.
steps:
  - title: Ask five questions
    text: Same wording, each assistant
    icon: message-circle
  - title: Log it
    text: Mentioned, linked, who was cited instead
    icon: table
  - title: Read the free reports
    text: Search Console and Bing AI Performance
    icon: chart-line
  - title: Change one thing
    text: An answer page, or a mention to chase
    icon: wrench
    who: you
center:
  title: Monthly
  text: A research agent can run it later, read-only.
source: Lesson 2, Step 4
:::

:::try-it
Ask ChatGPT, Gemini, Claude and Perplexity: "Who offers [your service] for [your customer]?" Note which competitors and sources come up. Those sources are your outreach list.
:::

:::checkpoint
Q: Your site never appears in ChatGPT search answers, but it ranks fine on Google. What is the first thing to check?
- [ ] Whether you have an llms.txt file
- [ ] Whether you blocked GPTBot
- [x] Whether OAI-SearchBot is allowed in robots.txt and not blocked by your host or firewall
Why: OpenAI says sites that opt out of OAI-SearchBot won't appear in ChatGPT search answers. GPTBot is the training crawler and is a separate setting.
:::

:::takeaways
- Search crawlers and training crawlers are separate; allow the search ones on purpose
- Answer pages win: a real question, a direct answer up top, details in text, a named author and date
- Third-party mentions (reviews, directories, podcasts) are often what assistants cite
- Measure with Search Console, Bing Webmaster Tools and a monthly ask-the-assistants log
:::

## Go deeper

- [Get Found: SEO, GEO and AI SEO](/university/get-found) - the full course on everything in this lesson: the free search stack, technical SEO by agent, AI-assisted writing, citable pages, real mentions and an AI-visibility dashboard
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) - Google's own requirements, controls and measurement for AI Overviews and AI Mode
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) - OAI-SearchBot, GPTBot and ChatGPT-User, and how each affects ChatGPT search
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) - PerplexityBot, Perplexity-User and firewall guidance
- [Anthropic: Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web) - Claude's crawlers and how robots.txt applies
