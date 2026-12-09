---
module: 1
lesson_number: 1
course: t3-code
template: v3
checked: 2026-12
needs: claude-code/2, cursor/0
pairs: cursor/1, codex/1
---

# Lesson 1: One Desk for Claude Code, Codex and Grok Build

:::video
id: t3-l1-overview
kind: overview
status: paused
src: /learn/video/t3-code/t3-l1-overview.mp4
captions: /learn/video/t3-code/t3-l1-overview.vtt
poster: /learn/video/t3-code/t3-l1-overview.jpg
transcript: You already pay for Claude, ChatGPT or Cursor, and each one comes with its own coding agent and its own window. T3 Code is a free app that puts all of them on one desk. It doesn't sell you tokens and it doesn't add any. It drives the logins you already have, so you can run Claude Code and Codex side by side on the Rolling Ledger site, compare their work, and see what each one used. In this lesson you'll learn what T3 Code is, what it isn't, and how to set it up safely.
:::

:::key-concept
T3 Code is a free control desk for AI builders. It has no AI of its own. It runs the builders you already pay for, such as Claude Code, Codex and Grok Build, from one window. Each one uses its own login. Think of one office with a door for each contractor. The contractors and their bills stay the same. You just see them all in one place.
:::

:::figure
id: map
kind: lessonmap
eyebrow: T3 Code · Lesson 1 of 4
title: From three apps and three histories to one desk
alt: Claude Code, Grok Build and Codex each live in their own app with their own history and usage, so most founders pay for two and use one. The lesson explains what T3 Code is and isn't, connects the agents you already pay for, starts threads in the main folder or a worktree, and sets Supervised mode. You finish with every agent on one desk.
start:
  title: Three apps, one used
  text: Switching is a hassle, so a paid plan sits idle.
steps:
  - title: Connect your agents
    text: Their own logins, found by T3 Code
  - title: Threads and worktrees
    text: One agent, one job, one copy
  - title: Supervised, then work
    text: Change the Full access default
end:
  big: One desk
  text: Every agent you pay for, managed from one window.
source: T3 Code, Lesson 1
:::

## What you'll be able to do

- Say what T3 Code does and does not do
- Install T3 Code and connect two or more builders you already pay for
- Start a job on your main folder or on a safe copy
- Set safe permissions, and know where your work goes

## Before you start

This is an advanced, optional course. It only helps if you pay for two or more AI builders. With one, skip it.

You need:

- At least one builder installed and signed in on your computer: Claude Code, Codex or Grok Build
- A project folder, such as your site
- About 40 minutes

## Why this matters

By now you may have met three builders: Claude Code, Grok Build and Codex. Each lives in its own app. Each keeps its own history and counts usage its own way.

Most solo founders end up paying for two and using one, because switching is a hassle. T3 Code removes the hassle. You can give each job to the plan that handles it best. You can run two jobs at once. You can see what you used in one place.

Lessons 2 to 4 turn that into real savings. This lesson sets up the desk.

## What T3 Code is in December 2026

T3 Code is made by Ping Labs, the company behind Theo Browne's t3.gg channel. Its site is t3.codes.

- **Free.** Its FAQ says there is nothing to buy and no way to pay for it. Anyone can read how it is built.
- **Bring your own plans.** It works with your Claude Code, Codex, Grok Build, OpenCode and Google Antigravity logins. You keep paying those companies as before.
- **Everywhere.** There is a desktop app for Mac, Windows and Linux, a web version and phone apps for iOS and Android.
- **Very early.** Version 0.1.0 shipped on October 15, 2026. By December 2026, builds had reached 0.1.15. The project's own page says "Expect bugs." If a menu has moved, look under Settings.

One naming note. Cursor was renamed Grok Build on November 30, 2026. In early December, T3 Code's list still called it Cursor. It is the same thing.

Do not mix it up with **T3 Chat**, Theo's separate paid chat app. T3 Chat is a chatbot. T3 Code is a desk for builders.

:::figure
id: desk
kind: org
eyebrow: What T3 Code is
title: T3 Code is the desk, not the worker
alt: Your Claude, ChatGPT and Grok plans power Claude Code, Codex and Grok Build through their own logins, and you keep paying those providers as before. T3 Code sits on top as one free, open-source window where you give the jobs and approve the changes. It adds no tokens, installs no agents and never pools accounts.
top:
  title: T3 Code, one window
  text: You give jobs and approve changes. Free, MIT licensed.
  icon: layout-dashboard
nodes:
  - name: Claude Code
    text: Your Claude plan
  - name: Codex
    text: Your ChatGPT plan
  - name: Grok Build
    text: Your Grok plan
takeaway: It adds no tokens, installs no agents and never pools accounts.
source: Lesson 1, What T3 Code is. t3.codes FAQ
:::

### What it does not do

