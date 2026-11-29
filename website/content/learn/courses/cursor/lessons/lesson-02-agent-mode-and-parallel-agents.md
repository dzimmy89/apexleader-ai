---
module: 1
lesson_number: 2
course: cursor
template: v2
---

# Lesson 2: Agent Mode and Parallel Agents

:::key-concept
A Cursor agent is a worker that can read files, edit them, run commands, use a browser and ask you questions. Cursor 3 lets you run several at once, each in its own isolated copy of the project called a worktree, so they don't trip over each other. Parallel agents are like hiring three contractors for three separate jobs, or for the same job so you can pick the best result.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Cursor · Lesson 2 of 4
title: From one agent while you wait to a small team
alt: One agent working while you wait is a faster typist. The lesson writes a four-part agent brief, steers agents while they work, runs two or three agents in parallel in separate worktrees, races several models on one job with /best-of-n, and shows when to move work to the cloud or Cursor Projects. You finish managing a small team instead of watching one worker.
start:
  title: One agent, you waiting
  text: A faster typist, not a team.
steps:
  - title: Brief well
    text: Goal, context, constraints, done when
  - title: Split or race
    text: One agent, one job, one worktree
  - title: Review and keep one
    text: /apply-worktree
end:
  big: A small team
  text: Three jobs moving while you take a client call.
source: Cursor, Lesson 2
:::

:::figure
id: brief
kind: annotated
eyebrow: The agent brief
title: Four lines of thinking that save an hour
alt: A Rolling Ledger brief in four parts. The goal is a How it works section in index.html. The context is food truck owners on phones and the exact copy file to use. The constraints are plain HTML and CSS, header and footer untouched, no new fonts or scripts. Done when means below the hero, right at 375 and 1280 pixels, with screenshots of both.
lang: text
code: |
  Goal: Add a "How it works" section to index.html. [1]
  Context: Owners on phones. Use content/how-it-works.md. [2]
  Constraints: Plain HTML and CSS. Don't touch header or footer. [3]
  Done when: Right at 375px and 1280px, with screenshots. [4]
notes:
  - title: Goal
    text: One job, in one file.
  - title: Context
    text: Who reads it, and the exact source to use.
  - title: Constraints
    text: What it must not touch or add.
  - title: Done when
    text: Evidence you can check in a minute.
source: Lesson 2, What an agent can do
:::

## What you'll be able to do

- Write an agent brief that gets a usable result on the first try
- Run two or three agents in parallel without them colliding
- Use `/best-of-n` to compare several attempts and keep the best one
- Know when to move work to the cloud, or hand a large effort to Cursor Projects

## Why this matters

Your time is the bottleneck. One agent working while you wait is a faster typist. Three agents working on separate jobs while you take a client call is a small team. The skill is splitting work cleanly, briefing well, and reviewing quickly. That's management, and you already do it with people.

## What an agent can do

Per Cursor's docs, Agent can search your files and the web, read files including images, edit files, run shell commands, control a browser to test your app and take screenshots, generate images into an `assets/` folder, and stop to ask clarifying questions. There's no fixed limit on how many steps it takes.

That's a lot of reach, so a clear brief matters. Use this structure:

```text
Goal: Add a "How it works" section to index.html for Rolling Ledger.
Context: Audience is independent food truck owners reading on their phones.
Use the three steps in content/how-it-works.md, word for word.
Constraints: Plain HTML and CSS only. Don't touch the header or footer.
No new fonts, scripts or images.
Done when: The section sits below the hero, looks right at 375px and
1280px wide, and you've shown me screenshots of both.
Ask me before doing anything outside these files.
```

Goal, context, constraints, done when. Four lines of thinking save an hour of back-and-forth.

## Steering while it works

You don't have to wait for an agent to finish to correct it.

:::figure
id: steer
kind: table
eyebrow: Steering while it works
title: Four ways to correct an agent mid-task
alt: Press Enter to queue a message after the current task, and drag to reorder. Send now, or Cmd+Enter, steers the active task at its next step when it heads the wrong way. A side chat with /side asks a tangent question without derailing the task. Checkpoints roll files back to before a change that went badly.
columns: Tool | What it does | Use it when
rows:
  - Enter | Queues a message after this task | You have the next step ready
  - Send now, Cmd+Enter | Steers at the next step | It's heading the wrong way
  - /side | A side chat | You have a tangent question
  - Checkpoints | Roll files back | A change went badly
