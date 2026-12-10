---
module: 1
lesson_number: 6
course: get-found
template: v3
---

# Exercise 6: Draft, Edit and Publish Your Pillar Page

:::key-concept
At the end the main page for your top topic is live. Claude drafts it from your facts. You add three short stories from your own work. You run a strict edit. Then it is published with your name and the date on it.
:::

**Time:** 45 minutes · **You'll need:** your brief from Exercise 5, Claude, your site's project and AI builder, your author page from Exercise 4 · **Builds on:** Lesson 6

:::video
id: gf-ex6-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex6-setup.mp4
captions: /learn/video/get-found/gf-ex6-setup.vtt
poster: /learn/video/get-found/gf-ex6-setup.jpg
transcript: In this exercise you'll publish your first pillar page. Give Claude your brief with the drafting rules, so anything it doesn't know becomes a NEED marker. Write the three experience inserts yourself. Run the seven-point edit and fix every failure. Then have your builder agent publish the page with your author line, the date, and Article markup, through a pull request you review.
:::

:::figure
id: start
kind: checklist
track: marketing
eyebrow: Exercise 6 · 45 minutes · where you start
title: What's wrong with a raw AI draft
alt: A raw AI draft has two NEED markers for missing facts, three EXPERIENCE markers for your stories, a filler opening paragraph, a vague word like affordable, and no author line or date. Each one gets fixed in this exercise.
items:
  - title: Two [NEED] markers
    text: Facts the brief didn't give it
    status: fail
    tag: Fill
  - title: Three [EXPERIENCE] markers
    text: Places only your story fits
    status: ask
    tag: You write
  - title: A filler opening
    text: It would fit a competitor's page unchanged
    status: fail
    tag: Cut
  - title: '"Affordable"'
    text: An adjective where a price belongs
    status: fail
    tag: Specify
  - title: No author, no date
    text: Nothing says who stands behind it
    status: fail
    tag: Add
source: Exercise 6
note: Sample draft
:::

## Warm-up

:::checkpoint
Q: What should Claude do when it needs a fact that isn't in your brief?
- [ ] Use a typical figure from the internet
- [x] Write a [NEED] marker so you can supply it
- [ ] Leave the section out without telling you
Why: The drafting rules make missing facts visible. You supply them or cut the section, so nothing invented reaches the page.
:::

## Steps

1. **Draft.** Paste your brief and the drafting request from Lesson 6 into Claude.

   You should see a draft with `[NEED]` and `[EXPERIENCE]` markers where Claude lacked a fact.

2. **Fill the NEEDs.** Answer each `[NEED]` with a fact you can prove, or delete the sentence.

3. **Write the experience parts.** Replace each `[EXPERIENCE]` with two to four sentences from your own work. Add a number where you can.

4. **Run the edit.** Paste the draft into Claude with the strict-editor request from Lesson 6. Fix every sentence it quotes.

5. **Read it aloud.** Read the whole page out loud once. Rewrite anything you would not say to a customer.

6. **Add name and date.** Add an author line that links to your author page, and "Last updated: [today's date]".

7. **Publish through a pull request.** Ask your builder:

   ```text
   Add this page at /[slug]. Use our page template. Add Article structured data
   with headline, author (linked to our Person markup on the about page),
   datePublished and dateModified, matching what's on the page. Add the page
   to the sitemap and link to it from [two related pages]. Open a pull request.
   ```

8. **Check and merge.** Open the preview. Run it through the Rich Results Test. Merge. Then click Request indexing in Search Console.

   You should see the page live at its address.

