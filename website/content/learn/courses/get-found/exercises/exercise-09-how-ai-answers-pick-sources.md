---
module: 1
lesson_number: 9
course: get-found
template: v3
teaches_words: true
---

# Exercise 9: Check Every AI Bot's Access to Your Site

:::key-concept
At the end you know nothing technical stands between your pages and an AI answer. AI assistants send programs called crawlers to read websites. For each main assistant, you check that its crawler is allowed in, is not blocked on the way and really visits. You also decide whether AI companies may train on your pages.
:::

**Time:** 35 minutes · **You'll need:** your site's project and AI builder, access to your site's visitor logs and security settings, the audit from Exercise 3 · **Builds on:** Lesson 9, and AI Marketing Lesson 2

:::video
id: gf-ex9-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex9-setup.mp4
captions: /learn/video/get-found/gf-ex9-setup.vtt
poster: /learn/video/get-found/gf-ex9-setup.jpg
transcript: In this exercise you'll make sure every AI search crawler can reach you. Fill a crawler table with robots.txt status, firewall status and log visits for each bot. Write down your training-crawler decision and why. Fix anything blocking a search crawler through a pull request. And keep the log search so you can repeat it next month.
:::

:::figure
id: start
kind: table
track: marketing
eyebrow: Exercise 9 · 35 minutes · where you start
title: Your blank crawler table
alt: A Crawler Access table with one row per crawler, Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, GPTBot, ClaudeBot and Google-Extended, with its job filled in and robots.txt, firewall, logs and decision still blank.
columns: Crawler | Job | robots.txt | Firewall or CDN | Logs | Decision
rows:
  - Googlebot | Search | ? | ? | ? | ?
  - Bingbot | Search | ? | ? | ? | ?
  - OAI-SearchBot | Search | ? | ? | ? | ?
  - PerplexityBot | Search | ? | ? | ? | ?
  - Claude-SearchBot | Search | ? | ? | ? | ?
  - GPTBot, ClaudeBot | Training | ? | ? | ? | ?
  - Google-Extended | Training | ? | ? | ? | ?
takeaway: You finish with every search crawler reaching your pages, and a written reason for each training decision.
source: Exercise 9
:::

## Warm-up

:::checkpoint
Q: Which bot decides whether Microsoft Copilot can cite your page?
- [ ] GPTBot
- [x] Bingbot, because Copilot grounds its answers in Bing
- [ ] Google-Extended
Why: Copilot's answers are grounded in Bing's index, so Bingbot access and Bing indexing are what count. That's why Exercise 1 set up Bing Webmaster Tools.
:::

## Steps

1. **Create the table.** Add a `Crawler Access` tab to your marketing sheet. Use the columns in the starting figure, with one row per crawler from Lesson 9.

2. **Check robots.txt.** This is the file that tells crawlers what they may read. Ask your builder to report allowed or blocked for each crawler, using the request from AI Marketing Lesson 2. Fill that column.

3. **Check the security settings.** Open the bot settings at the company that runs your site. Look for options named "AI bots", "AI crawlers", "bot fight" or "block AI scrapers". Note anything that would block a search crawler.

4. **Search the logs.** Paste the log request from Lesson 9 into your builder. Fill the visits and errors columns. No logs? Write "no logs" and go to step 6.

   You should see how often each crawler came and whether it was turned away.

5. **Find the blocks.** Mark any search crawler that is blocked in robots.txt, blocked by a security setting or getting error codes 403 or 429.

6. **Decide on training.** For GPTBot, ClaudeBot and Google-Extended, choose allow or block. Write one sentence on why.

7. **Fix through a pull request.** Ask your builder to update robots.txt to match your decisions and to list any security setting you must change yourself. Review and merge. Change the security settings yourself.