source: Lesson 2, Steering while it works
:::

- **Enter** queues a message to run after the current task. You can queue several and drag to reorder.
- **Send now** (or Cmd+Enter / Ctrl+Enter) steers the active task at its next step. Use it when you see it heading the wrong way.
- **Side chats** (`/side`) let you ask a tangent question without derailing the main task.
- **Checkpoints** let you roll files back to before a change if it went badly.

## Running agents in parallel

In the Agents Window you can start several agents and watch them in the sidebar. The rule that makes this work: **one agent, one job, one copy of the project.**

Cursor handles the "copy" part with worktrees. A worktree is an isolated checkout of your repository with its own files and changes, so your main folder stays untouched while agents work. In the Agents Window, start an agent in a worktree (or move it into one). When it finishes, you can keep working there, create a commit or pull request from it, or bring the result into your main folder.

In the Editor, the same ideas are commands you type in the agent input:

| Command | What it does |
|---|---|
| `/worktree` | Runs the rest of this chat in a separate checkout |
| `/best-of-n` | Runs the same task on several models, each in its own worktree, so you can compare |
| `/apply-worktree` | Brings a worktree's changes into your main folder |
| `/delete-worktree` | Removes a worktree you no longer need |

Worktrees need your project to be a Git repository. If it isn't, ask the agent: "Initialize a git repository here and make a first commit."

:::figure
id: worktree
kind: flow
eyebrow: Running agents in parallel
title: One agent, one job, one copy of the project
alt: A worktree is an isolated checkout of your Git repository. Start an agent in a worktree with /worktree, and it edits its own copy while your main folder stays untouched. When it finishes, review the result, then bring it into your main folder with /apply-worktree, or commit and open a pull request from it. Remove worktrees you no longer need with /delete-worktree.
steps:
  - title: /worktree
    text: A separate checkout
    icon: git-branch
  - title: Agent works in its copy
    text: Main folder untouched
    icon: shield
  - title: You review the result
    icon: eye
    who: you
  - title: /apply-worktree
    text: Or commit and open a PR
    icon: git-merge
  - title: /delete-worktree
    text: Clean up the rest
    icon: trash-2
source: Lesson 2, Running agents in parallel
:::

### Two ways to use parallel agents

**Split the work.** Three independent jobs, three agents:

```text
Agent 1: Write the FAQ section from content/faq.md. Only edit faq.html.
Agent 2: Compress every image in /images to under 250 KB. Don't edit HTML.
Agent 3: Check every link on the site and list broken ones. Don't edit files.
```

Notice each one has its own files. Two agents editing the same file is the main way parallel work goes wrong.

One cost to know before you pick a model: Cursor's own and Grok models come from your plan's usage pool, but on Premium, models from other companies such as Claude and GPT are billed at their API list price. If you also pay for Claude or ChatGPT, run those models in Claude Code or Codex instead. The T3 Code course shows how to run all three from one window.

**Race the same job.** When the result is a matter of taste, like a hero section or a pricing table, use `/best-of-n` so several models try the same brief in separate worktrees:

```text
/best-of-n Redesign the hero section of index.html to feel warm and
trustworthy for food truck owners. Keep the exact headline and button text.
Plain HTML and CSS only.
```

Pick from the models your plan includes. Then look at each result in the browser, keep the best with `/apply-worktree`, and delete the rest. Nothing merges into your main folder until you choose.

:::figure
id: two
kind: compare
eyebrow: Two ways to use parallel agents
title: Split the work, or race the same job
alt: Split the work when you have independent jobs, such as one agent writing the FAQ in faq.html, one compressing images under 250 KB, and one listing broken links, each with its own files. Race the same job with /best-of-n when the result is a matter of taste, like a hero section, so several models try one brief in separate worktrees and you keep the best.
before:
  label: Split the work
  title: Three jobs, three agents
  items:
    - FAQ, only faq.html
    - Images under 250 KB, no HTML
    - Broken links, edits nothing
