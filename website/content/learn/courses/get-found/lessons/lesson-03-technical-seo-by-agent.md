---
module: 1
lesson_number: 3
course: get-found
template: v2
---

# Lesson 3: Technical SEO by Agent

:::video
id: gf-l3-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l3-overview.mp4
captions: /learn/video/get-found/gf-l3-overview.vtt
poster: /learn/video/get-found/gf-l3-overview.jpg
transcript: Technical SEO sounds like a developer's job, and it used to be. Now your builder agent can read your whole site, check the eight things that matter, and propose every fix in one pull request. You don't need to know the code. You need to know what good looks like, read the agent's plain-English summary, and approve the change. In this lesson you'll learn the eight checks, run an audit with Claude Code, Cursor or Codex, and merge one fix.
:::

:::key-concept
Technical SEO is making sure search engines and AI crawlers can reach, read and trust every page. For a small site it comes down to eight checks: crawl access, a sitemap, one canonical address per page, unique titles and descriptions, a clear heading structure, fast pages, structured data that matches what's on the page, and no broken links. Your builder agent can audit all eight and propose fixes. You approve them through a pull request, the same way as any other change.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 3 of 12 · free
title: From an expert's job to a 30-minute monthly check
alt: You start with technical problems you can't see. The lesson names eight checks, has a builder agent audit them read-only, and fixes them through small pull requests you approve. You finish with a site crawlers can reach, read and trust.
start:
  title: Invisible technical problems
  text: A preview canonical, a stale sitemap, every page with the same title.
steps:
  - title: Know the eight checks
    text: And what good looks like for each
  - title: Audit read-only with an agent
    text: Plus PageSpeed Insights for speed
  - title: Fix through pull requests
    text: One group per pull request. You review, then merge
end:
  big: 30 minutes
  text: A month, instead of a hire.
source: Get Found, Lesson 3
note: Free to read
:::

## What you'll be able to do

- Name the eight technical checks and what "good" looks like for each
- Run a read-only audit of your site with a builder agent
- Read Core Web Vitals in PageSpeed Insights
- Add structured data the right way, and test it before it goes live

## Why this matters

Most small sites lose search traffic to boring technical problems: a preview address set as the canonical, a sitemap that lists deleted pages, every page with the same title, or a slow hero image. None of it is hard to fix, but finding it used to take an expert. A builder agent can read every file in your repository in minutes. That turns technical SEO from a hire into a 30-minute monthly check.

## The eight checks

