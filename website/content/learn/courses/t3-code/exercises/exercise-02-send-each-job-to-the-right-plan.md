---
module: 1
lesson_number: 2
course: t3-code
template: v3
---

# Exercise 2: Plan on One, Build on Another

:::key-concept
At the end you have a routing card: a short table that says which agent gets which kind of job. You also add one real feature to your site. One agent plans it, a second one builds it and you review the result as a pull request.
:::

**Time:** 45 minutes · **You'll need:** T3 Code from Exercise 1, at least two agents on different plans (for example Claude Code and Codex), your site's project on GitHub · **Builds on:** Lesson 2

:::video
id: t3-ex2-setup
kind: exercise-setup
status: paused
src: /learn/video/t3-code/t3-ex2-setup.mp4
captions: /learn/video/t3-code/t3-ex2-setup.vtt
poster: /learn/video/t3-code/t3-ex2-setup.jpg
transcript: In this exercise you'll route one real feature across two plans. First fill in a routing card for six Rolling Ledger jobs, using only the plans you pay for. Then add a Monthly and Annual toggle to the pricing page. Plan it with Claude Code in plan mode, write the five-line handoff note, and have Codex build it in its own worktree. Open a pull request, but don't merge it yet, and note what each plan used.
:::

## Warm-up

:::checkpoint
Q: Which of these belongs in a handoff note?
- [ ] The whole chat history, pasted in
- [x] The goal, the files, the decisions made, what done looks like, and what not to touch
- [ ] Your API keys, so the next agent can test things
Why: The next agent doesn't see the last one's reasoning. Five short lines give it everything it needs, without repeating the whole conversation or exposing secrets.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with T3 Code and two agents on different plans, deciding job by job. You finish with a routing card of six jobs in notes and in AGENTS.md, a handoff note from a planning thread, an open pull request with a Monthly and Annual toggle built by a second agent with two screenshots, and the tokens each plan used.
before:
  label: Where you start
  title: Deciding job by job
  items:
    - T3 Code and two plans
    - Your site's repository
after:
  label: What you'll have
  title: A card and a shared feature
  items:
    - A six-job routing card in AGENTS.md
    - A five-line handoff note
    - A toggle PR, open, with screenshots
    - Tokens per plan recorded
source: Exercise 2
:::

1. **List your plans.** Write down every AI plan you pay for and its price today, with the date. Only those plans go on your card.

2. **Fill the routing card.** Create `notes/routing-card.md` with three columns: Job, Send to and Why. Fill in these six jobs:
   - Write the pricing page copy
   - Fix the booking form so it works on phones
   - Write tests for the quote calculator
   - Lay out a new blog post page
   - Review a branch before it is merged
   - Fix a typo

3. **Add the card to your brief.** Copy the card into `AGENTS.md` under "Which agent does what". If you use Claude Code, check `CLAUDE.md` contains `@AGENTS.md`.

4. **Plan with your planning agent.** Start a thread on Claude Code, or the planner on your card. Switch to **plan mode** and send:

```text
Plan a Monthly/Annual toggle for pricing.html. Annual price is 10 times
the monthly price. Read the page first. Don't change any files. End with
a five-line handoff note: Goal, Files, Decisions, Done when, Don't.
```

   You should get a plan and a short handoff note. No files change.

5. **Check the note.** Read the handoff note. Fix anything that does not match what you want, such as which option shows first.

6. **Build with your building agent.** Start a new thread on Codex, or your builder, in a **new worktree**. A worktree is a separate copy of the project. Paste only the handoff note. Add: "Build this. Show me screenshots at 375px and 1280px wide."

7. **Review the diff.** Open the diff for the branch. Comment on any line you would change and send the comments back. Repeat until it is right.

8. **Open a pull request.** Use T3 Code's commit and pull request button. Do not merge yet. Look at it once more on GitHub first.

