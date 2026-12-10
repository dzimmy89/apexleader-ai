---
module: 1
lesson_number: 1
course: get-found
template: v3
checked: 2026-12
needs: get-found/0
pairs: build-product-and-site/5
---

# Lesson 1: How Search Works Now, and Your Free Stack

:::video
id: gf-l1-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l1-overview.mp4
captions: /learn/video/get-found/gf-l1-overview.vtt
poster: /learn/video/get-found/gf-l1-overview.jpg
transcript: Search has two front doors now. One is the familiar list of links. The other is an AI answer that cites a handful of sources, in Google's AI Overviews and AI Mode, in ChatGPT, Perplexity, Claude and Copilot. Both doors run on the same basics: a crawler has to reach your page, the page has to be indexed, and it has to be the clearest answer to the question. In this course you'll do that work with free tools and the AI subscriptions you already pay for. This lesson sets up the free stack: Google Search Console and Bing Webmaster Tools, which now both report when AI answers show your pages.
:::

:::key-concept
Every search result comes from the same four steps, whether it is a blue link or a line in an AI answer. A crawler finds your page. The search engine stores it in its index. A ranking system decides it is the best match. The result is shown. Google says its AI answers are built on the same ranking systems, so the work that gets you ranked also gets you quoted. Two free tools show you each step.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 1 of 12 · free
title: From guessing why nobody finds you to seeing every step
alt: You start with a site you can't see inside search. The lesson explains the four steps every page goes through, sets up the two free consoles, and has your builder agent check the basics. You finish able to see which step is broken for any page.
start:
  title: A site in the dark
  text: No idea which pages Google or Bing even know about.
steps:
  - title: Learn the four steps
    text: Crawl, index, rank, show
  - title: Set up the free stack
    text: Search Console, Bing Webmaster Tools, IndexNow
  - title: Let an agent check the plumbing
    text: robots.txt, sitemap, titles, canonicals, read-only
end:
  big: Day one
  text: Both consoles verified, sitemap submitted, and the first broken step found.
source: Get Found, Lesson 1
note: Free to read
:::

## What you'll be able to do

- Explain the four steps every page goes through before anyone can find it
- Set up Google Search Console and Bing Webmaster Tools for your site
- Read the reports that matter
- Turn on IndexNow, so Bing hears about new pages fast

## Before you start

You need:

- A live website on your own domain
- A Google account and a Microsoft account. Both are free.
- About 30 minutes

## Why this matters

A one-person business cannot buy attention for long. Search is the one channel that keeps paying after you stop working on a page.

A buyer may meet you as a link on Google, as a source under an AI answer or as a mention in ChatGPT. You do not need a separate plan for each. You need pages a crawler can reach, an index that holds them and a way to see what is working.

The tools for that last part are free. Most small sites have never set them up.

## The four steps

1. **Crawl.** A crawler is a program that visits web pages. Google's is called Googlebot. If something blocks it, nothing else happens.
2. **Index.** The search engine stores your page and works out what it is about. The index is its giant library. A thin, copied or broken page may be visited and still left out.
3. **Rank.** For each search, the engine picks the most helpful pages. First-hand experience, clear answers and trust count here.
4. **Show.** The result appears as a link or as a source inside an AI answer. Google says a page needs nothing extra to show in its AI answers. It needs to be in the index.

ChatGPT, Perplexity and Claude also lean on search indexes. That is why Bing matters more than its size suggests.

:::figure
id: four-steps
kind: flow
track: marketing
eyebrow: How every result happens
title: One index feeds both links and AI answers
alt: A page goes through four steps. A crawler such as Googlebot or Bingbot fetches it, the engine stores it in the index, ranking systems pick it as the best match, and it is shown as a blue link or a cited source in an AI answer. Fix the earliest broken step first.
steps:
  - title: Crawl
    text: Googlebot or Bingbot fetches the page. robots.txt or a login wall stops it here
    icon: bug
  - title: Index
    text: The page is stored. Thin or duplicate pages can be left out
    icon: database
  - title: Rank
    text: The most helpful page wins. Experience, clear answers, trust
    icon: list-ordered
  - title: Show
    text: A blue link, a rich result, or a cited source in an AI answer
    icon: message-square-quote
takeaway: Google says its AI features run on its core ranking systems. The work that gets you ranked is the work that gets you cited.
action: Fix the earliest broken step first. If a page isn't indexed, nothing after it can happen.
source: Lesson 1, The four steps
:::

