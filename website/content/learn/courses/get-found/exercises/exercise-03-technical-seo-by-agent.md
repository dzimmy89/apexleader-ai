---
module: 1
lesson_number: 3
course: get-found
template: v3
teaches_words: true
---

# Exercise 3: Audit Your Site and Merge One Fix

:::key-concept
At the end your site's basics are clean. Your AI builder checks the site against eight technical points without changing anything. Then it fixes the most important problems in one pull request, which you review and approve. You keep the report to repeat each month.
:::

**Time:** 40 minutes · **You'll need:** your site's project on GitHub, your AI builder, Search Console from Exercise 1, the problem list from Exercise 1 · **Builds on:** Lesson 3, and GitHub for Non-Developers

:::video
id: gf-ex3-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex3-setup.mp4
captions: /learn/video/get-found/gf-ex3-setup.vtt
poster: /learn/video/get-found/gf-ex3-setup.jpg
transcript: In this exercise your builder agent audits your site, read-only, against the eight checks. Save the report. Run PageSpeed Insights on two pages. Then pick the problems that block crawling or indexing first, and have the agent fix them in one pull request. Check the preview, test the markup, merge, and ask Search Console to recrawl. Leave robots.txt alone unless the audit says it's blocking something important.
:::

:::figure
id: start
kind: checklist
track: marketing
eyebrow: Exercise 3 · 40 minutes · sample audit
title: An audit before the fixes
alt: A sample read-only audit of the eight checks. Canonicals on the preview address, four duplicate titles and a 2 MB hero image fail. The blog has no Article markup, to improve later. Crawl access, sitemap, headings and links pass.
items:
  - title: Canonical
    text: Points at the hosting preview address
    status: fail
    tag: Fix
  - title: Titles
    text: Four service pages share one title
    status: fail
    tag: Fix
  - title: Speed
    text: A 2 MB hero image on the home page
    status: fail
    tag: Fix
  - title: Structured data
    text: No Article markup on the blog
    status: check
    tag: Improve
  - title: Crawl access
    status: pass
  - title: Sitemap
    status: pass
  - title: Headings
    status: pass
  - title: Links
    status: pass
takeaway: You finish with this report saved, and the reds fixed in one pull request you reviewed.
source: Exercise 3
note: Sample audit
:::

## Warm-up

:::checkpoint
Q: Your audit lists six problems. Which do you fix first?
- [ ] The slow image, because speed matters most
- [x] Anything that stops pages being crawled or indexed, such as a wrong canonical or a blocked page
- [ ] The missing structured data
Why: Fix the earliest broken step first. A page that can't be crawled or indexed gains nothing from speed or markup.
:::

## Steps

1. **Run the audit.** Open your site's project in your builder. Paste the read-only audit request from Lesson 3.

   You should see a report that lists problems and changes nothing.

2. **Save the report.** Ask the builder to save it as `notes/seo-audit-YYYY-MM-DD.md` on a new branch. Do not merge anything yet.

3. **Check speed.** Run your home page and your most important page through PageSpeed Insights on mobile. Add the three scores it calls LCP, INP and CLS to the report.

4. **Rank the problems.** Mark each one:
   - 1 if it stops search engines from reading or listing a page
   - 2 if it is about page titles, headings or which address is the official one
   - 3 for speed, structured data and links

5. **Fix the 1s and 2s.** Paste the fix request from Lesson 3 with your list. No 1s or 2s? Fix the biggest 3.

   You should see one pull request.

6. **Review it.** Read the summary. Open the preview. If structured data changed, paste the preview address into Google's Rich Results Test.

7. **Merge and ask for a fresh look.** Merge the pull request. Once it is live, open URL Inspection in Search Console for each changed page and click **Request indexing**.

