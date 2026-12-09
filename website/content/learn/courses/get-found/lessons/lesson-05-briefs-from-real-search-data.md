---
module: 2
lesson_number: 5
course: get-found
template: v3
checked: 2026-12
needs: get-found/2
pairs: google-gemini/2
---

# Lesson 5: Briefs From Real Search Data

:::video
id: gf-l5-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l5-overview.mp4
captions: /learn/video/get-found/gf-l5-overview.vtt
poster: /learn/video/get-found/gf-l5-overview.jpg
transcript: Most AI-written pages fail before the first word, because nobody looked at what already ranks or what's missing. A brief fixes that. It's one page that says who the article is for, what question it answers, what the top results already cover, and the gap only you can fill from experience. In this lesson you'll build briefs with Claude from real data: the results page, People Also Ask, and your own Search Console, for free, or through an SEO data connection if you want to go faster.
:::

:::key-concept
A content brief is the plan for one page. It names the reader, the main question, what the top results already cover, the gap you will fill, the outline and the facts you must supply. Built from real search results, it stops AI from writing the same bland page as everyone else. The gap is the point. Google asks for pages with first-hand experience, and AI assistants quote pages that add something the others lack.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 5 of 12 · free
title: From "write a post about it" to a brief no competitor can copy
alt: You start by asking AI for a post and getting the average of the internet. The lesson collects real search data, finds the gap the top pages miss, and writes a one-page brief that ends with facts only you can supply. You finish with a 20-minute brief for your priority page.
start:
  title: The average of the internet
  text: A generic AI post that won't rank and nobody will cite.
steps:
  - title: Collect the data
    text: Top 10 results, People Also Ask, your queries, your question bank
  - title: Find the gap
    text: What the top pages miss, and you can add
  - title: Write the brief
    text: Ending with the facts only you can supply
end:
  big: 20 minutes
  text: The difference between a page that works and one that sits on page five.
source: Get Found, Lesson 5
note: Free to read
:::

## What you'll be able to do

- Collect what a brief needs: the top results, the questions and your own search numbers
- Use Claude to read what ranks and find the gap
- Write a brief that a writer can follow, human or AI
- Know when a paid data tool is worth it

## Before you start

You need:

- Your topic map from Lesson 2. Pick the topic that matters most.
- Claude with web search or Research
- About 30 minutes

## Why this matters

Ask AI to "write a blog post about bookkeeping for food truck owners" and you get the average of the internet. It will not rank, since the internet already has it. No AI assistant will quote it, since it adds nothing.

A brief turns your experience into orders. It takes 20 minutes. It is the difference between a page that works and one that sits on page five.

## Step 1: Collect the facts

| Data | Free way | Faster way |
|---|---|---|
| The top 10 results for the main question | Search it in a private window and copy the titles and links | An SEO data tool through MCP returns them as a table |
| What each top page covers | Claude Research or a builder agent reads the pages and summarises their headings | Same, from the data tool |
| People Also Ask and related searches | Copy them from the results page | The data tool returns them |
| Your own queries on this topic | Search Console Performance, filtered by a word in the topic | A Search Console connection in Claude |
| Your questions | The topic's rows from your question bank (Exercise 2) | Same |

Use the free way today.

1. Open a private browser window. Search your main question.
2. Copy the titles and links of the top ten results into a note.
3. Copy the "People Also Ask" questions.
4. In Claude, paste the links and say: "Read each of these pages and list its headings."

You should see ten short lists of headings.

### The faster way, if you want it later

Some paid services can hand this data straight to Claude. DataForSEO charges as you go, with a $50 first deposit. A brief's worth of data costs cents. Ahrefs, Semrush and SE Ranking include the same kind of link in their paid plans. Tools such as Frase, NeuronWriter and Surfer write briefs inside their own editors, from about $15 to $69 a month.

All of these are optional. Everything in this course works the free way.

:::figure
id: routes
kind: picker
track: marketing
eyebrow: Collect the data · as of November 2026
title: Free route, or give Claude SEO data through MCP
alt: Four ways to collect search data. The free route copies the top results into Claude and costs nothing. DataForSEO MCP is pay-as-you-go with a 50 dollar minimum deposit and costs cents per brief. Search Console MCP servers read your own data, some with a free tier. Ahrefs, Semrush and SE Ranking include MCP with paid plans you may already have.
question: Everything in this course works with the free route
options:
  - name: Free route
    tag: Start here
    when: you're writing your first briefs
    text: Search in a private window, paste the top 10 and let Claude read them. $0
    pick: true
  - name: DataForSEO MCP
    when: you write briefs every week
    text: Pay-as-you-go, $50 minimum deposit. A brief costs cents
  - name: Search Console MCP
    when: you want Claude to read your own queries
    text: Some, such as SEOMCP, have a small free tier
  - name: Ahrefs, Semrush, SE Ranking
    when: you already pay for one
    text: MCP access comes with the paid plans
source: Lesson 5, Collect the data
asof: Nov 2026
:::

:::video
id: gf-l5-mcp-data
kind: inline
status: paused
src: /learn/video/get-found/gf-l5-mcp-data.mp4
captions: /learn/video/get-found/gf-l5-mcp-data.vtt
poster: /learn/video/get-found/gf-l5-mcp-data.jpg
transcript: Here are both routes for one Rolling Ledger topic. The free route: we search "best bookkeeping software for food truck owners" in a private window, copy the top ten links, and ask Claude Research to read them and list each page's headings. The faster route: Claude Code, connected to a data service through MCP, pulls the same results page and the People Also Ask questions as a table in a few seconds, for a few cents. Same data, less copying.
:::

## Step 2: Find the gap

The gap is what the top pages do not do, and you can. In the same chat, paste:

```text
Here are the top 10 results for "[main question]" with each page's headings
(pasted below), plus the People Also Ask questions and our question bank rows
for this topic. Tell me:
1. What every top page covers (the table stakes we must cover too)
2. What most of them miss or get vaguely: specifics, numbers, comparisons,
   first-hand steps, or a type of reader they ignore
3. Which questions from our bank none of them answer
4. Three angles where our experience could add something none of them have
Don't invent facts about our business. Mark anything that's a guess.
```

You should see four numbered answers. The last one gives you three angles.

These gaps usually win:

- A real comparison with specifics
- A worked example with numbers
- Steps from someone who has done the job
- Answers for a narrow reader the big sites ignore

:::figure
id: gaps
kind: cards
track: marketing
eyebrow: Find the gap
title: Four gaps that usually win
alt: Four gaps that usually beat the top results. A real comparison with specifics, a worked example with numbers, steps from someone who has done the job, and answers for a narrower reader the big sites ignore, such as food truck owners.
items:
  - title: A real comparison
    text: With specifics, not "it depends"
    icon: columns-2
  - title: A worked example with numbers
    text: The math the big sites skip
    icon: calculator
  - title: Steps from someone who's done it
    text: First-hand, in order, with the snags
    icon: footprints
  - title: A narrower reader
    text: Food truck owners, not "small businesses"
    icon: target
    key: true
action: Search your priority 1 question, read the top three, and write one line on what none of them do. That's your gap.
source: Lesson 5, Find the gap
:::

## Step 3: Write the brief

Pick one or two angles. Then paste:

```text
Write a content brief for one page on "[main question]", using your analysis.
Sections:
- Reader: who they are and what they're trying to decide
- Main question and a 50-word direct answer to open the page
- Must cover: the table stakes, as H2s
- Our gap: the 1 or 2 angles that make this page different
- Outline: H1, H2s and H3s, with one line on what each section says
- Facts I must supply: a list of numbers, examples and experiences only I know
- Internal links: which of our pages to link to and from
- Not this page: related questions that belong on another page
```

You should see a brief with eight sections.

Now fill in every item under "Facts I must supply" yourself. Save the brief. Lesson 6 turns it into a page.

:::figure
id: brief
kind: annotated
track: marketing
eyebrow: The anatomy of a brief
title: The six lines that matter most in a brief
alt: A brief has a reader, a main question with a 50-word direct answer, the must-cover table stakes, the gap that makes the page different, an outline, facts only you can supply, internal links and what belongs on another page. The gap is why the page deserves to exist, and the facts list stops the AI from making things up.
file: content brief
code: |
  Reader: who they are and what they're trying to decide [1]
  Main question, and a 50-word direct answer to open the page [2]
  Must cover: the table stakes, as H2s
  Our gap: the 1 or 2 angles that make this page different [3]
  Outline: H1, H2s and H3s, one line on what each says
  Facts I must supply: numbers, examples, experiences only I know [4]
  Internal links: which of our pages to link to and from [5]
  Not this page: questions that belong on another page [6]
notes:
  - title: One reader, one decision
    text: Write for them, not for "everyone".
  - title: Answer first
    text: The lines assistants quote.
  - title: Why this page deserves to exist
    text: Find it before anyone writes.
  - title: Fill every item yourself
    text: An empty list asks the AI to make things up.
  - title: Into the cluster
    text: Lesson 7 builds on these.
  - title: Stay on one question
    text: The rest gets its own page.
source: Lesson 5, Write the brief
:::

:::video
id: gf-l5-finding-the-gap
kind: inline
status: paused
src: /learn/video/get-found/gf-l5-finding-the-gap.mp4
captions: /learn/video/get-found/gf-l5-finding-the-gap.vtt
poster: /learn/video/get-found/gf-l5-finding-the-gap.jpg
transcript: Claude reads the ten pages and finds the pattern. Every one lists five apps with a paragraph each. None compares how each app handles cash sales, mileage for a food truck, or quarterly tax estimates, which are the three questions food truck owners ask most in our bank. That's the gap. The brief's opening answer names the best fit for each type of food truck owner, and the facts list asks our founder for her real numbers from forty trucks.
:::

:::warning
A brief is only as good as its facts. If the "Facts I must supply" list is empty, the brief has asked the AI to make things up. Fill every item yourself before anyone writes the page. Cut any section you cannot support.
:::

:::try-it
Search your top question in a private window. Open the top three results. Write one line on what each does well. Then write one line on what none of them do. That line is your gap.
:::

## If it goes wrong

- **Claude cannot open some pages.** Skip those. Seven pages are enough to see the pattern.
- **The gap list is vague.** Ask: "Give me one example sentence that none of these pages could write, and say why."
- **The brief is three pages long.** Say: "Keep the eight sections. Cut it to one page."
- **You have no facts to supply.** Pick a topic closer to work you have done.

:::checkpoint
Q: The top 10 results for your topic all list the same five tips. What should your brief aim for?
- [ ] The same five tips, written better
- [ ] Twenty tips, so it's the longest page
- [x] The table stakes, plus a gap they all miss, such as a comparison with specifics or steps from first-hand experience
Why: Google asks for non-commodity content, and assistants cite pages that add something. Length alone isn't the goal.
:::

:::takeaways
- A brief turns search results and your experience into orders for one page.
- The free way works: copy the top results and let Claude read them.
- The gap is the reason the page should exist. Find it before you write.
- Every brief ends with a list of facts only you can supply.
:::

## Go deeper

- [Google: Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) - what Google asks of content, in its own words
- [Model Context Protocol](https://modelcontextprotocol.io/) - how outside tools link to Claude
- [Best MCP servers for SEO in 2026](https://storylab.ai/best-mcp-server-for-seo/) - the paid data tools compared