:::video
id: gf-l1-one-index
kind: inline
status: paused
src: /learn/video/get-found/gf-l1-one-index.mp4
captions: /learn/video/get-found/gf-l1-one-index.vtt
poster: /learn/video/get-found/gf-l1-one-index.jpg
transcript: Here's why one plan covers both front doors. Google's AI Overviews and AI Mode are built on Google's normal ranking systems, so a page has to be indexed and snippet-eligible before it can be cited. ChatGPT, Perplexity and Claude run their own search crawlers, and Microsoft Copilot grounds its answers in Bing. So the first job is the same everywhere: make sure the crawlers reach your pages and the indexes have them. When something isn't showing, fix the earliest broken step first.
:::

## Your free stack

| Tool | What it tells you | Cost |
|---|---|---|
| [Google Search Console](https://search.google.com/search-console) | Which pages are indexed and why others aren't, the queries that show your pages, clicks and position, and a Generative AI performance report for AI Overviews, AI Mode and Discover | Free |
| [Bing Webmaster Tools](https://www.bing.com/webmasters) | Indexing, queries and backlinks for Bing, plus an AI Performance report that counts how often Copilot and Bing answers cite your pages | Free |
| IndexNow (inside Bing Webmaster Tools) | Tells Bing and other participating engines the moment a page is added or changed | Free |
| Google Business Profile | Your listing in Maps and local results (Lesson 4) | Free |

## Step 1: Set up Google Search Console

1. Go to [search.google.com/search-console](https://search.google.com/search-console). Sign in with your Google account.
2. Click **Add property**. Type your domain.
3. Google shows you a way to prove the site is yours. Follow it. Your AI builder can add the proof to your site for you.
4. Click **Verify**.

You should see "Ownership verified".

5. Click **Sitemaps**. Type `sitemap.xml` and click **Submit**. A sitemap is a list of all your pages. It helps Google find each one.

Now look around. Four reports matter.

- **Pages** lists which pages are in the index, and the reason for each one that is not.
- **Performance** shows what people searched, how often you showed up and how often they clicked.
- **Generative AI performance** shows how often your pages appear in Google's AI answers. Google gave it to some sites first, so you may not have it yet.
- **URL Inspection** checks one page. Is it in the index? When did Google last visit?

A new site shows no numbers for a few days. That is normal.

## Step 2: Set up Bing Webmaster Tools

1. Go to [bing.com/webmasters](https://www.bing.com/webmasters). Sign in.
2. Choose to **import your site from Search Console**. This proves ownership in one step.

You should see your site listed.

3. Open **AI Performance**. It counts how often Copilot and Bing's AI answers quote your pages, and the short phrases the AI used to find you. A quote is not a click. Treat it as a trend.
4. Open **IndexNow** and turn it on. It tells Bing the moment you publish a page. Google does not use it, so keep your sitemap in Search Console too.

:::figure
id: day-one
kind: checklist
track: marketing
eyebrow: Day one · about 30 minutes
title: Set up the free stack today
alt: Six setup steps. Verify Search Console with a DNS record or HTML tag, submit your sitemap, import the site into Bing Webmaster Tools, turn on IndexNow, run a site search to see roughly how many pages are indexed, and check your most important page in URL Inspection.
items:
  - title: Verify Search Console
    text: DNS record or an HTML tag added through a pull request you approve
    status: ok
  - title: Submit yoursite.com/sitemap.xml
    text: In Search Console, Sitemaps
    status: ok
  - title: Import into Bing Webmaster Tools
    text: From Search Console, which verifies it in one step
    status: ok
  - title: Turn on IndexNow
    text: Many hosts and site builders have it built in
    status: ok
  - title: Search site:yourdomain.com
    text: A rough count of indexed pages
  - title: URL Inspection on your key page
    text: Indexed? Last crawled? Can Google render it?
action: Never hand an agent your registrar or hosting password to do any of this.
source: Lesson 1, Your free stack
:::

:::figure
id: consoles
kind: table
track: marketing
eyebrow: Your free stack
title: What each free console shows
alt: Both consoles are free. Search Console shows indexing in the Pages report, queries in Performance, AI visibility as impressions in AI Overviews, AI Mode and Discover, and relies on your sitemap. Bing Webmaster Tools shows indexing, queries, Copilot and Bing AI citations with grounding queries, and adds IndexNow for fast indexing.
columns: Job | Google Search Console | Bing Webmaster Tools
rows:
  - Indexing | Pages report, with the reason a page is left out | Site Explorer
  - Queries | Performance, with clicks and position | Search Performance
  - AI visibility | Generative AI performance, impressions in AI Overviews, AI Mode and Discover | AI Performance, citations and grounding queries in Copilot
  - Fast indexing | Submit your sitemap | IndexNow pings on publish
  - Cost | Free | Free
action: Verify both on day one. Bing can import your site from Search Console in one step.
source: Lesson 1, Your free stack
asof: Jun 2026
:::

:::video
id: gf-l1-console-tour
kind: inline
status: paused
src: /learn/video/get-found/gf-l1-console-tour.mp4
captions: /learn/video/get-found/gf-l1-console-tour.vtt
poster: /learn/video/get-found/gf-l1-console-tour.jpg
transcript: Here's a quick tour on a real site. In Search Console, the Pages report lists what's indexed and why the rest isn't. Performance shows the queries people typed and where we appeared. The Generative AI report shows impressions inside AI Overviews and AI Mode. In Bing Webmaster Tools we imported the site from Search Console in one click, and the AI Performance report shows how often Copilot cited our pages and the grounding queries behind each citation.
:::

## Step 3: Let your AI builder check the basics

You do not need to read code to check the plumbing. If your site's files are on GitHub, ask Claude Code:

```text
Check our site's search basics. Tell me in plain English:
1. Does /robots.txt exist, and does it block anything important?
2. Does /sitemap.xml exist, list every public page, and use our real domain?
3. Does every page have a unique <title> and meta description?
4. Do canonical links point at our real domain, not a preview or hosting URL?
Change nothing. List each problem with the file and the fix you propose.
```

You should see a short list of problems, or four passes. Lesson 3 explains each item.

:::figure
id: basics
kind: annotated
track: marketing
eyebrow: Ask your builder agent
title: What each line of the basics check catches
alt: The basics check asks the builder agent four read-only questions. Whether robots.txt blocks anything important, whether the sitemap lists every public page on the real domain, whether every page has its own title and description, and whether canonical links point at the real domain. It ends with change nothing, so you get a list, not edits.
file: prompt
code: |
  Check our site's search basics. Tell me in plain English:
  1. Does /robots.txt exist, and does it block anything important? [1]
  2. Does /sitemap.xml exist, list every public page, and use our real domain? [2]
  3. Does every page have a unique <title> and meta description? [3]
  4. Do canonical links point at our real domain, not a preview URL? [4]
  Change nothing. List each problem with the file and the fix you propose. [5]
notes:
  - title: Crawl blockers
    text: One bad line can hide the whole site.
  - title: The map for crawlers
    text: Deleted pages or a preview domain here waste crawls.
  - title: Duplicate titles
    text: Every page looks like the same answer.
  - title: The wrong home
    text: A hosting or preview address quietly takes your rankings.
  - title: Read-only first
    text: You get a list to approve, not surprise edits.
source: Lesson 1, Let your builder agent check the basics
:::

:::warning
Proving ownership gives a tool your site's search numbers. It does not give it your site. Still, use the method that leaves the least behind, and add it through a change you approve. Never give an AI tool the password for your domain or your site to do it.
:::

:::try-it
Search Google for `site:yourdomain.com`. The rough count tells you how many of your pages Google has stored. If a page you care about is missing, check it first in URL Inspection.
:::

## If it goes wrong

- **Verify fails.** The proof has not reached your live site yet. Wait ten minutes and click Verify again.
- **"Couldn't fetch" next to your sitemap.** Your site may have no sitemap. Ask your AI builder to make one.
- **No Generative AI report.** Google has not turned it on for your site yet. Check again next month.
- **Bing cannot import.** Sign in to Bing with the same Google account that owns the Search Console property.

:::checkpoint
Q: A new page has been live for three weeks and gets no search traffic. What do you check first?
- [ ] Whether the page has enough keywords
- [x] Whether Google has crawled and indexed it, in URL Inspection
- [ ] Whether you need an llms.txt file
Why: Fix the earliest broken step first. If the page isn't indexed, ranking and AI citations can't happen at all.
:::

:::checkpoint
Q: What does Bing's AI Performance report count?
- [ ] Clicks from ChatGPT
- [x] How often Copilot and Bing AI answers cite your pages, and the grounding queries behind them
- [ ] Your ranking position on Google
Why: It reports citations, not clicks, and only for Microsoft's AI answers. Use it as a trend alongside Search Console.
:::

:::takeaways
- Every result comes from crawl, index, rank and show. Fix the earliest broken step first.
- Google's AI answers run on its normal ranking systems. Good search work is also the base for AI answers.
- Search Console and Bing Webmaster Tools are free. Both now report on AI answers.
- Send your sitemap to Google and turn on IndexNow for Bing.
:::

## Go deeper

- [Google: In-depth guide to how Search works](https://developers.google.com/search/docs/fundamentals/how-search-works) - the steps, from Google
- [Google: Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) - Google's own advice for its AI answers
- [Google: Search Generative AI performance reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) - the 2026 Search Console report
- [Bing's AI Performance dashboard](https://explodingtopics.com/blog/bing-ai-performance) - what its numbers mean