9. **Record what each plan used.** On the Usage page, note today's tokens for each provider. Add them to `notes/routing-card.md` under "First routed job".

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 45 minutes, step by step
alt: List the plans you pay for with prices and today's date. Fill a six-job routing card and copy it into AGENTS.md. Plan the toggle with Claude Code in plan mode ending in a handoff note, and fix the note. Build with Codex in a new worktree from the note only. Comment on the diff until it is right, open a pull request without merging, and record each plan's tokens.
steps:
  - title: List plans and prices
    time: 4 min
    who: you
  - title: Routing card, into AGENTS.md
    time: 8 min
    who: you
  - title: Plan mode, handoff note
    text: Then fix the note
    time: 9 min
  - title: Codex builds in a worktree
    text: Only the note, plus screenshots
    time: 10 min
  - title: Diff comments, open a PR
    text: Don't merge yet
    time: 10 min
    who: you
  - title: Record tokens per plan
    time: 4 min
source: Exercise 2, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The builder asks questions the plan already answered.** Your handoff note is thin. Add the missing answer to the note and paste it again.
- **The planner starts building.** You are not in plan mode. Revert and switch modes.
- **You only have one paid plan.** Use it to plan and a free tier to build, or do both on one agent in two threads.

## Done when

- [ ] `notes/routing-card.md` has six jobs, each sent to a plan you pay for
- [ ] `AGENTS.md` includes the card
- [ ] A handoff note exists in the planning thread
- [ ] A pull request is open with the toggle and two screenshots, not merged
- [ ] You've recorded the tokens each plan used

:::example
title: See an example result

For Rolling Ledger on Claude Pro, ChatGPT Plus and Grok Build Plus, the card sent copy, planning and reviews to Claude Code, the booking form fix, tests and blog layout to Codex, and typos to Grok Build. Claude Code's plan for the toggle took one thread with a handoff note. Codex built it in a worktree in two rounds, with one diff comment to fix the button colour. The pull request showed the $149 monthly price and $1,490 annual price with "2 months free" under Annual.

:::video
id: t3-ex2-reveal
kind: exercise-reveal
status: paused
src: /learn/video/t3-code/t3-ex2-reveal.mp4
captions: /learn/video/t3-code/t3-ex2-reveal.vtt
poster: /learn/video/t3-code/t3-ex2-reveal.jpg
transcript: Here's a finished example for Rolling Ledger. The routing card sends copy, planning and reviews to Claude Code, building and tests to Codex, and typos to Cursor. Claude Code planned the toggle and wrote the handoff note. Codex built it in its own worktree, and one diff comment fixed the button colour. The pull request shows 149 dollars a month or 1,490 dollars a year, with 2 months free. Two plans shared the work.
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Rolling Ledger's card, and who built the toggle
alt: On Claude Pro, ChatGPT Plus and Grok Build Plus, Rolling Ledger's card sent copy, planning and reviews to Claude Code, the booking form fix, tests and blog layout to Codex, and typos to Grok Build. Claude Code planned the toggle in one thread with a handoff note. Codex built it in two rounds with one diff comment. The PR shows 149 dollars monthly and 1,490 dollars annual, 2 months free.
columns: Job | Plan | Result
rows:
  - Copy, planning, reviews | Claude Code | Toggle plan and handoff note
  - Form fix, tests, layout | Codex | Toggle built in 2 rounds
  - Typos | Grok Build | Small and fast
  - The pull request | Both plans | $149 monthly, $1,490 annual
source: Exercise 2, Rolling Ledger example
:::

A patio builder's card might send wording to Claude Code and photo gallery layout to Codex.
:::

:::coached
**For 1-on-1 coaching clients.** Route your real roadmap.

1. List the next ten jobs on your product or site.
2. Assign each to a plan using your card, and mark any job you're not sure about.
3. Route one real feature through plan, handoff and build, and keep the pull request open for review.

**Bring to your session:** your routing card, the ten-job list, and the open pull request.

**Your coach will:**
- Check your card against the plans you pay for and suggest one change
- Review the handoff note and the pull request
- Help you decide whether any plan is doing too little to keep
:::
