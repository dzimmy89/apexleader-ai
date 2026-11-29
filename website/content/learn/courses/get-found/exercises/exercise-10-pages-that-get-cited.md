---
module: 3
lesson_number: 10
course: get-found
template: v2
---

# Exercise 10: Publish a Comparison Page and an Original-Data Page

:::key-concept
You'll build two citable pages: an honest comparison for a question buyers ask assistants, and a short page of original data from your own business. At the end you'll have the two formats small businesses get cited for most, both checked cell by cell.
:::

**Time:** 45 minutes · **You'll need:** your question bank and topic map, Claude, vendor pricing and feature pages for the options you compare, a number from your own business you can share, your builder agent · **Builds on:** Lesson 10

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

1. **Pick the comparison.** Choose a comparison-stage question from your question bank, such as "X or Y?" or "best X for Y".

2. **Pick the attributes.** List the 4 to 6 things buyers decide on, from your question bank and sales calls.

3. **Gather sources.** Open each option's pricing and feature pages. Copy the relevant text into a doc with each link.

4. **Build the table.** Paste the sources into Claude with the comparison prompt from Lesson 10.

5. **Check every cell.** Compare each cell against the vendor's page yourself. Fix anything wrong. Add the date checked.

6. **Write the page.** Ask Claude to write the page around the table using the citable-page shape from Lesson 10: question H1, answer first, one sub-question per section, verdict by buyer type, author and date. Fill any `[NEED]` markers yourself.

7. **Pick your data.** Choose one number from your business you can share: a before-and-after, a median, a count. Check you have the right to publish it and that no customer can be identified.

8. **Write the data page.** Headline number first, then what it covers (how many customers or cases, which dates), the method in two sentences, a simple table or chart in HTML, and what it means for the reader.

9. **Publish both.** Ask your builder agent to publish both pages with Article markup, link them from your pillar page, and open a pull request. Review and merge, then request indexing.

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
