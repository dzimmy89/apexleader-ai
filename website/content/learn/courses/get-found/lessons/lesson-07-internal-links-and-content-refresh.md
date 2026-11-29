---
module: 2
lesson_number: 7
course: get-found
template: v2
---

# Lesson 7: Internal Links and Content Refresh

:::video
id: gf-l7-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l7-overview.mp4
captions: /learn/video/get-found/gf-l7-overview.vtt
poster: /learn/video/get-found/gf-l7-overview.jpg
transcript: Publishing is the start, not the end. Pages slip as competitors publish, facts go out of date, and AI answers prefer what's current. The cheapest SEO win for a small site is usually not a new page, it's refreshing one that's already slipping, and linking to it from your strongest pages. In this lesson you'll find decaying pages in Search Console, have an agent propose refreshes and internal links, and ship them in one pull request.
:::

:::key-concept
Content decay is when a page that used to get clicks gets fewer, because results changed, competitors improved, or the page went out of date. A refresh updates the facts, fills new questions and improves the answer, without starting over. Internal links are links between your own pages; they help search engines find pages and understand which ones matter most. Together they're the highest-return SEO work for a site with a few dozen pages.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 7 of 12 · free
title: From publish-and-forget to pages that keep earning
alt: You start with older pages quietly losing clicks. The lesson finds the slipping pages in Search Console, decides whether to refresh, merge or leave each one, refreshes honestly, and points links from your strongest pages at them. You finish with traffic recovered faster than a new page could earn it.
start:
  title: Pages quietly slipping
  text: Three older pages each losing a third of their clicks.
steps:
  - title: Find the slipping pages
    text: Compare 3 months with the 3 before, sort by clicks lost
  - title: Refresh, merge or leave
    text: Update honestly, redirect merged pages
  - title: Link from strength
    text: Your strongest pages point at the ones you refreshed
end:
  big: Highest return
  text: For a site with a few dozen pages, more than one new page a week.
source: Get Found, Lesson 7
note: Free to read
:::

## What you'll be able to do

- Find pages that are slipping using a Search Console date comparison
- Decide whether to refresh, merge or leave a page
- Have an agent propose internal links from your strongest pages
- Update a page honestly, with a real "last updated" date

## Why this matters

A solo founder can write maybe one great page a week. If three older pages are each losing a third of their clicks, refreshing them recovers more traffic than the new page will earn for months. AI answers add urgency: one study of Bing's citation data found Copilot citations to one site's pages dropped sharply within weeks when the pages weren't updated. The lesson it drew was simple: publish-and-forget doesn't work.

## Find the slipping pages

In Search Console, open **Performance**, click **Date**, choose **Compare**, and compare the last 3 months with the previous 3 months. Switch to the **Pages** tab and sort by **Clicks difference**. Export the table.

Then ask Claude Code or Claude to read the export:

```text
Here's a Search Console Pages export comparing two periods (CSV attached).
List pages that lost at least 20% of clicks, or lost average position by
more than 3, and had at least 50 impressions. For each, give: URL, clicks
before and after, position before and after. Then sort by clicks lost.
```

## Refresh, merge or leave

| What you see | What to do |
|---|---|
| Lost clicks, position dropped, facts are dated | **Refresh**: update facts and examples, answer new questions, improve the opening answer |
| Two of your pages compete for the same queries | **Merge** into the stronger page and redirect the weaker one to it |
| Impressions steady, clicks down, position steady | The results page changed, often an AI Overview now answers it. Improve the title and the opening answer; check the Generative AI performance report |
| Seasonal drop that happens every year | **Leave** it and note the pattern |

:::figure
id: decay
kind: chart
track: marketing
eyebrow: Content decay · illustrative
title: A page slipping, and recovering after a refresh
alt: An illustrative page holds steady around 120 clicks a week, slides to about 70 over three months as its position slips from 4 to 9, then recovers to about 130 within six weeks of a refresh, past where it started.
chart:
  type: line
  x: [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep]
  suffix: " /wk"
  series:
    - name: Weekly clicks
      values: [120, 122, 118, 102, 86, 70, 72, 110, 130]
  marks:
    - x: 6
      label: Refreshed
      note: Facts updated, new questions answered
takeaway: Average position slid from 4 to 9 before the refresh. Six weeks after it, clicks passed where they started.
source: Lesson 7
note: Illustrative numbers
:::

:::video
id: gf-l7-spotting-decay
kind: inline
status: paused
src: /learn/video/get-found/gf-l7-spotting-decay.mp4
captions: /learn/video/get-found/gf-l7-spotting-decay.vtt
poster: /learn/video/get-found/gf-l7-spotting-decay.jpg
transcript: Here's the comparison on Rolling Ledger. Last three months against the three before, sorted by clicks lost. Three pages stand out. The quarterly tax page lost 41 percent, and its deadlines are last year's. The fuel page and the truck deduction page compete for the same queries, so they'll be merged. The pricing guide's clicks fell while its position held, because an AI Overview now answers the question, so it needs a sharper opening answer.
:::

