---
module: 3
lesson_number: 9
course: get-found
template: v3
checked: 2026-12
needs: get-found/1
pairs: get-found/3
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
An AI answer that names its sources is built in three steps. The assistant turns the question into one or more searches. It fetches pages, from a search engine's library or with its own crawler. It writes an answer from a few of them and links them. To be quoted, your page has to be reachable, on topic and the clearest source for the claim. Google treats this as normal search work.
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
- Tell a search crawler from a training crawler, and decide on each
- Sort the common myths from what the companies really say
- Find out which AI crawlers visit your site

## Before you start

You need:

- A live site, and your AI builder with access to its files
- Free accounts on ChatGPT and Perplexity, for the test at the end
- About 30 minutes

## Why this matters

A whole industry now sells "GEO" as something new and mysterious. GEO means getting quoted in AI answers. Most of it is normal search work with a new name. Some of it is wasted effort.

Once you know how the fetching really works, you stop buying tricks. You put your effort into the few things that count: access, clear pages and real mentions.

## The three steps

1. **Rewrite.** The assistant turns the question into searches. One question often becomes several searches on its parts.
2. **Fetch.** It collects pages that might help, from a search engine's library or by visiting them live.
3. **Write and link.** It writes the answer from the passages that best back each claim, and links some of them.

Each step is a filter. A page that blocks the crawler never reaches step 2. A page that buries the answer, or says nothing specific, loses at step 3.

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

## Search crawlers and training crawlers

Each AI company runs two kinds of crawler. A **search crawler** decides whether you can be quoted in answers. A **training crawler** collects pages to teach future versions of the AI. They are separate choices.

| Assistant | Crawler that decides if you can be cited | Training crawler (a separate choice) |
|---|---|---|
| Google AI Overviews and AI Mode | Googlebot (normal Search) | Google-Extended, which controls Gemini model use and grounding outside Search, not Search itself |
| ChatGPT search | OAI-SearchBot | GPTBot |
| Perplexity | PerplexityBot | Perplexity says PerplexityBot isn't used for training |
| Claude | Claude-SearchBot | ClaudeBot |
| Microsoft Copilot | Bingbot (Copilot grounds in Bing) | Bing's own controls |

Allow every search crawler. Decide about training crawlers on purpose. It is a business choice, and either answer is fine.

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

One more place can block a crawler. Some website services have a safety filter that blocks AI crawlers unless you turn that off. Cloudflare is one. A crawler stopped by a filter is just as blind as one stopped by robots.txt.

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

## Step 1: Check who is allowed

Ask your AI builder:

```text
Read our robots.txt. Tell me in plain English which of these crawlers are
allowed and which are blocked: Googlebot, Bingbot, OAI-SearchBot, GPTBot,
PerplexityBot, Claude-SearchBot, ClaudeBot, Google-Extended.
Change nothing.
```

You should see a list of eight names, each marked allowed or blocked. Every search crawler in the table above should be allowed.

## Step 2: See who really visits

robots.txt says who is allowed. Your site's visit records say who came. Ask your AI builder:

```text
Search our hosting request logs for the last 7 days for these user agents:
Googlebot, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot,
Perplexity-User, Claude-SearchBot, ClaudeBot, Claude-User, Google-Extended.
For each: number of requests, top 5 pages requested, and any responses
that weren't 200 (especially 403 or 429, which mean we blocked them).
Read only. Tell me how to run the same search myself next month.
```

You should see a count of visits for each crawler.

Look at the codes. 200 means the page was served. 403 or 429 means your site turned the crawler away, whatever robots.txt says.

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
A crawler's name can be faked. Bad ones sometimes call themselves Googlebot. If you ever write a rule to let AI crawlers in, use the check each company publishes, and do not trust the name alone. Make that kind of change through a pull request you review.
:::

:::try-it
Ask ChatGPT, with search on, and Perplexity a question your best page answers. Click every source they name. What do those pages have that yours lacks?
:::

## If it goes wrong

- **Your builder cannot find any visit records.** Some simple website services do not keep them. Do step 1 and the try-it test, and move on.
- **A search crawler is blocked in robots.txt.** Ask for a pull request that allows it. Review it with care, as in Lesson 3.
- **A crawler gets 403.** Look in your website service's settings for a filter that blocks AI crawlers. Turn it off for search crawlers.
- **No AI crawler has visited.** Your site may be new. Check again in a month.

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
- An assistant rewrites the question, fetches pages and links the clearest passages.
- Search crawlers decide whether you can be quoted. Training crawlers are a separate choice.
- Google says getting into its AI answers is normal search work. It ignores llms.txt.
- Check your visit records. A blocked crawler cannot see you, whatever robots.txt says.
:::

## Go deeper

- [Google: Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) - what to do and what not to do, from Google
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) - OAI-SearchBot, GPTBot and ChatGPT-User
- [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) - its crawlers and its advice on filters
- [Anthropic: Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web) - ClaudeBot, Claude-SearchBot and Claude-User