8. **Save the log search.** Save the builder's steps for repeating it in `notes/ai-bot-log-check.md`. Add it to your monthly Search check.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 9 · route map
title: Your 35 minutes, step by step
alt: Five minutes to create the table and check robots.txt, five for firewall and CDN bot settings, eight to search the logs, four to mark the blocks, four to decide on training crawlers, six to fix robots.txt through a pull request and change firewall settings yourself, and three to save the log search.
steps:
  - title: Table and robots.txt
    text: Allowed or blocked, per crawler
    time: 5 min
  - title: Firewall and CDN settings
    text: Look for options like block AI scrapers
    time: 5 min
  - title: Search the logs
    text: Visits and non-200 responses. No logs? Skip ahead
    time: 8 min
  - title: Find the blocks
    text: Disallowed, firewalled, or getting 403 and 429
    time: 4 min
  - title: Decide on training
    text: Allow or block, with one sentence on why
    time: 4 min
    who: you
  - title: Fix it
    text: robots.txt by pull request, firewall in your host's dashboard
    time: 6 min
    who: you
  - title: Save the log search
    text: Into your monthly Search check
    time: 3 min
source: Exercise 9, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **You cannot find bot settings.** Search your provider's help for "AI crawlers". Some turn blocking on by default.
- **robots.txt allows a crawler but the logs show 403.** Something else is blocking it. Look again at step 3.
- **You are unsure about training.** Allow search crawlers either way. They decide if you can be quoted. Training is a separate choice.

## Done when

- [ ] Every crawler row in `Crawler Access` is filled in
- [ ] No search crawler is blocked by robots.txt, a firewall or rate limits
- [ ] Your training-crawler decisions are written down, with reasons
- [ ] The log search is saved for next month

:::example
title: See an example result

Rolling Ledger's robots.txt allowed every crawler, but the logs told a different story: PerplexityBot got 43 responses with status 403 in a week, from a "block AI scrapers" setting the host had switched on by default. The founder turned that setting off and kept a rule against unknown bots. She chose to allow search crawlers and block GPTBot and ClaudeBot for training, and wrote down why: the help articles are the product's edge. The next week's logs showed PerplexityBot fetching the pillar page with 200 responses.

:::video
id: gf-ex9-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex9-reveal.mp4
captions: /learn/video/get-found/gf-ex9-reveal.vtt
poster: /learn/video/get-found/gf-ex9-reveal.jpg
transcript: Here's the Rolling Ledger crawler table. Robots.txt looked fine, but the logs showed PerplexityBot refused 43 times by a default "block AI scrapers" setting. That's fixed. Search crawlers are all allowed. GPTBot and ClaudeBot are blocked for training, with the reason written down. A week later, PerplexityBot is reading the pillar page. Nothing technical stands in the way of a citation now.
:::

:::figure
id: result
kind: table
track: marketing
eyebrow: Example result · Rolling Ledger
title: robots.txt said yes, the logs said 403
alt: Rolling Ledger's robots.txt allowed every crawler, but PerplexityBot got 43 responses with status 403 in a week from a block AI scrapers setting the host turned on by default. After turning it off, PerplexityBot fetched the pillar page with 200 responses. GPTBot, ClaudeBot and Google-Extended are blocked for training on purpose.
columns: Crawler | Before | After | Decision
rows:
  - Googlebot, Bingbot | ok, visiting | ok, visiting | Allow
  - OAI-SearchBot, Claude-SearchBot | ok, visiting | ok, visiting | Allow
  - PerplexityBot | fail, 43 responses with 403 | ok, 200 on the pillar page | Allow
  - GPTBot, ClaudeBot | Allowed | Blocked | Block for training
  - Google-Extended | Allowed | Blocked | Block for training
highlight: 2
takeaway: "Why block training: the help articles are the product's edge. Unknown bots are still blocked at the firewall."
source: Exercise 9, example result
note: Example numbers
:::

A patio builder on a site-builder plan may have no logs. Steps 2, 3 and 6 still take ten minutes and catch the common block.
:::

:::coached
**For 1-on-1 coaching clients.** Go further on access.

1. Use URL Inspection's live test and Bing's URL Inspection on your three key pages to confirm both can render them fully.
2. Check whether any key content only appears after JavaScript runs or behind a click, and ask your agent if crawlers can see it.
3. Review your training-crawler decision against your business model in writing.

**Bring to your session:** your crawler table, the inspection results and your written decision.

**Your coach will:**
- Check your firewall and CDN settings with you
- Look for content crawlers can't see
- Test your training-crawler reasoning
:::
