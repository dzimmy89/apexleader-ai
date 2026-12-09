---
module: 1
lesson_number: 4
course: agent-build-line
template: v2
---

# Lesson 4: Three Agents, Three Worktrees

:::video
id: bl-l4-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l4-overview.mp4
captions: /learn/video/agent-build-line/bl-l4-overview.vtt
poster: /learn/video/agent-build-line/bl-l4-overview.jpg
transcript: One agent at a time means you wait. Three agents in one folder means they trip over each other's changes. The fix is a worktree: a separate copy of your project for each agent, on its own branch, sharing one history. Orca is a free, open-source workbench built around exactly that. You give each job its own worktree and its own agent, Claude Code on one, Codex on another, and watch all three from one window or from your phone. In this lesson you'll run three Rolling Ledger jobs at once and review each one as its own pull request.
:::

:::key-concept
A **git worktree** is a second (or third) working copy of the same repository, each on its own branch. Agents in different worktrees can't overwrite each other's files, and each job ends as its own pull request. **Orca** is a desktop app that makes worktrees easy: one click creates a worktree and starts an agent in it, and one screen shows every agent's progress. Run jobs in parallel only when they touch **different parts of the code**, and you still review each one before it merges.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 4 of 6
title: From one agent at a time to three finished pull requests by lunch
alt: Parallel agents turn a morning of work into three finished pull requests, but only if their jobs don't collide. The lesson explains worktrees, installs Orca to run agents side by side, picks three jobs that touch different files, reviews each with line comments, merges one at a time with the others updated from main, and follows agents from your phone. One account per provider.
start:
  title: One agent at a time
  text: A morning, one change.
steps:
  - title: A worktree each
    text: Its own branch and folder
  - title: Jobs that don't collide
    text: Different files
  - title: Merge one at a time
    text: Update the rest from main
end:
  big: 3 PRs
  text: By lunch, each reviewed on its own.
source: The Agent Build Line, Lesson 4
:::

## What you'll be able to do

- Explain what a worktree is and why parallel agents need one each
- Install Orca and open your project in it
- Start three agents on three jobs, each in its own worktree
- Comment on an agent's changes line by line and send them back
- Follow your agents from your phone with Orca's companion app

## Why this matters

You've already seen worktrees: T3 Code runs a job "in a new worktree," and Codex can work in one. Orca puts them at the centre. It runs Claude Code, Codex, OpenCode, Grok Build's agent, Pi and others side by side, and it's free and open source under the MIT license.

For a solo founder, parallel agents are how a morning of work becomes three finished pull requests. The skill isn't starting agents. It's picking jobs that won't collide, and keeping your review honest when three things finish at once.

:::figure
id: trees
kind: org
eyebrow: Worktrees
title: One repo, three worktrees
alt: One rolling-ledger-site repository splits into three worktrees, each on its own branch with its own agent. receipt-upload with Codex builds photo upload for receipts. monthly-summary with Claude Code builds a page totalling the month by category. portal-tests with Claude Code writes tests for sign-in and row-level security. Each ends as a pull request you review.
top:
  title: rolling-ledger-site
  text: One repository
  icon: folder-git-2
nodes:
  - name: receipt-upload
    role: Codex
    text: The upload page and its API route
  - name: monthly-summary
    role: Claude Code
    text: A new summary page
  - name: portal-tests
    role: Claude Code
    text: The tests folder
takeaway: Each worktree ends as its own pull request.
source: Lesson 4, Rolling Ledger portal jobs
:::

## Install Orca

Download it from onorca.dev for macOS, Windows or Linux. On a Mac with Homebrew:

```bash
brew install --cask stablyai/orca/orca
```

Use the full name. A cask called just `orca` is a different program.

Open Orca, add your project folder, and make sure the agents you use are installed and signed in on their own first: `claude` for Claude Code, `codex` for Codex. Orca runs the agents you already have; it doesn't replace their sign-in. Its privacy page explains the anonymous usage data it collects and how to switch it off; read it and decide.

### One account per provider

Orca shows how much of your Claude and Codex plans you've used and when limits reset, which is useful. It also offers to swap between several accounts on the same provider. Don't. Use one account per provider and stay inside its limits; running several accounts to get around limits breaks most providers' terms. When you hit a limit, wait, or send the job to the other plan, as you learned in the T3 Code course.

## Pick jobs that don't collide

Three good parallel jobs for the Rolling Ledger portal:

| Worktree | Agent | Job | Touches |
|---|---|---|---|
| `receipt-upload` | Codex | Photo upload for receipts, saved to storage | The upload page and its API route |
| `monthly-summary` | Claude Code | A page that totals the month by category | A new summary page |
| `portal-tests` | Claude Code | Tests for sign-in and row-level security | The tests folder |

Three bad ones: "restyle the portal," "rename the database columns" and "add a receipts filter." All three touch the same files, so you'd spend the afternoon untangling them. A simple rule: if two jobs would edit the same file, run them one after the other.

Write each job as a short spec in your `specs` house skill format, so each agent gets the goal, the files it may touch and the done-when.

