---
module: 2
lesson_number: 6
course: build-product-and-site
template: v3
checked: 2026-12
needs: build-product-and-site/3
pairs: agent-skills/3
---

# Lesson 6: Four Versions of Every Screen

:::video
id: bp-l6-overview
kind: overview
status: paused
src: /learn/video/build-product-and-site/bp-l6-overview.mp4
captions: /learn/video/build-product-and-site/bp-l6-overview.vtt
poster: /learn/video/build-product-and-site/bp-l6-overview.jpg
transcript: When you ask an agent for one design, you get one guess, and you either accept it or start over. Ask for four and you get to choose, and better still, combine. Paper is a design canvas built on real HTML and CSS, and its MCP server lets Claude Code draw directly on it. In this lesson you'll have the agent draw four versions of the Rolling Ledger pricing page side by side, all in the brand's colours, pick the parts you like from two of them, merge them into one, and turn the result into code for the site.
:::

:::key-concept
**Paper** is a design app. Its canvas is made of the same building blocks as a web page, so what you design is already close to code. Paper can link to your AI builder, which can then draw on the canvas and read a design back as code. The method: ask for **four different versions** of one screen, all in your brand. Then **pick and merge** the best parts. Choosing between options is far easier than describing what you want from nothing.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 6 of 8
title: From one guess to the best parts of four
alt: Ask an agent for one design and you get one guess to accept or redo. The lesson connects Paper, a design canvas of real HTML and CSS, to your coding agent, has it draw four named, genuinely different versions of one screen on brand with the same content, merges the best parts into a fifth version, checks it at phone width, and builds it from the frame.
start:
  title: One guess
  text: Accept it or start over.
steps:
  - title: Connect Paper
    text: Its MCP server
  - title: Four named versions
    text: Same content, on brand
  - title: Merge the parts
    text: Version E
end:
  big: Version E
  text: Built from the frame, reviewed next to it.
source: Build the Product and the Site, Lesson 6
:::

## What you'll be able to do

- Install Paper and connect it to Claude Code
- Have your builder draw four versions of one screen
- Merge the best parts of two versions into one
- Turn the chosen design into code for your site

## Before you start

You need:

- Your site from Lessons 1 to 5, and Claude Code
- Your brand colors and fonts written down. The Brand in a Day course covers this.
- Paper. It has a free plan for trying it out. Pro is $16 per editor a month, billed yearly.
- About 40 minutes

## Why this matters

In Lesson 3 you mocked up the page as pictures. Pictures are good for picking a mood. They are harder to build from. The builder has to guess the spacing and sizes.

A Paper design is made of the same parts as a web page. The builder can read exact sizes, colors and words straight from it.

Four versions beat one, since taste is easier to spot than to describe. You may not be able to say "I want the price bigger than the plan name". You will know it when you see version C.

## Step 1: Install Paper and connect it

Paper is still an early release. It works well, and it changes often.

