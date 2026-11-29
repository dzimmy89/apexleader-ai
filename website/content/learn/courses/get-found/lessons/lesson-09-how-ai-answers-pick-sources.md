---
module: 3
lesson_number: 9
course: get-found
template: v2
---

# Lesson 9: How AI Answers Pick Sources

:::video
id: gf-l9-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l9-overview.mp4
captions: /learn/video/get-found/gf-l9-overview.vtt
poster: /learn/video/get-found/gf-l9-overview.jpg
transcript: When someone asks ChatGPT, Gemini, Perplexity, Claude or Copilot a question that needs current facts, the assistant searches first. It turns the question into a few search queries, retrieves pages, and writes an answer that cites some of them. GEO, generative engine optimization, is the work of being one of those pages. Google says plainly that for its AI features, GEO is just SEO. For the other assistants, there's one extra step: their own search crawlers have to be let in. In this lesson you'll see how the pipeline works, sort myth from fact, and check which AI bots can reach your site.
:::

:::key-concept
AI answers that cite sources work in three steps: the assistant rewrites the question into one or more search queries, retrieves pages from a search index or its own crawler, and writes an answer grounded in a few of them. To be cited, your page has to be retrievable (crawled and indexed), relevant to those queries, and the clearest, most trustworthy source for the claim. Google treats optimizing for its AI features as ordinary SEO and ignores special files like llms.txt. ChatGPT, Perplexity and Claude also need their search crawlers allowed.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 9 of 12 · free
title: From buying GEO tricks to knowing what gets a page cited
alt: You start unsure what GEO really is and tempted by tricks. The lesson walks through how assistants rewrite, retrieve and ground answers, which crawlers decide whether you can be cited, which GEO claims are myths, and how to check who actually visits. You finish knowing the few things that matter.
start:
  title: GEO as a mystery
  text: An industry selling tricks, most of it SEO with a new name.
steps:
  - title: The pipeline
    text: Rewrite, retrieve, ground and cite
  - title: Search crawlers versus training crawlers
    text: Allow every search crawler, decide on training on purpose
  - title: Myths, and your server logs
    text: Robots.txt says who's allowed, logs say who came
end:
  big: Three things
  text: Access, clear pages and real mentions.
source: Get Found, Lesson 9
note: Free to read
:::

## What you'll be able to do

- Explain how an assistant turns a question into sources
- Tell search crawlers from training crawlers for each assistant, and decide on each
- Sort the common GEO myths from what the platforms actually say
- Find out which AI bots actually visit your site, from your server logs

## Why this matters

A whole industry now sells "GEO" as something new and mysterious. Most of it is SEO with a new name, and some of it is wasted effort. Knowing how retrieval really works stops you buying tricks and points you at the few things that matter: access, clear pages and real mentions. And because Copilot grounds in Bing and ChatGPT's search has its own crawler, being findable outside Google matters more than it used to.

## The pipeline