- **It adds no usage.** Every job still counts against the plan of the builder that does it.
- **It does not install the builders.** You install and sign in to each one first. T3 Code then finds them.
- **It does not pool accounts.** It will not switch between several accounts with one company to dodge limits. The FAQ says that protects you from bans. This course follows the same rule.

## Step 1: Set it up

1. Sign in to each builder's own app on this computer. For Claude Code the command is `claude auth login`. For Codex it is `codex login`. Grok Build signs in through your browser from inside T3 Code.
2. Install the T3 Code desktop app from t3.codes.
3. Open **Settings → Providers**. A provider is one of your builders.
4. Switch on any provider that is off. Grok Build and OpenCode start switched off.
5. Add a project. Point T3 Code at your site's folder. Only add folders that hold one project.

You should see each builder marked as ready, and your project in the list.

:::video
id: t3-l1-install-and-connect
kind: inline
status: paused
src: /learn/video/t3-code/t3-l1-install-and-connect.mp4
captions: /learn/video/t3-code/t3-l1-install-and-connect.vtt
poster: /learn/video/t3-code/t3-l1-install-and-connect.jpg
transcript: Here's the setup on a Mac. First we check that Claude Code and Codex are signed in. Then we install T3 Code and open Settings, then Providers. Claude Code and Codex show as ready. Cursor is off, so we switch it on and sign in through the browser. Finally we add the Rolling Ledger site as a project. If a provider stays grey, its tool isn't installed or isn't signed in on this computer.
:::

:::figure
id: setup
kind: flow
eyebrow: Setting it up
title: Agents first, then the desk
alt: Sign in to each agent's own tool on the computer that will do the work, claude auth login for Claude Code and codex login for Codex. Install T3 Code from t3.codes or with Homebrew. Open Settings, Providers and check each agent shows ready, switching on Grok Build, Grok or OpenCode first. Add one project folder. A grey provider usually means it is not installed, signed in or on the path.
steps:
  - title: Sign in to each agent
    text: claude auth login, codex login
    icon: log-in
    who: you
  - title: Install T3 Code
    text: t3.codes or brew install --cask t3-code
    icon: download
  - title: Settings, Providers
    text: Each one shows ready
    icon: plug
  - title: Add one project
    text: A folder that holds one project
    icon: folder-plus
    who: you
source: Lesson 1, Setting it up
:::

## Step 2: Start a thread in the right place

Every job in T3 Code is a **thread**. A thread remembers which builder it uses, which folder it works in, every message and every change. Threads stay on the computer that does the work, even after you close the window.

When you start a thread, you choose where it works. A worktree is a separate copy of your project.

| Where | What it means | Use it for |
|---|---|---|
| Current checkout | Works directly in your project folder | One small job you are watching |
| New worktree | Its own copy of the project, sharing the same history | Anything risky, or two builders at once |

The rule from the Grok Build course still holds: **one builder, one job, one copy of the project.** Two threads in one folder can edit the same file and undo each other's work. That wastes time and usage.

You should see the thread open with the folder or copy you picked.

:::figure
id: where
kind: compare
eyebrow: Threads, folders and worktrees
title: Where should this thread work?
alt: A thread in the current checkout works directly in your project folder and suits one small job you are watching. A thread in a new worktree gets its own copy and branch sharing the same history, for anything risky or two agents at once. Two threads in the same folder can edit the same file and undo each other's work, wasting time and tokens.
before:
  label: Current checkout
  title: One small job, watched
  items:
    - Works in your project folder
    - Only one thread at a time here
after:
  label: New worktree
  title: Risky jobs, or two agents at once
  items:
    - Its own copy and branch
    - Same history, no collisions
    - Becomes a pull request
takeaway: One agent, one job, one copy of the project.
source: Lesson 1, Threads, folders and worktrees
:::

:::video
id: t3-l1-threads-and-worktrees
kind: inline
status: paused
src: /learn/video/t3-code/t3-l1-threads-and-worktrees.mp4
captions: /learn/video/t3-code/t3-l1-threads-and-worktrees.vtt
poster: /learn/video/t3-code/t3-l1-threads-and-worktrees.jpg
transcript: A thread is one job for one agent. Here, Claude Code fixes the Rolling Ledger booking form in the main folder while Codex builds a new pricing section in its own worktree. Each has its own copy, so neither can overwrite the other. When a job is done, its branch becomes a pull request, and you decide whether it goes in.
:::

## Step 3: Set permissions

T3 Code has four permission modes: **Supervised**, **Auto-accept edits**, **Auto** and **Full access**.

In version 0.1.6 the default was **Full access**. That lets a builder run any command without asking. Check yours and change it.

1. Open the permission mode for your thread.
2. Choose **Supervised**.

You should see every command wait for your OK. A patio builder would do the same before letting a new hire order materials: check each order at first.

