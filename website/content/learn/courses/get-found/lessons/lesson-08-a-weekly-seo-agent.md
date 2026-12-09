---
module: 2
lesson_number: 8
course: get-found
template: v2
needs: get-found/3
pairs: claude-code/5, always-on-agents/1
---

# Lesson 8: A Weekly SEO Agent

:::video
id: gf-l8-overview
kind: overview
status: paused
src: /learn/video/get-found/gf-l8-overview.mp4
captions: /learn/video/get-found/gf-l8-overview.vtt
poster: /learn/video/get-found/gf-l8-overview.jpg
transcript: SEO rewards whoever keeps looking. But nobody running a business alone wants to open Search Console every week. So hand the looking to an agent. Every Monday it reads your search data, compares it with last week, checks for new problems, and sends you a one-page brief with three suggested actions. It never publishes or changes your site on its own. In this lesson you'll set it up with your Marketing Bot, a Dots task, or a scheduled Claude Code session.
:::

:::key-concept
A weekly SEO agent is a scheduled job that reads your search data and reports, with limits. It reads Search Console (and later your AI-visibility log), spots changes, and drafts a brief: what moved, what broke, and up to three suggested actions. Every action that changes your site goes back through you as a pull request or an approval. The agent watches; you decide.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: Get Found · Lesson 8 of 12 · free
title: From nobody noticing to a Monday brief you read in five minutes
alt: You start with nobody watching when pages drop or new queries appear. The lesson picks one always-on agent, gives it restricted read access, and writes its job description. You finish with a Monday brief and three suggested actions that each need your OK.
start:
  title: Nobody's watching
  text: A page drops out of the index and nobody notices for a month.
steps:
  - title: Pick one agent
    text: Grok Bot, a dot or a scheduled Claude Code session
  - title: Give it the least access
    text: Restricted in Search Console, no permission to merge
  - title: Write its job description
    text: Read, compare, report. Never change anything
end:
  big: 5 minutes
  text: To read the brief every Monday. The agent watches, you decide.
source: Get Found, Lesson 8
note: Free to read
:::

## What you'll be able to do

- Pick which always-on agent runs your weekly SEO brief
- Give it read-only access to Search Console
- Write the job description and the brief format
- Keep every change behind your approval

## Why this matters

The work in this course pays off only if someone notices when things change: a page drops out of the index, a refresh starts working, a new query appears that deserves a page. For a solo founder, that someone is usually nobody. A Monday brief takes the agent minutes and takes you five to read. It's the habit that keeps the rest of the course working.

## Pick the agent

Use whichever always-on agent you already set up in Always-On Agents or AI Marketing.

| Agent | How it gets the data | Good fit when |
|---|---|---|
| Your Marketing Bot (Grok Bot) | Signs in to Search Console in its browser and reads the reports, as a routine | It already writes your weekly marketing brief; add SEO to it |
| OpenAI Dots | A scheduled task reads a Search Console export you drop in a shared folder, or a connected tool | You live in ChatGPT and want the brief there |
| A scheduled Claude Code session | Reads Search Console through an MCP connection, and your repository for technical checks | You want it to run the technical audit from Lesson 3 too, and open pull requests for you to review |

Pick one. Two agents writing the same brief is noise.

:::figure
id: agents
kind: picker
track: marketing
eyebrow: Pick the agent
title: Use the always-on agent you already have
alt: Three options. Your Marketing Bot on Grok Bot signs in to Search Console in its browser and fits if it already writes your weekly marketing brief. An OpenAI dot reads a Search Console export from a shared folder and fits if you live in ChatGPT. A scheduled Claude Code session reads Search Console through MCP and can also run the technical audit and open pull requests.
question: Pick one. Two agents writing the same brief is noise
options:
  - name: Your Marketing Bot (Grok Bot)
    when: it already writes your weekly marketing brief
    text: Signs in to Search Console in its browser, as a routine
  - name: An OpenAI dot
    when: you live in ChatGPT and want the brief there
    text: A scheduled task reads an export you drop in a shared folder
  - name: Scheduled Claude Code session
    when: you also want the Lesson 3 audit and pull requests to review
    text: Reads Search Console through MCP, and your repository
source: Lesson 8, Pick the agent
:::

## Give it the least access

Search Console lets you add users with limited permission. In **Settings → Users and permissions**, add the agent's login as a **Restricted** user: it can view most data but can't change settings or add users. Never give an agent your own Google account, and never make it an Owner.

For a Claude Code session, give it a branch to work on and no permission to merge. Repository changes always arrive as pull requests.

:::figure
id: loop
kind: loop
track: marketing
eyebrow: The weekly SEO loop
title: The agent watches, you decide
alt: Every Monday at 7:00 the agent reads Search Console as a Restricted user, compares this week with last, and drafts a brief under 250 words. You approve or skip each suggested action. Approved actions become a pull request or a content calendar task, and next Monday it reads the results.
steps:
  - title: Read, Monday 7:00
    text: Search Console as a Restricted user, plus the Refresh Log
    icon: eye
  - title: Compare and draft
    text: A brief under 250 words, three suggested actions
    icon: file-text
  - title: Approve or skip
    text: Each action, one by one
    icon: check-check
    who: you
  - title: Act
    text: A pull request you merge, or a content calendar task
    icon: git-pull-request
