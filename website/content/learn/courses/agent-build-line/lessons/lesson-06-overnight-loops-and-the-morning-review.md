---
module: 1
lesson_number: 6
course: agent-build-line
template: v3
checked: 2026-12
needs: agent-build-line/3, agent-build-line/4
pairs: always-on-agents/1, codex/2
---

# Lesson 6: Overnight Loops and the Morning Review

:::video
id: bl-l6-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l6-overview.mp4
captions: /learn/video/agent-build-line/bl-l6-overview.vtt
poster: /learn/video/agent-build-line/bl-l6-overview.jpg
transcript: The best hours for agent work are the ones you're asleep. Before bed, you hand three small jobs to cloud agents. Each one works in a loop: make the change, run the checks, fix what failed, and stop when the checks pass or after three tries. By morning there are pull requests with preview links waiting. Over coffee you click through each one and merge the good ones. In this lesson you'll set up the evening queue, write jobs that know when to stop, and run the twenty-minute morning review.
:::

:::key-concept
A **loop** is an AI builder repeating one cycle until a goal is met: change, check, fix. It works overnight only if the builder can **check its own work** and knows **when to stop**, both when it succeeds and when it is stuck. **Cloud agents** run on the AI company's computers, so your laptop can sleep. The loop ends at a pull request. In the **morning review** you, and only you, decide what goes live.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 6 of 6
title: From work that stops when you sleep to pull requests waiting at breakfast
alt: Everything in the course builds to this. Agents work on dev and sandbox copies, ship to previews they can't merge, run in parallel and cost less. The lesson picks small, checkable overnight jobs, writes each with done-when checks and a stop rule, starts them in cloud agents before bed, and runs a twenty-minute morning review that turns every overnight mistake into a rule.
start:
  title: Work stops at night
  text: When you do.
steps:
  - title: Good overnight jobs
    text: Small, checkable, dev only
  - title: A stop rule
    text: Three tries, then notes
  - title: Morning review
    text: Twenty minutes
end:
  big: Breakfast
  text: Pull requests with previews, waiting for your decision.
source: The Agent Build Line, Lesson 6
:::

## What you'll be able to do

- Pick jobs that are safe to run while you sleep, and spot the ones that are not
- Write a job with checks the builder can run and a stop rule
- Start the jobs in a cloud agent before bed
- Run a twenty-minute morning review from preview links
- Turn what went wrong overnight into a rule for next time

## Before you start

You need:

- The build line from Lesson 3: previews on, practice keys on previews, merge blocked
- Two small jobs written down
- A paid Claude or ChatGPT plan
- About 45 minutes in the evening and 20 the next morning

## Why this matters

Everything in this course builds to this. Builders work on practice copies (Lessons 1 and 2). Each change becomes a pull request with a preview, and builders cannot merge (Lesson 3). Jobs run side by side without colliding (Lesson 4) and cost less (Lesson 5).

With those fences in place, you can let builders work without watching. You spend your own hours on the parts only you can do: talking to customers, selling, deciding.

## Good overnight jobs

| Good | Not overnight |
|---|---|
| Add tests for the receipts page | Anything that touches live data or live keys |
| Fix the three accessibility issues from last week's review | Pricing, plan or wording changes on the sales page |
| Make the monthly summary print on one page | A big redesign where "done" is a matter of taste |
| Update a building block and fix what breaks | Database changes for the live project |

The pattern: a good overnight job is **small**, has a **done-when the builder can check** and touches **only practice copies**. If you would need to look at it to know it is done, it is a daytime job.

A patio builder's good overnight job: "make the quote form work on small phones". A bad one: "rewrite the home page so it sells better".

:::figure
id: jobs
kind: compare
eyebrow: Good overnight jobs
title: Overnight, or a daytime job
alt: Good overnight jobs are small, have a done-when the agent can check and touch only dev and sandbox, like adding tests for the receipts page, fixing three known accessibility issues, making the summary print on one page, or updating a library. Not overnight are anything touching live data or keys, pricing or sales copy, big redesigns judged by taste, and live database migrations.
before:
  label: Daytime only
  title: Needs you to judge or touches live
  items:
    - Live data or live keys
    - Pricing or sales page copy
    - Redesigns judged by taste
    - Live database migrations
after:
  label: Overnight
  title: Small, checkable, dev only
  items:
    - Tests for the receipts page
    - Three known accessibility fixes
    - Summary prints on one page
    - Update a library, fix what breaks
