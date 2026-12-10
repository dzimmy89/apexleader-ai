---
module: 1
lesson_number: 2
course: google-gemini
template: v3
checked: 2026-12
needs: google-gemini/1
pairs: validate-the-idea/1, google-gemini/3
---

# Lesson 2: Deep Research

:::key-concept
Deep Research turns one question into a research project. Gemini writes a plan and reads many web pages. If you allow it, it also reads your Gmail and Drive. Then it hands you a report with its sources. Your job is to aim it well, edit the plan and check the sources before you act.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 2 of 5
title: From an hour of tabs to a cited, decision-ready report
alt: A solo founder has no analyst, and Deep Research used badly produces long, confident text that sounds right and isn't. The lesson starts a run and edits its plan, writes a brief that names the decision and output shape, adds Gmail and Drive only when needed, checks every citation like an editor, and turns the report into a Doc, an audio summary or a one-page memo.
start:
  title: An hour of tabs
  text: Or a confident report that's wrong.
steps:
  - title: Write a brief
    text: The decision, the parts, the shape
  - title: Edit the plan
    text: Before you press start
  - title: Check like an editor
    text: Open every citation
end:
  big: Decision-ready
  text: A cited report in minutes, checked before you act on it.
source: Google Gemini, Lesson 2
:::

## What you'll be able to do

- Start a Deep Research run and edit its plan before it begins
- Write a brief that gives you a report you can decide from
- Add your own Gmail, Drive and notebook content as sources when it helps
- Check the sources, then turn the report into a Doc, an audio summary or a one-page brief

## Before you start

You need:

- A Google account, signed in. Deep Research is on every plan, including Free. You must be 18 or older.
- One real decision you are trying to make
- About 30 minutes

## Why this matters

A one-person business has no analyst. Deep Research is the closest thing. It does an hour of opening tabs, skimming and note-taking in a few minutes.

Used well, it answers "who else does this, what do they charge and what do customers complain about?" before you spend a dollar.

Used badly, it gives you long, confident text that sounds right and is not. The difference is the brief you write and the checking you do after.

## Step 1: Write a brief, not a question

A short question gets a broad report. A brief gets a report you can act on.

1. Open a blank note.
2. Paste this and change it to fit your decision:

```text
Research goal: Decide whether to offer monthly bookkeeping to independent food truck owners in the US.
Decision I'm making: whether to launch, and at what price range.
What I need:
1. The main competitors serving food truck owners or small mobile food businesses with bookkeeping (name, price, what's included).
2. Software food truck owners already use for booking and payments, and whether it exports to accounting tools.
3. Common complaints food truck owners post about money admin (forums, reviews, Reddit, Facebook groups).
4. Any industry data on the number of food truck businesses in the US, with the source and year.
Constraints: prefer sources from 2025-2026. Flag anything older than 2024.
Output: start with a one-paragraph answer, then a competitor table, then risks, then open questions I should answer by talking to customers.
```

You should have a brief that names the decision, splits it into parts, sets a date range and says what shape the answer should take.

It also asks for open questions. Deep Research can tell you what people say online. It cannot tell you what your customers will pay. That comes from interviews.

:::figure
id: brief
kind: annotated
eyebrow: Write a brief, not a question
title: A research brief that ends in a decision
alt: Rolling Ledger's brief names the decision, whether to launch monthly bookkeeping for food truck owners and at what price. It splits the work into parts, competitors with prices, software in use, complaints and industry data. It sets a date range, preferring 2025 to 2026 sources and flagging anything before 2024. And it asks for a shape, an answer first, then a table, risks and open questions.
lang: text
code: |
  Decision I'm making: whether to launch, and at what price range. [1]
  1. Competitors: name, price, what's included. [2]
  Constraints: prefer 2025-2026. Flag anything older than 2024. [3]
  Output: answer, competitor table, risks, open questions. [4]
notes:
  - title: The decision
    text: Turns a book report into an answer.
  - title: The parts
    text: Four questions it can research separately.
  - title: Freshness
    text: Old prices are the most common trap.
  - title: The shape
    text: Open questions to take into customer interviews.
takeaway: It can tell you what people say online, not what your customers will pay.
source: Lesson 2, Write a brief, Rolling Ledger example
:::

## Step 2: Start the run