| Check | Good looks like | Where to see it |
|---|---|---|
| Crawl access | robots.txt allows search crawlers; private areas are disallowed; no firewall blocks Googlebot or Bingbot | `/robots.txt`, Search Console URL Inspection |
| Sitemap | Lists every public page on your real domain, and nothing deleted or private | `/sitemap.xml`, Search Console Sitemaps |
| Canonical | Each page names one address as the real one, on your real domain, with https | Page source, URL Inspection ("Google-selected canonical") |
| Titles and descriptions | Unique per page; title says what the page answers in about 60 characters | Page source, Search Console Performance |
| Headings | One H1 that matches the page's question; H2s for each section | Page source |
| Speed | Core Web Vitals "good": LCP under 2.5 s, INP under 200 ms, CLS under 0.1 | [PageSpeed Insights](https://pagespeed.web.dev/), Search Console Core Web Vitals |
| Structured data | JSON-LD that describes only what's visible on the page | [Rich Results Test](https://search.google.com/test/rich-results), [Schema Markup Validator](https://validator.schema.org/) |
| Links | No broken internal links; every important page linked from at least one other page | Agent audit, Ahrefs Webmaster Tools Site Audit |

:::figure
id: eight
kind: cards
track: marketing
eyebrow: The eight checks
title: Eight checks cover technical SEO for a small site
alt: The eight checks. Crawl access through robots.txt, a sitemap of every public page, one canonical address per page, unique titles and descriptions, one H1 with H2 sections, fast pages that pass Core Web Vitals, structured data that matches the page, and no broken internal links.
items:
  - title: 1. Crawl access
    text: robots.txt lets search crawlers in, private areas out
    icon: door-open
  - title: 2. Sitemap
    text: Every public page on your real domain, nothing deleted
    icon: map
  - title: 3. Canonical
    text: One https address per page, on your real domain
    icon: link
  - title: 4. Titles and descriptions
    text: Unique per page, title around 60 characters
    icon: heading
  - title: 5. Headings
    text: One H1 that matches the question, H2s per section
    icon: list-tree
  - title: 6. Speed
    text: Core Web Vitals in the good range on mobile
    icon: gauge
  - title: 7. Structured data
    text: JSON-LD that describes only what's visible
    icon: braces
  - title: 8. Links
    text: No broken links, every key page linked from another
    icon: waypoints
source: Lesson 3, The eight checks
:::

:::video
id: gf-l3-audit-prompt
kind: inline
status: paused
src: /learn/video/get-found/gf-l3-audit-prompt.mp4
captions: /learn/video/get-found/gf-l3-audit-prompt.vtt
poster: /learn/video/get-found/gf-l3-audit-prompt.jpg
transcript: Here's the audit on the Rolling Ledger site in Claude Code. We paste the eight-check prompt and ask for read-only. The agent reads the robots file, the sitemap code and every page template. It reports in plain English: canonicals point at the preview address, four pages share one title, the blog has no Article markup, and the hero image is 2 megabytes. Each item has a file and a proposed fix. Nothing has changed yet.
:::

## Run the audit

Ask your builder agent for a read-only audit first. Fixes come after you've read it.

```text
Audit our site for technical SEO. Read-only: change nothing.
Check these eight things and report each as OK or a problem, in plain English:
1. robots.txt: are search crawlers allowed and private areas disallowed?
2. sitemap.xml: does it list every public page on our real domain, and nothing else?
3. canonical links: does every page name itself on our real https domain?
4. titles and meta descriptions: unique per page, title under about 60 characters?
5. headings: exactly one H1 per page, sections under H2s?
6. images and scripts that could slow the first screen (name the biggest ones)
7. structured data: what JSON-LD exists, and does it match visible content?
8. broken internal links, and important pages with no links pointing to them
For each problem: the file, why it matters, and the smallest fix you propose.
```

Then check speed yourself: paste your home page and one key page into [PageSpeed Insights](https://pagespeed.web.dev/) and note the mobile Core Web Vitals. Field data from real visitors appears only once a page has enough traffic; until then, use the lab score as a guide.

:::figure
id: vitals
kind: stats
track: marketing
eyebrow: Check 6 · Core Web Vitals
title: What good looks like on mobile
alt: Core Web Vitals counts as good when Largest Contentful Paint is under 2.5 seconds, Interaction to Next Paint is under 200 milliseconds and Cumulative Layout Shift is under 0.1.
items:
  - value: "< 2.5 s"
    label: LCP, Largest Contentful Paint
    note: How fast the main content appears. Often a big hero image
  - value: "< 200 ms"
    label: INP, Interaction to Next Paint
    note: How fast the page reacts to a tap
  - value: "< 0.1"
    label: CLS, Cumulative Layout Shift
    note: How much the page jumps while it loads
action: Paste your home page and one key page into PageSpeed Insights and note the mobile numbers.
source: Lesson 3, Run the audit
:::

## Structured data, the useful kinds

Structured data is a block of JSON-LD that tells search engines what a page is about. For a small business, four types cover most needs:

- **Organization** (or **LocalBusiness** if you serve an area): name, logo, URL, contact and `sameAs` links to your official profiles. Put it on the home page.
- **Person** for the founder, on the about page, linked from articles as the author.
- **Article** on blog posts and answer pages, with the author and the date published and modified.
- **Product** or **Service** with real prices, where you sell something.

Two warnings. First, structured data must describe what's visible on the page; adding things that aren't there breaks Google's guidelines. Second, some rich results have been cut back: Google shows FAQ rich results only for a small set of well-known government and health sites, and has dropped HowTo rich results. You can still use FAQ markup, but don't expect it to change how your result looks. Google also says structured data isn't required for AI features.

:::figure
id: schema
kind: table
track: marketing
eyebrow: Structured data
title: The four types worth adding, and two that stopped paying
alt: Four structured data types cover most small businesses. Organization or LocalBusiness on the home page, Person on the about page, Article on posts and answer pages, and Product or Service where you sell. FAQ rich results now show only for some government and health sites, and HowTo rich results were dropped.
columns: Type | Where it goes | What it says
rows:
  - Organization or LocalBusiness | Home page | Name, logo, URL, contact, sameAs profiles
  - Person | About page | The founder, linked from articles as author
  - Article | Posts and answer pages | Author, date published and modified
  - Product or Service | Sales pages | Real prices
  - FAQ | Optional | No rich result for most sites now
  - HowTo | Skip | Google dropped the rich result
action: Describe only what's visible on the page, then test it in the Rich Results Test before it goes live.
source: Lesson 3, Structured data
:::

:::figure
id: pr-flow
kind: flow
track: marketing
eyebrow: Fix it safely
title: The agent proposes, you approve
alt: The agent audits read-only and reports. You pick which fixes to make. The agent opens one pull request per group with a plain-English summary. Automatic checks and a preview run. You read the summary and check the preview, then merge and request indexing.
steps:
  - title: Audit, read-only
    text: A report of OK or problem for each check
    icon: clipboard-list
  - title: Pick the fixes
    text: Crawl and indexing first, then canonicals and titles, then speed
    who: you
  - title: Agent opens a pull request
    text: One per group, with a plain-English summary
    icon: git-pull-request
  - title: Checks and a preview run
    text: Automatically, before anything goes live
    icon: monitor-check
  - title: Read it, then merge
    text: Check one page on the preview yourself
    who: you
  - title: Request indexing
    text: URL Inspection on the changed pages
    icon: refresh-cw
takeaway: robots.txt and canonical changes always get a second look. A wrong one can drop the whole site.
source: Lesson 3, Fix it through a pull request
:::

:::video
id: gf-l3-agent-pr
kind: inline
status: paused
src: /learn/video/get-found/gf-l3-agent-pr.mp4
captions: /learn/video/get-found/gf-l3-agent-pr.vtt
poster: /learn/video/get-found/gf-l3-agent-pr.jpg
transcript: Now the fix. We ask the agent to fix only the canonical addresses and the duplicate titles, in one pull request. It changes two files and writes a summary we can read. We open the preview, view the page source, and see the canonical now uses the real domain. We paste the preview into the Rich Results Test to check the markup still passes. Then we merge, and ask Search Console to recrawl the home page.
:::

## Fix it through a pull request

Pick the fixes that matter most: anything that blocks crawling or indexing first, then canonicals and titles, then speed and structured data. Ask for one pull request per group so each is easy to review:

```text
Fix only these problems from your audit: [list]. Open one pull request.
In the description, list each change in plain English and how I can check
it on the preview. Don't touch robots.txt or anything else not on the list.
```

Review it the way GitHub for Non-Developers taught you: read the summary, open the preview, check one page yourself, then merge. After it's live, use URL Inspection on the changed pages and click **Request indexing**.

:::warning
A wrong robots.txt or canonical change can drop your whole site from search. Never let an agent change either one without your review, and never give it hosting or registrar passwords to "fix things directly". If something breaks, revert the pull request; that's why every change goes through one.
:::

:::try-it
Open your home page, right-click and choose View Page Source. Search for `canonical`. Does the address use your real domain with https? If it shows a hosting or preview address, you've found your first fix.
:::

:::checkpoint
Q: The agent proposes adding FAQ structured data with ten questions that aren't on the page. What do you say?
- [ ] Yes, more markup means more AI citations
- [x] No. Structured data must describe what's visible, and FAQ rich results are limited to a few authoritative sites anyway
- [ ] Yes, but only on the home page
Why: Markup for content that isn't on the page breaks Google's structured data guidelines. Google also says structured data isn't required for its AI features.
:::

:::takeaways
- Eight checks cover technical SEO for a small site. An agent can audit them in minutes.
- Audit read-only first, then fix in small pull requests you review.
- Core Web Vitals good: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- Structured data must match the visible page. Use Organization, Person, Article and Product or Service.
:::

## Go deeper

- [Google: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) - the basics from Google
- [Google: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) - what LCP, INP and CLS measure
- [Google: Introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) - supported types and guidelines
- [Ahrefs Webmaster Tools](https://ahrefs.com/webmaster-tools) - free site audit and backlinks for sites you verify