:::figure
id: collide
kind: compare
eyebrow: Pick jobs that don't collide
title: Parallel jobs, and jobs that tangle
alt: Bad parallel jobs all touch the same files, like restyling the portal, renaming the database columns and adding a receipts filter, and you'd spend the afternoon untangling them. Good parallel jobs touch different files, like receipt upload, the monthly summary page and portal tests. The rule is simple, if two jobs edit the same file, run them one after the other.
before:
  label: Tangle
  title: Same files
  items:
    - Restyle the portal
    - Rename the database columns
    - Add a receipts filter
after:
  label: Parallel
  title: Different files
  items:
    - Receipt upload
    - Monthly summary page
    - Portal tests
takeaway: If two jobs would edit the same file, run them one after the other.
source: Lesson 4, Pick jobs that don't collide
:::

## Run them

In Orca, create a worktree for each job and start the agent for it. Each one gets its own terminal, its own branch and its own folder. Then leave them alone. Check in when one finishes.

:::video
id: bl-l4-three-at-once
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l4-three-at-once.mp4
captions: /learn/video/agent-build-line/bl-l4-three-at-once.vtt
poster: /learn/video/agent-build-line/bl-l4-three-at-once.jpg
transcript: Here are three jobs starting in Orca. We create a worktree called receipt upload and start Codex with its spec. Then monthly summary with Claude Code, and portal tests with Claude Code. Three agents, three branches, one screen. Twenty minutes later the phone buzzes: the tests are done. We open the changes, comment on one line, and send it back. The other two keep working.
:::

## Review each one

When an agent finishes, open its changes in Orca. You can leave a comment on any line ("this should round to the cent, not the dollar") and send the comments back to the agent, which fixes them in the same worktree. When it's right, have the agent open a pull request through the build line from Lesson 3, and review the Vercel preview as usual.

Review one pull request at a time, even when three are waiting. Merge the first, then ask the other agents to update their branch from `main` before you look at them. That keeps each preview honest.

### From your phone

Orca's companion app for iOS and Android pairs with the desktop app. It tells you when an agent finishes, shows what it did, and lets you send a short follow-up. It's for steering, not reviewing: approve plans and answer questions on the phone, and do the real review at your desk, or on the Vercel preview link.

:::figure
id: phone
kind: compare
eyebrow: From your phone
title: Steer on the phone, review at the desk
alt: Orca's phone companion tells you when an agent finishes, shows what it did and lets you send short follow-ups, approve plans and answer questions. It's for steering. The real review, reading line by line, clicking previews and merging, happens at your desk.
before:
  label: At your desk
  title: Review
  items:
    - Line comments
    - Click the preview
    - Merge
after:
  label: On your phone
  title: Steer
  items:
    - Done notifications
    - Approve plans
    - Answer questions
source: Lesson 4, From your phone
:::

:::figure
id: oneatatime
kind: timeline
eyebrow: Review each one
title: Parallel, then one at a time
alt: Three agents work in parallel in their worktrees. When one finishes, leave line comments in Orca and send them back. Then review and merge one pull request at a time. After the first merge, ask the other agents to update their branches from main before you review them, so each preview stays honest. Steer from your phone, but review at your desk.
items:
  - when: Morning
    title: Three agents in parallel
  - when: First done
    title: Line comments, fixed in its worktree
  - when: Merge 1
    title: Review and merge one PR
    tone: signal
  - when: Then
    title: Others update from main
    text: So each preview is honest
  - when: Merge 2, 3
    title: One at a time
source: Lesson 4, Review each one
:::

:::warning
Parallel agents use your plans in parallel too. Three agents for an hour can use as much as one agent for three hours. Watch Orca's usage view the first week. Keep approval on in every agent, and keep the merge button denied from Lesson 3: three agents is three times as many chances for one of them to try something you didn't ask for.
:::

:::try-it
Look at your list of open jobs. Pick two that would touch completely different files and write a three-line spec for each. That's your first parallel run.
:::

:::checkpoint
Q: Two jobs both need to edit the portal's main stylesheet. What do you do?
- [ ] Run them in parallel in two worktrees; git will sort it out
- [x] Run them one after the other
- [ ] Run them in the same worktree at the same time
Why: Worktrees stop agents from overwriting each other's files, but two branches that change the same lines still conflict when you merge. Jobs that share files go in sequence.
:::

:::checkpoint
Q: Orca offers to switch between three Claude accounts when one hits its limit. What do you do?
- [ ] Set up three accounts so you never wait
- [x] Use one account per provider, and wait or send the job to another plan
- [ ] Share one account with a friend
Why: Running several accounts to get around limits breaks most providers' terms. One account per provider, and route work between the plans you pay for.
:::

:::takeaways
- A worktree is a separate working copy on its own branch; each parallel agent gets one.
- Orca starts agents in worktrees and shows them all on one screen and on your phone.
- Run jobs in parallel only when they touch different files.
- Review and merge one pull request at a time, and use one account per provider.
:::

## Go deeper

- [Orca](https://github.com/stablyai/orca) - install, supported agents and features
- [Orca worktrees](https://www.onorca.dev/docs/model/worktrees) - how Orca creates and cleans up worktrees
- [Orca mobile companion](https://www.onorca.dev/docs/mobile) - pairing your phone
- [git worktree](https://git-scm.com/docs/git-worktree) - the git feature underneath