1. Go to [gemini.google.com](https://gemini.google.com).
2. In the text box, click **Add Files**, then **Deep Research**.
3. Optional: click **Sources** to choose what it searches. Google Search is on by default. You can add Gmail and Drive, upload files or add a notebook.
4. Paste your brief and click **Submit**.

You should see a research plan.

Add your own Gmail and Drive only when the answer depends on your data. For example: "Compare what my last ten customers asked for in email with what competitors offer."

:::figure
id: run
kind: flow
eyebrow: How Deep Research works
title: From a question to a cited report
alt: In the Gemini app click Add Files, then Deep Research. Optionally choose Sources, Google Search plus Gmail, Drive, files or a notebook. Submit your brief and Gemini writes a research plan. Edit the plan in plain language, then Start research, which usually takes 5 to 10 minutes. Open the report with numbered citations. It works on every plan, with the Pro model on AI Pro and Ultra.
steps:
  - title: Add Files, Deep Research
    icon: search
    who: you
  - title: Choose sources
    text: Search, plus Gmail or Drive if needed
    icon: database
    who: you
  - title: It writes a plan
    icon: list-checks
  - title: You edit the plan
    icon: pen-line
    who: you
  - title: 5 to 10 minutes
    text: A report with numbered citations
    icon: file-text
source: Lesson 2, Google help page, October 2026
:::

## Step 3: Edit the plan before you press start

Read the plan the way a manager reads a new helper's to-do list.

1. Click **Edit plan**.
2. Type your changes in plain words, like these:

```text
Drop the section on the history of the food truck industry.
Add a step: find three food-truck-focused business coaches or consultants and what they recommend for bookkeeping.
For competitor pricing, only use the competitors' own pricing pages, not review sites.
```

3. Click **Start research**.

You should get a report in about 5 to 10 minutes. You can leave. Gemini tells you when it is done.

4. Click **Open** to read the report. Each claim has a numbered source.

Two minutes of editing saves you reading ten pages you do not need.

:::figure
id: plan
kind: compare
eyebrow: Edit the plan before you press start
title: Read it like a manager reviewing a to-do list
alt: Gemini's first research plan may include a section on the history of the food truck industry and use review sites for competitor prices. After two minutes of editing, the history section is dropped, a step is added to find three food-truck business coaches and what they recommend, and competitor pricing comes only from the competitors' own pricing pages.
before:
  label: Gemini's first plan
  title: Broad and generic
  items:
    - The history of the food truck industry
    - Prices from review sites
after:
  label: After your edits
  title: Aimed at your decision
  items:
    - History section dropped
    - Three food-truck coaches added
    - Prices only from competitors' own pages
source: Lesson 2, Edit the plan
:::

## Step 4: Check the report like an editor

Deep Research is fast and tidy. That makes it easy to trust too much. Before you use a number or a claim, do these checks.

:::figure
id: check
kind: checklist
eyebrow: Check the report like an editor
title: Before you use any number or claim
alt: Before using a claim, open the citation and confirm the page says it and is current. Open competitor pricing pages yourself, because prices change. Treat any section with a single source as a lead, not a fact. And ask a follow-up listing every number with its source and date, marking anything older than 2024 or inferred rather than read.
items:
  - status: check
    title: Open the citation
    text: Does the page say that, this year?
  - status: check
    title: Open pricing pages yourself
    text: Prices change
  - status: ask
    title: One source?
    text: A lead, not a fact
  - status: check
    title: List every number with its date
    text: Flag old or inferred ones
source: Lesson 2, Check the report
:::

1. **Open the source.** Click the number. Does the page really say that? Is it from this year?
2. **Watch for stale prices.** Pricing pages change. Open them yourself.
3. **Spot the gaps.** If a section has one source, treat it as a lead, not a fact.
4. **Ask a follow-up.** Paste this in the same chat:

```text
List every number in this report with its source and the date of that source.
Mark any number that came from a source older than 2024, or that you inferred rather than read.
```

You should get a list of every number with its source and date.

## Step 5: Turn the report into something useful

A report you never read again is wasted. Pick one of these.

:::figure
id: after
kind: cards
eyebrow: Turn the report into something useful
title: Four things to do with a finished report
alt: After a Deep Research run, export it to Google Docs from Share and export to edit and keep in Drive. Ask in the same chat for a one-page decision memo with a recommendation and three risks. Create an Audio Overview to listen on a walk, or a visual from the Create menu. Or load it with its sources into a notebook for grounded questions later.
items:
  - title: Export to Docs
    text: Edit, comment, keep in Drive.
    icon: file-text
  - title: One-page memo
    text: A recommendation and three risks.
    icon: file-check
  - title: Audio Overview
    text: Listen on a walk.
    icon: headphones
  - title: Into a notebook
    text: Grounded questions later. Lesson 3.
    icon: notebook
source: Lesson 2, Turn the report into something useful
:::

- **Export to Google Docs.** In the Canvas panel, click **Share & export**, then **Export to Docs**. Now you can edit it and keep it in Drive.
- **Ask for a one-page brief.** In the same chat: "Turn this into a one-page decision memo with a recommendation and three risks."
- **Create an Audio Overview.** In the Canvas panel, click **Create**, then **Audio Overview**. Listen on a walk.
- **Load it into a notebook.** Lesson 3 shows how, so you can ask it questions later.

You should have the report saved somewhere you will find it again.

:::try-it
Start a Deep Research run on: "Who are the five biggest competitors for [your business idea] in [your country], and what do they charge?" Do not press start yet. Edit the plan to cut one section and add one. Then run it.
:::

:::warning
Turning on Gmail or Drive as sources lets Gemini read them for the report. Turn on only what the question needs. Do not pull customer or staff data into a report you will share outside the business.
:::

## If it goes wrong

- **The report is long and vague.** Your brief had no decision in it. Add one and run it again.
- **A source does not say what the report claims.** Drop the claim. Tell Gemini and ask it to recheck that section.
- **You cannot find an old report.** Past reports only show if your Keep Activity setting is on.
- **You hit a daily limit.** Free plans have low limits. Wait a day, or use a paid plan for heavy research.

:::checkpoint
Q: Deep Research tells you a competitor charges $149 a month, citing a review site from 2023. What do you do?
- [ ] Use the number in your pricing slide; Deep Research already checked it
- [ ] Delete the competitor from your analysis
- [x] Open the competitor's own pricing page today and use what it says, noting the date
Why: Prices change and review sites go stale. Treat old or secondhand numbers as leads and confirm them at the source.
:::

:::takeaways
- Deep Research plans, reads and writes a report with sources in 5 to 10 minutes. It is on every plan.
- A brief with a decision, parts, a date range and an answer shape beats a one-line question.
- Edit the plan before it runs. Check the sources before you act.
- Export to Docs or a notebook, so the research keeps working for you.
:::

## Go deeper

- [Use Deep Research in Gemini Apps](https://support.google.com/gemini/answer/15719111?hl=en&co=GENIE.Platform%3DDesktop) - official help article with current steps
- [Google AI plans](https://gemini.google/subscriptions/) - which plans include Deep Research and at what limits
- [Gemini Apps release notes](https://gemini.google/release-notes/) - dated changes to the app and its tools