9. **Log it.** Add the page to your content calendar as `published`, with two social posts made from it as `draft`.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 6 · route map
title: Your 45 minutes, step by step
alt: Five minutes to draft from the brief, five to fill the NEED markers, ten to write the experience inserts, eight to run the strict edit, five to read it aloud, seven to add name and date and publish through a pull request, and five to check, merge, request indexing and log it.
steps:
  - title: Draft from the brief
    text: The Lesson 6 drafting prompt
    time: 5 min
  - title: Fill the NEEDs
    text: A fact you can prove, or delete the sentence
    time: 5 min
    who: you
  - title: Write the experience inserts
    text: Two to four sentences each, with a number
    time: 10 min
    who: you
  - title: Run the strict edit
    text: Fix every sentence Claude quotes
    time: 8 min
  - title: Read it aloud
    text: Rewrite anything you wouldn't say to a customer
    time: 5 min
    who: you
  - title: Name, date, pull request
    text: Article markup, sitemap, two links in
    time: 7 min
  - title: Check, merge, log
    text: Rich Results Test, request indexing, content calendar
    time: 5 min
source: Exercise 6, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The draft is too long.** Ask the editor request to cut a quarter and keep every fact.
- **You have no story for an `[EXPERIENCE]` marker.** Delete that part. Do not invent one.
- **The Rich Results Test shows an error.** Paste the error to your builder and ask it to fix the structured data in the same pull request.

## Done when

- [ ] The page is live with no `[NEED]` markers and three experience inserts
- [ ] Every one of the seven edit checks passes
- [ ] The page shows your author line and "Last updated" date
- [ ] Article markup passes the Rich Results Test, and indexing is requested

:::example
title: See an example result

The Rolling Ledger page "What bookkeeping software should a food truck owner use?" went from a 1,900-word draft to 1,450 words after the edit. The two NEED markers became the founder's real month-end times for truck clients (from about 6 hours to under 2). The three experience inserts covered a food truck owner's fuel miles, a taco truck's cash sales, and a solo truck owner who missed a quarterly tax payment. The comparison table rated four apps on cash sales, fuel and quarterly estimates, with a pick for each type of truck.

:::video
id: gf-ex6-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex6-reveal.mp4
captions: /learn/video/get-found/gf-ex6-reveal.vtt
poster: /learn/video/get-found/gf-ex6-reveal.jpg
transcript: Here's the published Rolling Ledger page. The edit cut it from nineteen hundred words to fourteen fifty, and every number now comes from the founder's own client work. Three short stories, a fuel log, cash sales and a missed tax payment, make it clearly hers. The comparison table picks an app for single-truck, multi-truck and catering owners. Her name, the date and Article markup are on the page, and it's in Search Console's queue.
:::

:::figure
id: result
kind: stats
track: marketing
eyebrow: Example result · Rolling Ledger
title: The finished pillar page
alt: The Rolling Ledger pillar page went from a 1,900-word draft to 1,450 published words. Its two NEED markers became the founder's real month-end times for truck clients, from about 6 hours to under 2. It compares four apps and has three first-hand experience inserts, with valid Article markup.
items:
  - value: 1,900 → 1,450
    label: Words, draft to published
    note: The edit cut, it didn't pad
  - value: 6 h → under 2
    label: Month-end for her truck clients
    note: The two NEED markers, answered with real numbers
    key: true
  - value: "4"
    label: Apps compared
    note: On cash sales, fuel and quarterly estimates
  - value: "3"
    label: Experience inserts
    note: Fuel miles, a taco truck's cash sales, a missed quarterly payment
source: Exercise 6, example result
note: Example numbers
:::

A patio builder's three stories could be a patio that drained badly until the base was redone, a job on a steep lot and a driveway that has held up for ten winters.

A patio builder's three stories could be a patio that drained badly until the base was redone, a job on a steep lot and a driveway that has held up for ten winters.
:::

:::coached
**For 1-on-1 coaching clients.** Publish the cluster.

1. Write the two supporting pages you briefed, using the same workflow.
2. Link all three pages to each other where it helps the reader.
3. Share the pillar page with one customer and ask what's missing.

**Bring to your session:** the three published pages, the customer's feedback and your edit notes.

**Your coach will:**
- Review the pillar page as a buyer would
- Find the weakest section and help you strengthen it
- Agree a weekly publishing pace you can keep
:::
