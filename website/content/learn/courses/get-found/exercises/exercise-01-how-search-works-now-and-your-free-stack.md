---
module: 1
lesson_number: 1
course: get-found
template: v3
---

# Exercise 1: Set Up Your Free Search Stack and Take a Baseline

:::key-concept
At the end Google and Bing both know your site is yours and have started collecting numbers on it. You also have a one-page snapshot of where you stand today. Every later lesson is measured against it.
:::

**Time:** 35 minutes · **You'll need:** your live site on your own web address, access to its DNS settings or its GitHub project, a Google account and a Microsoft account · **Builds on:** Lesson 1, and Build the Product and the Site

:::video
id: gf-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex1-setup.mp4
captions: /learn/video/get-found/gf-ex1-setup.vtt
poster: /learn/video/get-found/gf-ex1-setup.jpg
transcript: In this exercise you'll switch on the two free consoles every site needs. Verify your domain in Google Search Console, submit your sitemap, then import the site into Bing Webmaster Tools and turn on IndexNow. Have your builder agent check robots.txt, the sitemap and canonical links. Finish by saving a baseline tab in your marketing sheet: pages indexed, top queries, and any AI-feature numbers. Every later lesson measures against it.
:::

:::figure
id: start
kind: checklist
track: marketing
eyebrow: Exercise 1 · 35 minutes
title: Your starting checklist
alt: Six setup tasks to tick off in 35 minutes. Verify a Search Console domain property, submit the sitemap, import the site into Bing, turn on IndexNow, have an agent check robots.txt and canonicals, and save a dated Search Baseline tab.
items:
  - title: Search Console verified
    text: A domain property, through a DNS TXT record
  - title: Sitemap submitted
    text: sitemap.xml, listing every public page
  - title: Bing imported from Search Console
    text: Verifies it and copies the sitemap
  - title: IndexNow on
    text: Built into your host, or a pull request for it
  - title: Agent check run
    text: robots.txt, sitemap, titles, canonicals, read-only
  - title: Baseline tab saved
    text: Today's numbers, even if some are zero
source: Exercise 1
:::

## Warm-up

:::checkpoint
Q: Why verify a "domain property" in Search Console rather than a single URL-prefix property?
- [ ] It's the only option that works for small sites
- [x] It covers every version of your site, with and without www and on http and https, in one property
- [ ] It makes your pages rank higher
Why: A domain property, verified with a DNS record, collects data for all versions of your domain, so nothing falls through the cracks.
:::

## Steps

1. **Add your site in Search Console.** Search Console is Google's free tool that shows how your site does in search. Open it, choose **Domain** and enter your address without `https://`. Google gives you a TXT record, which is a line of text.

2. **Prove the site is yours.** Add that TXT record where your web address is managed. Then click **Verify**. It can take a few minutes to an hour.

   You should see a green "Ownership verified" message.

3. **Submit your sitemap.** A sitemap is a file that lists your pages. In **Sitemaps**, enter `sitemap.xml` and submit. No sitemap? Ask your AI builder to make one that lists every public page.

4. **Copy it all into Bing.** Sign in to Bing Webmaster Tools. Choose **Import from Google Search Console** and pick your site.

   You should see your site listed in Bing with the sitemap already there.

5. **Turn on IndexNow.** IndexNow tells search engines right away when a page changes. Ask the company that runs your site whether it supports this. If not, ask your builder:

   ```text
   Add IndexNow to our site: generate a key file, host it at the root, and
   ping the IndexNow endpoint with each changed URL when we deploy. Open a pull
   request and explain what it does. Don't merge it.
   ```

6. **Run the check from Lesson 1.** Paste the four-question check into your builder. Write down every problem it finds. Do not fix them yet. Lesson 3 does that.

7. **Save a baseline.** In your marketing sheet, add a tab called `Search Baseline` with today's date and:
   - pages indexed and not indexed, from Search Console's Pages report
   - your top 10 searches by impressions, from Performance. It may be empty for a new site
   - AI-feature impressions, if that report shows for your site
   - Bing citations, if the AI Performance report shows any