:::figure
id: modes
kind: picker
eyebrow: Permissions
title: Which permission mode should T3 Code use?
alt: T3 Code has four permission modes. As of version 0.1.6 the default is Full access, which lets an agent run any command without asking, so change it. Use Supervised while you learn, so every command waits for your OK. Auto-accept edits applies file edits but still asks before commands. Auto and Full access come later, if ever.
question: Are you still learning how agents behave?
options:
  - name: Supervised
    tag: Start here
    when: While you learn, and any thread that runs commands
    text: Every command waits for your OK
  - name: Auto-accept edits
    when: Edits you'll review in the diff
    text: Commands still ask first
  - name: Full access
    tag: The default. Change it.
    when: Not for a founder's first weeks
    text: Runs any command without asking
source: Lesson 1, Permissions and privacy
:::

:::figure
id: privacy
kind: flow
eyebrow: Privacy
title: Where your work goes
alt: Your code and prompts go from your computer, where T3 Code and the agents run, straight to each provider, Anthropic, OpenAI or SpaceXAI. They never pass through T3's servers. Ping Labs receives only usage counts such as provider, model and token totals, with no prompts or file contents, and you can switch that off with T3CODE_TELEMETRY_ENABLED=false.
steps:
  - title: Your computer
    text: T3 Code and the agents run here
    icon: laptop
  - title: Straight to each provider
    text: Code and prompts. Not via T3.
    icon: send
  - title: Ping Labs gets counts only
    text: Provider, model, token totals
    icon: activity
    tone: muted
  - title: Turn counts off
    text: Set the telemetry variable to false
    icon: toggle-left
    who: you
source: Lesson 1, Permissions and privacy. T3 Code FAQ
:::

T3 Code's FAQ says this about privacy:

- Your work goes from your computer straight to each AI company. It does not pass through T3's servers.
- T3 Code sends basic counts, such as which builder ran and how much it used. It sends no messages or file contents. To turn that off, set `T3CODE_TELEMETRY_ENABLED=false` on the computer that runs it. Ask a builder to do this for you.

## Two limits to know about

- **Claude's 5-hour window can run down faster.** The FAQ says Claude usage through T3 Code can use up the 5-hour limit faster than the Claude Code app does. It blames a bug on Anthropic's side. It says weekly limits are not affected. Watch your Claude usage for the first week. Lesson 4 shows you how.
- **Your terms still apply.** The FAQ says T3 Code stays within the terms of Claude Code, Codex and Antigravity. It cannot promise nobody will ever be banned. Use one personal account with each company. Never use tools that pool or rotate accounts.

## If it goes wrong

- **A builder stays grey.** It is not installed or not signed in on this computer. Sign in again in that builder's own app, then check Settings → Providers.
- **You cannot find Grok Build in the list.** Look for Cursor. Older builds use the old name.
- **A menu from this lesson is missing.** T3 Code changes weekly. Look under Settings.
- **A builder ran a command without asking.** You are not in Supervised mode. Switch now.

:::warning
T3 Code's default permission mode may let builders run any command. Switch to Supervised before your first real job. Only add project folders, never your whole home folder. Don't paste passwords, API keys or client data into a thread. T3 Code is early software, so keep your work on GitHub and review every change before it goes in.
:::

:::try-it
Open T3 Code, start a thread on any project with Supervised mode on, and ask: "Explain what this project is in five plain-English sentences. Don't change any files." Watch what the agent reads and whether it asks before doing anything.
:::

:::checkpoint
Q: You've installed T3 Code. How many extra tokens does it give your Claude plan?
- [ ] About 20% more, because it uses them more efficiently
- [x] None. It runs your existing plans, and any savings come from how you use it
- [ ] Unlimited, because T3 Code pays for the model
Why: T3 Code is a desk for agents you already pay for. Each job still counts against the plan of the agent that does it. The savings in this course come from sending jobs to the right plan and working in short, clean threads.
:::

:::checkpoint
Q: Codex shows grey in T3 Code's provider list. What's the first thing to check?
- [ ] Whether you've paid for T3 Code
- [x] Whether Codex is installed and signed in on the computer running T3 Code
- [ ] Whether your phone is connected
Why: T3 Code only finds agents that are installed and signed in on the computer doing the work. Run `codex login` there, then check Settings → Providers again.
:::

:::takeaways
- T3 Code is a free desk that runs Claude Code, Codex, Grok Build and others from one window, on your own plans.
- It adds no usage, installs no builders and pools no accounts.
- One thread per job. Use a worktree for anything risky or for two builders at once.
- Switch to Supervised mode. Only usage counts leave your computer for T3.
:::

## Go deeper

- [T3 Code](https://t3.codes/) - the official site, downloads and supported agents
- [T3 Code on GitHub](https://github.com/pingdotgg/t3code) - install options and release notes
- [T3 Code FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) - subscriptions, terms, privacy, the Claude 5-hour issue
- [A deep dive into T3 Code](https://flaviocopes.com/t3-code/) - Flavio Copes's tour of version 0.1, from threads to worktrees