## Refresh honestly

When you refresh a page:

1. **Update facts, numbers and dates** in the content, and check every link still works.
2. **Answer new questions** from your question bank and People Also Ask.
3. **Strengthen the opening answer** so it's the clearest one on the results page.
4. **Add an experience insert** if the page has none.
5. **Change "Last updated" and `dateModified`** only when you changed the content meaningfully. Changing the date without changing the page misleads readers and doesn't help.

:::figure
id: refresh
kind: checklist
track: marketing
eyebrow: Refresh honestly
title: Five things a real refresh changes
alt: A real refresh updates facts, numbers, dates and links, answers new questions from your bank and People Also Ask, strengthens the opening answer, adds an experience insert if there is none, and changes Last updated only when the content changed meaningfully.
items:
  - title: Facts, numbers, dates and links
    text: Every link checked
    status: ok
  - title: New questions answered
    text: From your bank and People Also Ask
    status: ok
  - title: A stronger opening answer
    text: The clearest one on the results page
    status: ok
  - title: An experience insert
    text: If the page has none
    status: ok
  - title: The date, only if the page changed
    text: A new date on an unchanged page misleads readers
    status: ask
    tag: Only then
action: Two of your pages competing for the same queries? Merge them, and 301-redirect the weaker address.
source: Lesson 7, Refresh honestly
:::

```text
Refresh this page (current text and its Search Console queries attached).
Keep the URL and the structure that works. Update anything dated, answer
these new questions: [list], and tighten the opening answer to 50 words.
Mark every change so I can review it, and mark any fact I need to confirm.
```

## Internal links from strong pages

Pages that already get clicks and links pass some of that strength to the pages they link to. Point them at the pages you're refreshing.

```text
Here are our pages with clicks (Search Console export) and our sitemap.
For each page I'm refreshing [list], suggest 2 or 3 links from our
strongest related pages: the source page, the sentence where the link fits,
and the link text. Link text should describe the target page, not "click here".
Then open one pull request with the links. Don't change anything else.
```

:::figure
id: links
kind: org
track: marketing
eyebrow: Internal links
title: Link from strength
alt: Your strongest pages, the home page and the pillar page, link to the three pages you're refreshing. Each link uses text that describes the target, such as quarterly tax deadlines for food truck owners, never click here.
top:
  title: Your strongest pages
  text: The home page and the pillar page, with the most clicks and links
  icon: trending-up
nodes:
  - role: Refreshing
    name: Quarterly taxes page
    text: Linked from the pillar page
    gate: '"quarterly tax deadlines for food truck owners"'
  - role: Refreshing
    name: Fuel and mileage page
    text: Linked from the pillar page
    gate: '"tracking fuel miles for a food truck"'
  - role: Refreshing
    name: Cash sales page
    text: Linked from the home page
    gate: '"recording cash sales from a food truck"'
action: Link text describes the target page, never "click here". One pull request with the links, nothing else changed.
source: Lesson 7, Internal links from strong pages
note: Example pages
:::

:::video
id: gf-l7-link-pr
kind: inline
status: paused
src: /learn/video/get-found/gf-l7-link-pr.mp4
captions: /learn/video/get-found/gf-l7-link-pr.vtt
poster: /learn/video/get-found/gf-l7-link-pr.jpg
transcript: Now the links. Claude Code reads the Search Console export and the sitemap, and suggests links from the pillar page and the home page to the three pages we're refreshing, each with a sentence and descriptive link text. We drop one that doesn't read naturally. It opens a single pull request with the refreshed pages, the merge redirect and the links. We read the summary, check the preview, and merge.
:::

:::warning
When you merge two pages, always redirect the old address to the new one with a permanent (301) redirect. Deleting a page that has links and clicks without a redirect throws away what it earned and gives visitors a dead end.
:::

:::try-it
Open Search Console and compare the last 3 months with the previous 3 months on the Pages tab. Which page lost the most clicks? Write down one reason you think it slipped.
:::

:::checkpoint
Q: A page's impressions and position are steady, but clicks fell by a third. What's the likely cause?
- [ ] Google stopped indexing it
- [x] The results page changed, for example an AI Overview now answers the question, so fewer people click
- [ ] The page needs a newer "last updated" date
Why: Steady impressions and position mean you're still shown. Fewer clicks usually means something above you now answers the question. Sharpen the title and opening answer, and check the Generative AI report.
:::

:::takeaways
- Refreshing slipping pages often beats writing new ones for a small site.
- Find decay with a Search Console date comparison on the Pages tab.
- Refresh, merge with a 301 redirect, or leave seasonal dips alone.
- Link from your strongest pages with descriptive link text, and update dates only for real changes.
:::

## Go deeper

- [Google: Links best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) - crawlable links and good anchor text
- [Google: Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects) - when and how to use permanent redirects
- [What 20,000 Copilot citations taught us](https://www.searchinfluence.com/blog/bing-ai-performance-report-copilot-citations/) - one site's study of citation decay in Bing's AI Performance data