takeaway: If you'd need to look at it to know it's done, it's a daytime job.
source: Lesson 6, Good overnight jobs
:::

## Step 1: Write a job that knows when to stop

Put each job in a GitHub issue with the label `overnight`. An issue is a to-do note on GitHub. Add two extra sections:

```markdown
## Goal
The monthly summary page prints on one A4 or letter page.

## Done when (run these yourself)
- `npm test` passes
- `npm run build` passes
- A print preview of /summary for test owner A is one page
- No file outside /app/summary and /styles/print.css changed

## Stop rule
If the checks still fail after three attempts, stop. Open a draft pull
request with what you tried and what's still failing. Never change the
tests to make them pass.
```

You should see an issue with a goal, checks and a stop rule.

The stop rule is the most important part. Without it, a stuck builder keeps trying all night, uses your plan and leaves you a mess. With it, a stuck job costs three tries and leaves you a clear note.

You do not need to know the test commands yourself. Ask your builder: "Which checks can you run on this project to prove this job is done?"

:::figure
id: issue
kind: annotated
eyebrow: Write a job that knows when to stop
title: An overnight issue, part by part
alt: An overnight GitHub issue has a goal, the monthly summary prints on one page. Done-when checks the agent runs itself, tests pass and the build passes. A fence, no file outside the summary folder and print stylesheet changes. And a stop rule, after three failed attempts stop and open a draft pull request with notes, never changing the tests to make them pass.
lang: markdown
code: |
  Goal: the monthly summary prints on one page. [1]
  Done when: npm test passes. npm run build passes. [2]
  No file outside /app/summary and print.css changed. [3]
  Stop rule: three failed attempts, then a draft PR with notes. [4]
notes:
  - title: Goal
    text: Small, one sentence.
  - title: Checks it runs itself
    text: No taste required.
  - title: The fence
    text: Files it may touch.
  - title: Stop rule
    text: Never change the tests to pass.
source: Lesson 6, Write a job that knows when to stop
:::

:::figure
id: loop
kind: loop
eyebrow: One overnight loop
title: Change, check, fix, up to three tries
alt: In one overnight loop the agent changes the code, runs the checks, and if they pass opens a pull request that Vercel previews. If they fail it fixes and tries again, up to three tries. After three failed tries it stops and opens a draft pull request with notes on what it tried and what still fails.
steps:
  - title: Change the code
    icon: pen-line
  - title: Run the checks
    icon: list-checks
  - title: Pass, open a PR
    text: Previewed by Vercel
    icon: git-pull-request
  - title: Fail, fix and retry
    text: Three tries, then a draft with notes
    icon: refresh-cw
center: Stop rule
source: Lesson 6, One overnight loop
:::

## Step 2: Start the jobs before bed

Cloud agents work on a fresh copy of your project and open a pull request on GitHub when they are done.

**Claude Code on the web** (claude.ai/code, or the Claude app on your phone):

1. Connect your GitHub project.
2. Start one session per job.
3. Paste the issue link with this request:

```text
Do the job in this issue. Follow its done-when and stop rule. Open a pull
request when the checks pass.
```

**Codex cloud** (chatgpt.com/codex): connect the same project and start one job per issue the same way. Codex, Lesson 2 covers the setup.

You should see each job listed as running.

Give cloud agents only your **dev and sandbox** settings, the same values your previews use. Live keys never go in a cloud agent's settings.

Three jobs is a good start. One per plan you have is a sensible limit. Then a bad night does not use up tomorrow's allowance.

:::figure
id: cloud
kind: cards
eyebrow: Start the jobs before bed
title: Two cloud agents, one rule for both
alt: Start overnight jobs in a cloud agent. Claude Code on the web, at claude.ai/code or on your phone, or Codex cloud at chatgpt.com/codex, each connected to your repo with one session per job and the issue link pasted. Each works on its own branch in a sandbox and opens a pull request. Give them only dev and sandbox settings, and start about one job per plan you have.
items:
  - title: Claude Code on the web
    text: claude.ai/code, or your phone.
    icon: cloud
  - title: Codex cloud
    text: chatgpt.com/codex.
    icon: cloud
  - title: Dev and sandbox only
    tag: Both
    text: Live keys never go in.
    icon: shield-check
    key: true