8. **Set a reminder.** Add a 15-minute calendar event on the first Monday of each month called "Search check".

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 1 · route map
title: Your 35 minutes, step by step
alt: Ten minutes to add a Search Console domain property and its DNS record, three to submit the sitemap, three to import into Bing, five for IndexNow, five for the agent check, seven to save a baseline and two to set a monthly reminder.
steps:
  - title: Verify Search Console
    text: Domain property, TXT record, a pull request if DNS lives in code
    time: 10 min
    who: you
  - title: Submit the sitemap
    text: Or have the agent generate one
    time: 3 min
  - title: Import into Bing
    text: Import from Google Search Console
    time: 3 min
  - title: Turn on IndexNow
    text: Check your host first, else an agent pull request
    time: 5 min
  - title: Run the agent check
    text: List problems, don't fix yet
    time: 5 min
  - title: Save a baseline
    text: Indexed, top queries, AI impressions, Bing citations
    time: 7 min
  - title: Set a monthly reminder
    text: First Monday, 15 minutes, "Search check"
    time: 2 min
source: Exercise 1, steps 1 to 8
note: DNS can take up to an hour
:::

## If you get stuck

- **Verify fails.** Wait 30 minutes and click it again. Check the TXT record was pasted whole, with no extra spaces.
- **You cannot find your DNS settings.** They are at the company where you bought your web address. Search its help for "add TXT record".
- **The reports are empty.** That is normal for the first few days. Save the baseline anyway and note "no data yet".

## Done when

- [ ] Search Console shows your domain property as verified, with a sitemap submitted
- [ ] Bing Webmaster Tools shows your site, imported from Search Console
- [ ] IndexNow is on, or a pull request for it is open
- [ ] You have your builder's list of basics problems
- [ ] Your `Search Baseline` tab has today's numbers, even if some are zero

:::example
title: See an example result

For Rolling Ledger, verification took 20 minutes because the DNS record needed one retry. Search Console showed 14 pages indexed and 3 not indexed: two old test pages marked "Crawled, currently not indexed" and a thank-you page with noindex, which is correct. The top query was "bookkeeping for food truck owners" with 210 impressions and an average position of 18. The agent check found that canonical links pointed at the hosting preview address instead of the real domain, which went on the list for Lesson 3.

:::video
id: gf-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex1-reveal.mp4
captions: /learn/video/get-found/gf-ex1-reveal.vtt
poster: /learn/video/get-found/gf-ex1-reveal.jpg
transcript: Here's a finished setup for Rolling Ledger. Search Console is verified as a domain property, with 14 pages indexed and 3 left out for good reasons. Bing imported the site in one click and IndexNow is on. The agent check found one real problem: canonical links pointed at the hosting preview address. And the baseline tab records today's numbers, including 210 impressions for "bookkeeping for food truck owners" at position 18. That's the starting line.
:::

:::figure
id: result
kind: stats
track: marketing
eyebrow: Example result · Rolling Ledger
title: Rolling Ledger's search baseline
alt: The Rolling Ledger baseline. 14 pages indexed and 3 not indexed, two old test pages and a thank-you page that is correctly noindexed. The top query, bookkeeping for food truck owners, has 210 impressions at an average position of 18. AI-feature impressions and Bing citations are both 0. The agent found canonicals pointing at the preview address.
items:
  - value: "14"
    label: Pages indexed
    note: 3 not indexed, two old test pages and a noindexed thank-you page
  - value: "210"
    label: Impressions for the top query
    note: '"bookkeeping for food truck owners", average position 18'
    key: true
  - value: "0"
    label: AI impressions and Bing citations
    note: The number later lessons try to move
action: "First problem for Lesson 3: canonical links point at the hosting preview address."
source: Exercise 1, example result
note: Example numbers
:::

A patio builder's top search might be "paver patio" plus the town name. The baseline shows where that stands before any work.

A patio builder's top search might be "paver patio" plus the town name. The baseline shows where that stands before any work.
:::

:::coached
**For 1-on-1 coaching clients.** Set up the stack for every site you run.

1. Repeat the setup for any second site or subdomain, such as a blog or a booking page.
2. Export the last 3 months of Search Console Performance data to a sheet, if you have any.
3. Write down your three most important pages and check each one in URL Inspection.

**Bring to your session:** your baseline tab, the agent's problem list and the three URL Inspection results.

**Your coach will:**
- Check your verification and sitemap setup for gaps
- Rank the agent's problem list by what to fix first
- Pick the one page to make your first SEO priority
:::