8. **Make it monthly.** Add "Run the SEO audit" to your monthly Search check reminder.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 3 · route map
title: Your 40 minutes, step by step
alt: Eight minutes to run and save the read-only audit, five to check speed in PageSpeed Insights, four to rank problems 1, 2 or 3, five for the agent to fix the 1s and 2s, ten to review the pull request, five to merge and request indexing, and three to add the audit to your monthly check.
steps:
  - title: Run and save the audit
    text: Read-only, saved as notes/seo-audit-date.md
    time: 8 min
  - title: Check speed
    text: Two pages, mobile LCP, INP and CLS
    time: 5 min
  - title: Rank the problems
    text: "1 blocks indexing, 2 canonical and titles, 3 the rest"
    time: 4 min
    who: you
  - title: Fix the 1s and 2s
    text: The Lesson 3 fix prompt, one pull request
    time: 5 min
  - title: Review the pull request
    text: Summary, preview, page source, Rich Results Test
    time: 10 min
    who: you
  - title: Merge and recrawl
    text: Request indexing for each changed page
    time: 5 min
    who: you
  - title: Make it monthly
    text: Add it to your Search check reminder
    time: 3 min
source: Exercise 3, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The report is full of words you do not know.** Ask the builder: "Explain each problem in one plain sentence and say what a visitor would notice."
- **The builder started fixing during the audit.** Stop it. Say "Read-only. List problems. Change nothing."
- **PageSpeed scores are poor.** The usual cause is one huge image. Ask the builder to shrink the biggest images first.

## Done when

- [ ] You have a saved audit report covering all eight checks
- [ ] PageSpeed results for two pages are in the report
- [ ] One pull request with your top fixes is reviewed and merged
- [ ] You've requested indexing for the changed pages

:::example
title: See an example result

For Rolling Ledger, the audit found three problems and one improvement. Canonicals pointed at the hosting preview address, four service pages shared the title "Rolling Ledger", and the hero image was 2 MB, which put mobile LCP at 4.1 seconds. The first pull request fixed the canonicals and wrote four unique titles. A second, smaller pull request compressed the hero image, and LCP dropped to 1.9 seconds on the next PageSpeed run. Article markup for the blog was left for Lesson 6, when the first article gets an author.

:::video
id: gf-ex3-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex3-reveal.mp4
captions: /learn/video/get-found/gf-ex3-reveal.vtt
poster: /learn/video/get-found/gf-ex3-reveal.jpg
transcript: Here's how it went for Rolling Ledger. The audit found canonicals on the preview address, four pages with the same title, and a 2 megabyte hero image. One pull request fixed the canonicals and titles, and we checked the preview source before merging. A second one compressed the image, and mobile LCP went from 4.1 seconds to 1.9. Every check is green except blog markup, which waits for the first article.
:::

:::figure
id: result
kind: stats
track: marketing
eyebrow: Example result · Rolling Ledger
title: Two reviewed pull requests later
alt: After two reviewed pull requests, Rolling Ledger's mobile LCP dropped from 4.1 seconds to 1.9 seconds, failing checks went from 3 to 0 and passing checks from 4 to 7. Article markup waits for Lesson 6.
items:
  - value: 4.1 → 1.9 s
    label: Mobile LCP
    note: Compressing the hero image, in its own small pull request
    key: true
  - value: 3 → 0
    label: Failing checks
    note: Canonicals fixed and four unique titles written
  - value: 4 → 7
    label: Passing checks
    note: Blog markup waits for Lesson 6, when articles get an author
source: Exercise 3, example result
note: Example numbers
:::

A patio builder's audit often finds the same thing: big job photos straight off a phone that slow the page down.

A patio builder's audit often finds the same thing: big job photos straight off a phone that slow the page down.
:::

:::coached
**For 1-on-1 coaching clients.** Go a level deeper.

1. Verify your site in Ahrefs Webmaster Tools and run its free Site Audit. Compare its findings with your agent's.
2. Add Organization and Person structured data, and test both in the Rich Results Test and the Schema Markup Validator.
3. Check the Core Web Vitals report in Search Console for any URL groups marked poor.

**Bring to your session:** both audit reports, your merged pull requests and the structured data test results.

**Your coach will:**
- Review your robots.txt and canonical setup line by line
- Help you decide which remaining items are worth fixing
- Check your structured data matches what's on the page
:::
