---
module: 2
lesson_number: 7
course: get-found
template: v2
---

# Exercise 7: Refresh Three Pages and Link Them From Your Strongest

:::key-concept
You'll find your slipping pages in Search Console, decide what to do with each, refresh up to three, and add internal links from your strongest pages, all in one reviewed pull request. At the end you'll have a refresh routine you can run every quarter.
:::

**Time:** 40 minutes · **You'll need:** Search Console with at least 3 months of data, Claude or Claude Code, your site's repository · **Builds on:** Lesson 7

:::video
id: gf-ex7-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex7-setup.mp4
captions: /learn/video/get-found/gf-ex7-setup.vtt
poster: /learn/video/get-found/gf-ex7-setup.jpg
transcript: In this exercise you'll win back traffic you already earned. Compare the last three months with the three before in Search Console and export the Pages tab. Have Claude list the slipping pages. Decide refresh, merge or leave for each. Refresh up to three, add links from your strongest pages, and ship it all in one pull request. Change the last-updated date only on pages you really changed.
:::

:::figure
id: start
kind: table
track: marketing
eyebrow: Exercise 7 · 40 minutes · where you start
title: Your decay list, decisions still blank
alt: A sample decay list from the Search Console comparison, with clicks and positions before and after for slipping pages, and a blank decision column waiting for refresh, merge or leave on each.
columns: Page | Clicks before → after | Position before → after | Decision
rows:
  - Quarterly taxes | 410 → 242 | 4 → 9 | ?
  - Fuel and mileage | 180 → 130 | 7 → 11 | ?
  - Pricing guide | 260 → 190 | 3 → 3 | ?
  - Two seasonal pages | Down | Steady | ?
takeaway: You'll fill the Decision column, refresh up to three, and ship it all in one reviewed pull request.
source: Exercise 7
note: Sample numbers
:::

## Warm-up

:::checkpoint
Q: Two of your pages rank for the same queries and both have slipped. What's usually best?
- [ ] Delete the weaker one
- [x] Merge them into the stronger page and 301-redirect the weaker one to it
- [ ] Keep both and add more keywords to each
Why: Two pages competing for the same queries split their strength. Merging with a permanent redirect keeps what both earned.
:::

## Steps

1. **Export the comparison.** In Search Console Performance, compare the last 3 months with the previous 3 months, open the Pages tab and export it.

   New site with too little data? Use the pages you published in Exercise 6 and earlier, and skip to step 4 with "refresh" as the decision for your oldest page.

2. **Find the slippers.** Give the export to Claude with the decay prompt from Lesson 7.

3. **Decide.** Add a `Refresh Log` tab to your marketing sheet: URL | Clicks before | Clicks after | Decision | Reason | Done date. Decide refresh, merge or leave for each page, using the table in Lesson 7.

4. **Refresh up to three.** For each page marked refresh, run the refresh prompt from Lesson 7 with the page text and its queries. Check every marked change and confirm every flagged fact.

5. **Merge if needed.** For each merge, ask your builder agent to move the useful content into the stronger page and add a 301 redirect from the old address.

6. **Add internal links.** Run the internal-link prompt from Lesson 7 with your export and sitemap.

7. **Ship one pull request.** Ask the builder agent to put the refreshes, merges, redirects and links in one pull request, with `dateModified` updated only on pages whose content changed.

8. **Review and merge.** Check the preview, click a redirect to make sure it works, merge, and request indexing for each changed page.

9. **Set the routine.** Add "Run the refresh routine" to your calendar every 3 months.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 7 · route map
title: Your 40 minutes, step by step
alt: Four minutes to export the comparison and find the slipping pages, five to decide refresh, merge or leave in a Refresh Log, fourteen to refresh up to three pages, four for any merge with a 301 redirect, five for internal links, six to ship and review one pull request, and two to set a quarterly routine.
steps:
  - title: Export and find the slippers
    text: 3 months vs the 3 before, the Lesson 7 decay prompt
    time: 4 min
  - title: Decide in a Refresh Log
    text: Refresh, merge or leave, with a reason
    time: 5 min
    who: you
  - title: Refresh up to three
    text: Check every marked change and flagged fact
    time: 14 min
    who: you
  - title: Merge if needed
    text: Content into the stronger page, a 301 redirect
    time: 4 min
  - title: Add internal links
    text: From your strongest pages
    time: 5 min
  - title: One pull request, reviewed
    text: Click a redirect, merge, request indexing
    time: 6 min
    who: you
  - title: Set the routine
    text: Every 3 months on your calendar
    time: 2 min
source: Exercise 7, steps 1 to 9
note: New site? Refresh your oldest page instead
:::

## Done when

- [ ] Your `Refresh Log` lists each slipping page with a decision and reason
- [ ] Up to three pages are refreshed, with every change reviewed
- [ ] Any merges have working 301 redirects
- [ ] New internal links from your strongest pages are live
- [ ] A quarterly reminder is set

:::example
title: See an example result

Rolling Ledger found five slipping pages. The quarterly tax page (down 41% in clicks) was refreshed with this year's deadlines and a new section on safe-harbour payments. The fuel page was merged into the truck deduction page with a 301 redirect. The pricing guide got a sharper 45-word opening answer, because an AI Overview now answers its main question. Two pages with normal seasonal dips were left alone. The pillar page and home page now link to all three refreshed pages. Six weeks later, the tax page was back above its old click level.

:::video
id: gf-ex7-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex7-reveal.mp4
captions: /learn/video/get-found/gf-ex7-reveal.vtt
poster: /learn/video/get-found/gf-ex7-reveal.jpg
transcript: Here's the Rolling Ledger refresh. Five slipping pages, five decisions. The tax page got this year's deadlines. The fuel page was merged into the truck page with a redirect. The pricing guide got a sharper opening answer. Two seasonal dips were left alone. One pull request carried it all, plus links from the pillar and home pages. Six weeks later the tax page was back above where it started.
:::

:::figure
id: result
kind: table
track: marketing
eyebrow: Example result · Rolling Ledger
title: Rolling Ledger's refresh log
alt: Rolling Ledger's refresh log. The quarterly tax page, down 41 percent, was refreshed with this year's deadlines. The fuel page was merged into the truck deduction page with a 301. The pricing guide got a sharper opening answer because an AI Overview answers it. Two seasonal pages were left alone. Six weeks later the tax page was above its old clicks.
columns: Page | Decision | Why
rows:
  - Quarterly taxes, down 41% | Refresh | This year's deadlines, a new safe-harbour section
  - Fuel and mileage | Merge, 301 | Into the truck deduction page
  - Pricing guide | Refresh the opening | An AI Overview now answers its question
  - Two seasonal pages | Leave | Normal yearly dip, noted
highlight: 0
takeaway: Six weeks later, the tax page was back above its old click level.
source: Exercise 7, example result
note: Example numbers
:::
:::

:::coached
**For 1-on-1 coaching clients.** Make refreshing a system.

1. Run the decay comparison for 6-month and 12-month windows too.
2. Write a one-page refresh checklist for your business, including the facts that go stale (prices, dates, rules).
3. Map your internal links: which pages link to your three most important pages today?

**Bring to your session:** your refresh log, the longer comparisons, your checklist and your link map.

**Your coach will:**
- Check your refresh-versus-merge calls
- Find pages that should be linked from more places
- Help you plan which facts to review on a schedule
:::