center:
  title: Every Monday
  text: Nothing changes on the site until you say yes.
source: Lesson 8, The weekly SEO loop
:::

:::video
id: gf-l8-scheduling
kind: inline
status: paused
src: /learn/video/get-found/gf-l8-scheduling.mp4
captions: /learn/video/get-found/gf-l8-scheduling.vtt
poster: /learn/video/get-found/gf-l8-scheduling.jpg
transcript: Here's the setup with the Rolling Ledger Marketing Bot. First, in Search Console, we add the Bot's own login as a Restricted user. Then we add an SEO section to its Monday routine: read last week's Performance and Pages reports, compare with the week before, check the refresh log, and draft the brief. Auto-review stays on for anything that sends or changes. We run it once by hand to check the output before it goes on the schedule.
:::

## The job description

```text
Every Monday at 7:00, prepare the weekly SEO brief for [site].
Read: Search Console Performance (last 7 days vs the 7 days before),
Pages (indexing), and the Generative AI performance report if available.
Also read the Refresh Log tab in [sheet].
Never change the site, Search Console settings or the sheet. Never publish.
Send me the brief in this format, under 250 words:
1. Headline: clicks, impressions and AI-feature impressions vs last week
2. Movers: up to 3 pages up and 3 down, with the likely reason
3. Problems: any page newly not indexed, and the reason Search Console gives
4. New queries: queries with 20+ impressions that no page targets yet
5. Refreshed pages: how each page in the Refresh Log has done since
6. Three suggested actions, each one line, each needing my OK
```

:::figure
id: job
kind: annotated
track: marketing
eyebrow: The job description
title: What each line of the job description does
alt: The job description sets the schedule for Monday at 7:00, says what to read, forbids any change or publishing, asks for headline numbers and movers, flags new queries with 20 or more impressions and no page, and ends with three suggested actions that each need your OK.
file: weekly SEO agent
code: |
  Every Monday at 7:00, prepare the weekly SEO brief for [site]. [1]
  Read: Performance (last 7 days vs the 7 before), Pages, Generative AI. [2]
  Never change the site, Search Console settings or the sheet. Never publish. [3]
  1. Headline: clicks, impressions and AI-feature impressions vs last week
  2. Movers: up to 3 pages up and 3 down, with the likely reason
  3. Problems: any page newly not indexed, and Search Console's reason
  4. New queries: 20+ impressions that no page targets yet [4]
  5. Refreshed pages: how each one in the Refresh Log has done [5]
  6. Three suggested actions, each one line, each needing my OK [6]
notes:
  - title: A fixed time
    text: The brief is waiting when your week starts.
  - title: Read-only sources
    text: Week over week, so changes stand out.
  - title: The line it can't cross
    text: If it ever fixes something itself, stop the routine.
  - title: Your next page ideas
    text: Queries asking for a page you don't have.
  - title: Proof the refresh worked
    text: Lesson 7's work, tracked for you.
  - title: Three, each with your OK
    text: Approve or skip in five minutes.
source: Lesson 8, The job description
:::

:::video
id: gf-l8-reading-the-brief
kind: inline
status: paused
src: /learn/video/get-found/gf-l8-reading-the-brief.mp4
captions: /learn/video/get-found/gf-l8-reading-the-brief.vtt
poster: /learn/video/get-found/gf-l8-reading-the-brief.jpg
transcript: Here's a Monday brief for Rolling Ledger. Clicks up 8 percent. The refreshed tax page is up again. One page is newly not indexed, an old tag page, which is fine. Two new queries have no page, including "can food truck owners write off commissary fees". Three suggested actions: add that question to the bank, compress one slow image, and link the new pillar page from the pricing guide. We approve two and skip one. Five minutes.
:::

:::warning
Watch for an agent that starts doing instead of reporting: "I've updated the title to fix this." Its job description says never change anything. If it does, stop the routine, check what changed, and tighten its permissions before you turn it back on.
:::

:::try-it
Write down the three numbers you'd want to see every Monday if you could only see three. Put them at the top of your agent's brief format.
:::

:::checkpoint
Q: What access should your weekly SEO agent have in Search Console?
- [ ] Owner, so it can fix problems
- [ ] Your own Google login
- [x] Its own login, added as a Restricted user
Why: The agent only needs to read. A Restricted user can view the data but can't change settings or add users, so a mistake can't break anything.
:::

:::takeaways
- A Monday SEO brief keeps the rest of the course working, for five minutes a week.
- Use one always-on agent you already run: Marketing Bot, Dots or a Claude Code session.
- Give it its own login as a Restricted user, and no power to merge or publish.
- The brief ends with three suggested actions. Each one waits for your OK.
:::

## Go deeper

- [Search Console: Managing owners, users and permissions](https://support.google.com/webmasters/answer/7687615) - Owner, Full and Restricted permissions
- [Grok Bot overview](https://docs.x.ai/grok-bot/overview) - Bots, routines and approvals
- [Search Console API](https://developers.google.com/webmaster-tools) - how tools read Search Console data
