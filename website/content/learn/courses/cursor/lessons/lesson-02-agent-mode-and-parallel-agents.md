---
module: 1
lesson_number: 2
course: cursor
template: v3
checked: 2026-12
needs: cursor/1, github-for-founders/1
pairs: agent-build-line/4, t3-code/2
---

# Lesson 2: Agent Mode and Parallel Agents

:::key-concept
An agent in Grok Build is a worker. It can read files, edit them, run commands, use a browser and ask you questions. You can run several at once. Each one works in its own separate copy of the project, called a worktree, so they do not trip over each other. It is like hiring three contractors for three jobs, or three for the same job so you can pick the best result.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Grok Build · Lesson 2 of 4
title: From one agent while you wait to a small team
alt: One agent working while you wait is a faster typist. The lesson writes a four-part agent brief, steers agents while they work, runs two or three agents in parallel in separate worktrees, races several models on one job with /best-of-n, and shows when to move work to the cloud or Grok Build Projects. You finish managing a small team instead of watching one worker.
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
source: Grok Build, Lesson 2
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
- Run two or three agents at once without them colliding
- Use `/best-of-n` to compare several attempts and keep the best
- Know when to move work to a cloud agent

## Before you start

You need:

- Grok Build set up as in Lesson 1
- A project folder that is a Git project. GitHub for Founders Lesson 1 explains Git.
- About 40 minutes

## Why this matters

Your time is the limit. One agent working while you wait is a faster typist. Three agents working on separate jobs while you take a client call is a small team.

The hard part is splitting work cleanly, briefing well and reviewing quickly. That is management, and you already do it with people.

## Step 1: Write a four-line brief

An agent can search your files and the web, read and edit files, run commands, drive a browser and take screenshots. That is a lot of reach, so a clear brief matters.

1. Write your brief in this pattern:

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

2. Paste it into an agent and let it run.

You should see the agent finish and show you two screenshots.

Goal, context, constraints and "done when". Four lines of thinking save an hour of back and forth.

## Step 2: Steer while it works

You do not have to wait for an agent to finish before you correct it.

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

- **Enter** queues a message to run after the current job. You can queue several.
- **Send now**, or Cmd+Enter or Ctrl+Enter, steers the job at its next step. Use it when the agent is heading the wrong way.
- **Side chats**, with `/side`, let you ask a side question without knocking the main job off course.
- **Revert** rolls the files back to an earlier message if a change went badly.

1. While an agent is working, type a small correction and press Enter.

You should see your message wait in a queue, then run.

## Step 3: Run agents in separate copies

In the Agents Window you can start several agents and watch them in the sidebar. One rule makes this work: **one agent, one job, one copy of the project.**

A worktree is that copy. It has its own files and changes, so your main folder stays untouched while the agent works.

Worktrees need your project to be a Git project. If it is not, ask the agent: "Initialize a git repository here and make a first commit."

1. In the agent's typing box, type `/worktree` and then your request.

You should see the agent working. Your main folder has not changed.

These are the commands.

| Command | What it does |
|---|---|
| `/worktree` | Runs the rest of this chat in a separate checkout |
| `/best-of-n` | Runs the same task on several models, each in its own worktree, so you can compare |
| `/apply-worktree` | Brings a worktree's changes into your main folder |
| `/delete-worktree` | Removes a worktree you no longer need |

2. When you like the result, type `/apply-worktree`.
3. When you are done, type `/delete-worktree`.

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

## Step 4: Split the work, or race it

There are two ways to use agents side by side.

**Split the work.** Give three separate jobs to three agents.

```text
Agent 1: Write the FAQ section from content/faq.md. Only edit faq.html.
Agent 2: Compress every image in /images to under 250 KB. Don't edit HTML.
Agent 3: Check every link on the site and list broken ones. Don't edit files.
```

Notice each one has its own files. Two agents editing the same file is the main way this goes wrong.

**Race the same job.** When the result is a matter of taste, such as the top of your home page, let several AI versions try the same brief.

1. Type this in the agent's typing box:

```text
/best-of-n Redesign the hero section of index.html to feel warm and
trustworthy for food truck owners. Keep the exact headline and button text.
Plain HTML and CSS only.
```

2. Look at each result in the browser.
3. Keep the best one with `/apply-worktree`. Delete the rest.

You should see several versions to compare. Nothing reaches your main folder until you choose.

One cost to know. Grok's own AI comes out of your plan's allowance. AI from other companies, such as Claude, is billed at list price from credit you buy in advance. If you already pay for Claude, run Claude in Claude Code. The T3 Code course shows how to run them all from one window.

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

An agent on your computer stops if the computer sleeps. A cloud agent runs on Grok Build's machines and keeps going with the laptop closed. You can move a job between the two with a click. Cloud agents need Premium or higher. Lesson 4 covers them.

For larger efforts, such as rebuilding a whole site, Grok Build has **Projects**. A lead agent plans the work and hands pieces to other agents. Treat it like hiring a project lead. Give it a written spec, ask for the plan first and review each piece as a pull request.

:::figure
id: where
kind: cards
eyebrow: Local, cloud and bigger projects
title: Where should this work run?
alt: Local agents use your computer and stop if it sleeps. Cloud agents run on Grok Build's machines with the laptop closed and need Premium or higher. Projects, a September 2026 beta, has a coordinator agent plan large efforts like a site rebuild and delegate pieces to cloud agents, reviewed through pull requests. Don't start more agents than you can review today.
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
More agents means more to review. Do not start more agents than you can review today. Every agent can run commands, so keep the run mode from Lesson 1. Never give side-by-side agents jobs that touch payments or customer data, or that send email or post in public.
:::

:::try-it
In any Git project, open the agent and type `/worktree` followed by "Add a comment at the top of the README saying this is a test." Then check your main folder. The README there has not changed. Delete the worktree with `/delete-worktree`.
:::

## If it goes wrong

- **`/worktree` does nothing.** The folder is not a Git project. Ask the agent to set one up.
- **Two agents changed the same file.** Give each job its own files. Apply one result at a time.
- **You lost track of which copy is which.** Look at the sidebar in the Agents Window. Delete copies you do not need.
- **A surprise charge.** An outside model was used. Check which model each agent ran on.

:::checkpoint
Q: You want one agent to rewrite your pricing section and another to restyle the same page's buttons at the same time. What's the safest setup?
- [ ] Run both in your main folder so you see changes live
- [x] Give each its own worktree, then review and bring in one result at a time
- [ ] Run one agent with Run Everything so it finishes before the other starts
Why: Separate worktrees keep the agents from overwriting each other's edits to the same file, and you control what reaches your main folder.
:::

:::takeaways
- Brief with a goal, context, constraints and "done when".
- Steer with queued messages and Send now. Roll back with Revert.
- Side-by-side agents work when each has its own job and its own worktree.
- Use `/best-of-n` for matters of taste, cloud agents for long jobs and Projects for big ones.
:::

## Go deeper

- [Worktrees](https://docs.grok.com/build/agents-window/configuration/worktrees) - `/worktree`, `/best-of-n` and cleanup
- [Running many agents](https://docs.grok.com/build/agents-window/help/ai-features/multi-agent) - the sidebar, helper agents and moving work to the cloud
- [Grok Build changelog](https://grok.com/product/build/changelog) - recent additions
- [T3 Code](https://t3.codes/) - run Grok Build, Claude Code and Codex agents from one window
- [The Agent Build Line, Lesson 4](/university/agent-build-line) - three agents in three worktrees, brought in one at a time
