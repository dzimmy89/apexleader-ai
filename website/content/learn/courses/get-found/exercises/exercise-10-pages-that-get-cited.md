---
module: 1
lesson_number: 10
course: get-found
template: v3
---

# Exercise 10: Publish a Comparison Page and an Original-Data Page

:::key-concept
At the end you have two pages that AI assistants like to quote. One is an honest comparison that answers a question buyers ask. The other is a short page built on a number from your own business. You check both fact by fact.
:::

**Time:** 45 minutes · **You'll need:** your question bank and topic map, Claude, the pricing and feature pages of the options you compare, a number from your own business you can share, your AI builder · **Builds on:** Lesson 10

:::video
id: gf-ex10-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex10-setup.mp4
captions: /learn/video/get-found/gf-ex10-setup.vtt
poster: /learn/video/get-found/gf-ex10-setup.jpg
transcript: In this exercise you'll publish the two kinds of page assistants cite most. First a comparison: pick an "X or Y" question from your bank, build a table on what buyers decide on, check every cell against the vendor's own page, and be fair. Then original data: pick one number from your business, check you have consent, describe the method, and publish it as a short page. Answer first on both.
:::

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 10 · 45 minutes
title: Two empty outlines, two pages assistants can quote
alt: You start with two empty outlines, a comparison page waiting for its answer and table, and a data page waiting for its headline number, method and chart. You finish with both published, a dated comparison table you checked cell by cell, an honest verdict, and one original number with its method.
before:
  label: Where you start
  title: Two empty outlines
  items:
    - A comparison page with no answer and an empty table
    - A data page with no headline number, method or chart
after:
  label: What you'll have
  title: Two published, linked pages
  items:
    - A comparison table checked cell by cell, with a date
    - A verdict by buyer type, fair to competitors
    - One number only you have, with its method
    - Both linked from your pillar page, indexing requested
source: Exercise 10
:::

## Warm-up

:::checkpoint
Q: You can't find a competitor's price on its website. What goes in that cell?
- [ ] Your best guess, marked "about"
- [ ] The price from an old review article
- [x] "Not stated", with the date you checked
Why: Every cell must be verifiable. A wrong fact about a competitor costs more trust than a gap does.
:::

## Steps

1. **Pick the comparison.** Choose a question from your bank such as "X or Y?" or "best X for Y".

2. **Pick what to compare.** List the 4 to 6 things buyers decide on.

3. **Gather sources.** Open each option's pricing and feature pages. Copy the relevant text into a doc with each link.

4. **Build the table.** Paste the sources into Claude with the comparison request from Lesson 10.

   You should see a table with one row per option.

5. **Check every cell.** Compare each cell with the source page yourself. Fix anything wrong. Add the date you checked.

6. **Write the page.** Ask Claude to write the page around the table, using the shape from Lesson 10: the question as the heading, the answer first, a verdict for each type of buyer, your name and the date. Fill any `[NEED]` markers yourself.

7. **Pick your number.** Choose one number from your business you can share: a before-and-after, a typical figure, a count. Check you have the right to publish it and that no customer can be identified.

8. **Write the data page.** Lead with the number. Then say what it covers, how you got it in two sentences, a simple table and what it means for the reader.

9. **Publish both.** Ask your builder to publish both pages, link them from your main page and open a pull request. Review and merge. Then request indexing.

   You should see both pages live.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 10 · route map
title: Your 45 minutes, step by step
alt: Four minutes to pick the comparison and its attributes, six to gather vendor sources, four to build the table, eight to check every cell yourself, eight to write the comparison page, ten to pick your number and write the data page, and five to publish both through one pull request.
steps:
  - title: Pick the question and attributes
    text: '"X or Y?" and the 4 to 6 things buyers decide on'
    time: 4 min
  - title: Gather sources
    text: Each option's pricing and feature pages, with links
    time: 6 min
  - title: Build the table
    text: The Lesson 10 comparison prompt
    time: 4 min
  - title: Check every cell
    text: Against the vendor's page, then date it
    time: 8 min
    who: you
  - title: Write the comparison page
    text: Answer first, verdict by buyer type
    time: 8 min
  - title: Pick your number, write the data page
    text: Consent, the count, the method in two sentences
    time: 10 min
    who: you
  - title: Publish both
    text: Article markup, linked from the pillar page
    time: 5 min
source: Exercise 10, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **You cannot find a competitor's price.** Write "not published" in the cell with the date. Never guess.
- **The comparison reads like an advert.** Add one case where the other option is the better choice.
- **You have no number to share.** Count something simple: jobs done last year, or typical days from quote to start.

## Done when

- [ ] Your comparison page is live with a table checked cell by cell and dated
- [ ] It names the best option for each buyer type, honestly
- [ ] Your data page is live with the number, what it covers and the method
- [ ] Both are linked from your pillar page and indexing is requested

:::example
title: See an example result

Rolling Ledger published "QuickBooks or a food truck app: which should a food truck owner use?", comparing four options on cash sales, fuel, quarterly estimates, price and setup time, checked on one date. Checking every cell caught one wrong price and one feature Claude had marked "yes" that the vendor didn't list. The verdict recommends a competitor for large multi-truck fleets. The data page, "How long month-end takes for food trucks", reports a median of 6 hours before and 1.8 after across 40 truck clients, with consent and the method in two sentences.

:::video
id: gf-ex10-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex10-reveal.mp4
captions: /learn/video/get-found/gf-ex10-reveal.vtt
poster: /learn/video/get-found/gf-ex10-reveal.jpg
transcript: Here are the two Rolling Ledger pages. The comparison checks four options on five attributes, all dated. Checking each cell caught a wrong price and a feature the vendor doesn't actually list. The verdict even recommends a competitor for large fleets. The data page leads with one number: month-end went from a median of 6 hours to 1.8 across 40 trucks, with the method in two sentences. Both are answer-first and linked from the pillar page.
:::

:::figure
id: result
kind: stats
track: marketing
eyebrow: Example result · Rolling Ledger
title: The two finished pages
alt: Rolling Ledger's comparison page compares four options on five attributes, checked on one date. Checking every cell caught one wrong price and one feature the vendor didn't list, and the verdict recommends a competitor for large fleets. The data page reports month-end falling from a median of 6 hours to 1.8 across 40 truck clients.
items:
  - value: 4 × 5
    label: Options by attributes
    note: Cash sales, fuel, quarterly estimates, price, setup time
  - value: "2"
    label: Errors caught by checking cells
    note: A wrong price, and a "yes" the vendor didn't list
  - value: 6 h → 1.8 h
    label: Median month-end, before and after
    note: 40 truck clients, with consent and a two-sentence method
    key: true
takeaway: The verdict recommends a competitor for large multi-truck fleets. Fairness is what makes the page citable.
source: Exercise 10, example result
note: Example numbers
:::

A patio builder could compare pavers, stamped concrete and gravel on cost, life and upkeep. The data page could be "How long our last 40 patios took, by size."
:::

:::coached
**For 1-on-1 coaching clients.** Make your data a magnet.

1. Design a 3-question survey for your customers that would produce a number your industry would quote.
2. Draft a one-paragraph note offering the data page to a trade newsletter or podcast (Lesson 11).
3. Ask three assistants your comparison question and note who they cite today.

**Bring to your session:** both pages, the survey draft, the note and the assistant results.

**Your coach will:**
- Check your comparison for fairness and accuracy
- Help you pick the survey question with the most pull
- Plan where to share the data first
:::
