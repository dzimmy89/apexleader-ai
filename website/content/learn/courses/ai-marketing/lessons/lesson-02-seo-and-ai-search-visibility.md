---
module: 1
lesson_number: 2
course: ai-marketing
template: v3
checked: 2026-12
needs: ai-marketing/1
pairs: get-found/0, get-found/9, get-found/7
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
Your next customer may never see a list of ten blue links. They will ask ChatGPT, Gemini, Claude or Perplexity and get an answer that names a few sources. You show up there the same way you show up in search. Let the right visitors in. Publish clear pages that answer real questions. Get mentioned in places the assistants trust.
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

- Check that Google and the AI assistants can reach your site
- Write "answer pages" that an assistant can quote and link
- Run a monthly check: ask the assistants your customers' questions and note who gets named
- Know where the free reports are

## Before you start

You need:

- A live website
- Free accounts on ChatGPT and Perplexity
- Your content calendar from Lesson 1
- About 40 minutes

This lesson is the short version. The Get Found course covers each step in depth.

## Why this matters

A one-person business cannot outspend anyone on ads for long. Being found for free keeps paying.

Today that means two games that overlap: normal search results and being named inside AI answers. The work is mostly the same. Most small sites lose out for boring reasons. Something blocks the assistant. The page hides the answer. Nobody else mentions the business.

## Step 1: Let the right visitors in

Search engines and AI assistants send programs called crawlers to read your pages. Each AI company has two kinds. One kind lets you be named in answers. The other collects pages to train the AI. You can allow the first and block the second.

| Assistant | Crawler that affects whether you're cited | Training crawler (separate choice) |
|---|---|---|
| Google AI Overviews and AI Mode | Googlebot (normal Search) | Google-Extended controls use in Gemini models and grounding outside Search, not Search itself |
| ChatGPT search | OAI-SearchBot | GPTBot |
| Perplexity | PerplexityBot | Perplexity says PerplexityBot is not used for model training |
| Claude | Claude-SearchBot | ClaudeBot |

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

Your site has a small file called robots.txt that tells crawlers where they may go. Check it.

1. In your browser, go to your site's address with `/robots.txt` on the end.
2. Copy what you see. Paste it into Claude with this question: "Does this block Googlebot, OAI-SearchBot, PerplexityBot or Claude-SearchBot? Answer for each one."

You should see four answers. All four should say "allowed". If you see "page not found", you have no such file, and nothing is blocked.

If one is blocked, ask whoever built your site to fix it. If you built it with an AI builder, ask for the fix as a change you review.

:::warning
A change to robots.txt affects your whole site. Never give an AI tool the password to your site to make it. Whether to allow training crawlers is a business choice. There is no wrong answer, but choose on purpose.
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

Assistants quote pages that answer one question clearly, early and in plain text. An answer page has five parts.

1. **The question as the title**, in the customer's words: "Do food truck owners need to track mileage?"
2. **A direct answer** in two or three sentences, at the top.
3. **The detail.** Steps, a short table or an example with real numbers you can stand behind.
4. **Who wrote it** and why they know. Your name, your experience and the date you last checked it.
5. **One next step.** A link to your offer or to a related page.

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

Find the questions in real places: your inbox, your sales calls and review sites. Then paste them into Claude:

```text
Here are 20 questions our customers have asked us (pasted below). Group them into
8 answer pages. For each page give: the title as a question, a 50-word direct
answer, an outline of 4 to 6 sections, and which facts I need to supply or check.
Do not invent statistics. Mark anything that needs an accountant's review.
```

You should see eight page plans, each with a list of facts for you to supply.

Add one answer page a week to your calendar from Lesson 1.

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

Assistants lean on sources they already trust: review sites, trade directories, podcasts and news. A mention there can matter as much as your own page.

- Claim your free Google Business Profile if you serve customers in person or in an area.
- Get listed in the two or three directories your customers really use.
- Ask happy customers for a review where your buyers look.
- Offer to answer questions on a small podcast or newsletter in your trade.
- Keep your name and description the same everywhere.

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

## Step 4: Check once a month

Ask each assistant the same five questions your buyers ask:

```text
Act as a buyer looking for [your category] for [your customer type] in [region].
Question: [buyer question]. Answer as you normally would and list the sources you used.
```

You should see an answer and a list of sources.

Write down, for each assistant and question: were you named, were you linked and who was named in your place. After a few months you will see what moves the numbers.

Two free tools add to the picture. Google Search Console shows how your pages do in Google, AI answers included. Bing Webmaster Tools shows how often Copilot quotes you. Get Found Lesson 1 sets up both.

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

## If it goes wrong

- **The robots.txt page shows code you cannot read.** That is fine. Paste it into Claude and ask.
- **An assistant never names you.** That is a normal start. Write two answer pages and earn one mention, then check again next month.
- **Claude's page plans include numbers you never gave.** Delete them. Use only facts you can back.
- **You cannot tell if your site blocks an assistant some other way.** Get Found Lesson 9 shows how to check your site's visit records.

:::checkpoint
Q: Your site never appears in ChatGPT search answers, but it ranks fine on Google. What is the first thing to check?
- [ ] Whether you have an llms.txt file
- [ ] Whether you blocked GPTBot
- [x] Whether OAI-SearchBot is allowed in robots.txt and not blocked by your host or firewall
Why: OpenAI says sites that opt out of OAI-SearchBot won't appear in ChatGPT search answers. GPTBot is the training crawler and is a separate setting.
:::

:::takeaways
- Two kinds of crawler: one lets you be named, one collects training pages. Allow the first on purpose.
- Answer pages win: a real question, a direct answer up top, detail in text, a named author and a date.
- Mentions on other sites are often what assistants quote.
- Check monthly by asking the assistants and writing down who gets named.
:::

## Go deeper

- [Get Found: SEO, GEO and AI SEO](/university/get-found) - the full course on everything in this lesson
- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) - Google's own advice for its AI answers
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) - how each one affects ChatGPT search
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) - its crawlers and its advice on filters
- [Anthropic: Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web) - Claude's crawlers and how robots.txt applies
