---
module: 1
lesson_number: 3
course: get-found
template: v3
checked: 2026-12
teaches_words: true
needs: get-found/1
pairs: build-product-and-site/5, github-for-founders/2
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
SEO means the work of getting found in search. Technical SEO is the plumbing part. It makes sure search engines and AI crawlers can reach, read and trust every page. For a small site it comes down to eight checks. Your AI builder can run all eight and propose fixes. You approve them through a pull request, like any other change.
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

- Name the eight checks and what "good" looks like for each
- Have your AI builder inspect your site without changing it
- Read your page speed scores
- Add structured data the right way, and test it first

## Before you start

You need:

- Your site folder open in Claude Code
- Search Console, from Lesson 1
- About 40 minutes

## Why this matters

Most small sites lose search visitors to boring plumbing problems. Every page has the same title. The page list names pages that were deleted. The top picture is slow.

None of it is hard to fix. Finding it used to take an expert. An AI builder can read every file of your site in minutes. That turns this job from a hire into a 30-minute monthly check.

## The eight checks

| Check | Good looks like | Where to see it |
|---|---|---|
| Crawl access | robots.txt allows search crawlers; private areas are disallowed; no firewall blocks Googlebot or Bingbot | `/robots.txt`, Search Console URL Inspection |
| Sitemap | Lists every public page on your real site address, and nothing deleted or private | `/sitemap.xml`, Search Console Sitemaps |
| Canonical | Each page names one address as the real one, on your real site address, with https | Page source, URL Inspection ("Google-selected canonical") |
| Titles and descriptions | Unique per page; title says what the page answers in about 60 characters | Page source, Search Console Performance |
| Headings | One H1 that matches the page's question; H2s for each section | Page source |
| Speed | Core Web Vitals "good": LCP under 2.5 s, INP under 200 ms, CLS under 0.1 | [PageSpeed Insights](https://pagespeed.web.dev/), Search Console Core Web Vitals |
| Structured data | JSON-LD that describes only what's visible on the page | [Rich Results Test](https://search.google.com/test/rich-results), [Schema Markup Validator](https://validator.schema.org/) |
| Links | No broken internal links; every important page linked from at least one other page | Agent audit, Ahrefs Webmaster Tools Site Audit |

Three of those words need a line each.

- **robots.txt** is a small file that tells crawlers where they may and may not go.
- **A canonical link** is a line in a page that says "this is my one true address". It stops copies from competing with each other.
- **Structured data** is a hidden label that tells search engines what a page is: a business, a person, an article.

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

## Step 1: Run the check

Ask for a look-only check first. Fixes come after you have read it.

In Claude Code, with your site open, paste:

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

You should see eight lines, each marked OK or a problem, and no changed files.

## Step 2: Check speed yourself

1. Open [PageSpeed Insights](https://pagespeed.web.dev/).
2. Paste your home page address. Click **Analyze**.
3. Look at the **Mobile** tab.

You should see three scores, each green, orange or red. Green is the goal. A new site may only show test scores, since real visitor numbers need more visitors. Use the test scores as a guide.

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

## Step 3: Know which structured data helps

For a small business, four kinds cover most needs.

- **Organization**, or **LocalBusiness** if you serve an area. It holds your name, logo, site and contact details. Put it on the home page.
- **Person** for the founder, on the About page.
- **Article** on blog posts and answer pages, with the author and the dates.
- **Product** or **Service** with real prices, where you sell something.

Two warnings. First, structured data must describe what a visitor can see on the page. Adding things that are not there breaks Google's rules. Second, question-and-answer labels no longer change how most results look. Google now shows those extras for only a few well-known sites. Google also says its AI answers do not require structured data.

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

## Step 4: Fix it through a pull request

Fix in this order: anything that blocks crawlers first, then canonical links and titles, then speed and structured data.

1. Ask for one pull request per group, so each is easy to review:

```text
Fix only these problems from your audit: [list]. Open one pull request.
In the description, list each change in plain English and how I can check
it on the preview. Don't touch robots.txt or anything else not on the list.
```

You should see a link to a pull request.

2. Review it as the GitHub course taught you. Read the summary. Open the preview. Check one page yourself. Then approve it.
3. Once it is live, open Search Console. Paste a changed page into **URL Inspection** and click **Request indexing**. This asks Google to visit again soon.

:::warning
A wrong robots.txt or canonical change can drop your whole site from search. Never let an AI builder change either one without your review. Never give it passwords so it can "fix things directly". If something breaks, revert the pull request. That is why every change goes through one.
:::

:::try-it
Open your home page. Right-click and choose View Page Source. Search for `canonical`. Does the address use your real site name with https? If it shows some other address, you have found your first fix.
:::

## If it goes wrong

- **The check lists 40 problems.** Ask: "Which five matter most for being found? Rank them."
- **The builder changed files during the check.** Say "undo that". Then repeat that the check is look-only.
- **A speed score is red.** The usual cause is one huge picture. Ask the builder to shrink the biggest pictures on that page.
- **The Rich Results Test shows errors.** Paste the errors to your builder and ask it to fix the structured data in a pull request.
- **Visitors drop after a change.** Revert the pull request first. Find the cause second.

:::checkpoint
Q: The agent proposes adding FAQ structured data with ten questions that aren't on the page. What do you say?
- [ ] Yes, more markup means more AI citations
- [x] No. Structured data must describe what's visible, and FAQ rich results are limited to a few authoritative sites anyway
- [ ] Yes, but only on the home page
Why: Markup for content that isn't on the page breaks Google's structured data guidelines. Google also says structured data isn't required for its AI features.
:::

:::takeaways
- Eight checks cover the plumbing for a small site. An AI builder can run them in minutes.
- Look first. Then fix in small pull requests you review.
- Aim for green speed scores on mobile.
- Structured data must match the page a visitor sees.
:::

## Go deeper

- [Google: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) - the basics from Google
- [Google: Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) - what the three speed scores measure
- [Google: Introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) - the kinds Google supports and its rules
- [Ahrefs Webmaster Tools](https://ahrefs.com/webmaster-tools) - a free site check for sites you own