1. **Rewrite.** The assistant turns the question into search queries. Google calls this "query fan-out" in AI Mode: one question becomes several searches on its parts. Bing's AI Performance report shows the resulting **grounding queries** that found your pages.
2. **Retrieve.** It fetches candidate pages from a search index (Google's own, Bing's, or the assistant's) or by crawling them live.
3. **Ground and cite.** It writes the answer from the passages that best support each claim, and links some of them.

Each step is a filter. A page blocked from the crawler never reaches step 2. A page that buries the answer, or says nothing specific, loses at step 3.

:::figure
id: pipeline
kind: funnel
track: marketing
eyebrow: The pipeline · illustrative
title: From question to citation
alt: One question such as best bookkeeping app for a food truck owner fans out into about three search queries, which retrieve about 20 pages from an index or crawler. Grounding picks 3 to 5 passages, and the answer cites about 3 links. Blocked pages drop out at retrieval, irrelevant pages at ranking and vague pages at grounding.
sources:
  - {label: '"Best bookkeeping app for a food truck owner?"', icon: message-circle}
stages:
  - {n: "3", label: search queries, note: "Query fan-out. Bing calls them grounding queries"}
  - {n: "~20", label: pages retrieved, note: "From an index or a live crawl. Blocked bots stop here"}
  - {n: "3-5", label: passages grounded, note: "The clearest support for each claim. Vague pages stop here"}
  - {n: "~3", label: cited links, note: "What the buyer sees"}
takeaway: Each step is a filter. Fix access first, then make the answer clear and specific.
source: Lesson 9, The pipeline
note: Illustrative numbers
:::

:::video
id: gf-l9-search-vs-training
kind: inline
status: paused
src: /learn/video/get-found/gf-l9-search-vs-training.mp4
captions: /learn/video/get-found/gf-l9-search-vs-training.vtt
poster: /learn/video/get-found/gf-l9-search-vs-training.jpg
transcript: Each AI company runs separate bots for separate jobs. The search bot decides whether you can be cited in answers. The training bot collects pages to train future models. They're separate settings. You can let OAI-SearchBot in so ChatGPT can cite you, and block GPTBot so OpenAI doesn't train on you. For Google, normal Googlebot covers AI Overviews and AI Mode, and Google-Extended controls Gemini training, not Search.
:::

## Search crawlers versus training crawlers

| Assistant | Crawler that decides if you can be cited | Training crawler (a separate choice) |
|---|---|---|
| Google AI Overviews and AI Mode | Googlebot (normal Search) | Google-Extended, which controls Gemini model use and grounding outside Search, not Search itself |
| ChatGPT search | OAI-SearchBot | GPTBot |
| Perplexity | PerplexityBot | Perplexity says PerplexityBot isn't used for training |
| Claude | Claude-SearchBot | ClaudeBot |
| Microsoft Copilot | Bingbot (Copilot grounds in Bing) | Bing's own controls |

There are also **user agents** such as ChatGPT-User, Perplexity-User and Claude-User, which fetch a page because a person asked about it. OpenAI and Perplexity say robots.txt may not apply to those visits.

Allow every search crawler. Decide on training crawlers on purpose; it's a business choice, and either answer is fine.

:::figure
id: crawlers
kind: table
track: marketing
eyebrow: robots.txt · as of November 2026
title: Which crawlers to allow, and which are your call
alt: Allow the crawlers that decide whether you can be cited. Googlebot for Google AI Overviews and AI Mode, OAI-SearchBot for ChatGPT search, PerplexityBot, Claude-SearchBot and Bingbot for Copilot. Training crawlers, Google-Extended, GPTBot and ClaudeBot, are a separate business choice either way.
columns: Assistant | Allow, to be citable | Your call, for training
rows:
  - Google AI Overviews, AI Mode | Googlebot | Google-Extended
  - ChatGPT search | OAI-SearchBot | GPTBot
  - Perplexity | PerplexityBot | Not used for training, it says
  - Claude | Claude-SearchBot | ClaudeBot
  - Microsoft Copilot | Bingbot | Bing's own controls
action: Then check your host and CDN. A crawler blocked by a firewall is as invisible as one blocked in robots.txt.
source: Lesson 9, Search crawlers versus training crawlers
asof: Nov 2026
:::

Then check your host and CDN. Some firewalls and CDNs block AI bots by default or offer a one-click block; Cloudflare, for example, added settings in 2025 that can block AI crawlers on new sites. A search crawler blocked by a firewall is as invisible as one blocked in robots.txt.

## Myth or fact

| Claim | What the platforms say |
|---|---|
| "You need an llms.txt file" | Google says Google Search ignores llms.txt and you don't need new machine-readable files. Crawler-log studies show AI bots rarely fetch it. It's harmless but optional |
| "Chunk content into short pages for AI" | Google says its systems understand pages with several topics and there's no ideal length. Don't chunk |
| "Rewrite pages for AI" | Google says its systems understand synonyms and meaning. Write for people |
| "Structured data is what AI reads" | Google says it isn't required for AI features. It's still useful for rich results (Lesson 3) |
| "Seed mentions of your brand everywhere" | Google says inauthentic mentions aren't as helpful as they seem, and its spam systems work against them (Lesson 11) |
| "Being crawlable and clear is enough to start" | True. Access, indexing and a clear answer are the base of every citation |

:::figure
id: myths
kind: compare
track: marketing
eyebrow: Myth or fact
title: What to skip, and what actually gets you cited
alt: Skip these myths. An llms.txt file is required, chunk content into short pages, rewrite pages for AI, structured data is what AI reads, and seed mentions everywhere. Do these instead. Let search crawlers in, get indexed, answer clearly in text, add first-hand specifics and earn real mentions.
before:
  label: Myths to skip
  title: GEO tricks
  items:
    - An llms.txt file is required
    - Chunk content into short pages for AI
    - Rewrite pages for AI
    - Structured data is what AI reads
    - Seed mentions of your brand everywhere
after:
  label: What the platforms say
  title: Ordinary, good SEO
  items:
    - Let every search crawler in
    - Get indexed
    - Answer clearly, in text
    - Add first-hand specifics
    - Earn real mentions (Lesson 11)
takeaway: "Google's line: optimizing for generative AI search is SEO."
source: Lesson 9, Myth or fact
:::

:::video
id: gf-l9-reading-bot-logs
kind: inline
status: paused
src: /learn/video/get-found/gf-l9-reading-bot-logs.mp4
captions: /learn/video/get-found/gf-l9-reading-bot-logs.vtt
poster: /learn/video/get-found/gf-l9-reading-bot-logs.jpg
transcript: Robots.txt says who's allowed. Your logs say who actually came. Here we ask Claude Code to search a week of our hosting logs for AI user agents. Googlebot and Bingbot visit every day. OAI-SearchBot and Claude-SearchBot came to the pillar page and the pricing guide. PerplexityBot got a 403 from the firewall, so it was being blocked even though robots.txt allows it. That's one setting to fix.
:::

## See who actually visits

Robots.txt says who's allowed; your server logs say who came. Most hosts let you search request logs by user agent. Ask your builder agent:

```text
Search our hosting request logs for the last 7 days for these user agents:
Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot,
Perplexity-User, Claude-SearchBot, ClaudeBot, Claude-User, Google-Extended.
For each: number of requests, top 5 pages requested, and any responses
that weren't 200 (especially 403 or 429, which mean we blocked them).
Read only. Tell me how to run the same search myself next month.
```

A search bot getting 403 or 429 responses is being blocked by a firewall or rate limit, whatever robots.txt says.

:::figure
id: logs
kind: table
track: marketing
eyebrow: See who actually visits
title: Reading your request logs
alt: In your request logs, a 200 response means the bot got the page. A 403 means a firewall or CDN blocked it. A 429 means a rate limit turned it away. A blocked search bot can't cite you whatever robots.txt says.
columns: Response | What it means | What to do
rows:
  - 200 | The bot got the page | ok, nothing
  - 403 | Blocked by a firewall or CDN | Check bot settings at your host, through a reviewed change
  - 429 | Turned away by a rate limit | Raise the limit for verified search bots
action: Verify bots by the IP ranges each company publishes. Names like Googlebot can be faked.
source: Lesson 9, See who actually visits
:::

:::warning
User-agent names can be faked. Bad bots sometimes call themselves Googlebot. If you ever write a firewall rule to allow AI crawlers, use the verification method each company publishes (such as published IP ranges) rather than trusting the name alone. Make firewall changes through your normal reviewed process.
:::

:::try-it
Ask ChatGPT (with search on) and Perplexity a question your best page answers. Click every source they cite. What do the cited pages have that yours doesn't?
:::

:::checkpoint
Q: You want Claude to be able to cite your site, but you don't want Anthropic training on it. What do you set?
- [ ] Block both ClaudeBot and Claude-SearchBot
- [x] Allow Claude-SearchBot and disallow ClaudeBot
- [ ] Add an llms.txt file
Why: Claude-SearchBot decides whether your pages can appear in Claude's search answers. ClaudeBot is the training crawler, and it's a separate setting.
:::

:::checkpoint
Q: Robots.txt allows PerplexityBot, but Perplexity never cites you and your logs show PerplexityBot getting 403 responses. What's wrong?
- [ ] Your robots.txt is too long
- [x] A firewall or CDN setting is blocking the bot
- [ ] Perplexity doesn't cite small sites
Why: A 403 means the server refused the request. Firewalls and CDNs can block bots that robots.txt allows. Perplexity's docs say to allow its bots in any web application firewall.
:::

:::takeaways
- Assistants rewrite the question, retrieve pages, and cite the clearest passages.
- Search crawlers decide whether you can be cited; training crawlers are a separate choice.
- Google says GEO for its AI features is SEO, and it ignores llms.txt.
- Check your logs: a bot blocked by a firewall is invisible, whatever robots.txt says.
:::

## Go deeper

- [Google: Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) - what to do and what not to do, from Google
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) - OAI-SearchBot, GPTBot and ChatGPT-User
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) - PerplexityBot, Perplexity-User and firewall guidance
- [Anthropic: Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web) - ClaudeBot, Claude-SearchBot and Claude-User