1. Download Paper Desktop from [paper.design](https://paper.design). Open it.
2. Make a new file. Call it `pricing-page`.
3. Click an empty part of the canvas, so nothing is selected. Open the MCP panel.
4. Click **Add to Claude**.
5. Close Claude Code and open it again.
6. In Claude Code, type `/mcp`.

You should see Paper in the list.

Keep Paper open, with your file open, the whole time the builder works. The link only runs while the app is open.

## Step 2: Ask for four versions

In Claude Code, paste this. Swap in your own business and price.

```text
Using the Paper MCP, draw four versions of the Rolling Ledger pricing page
side by side, each 1440 wide. Use our design-system skill for every colour
and font. Same content in all four: one plan, $149 a month, what's included,
three questions owners ask, and a Start button.
Make them genuinely different:
A: price first, very large
B: a story of one truck's month first, price after
C: a comparison with doing the books yourself
D: as short as possible, everything above the fold
Label each frame. Screenshot each when done and tell me what you'd pick.
```

No design-system file yet? Replace that sentence with your brand colors and fonts.

You should see four labeled designs appear side by side on the Paper canvas.

Three things make this work:

- **One brand.** All four use your colors and fonts, so you compare layouts and not color schemes.
- **The same words.** You judge the design and not the wording.
- **Named directions.** They stop the builder from drawing four pages that look alike.

:::figure
id: why
kind: checklist
eyebrow: What makes four versions useful
title: Three rules for the request
alt: Three things make four versions work. The design system skill keeps all four on brand, so you compare layouts rather than colour schemes. The same content in each means you judge the design, not the copy. And named directions, like price first or story first, stop the agent drawing four near-identical pages.
items:
  - status: pass
    title: Design system skill
    text: Compare layouts, not colours
  - status: pass
    title: Same content in all four
    text: Judge the design, not the copy
  - status: pass
    title: Named directions
    text: No four near-identical pages
source: Lesson 6, Four versions
:::

:::figure
id: four
kind: cards
eyebrow: Four versions, on brand
title: Four directions, one brand
alt: Four versions of the Rolling Ledger pricing page in the same brand colours with the same content. A puts the price first, very large. B tells one truck's month first, price after. C compares the service with doing the books yourself. D is as short as possible, everything above the fold. The founder merges A's big price and C's comparison into version E.
items:
  - title: A, price first
    tag: Keep the header
    text: Very large.
    icon: tag
    key: true
  - title: B, story first
    text: One truck's month, price after.
    icon: book-open
  - title: C, comparison
    tag: Keep the table
    text: Versus doing the books yourself.
    icon: columns-2
    key: true
  - title: D, short
    text: Everything above the fold.
    icon: minimize-2
takeaway: Pick parts, not a winner. A's price plus C's table becomes E.
source: Lesson 6, Rolling Ledger pricing page
:::

## Step 3: Pick and merge

Look at the four. Do not pick a winner. Pick **parts**.

1. Write down what you like, as plainly as you would tell a designer:

```text
Make version E: version A's header and big price, version C's comparison
table under it, and D's single Start button. Drop B's story but keep its
first sentence as the subtitle. Put E to the right of the others.
```

You should see a fifth design, E, to the right of the others.

2. Ask: "Add a copy of E that is 390 wide." That is phone width. Most problems show up there first.

You can also change the canvas yourself. Drag a block. Change a word. The builder reads your changes the next time it looks.

:::video
id: bp-l6-four-versions
kind: inline
status: paused
src: /learn/video/build-product-and-site/bp-l6-four-versions.mp4
captions: /learn/video/build-product-and-site/bp-l6-four-versions.vtt
poster: /learn/video/build-product-and-site/bp-l6-four-versions.jpg
transcript: Here Claude Code draws four Rolling Ledger pricing pages on the Paper canvas, one after another, all in ink, coral and cream. The founder likes A's huge price and C's comparison with doing the books yourself. One sentence later there's a fifth frame combining them, and a phone-width copy next to it. The price wraps badly on the phone, so the founder asks for a smaller size there, and it's fixed in a minute.
:::

## Step 4: From design to code

When E is right, have the builder build it:

```text
Read frame E and its 390-wide copy from Paper and build them as
pricing.html in our site, using our existing styles.css. Plain HTML and
CSS, no frameworks. Match the spacing and sizes in the frame. Open a
pull request when it's done.
```

You should see a link to a pull request.

Review it the way you review everything. Open the result and compare it with the design, side by side.

:::figure
id: flow
kind: flow
eyebrow: From frame to code
title: From four versions to a pull request
alt: Ask for four named directions and review them on the Paper canvas. Merge the best parts into version E, then check E at 390 pixels wide, where most problems show first. The agent reads frame E as code and builds it in plain HTML and CSS, then opens a pull request. You review the preview side by side with the frame.
steps:
  - title: Four named directions
    icon: layout-grid
    who: agent
  - title: Merge into E
    icon: combine
    who: you
  - title: Check at 390 wide
    icon: smartphone
    who: you
  - title: Build from the frame
    text: Plain HTML and CSS
    icon: code
    who: agent
  - title: Review next to the frame
    icon: git-pull-request
    who: you
source: Lesson 6, From frame to code
:::

:::warning
Everything on the canvas is sent to the AI when the builder reads it. Do not paste real customer details into a design. Use made-up names and numbers. Treat the four versions as options, not orders. If none is right, say so and ask for four new directions.
:::

:::try-it
Pick one screen on your site you have never been happy with. Write four one-line directions for it, as different from each other as A to D above. You will see your options more clearly before you draw anything.
:::

## If it goes wrong

- **`/mcp` does not list Paper.** Check that Paper is open with a file open. Then restart Claude Code.
- **The four versions look alike.** Make the directions more different, and say "do not reuse the same layout".
- **The builder stops part way.** You may have hit the free plan's limit. A builder makes many small calls while it draws. Wait, or upgrade.
- **The built page does not match the design.** Say: "Compare the page with frame E and list every difference. Then fix them."

:::checkpoint
Q: Why give all four versions the same content?
- [ ] It's faster for the agent
- [x] So you compare the designs, not the words
- [ ] Paper only allows one set of text
Why: If the words change too, you cannot tell whether you like the layout or the wording. The same content leaves only the design to judge.
:::

:::checkpoint
Q: You like version A's header and version C's table. What do you do?
- [ ] Pick A, since the header is more important
- [ ] Ask for four more versions
- [x] Ask the agent for a version E that combines A's header with C's table
Why: The point of several versions is that you can merge the best parts. Picking one winner throws away the rest.
:::

:::takeaways
- Paper's canvas is built like a web page. Your builder can draw on it and read a design back as code.
- Ask for four named, truly different versions, with one brand and the same words.
- Pick parts, not a winner. Merge them into one version and check it at phone width.
- Build from the design. Then compare the result with it.
:::

## Go deeper

- [Paper MCP](https://paper.design/docs/mcp) - connecting Claude Code, Codex and Grok Build
- [Paper](https://paper.design) - the design app and its pricing
- [Agent Skills and Plugins, Lesson 3](/university/agent-skills) - writing the design system file this lesson uses