takeaway: About one job per plan, so a bad night doesn't use up tomorrow.
source: Lesson 6, Start the jobs before bed
:::

:::video
id: bl-l6-evening-queue
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l6-evening-queue.mp4
captions: /learn/video/agent-build-line/bl-l6-evening-queue.vtt
poster: /learn/video/agent-build-line/bl-l6-evening-queue.jpg
transcript: It's ten at night. The Rolling Ledger founder has three issues labeled overnight. She opens Claude Code on the web on her phone, starts two sessions, one per issue, and starts the third in Codex cloud. Each gets one line: do the job in this issue, follow the stop rule. Phone down. Next morning: two pull requests with preview links, and one draft that says the print fix failed twice on Safari and explains why.
:::

## Step 3: Run the morning review

Twenty minutes, with coffee. For each pull request, in order:

1. **Read the summary.** What did the builder say it did? Did it change only the files the job allowed?
2. **Check the checks.** Are the tests and build green on the pull request?
3. **Click the preview.** On your phone, do the thing the job was for.
4. **Decide.** Approve it, send it back with one comment, or close it.

You should end with every overnight pull request approved, sent back or closed.

Drafts from stuck jobs get a quick read. Was the job too big? Was the done-when wrong? Rewrite the issue and try again tonight, or do it yourself today.

Then the last step. Anything that went wrong overnight becomes one dated rule in your `mistakes` house skill. That is how the line gets better every week.

:::figure
id: morning
kind: checklist
eyebrow: The morning review
title: Twenty minutes, with coffee
alt: For each overnight pull request, read the agent's summary and confirm it changed only allowed files. Check that tests and build are green. Click the preview on your phone and do the thing the job was for. Then decide to merge, send it back with one comment, or close it. Finally, turn anything that went wrong into one dated rule in your mistakes skill.
items:
  - status: check
    title: Read the summary
    text: Only the allowed files?
  - status: check
    title: Checks green
  - status: check
    title: Click the preview
    text: On your phone
  - status: ask
    title: Merge, send back, or close
  - status: check
    title: One new rule in your mistakes skill
source: Lesson 6, The morning review
:::

## If it goes wrong

- **A job ran all night.** It had no stop rule. Stop it, then add the rule before you try again.
- **A builder changed the tests to pass.** Close that pull request. Add "never change the tests" to the stop rule and to your `mistakes` skill.
- **No pull request appeared.** Open the session. Read where it stopped. The job was likely too big or the check could not run.
- **A preview shows real data.** A live key reached the cloud agent or the preview. Remove it now and replace that key.

:::warning
A builder that runs unwatched must not be able to do anything you could not undo over coffee. That means no live keys in its settings, no merge permission, approval kept on for anything outside its own workspace and a stop rule on every job. Never let a builder "fix" failing tests by changing the tests. Say so in every stop rule.
:::

:::try-it
Look at your open issues and label the two smallest ones with a done-when an agent could check as `overnight`. Add a stop rule to each. That's tonight's queue.
:::

:::checkpoint
Q: Which of these is a good overnight job?
- [ ] Rewrite the pricing page so it sells better
- [x] Add tests for the receipts page, done when `npm test` passes
- [ ] Apply this week's migration to the live database
Why: A good overnight job is small, has a check the agent can run itself, and touches only dev and sandbox. "Sells better" needs your judgement, and live migrations are yours.
:::

:::checkpoint
Q: What's the point of the stop rule?
- [ ] To make the agent work faster
- [x] So a stuck agent stops after a few tries and leaves notes, instead of looping all night
- [ ] To stop the agent from opening a pull request
Why: Without a stop rule, a stuck agent keeps trying, uses your plan and may make things worse. Three tries and a draft pull request with notes is cheap and useful.
:::

:::takeaways
- An overnight loop works only with checks the builder can run and a rule for when to stop.
- Good overnight jobs are small, checkable and touch only practice copies.
- Cloud agents run while your laptop sleeps and end each job at a pull request with a preview.
- The twenty-minute morning review decides what ships. Every overnight mistake becomes a rule.
:::

## Go deeper

- [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web) - running cloud sessions on your GitHub repos
- [Codex cloud](https://developers.openai.com/codex/cloud) - delegating tasks to Codex in the cloud
- [GitHub branch rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) - requiring pull requests for main
- [Vercel preview deployments](https://vercel.com/docs/deployments/environments) - the preview link on every pull request