after:
  label: Race the same job
  title: /best-of-n, keep the best
  items:
    - One brief, several models
    - Each in its own worktree
    - Look in the browser, apply one
takeaway: Two agents editing the same file is how parallel work goes wrong.
source: Lesson 2, Two ways to use parallel agents
:::

## Local, cloud and bigger projects

Local agents use your computer and stop if it sleeps. Cloud agents (Lesson 4) run on Cursor's machines and keep going with the laptop closed; Cursor 3 lets you push a local session to the cloud, or pull a cloud session down to test it. Cloud agents need a Premium tier or higher.

For larger efforts, like rebuilding a whole site or a multi-part tool, Cursor added **Projects** in September 2026 (beta). A coordinator agent plans the work and delegates pieces to other agents in the cloud. Treat it like hiring a project lead: give it a written spec, ask for the plan first, and review each piece through pull requests.

:::figure
id: where
kind: cards
eyebrow: Local, cloud and bigger projects
title: Where should this work run?
alt: Local agents use your computer and stop if it sleeps. Cloud agents run on Cursor's machines with the laptop closed and need Premium or higher. Projects, a September 2026 beta, has a coordinator agent plan large efforts like a site rebuild and delegate pieces to cloud agents, reviewed through pull requests. Don't start more agents than you can review today.
items:
  - title: Local agent
    tag: Any plan
    text: Uses your computer. Stops if it sleeps.
    icon: laptop
  - title: Cloud agent
    tag: Premium and up
    text: Keeps going with the laptop closed. Lesson 4.
    icon: cloud
  - title: Projects
    tag: Beta
    text: A coordinator plans a big effort and delegates. Give it a spec, review each PR.
    icon: network
takeaway: Don't start more agents than you can review today.
source: Lesson 2, Local, cloud and bigger projects
:::

:::warning
More agents means more to review. Don't start more agents than you can review today. Every agent can run commands, so keep the run mode from Lesson 1, and never give parallel agents jobs that touch payments, customer data or anything that sends email or posts publicly.
:::

:::try-it
In any Git project, open Agent and type `/worktree` followed by "Add a comment at the top of the README saying this is a test." Then check your main folder: the README there hasn't changed. That's isolation. Delete the worktree with `/delete-worktree`.
:::

:::checkpoint
Q: You want one agent to rewrite your pricing section and another to restyle the same page's buttons at the same time. What's the safest setup?
- [ ] Run both in your main folder so you see changes live
- [x] Give each its own worktree, then review and bring in one result at a time
- [ ] Run one agent with Run Everything so it finishes before the other starts
Why: Separate worktrees keep the agents from overwriting each other's edits to the same file, and you control what reaches your main folder.
:::

:::takeaways
- Brief with goal, context, constraints and done when.
- Steer with queued messages and Send now; roll back with checkpoints.
- Parallel agents work when each has its own job and its own worktree.
- Use `/best-of-n` for taste decisions, cloud agents for long jobs, and Projects for big multi-part work.
:::

## Go deeper

- [Worktrees and parallel agents](https://cursor.com/docs/configuration/worktrees) - the Agents Window, `/worktree`, `/best-of-n` and cleanup
- [Agent overview](https://cursor.com/docs/agent/overview) - what Agent can do, checkpoints and queued messages
- [Cursor 3.0 changelog](https://cursor.com/changelog/3-0) - Agents Window, Agent Tabs and best-of-n
- [Cursor 3 ditches the classic IDE layout](https://the-decoder.com/new-cursor-3-ditches-the-classic-ide-layout-for-an-agent-first-interface-built-around-parallel-ai-fleets/) - an independent look at local-to-cloud handoff and the agent sidebar
- [Cursor changelog](https://cursor.com/changelog) - recent additions including Projects
- [T3 Code](https://t3.codes/) - run Cursor, Claude Code and Codex agents from one window
- [The Agent Build Line, Lesson 4](/university/agent-build-line) - three agents in three worktrees, and how to merge them one at a time
