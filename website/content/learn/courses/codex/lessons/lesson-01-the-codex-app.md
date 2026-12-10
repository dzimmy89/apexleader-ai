---
module: 1
lesson_number: 1
course: codex
template: v3
checked: 2026-12
needs: claude-code/0, github-for-founders/1
pairs: cursor/1, t3-code/1
---

# Lesson 1: The Codex App

:::key-concept
Codex is OpenAI's AI builder. It lives inside the ChatGPT desktop app. You give it one folder and a clear brief. It does the work, shows you what it changed and waits for your yes. It can also browse, make images and use other apps on your computer.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Codex · Lesson 1 of 4
title: From small software jobs waiting on a developer to a builder on staff
alt: If you pay for ChatGPT you already have a capable builder, but small software jobs still wait on a developer. The lesson finds Codex inside the ChatGPT desktop app, explains token-based billing, sets up a project folder with an AGENTS.md, runs a first quote-calculator brief, and shows how to review changes and pick local, worktree or cloud. You finish with jobs done and reviewed by you.
start:
  title: Jobs wait on a developer
  text: A landing page, a calculator, a cleanup script.
steps:
  - title: Find Codex
    text: In the ChatGPT desktop app
  - title: A project and AGENTS.md
    text: A folder, a standing brief
  - title: Brief, review, commit
    text: Summary, changes, your check
end:
  big: On staff
  text: Small tools built from a brief, reviewed by you.
source: Codex, Lesson 1
:::

## What you'll be able to do

- Install the ChatGPT desktop app and find Codex in it
- Give Codex a folder and a standing brief
- Review what it changed before you keep it
- Choose where a job runs: your folder, a safe copy or the cloud
- Know how usage is billed, so there are no surprises

## Before you start

This is an advanced, optional course. If you already build with Claude Code, you do not need Codex. Take this course if you already pay for ChatGPT and want to build with it.

You need:

- A paid ChatGPT plan
- A Mac or Windows computer
- About 40 minutes

## Why this matters

If you pay for ChatGPT, you already have a builder on staff. Codex can make a landing page, a quote calculator or a script that cleans up your monthly exports. Then it checks its own work in a browser.

Small software jobs stop waiting for a developer. You manage it like any contractor. Give a clear brief. Give one place to work. Review before anything goes live.

## Where Codex lives in December 2026

Three updates this year shaped the app.

- **April 16, 2026.** Codex learned to use other apps, browse in its own browser, make images and run jobs on a schedule.
- **July 9, 2026.** OpenAI launched ChatGPT Work and moved Codex into a new ChatGPT desktop app for Mac and Windows. Work handles general business tasks. Codex builds things.
- **August 11, 2026.** A Linux preview of the desktop app followed.

You may still see the Codex name and icon. OpenAI's help pages still say "the Codex app". It is the same thing: the Codex side of the ChatGPT desktop app.

Codex also works on the web and in the ChatGPT phone app.

:::figure
id: year
kind: timeline
eyebrow: Where Codex lives in 2026
title: Three updates that changed Codex this year
alt: On April 16, 2026 the Codex for almost everything update added computer use, an in-app browser, image generation, memory, 90-plus plugins and automations. On July 9 ChatGPT Work launched and the Codex app merged into a new ChatGPT desktop app for Mac and Windows. On August 11 a Linux preview followed, without native computer use. Codex is also on the web, mobile, terminal and editors.
items:
  - when: Apr 16
    title: Codex for (almost) everything
    text: Computer use, browser, images, memory, plugins, automations
  - when: Jul 9
    title: One ChatGPT desktop app
    text: Switch between ChatGPT Work and Codex
  - when: Aug 11
    title: Linux preview
    text: No native computer use at launch
takeaway: The Codex name and icon remain. It's the Codex side of the ChatGPT app.
source: Lesson 1, Where Codex lives in December 2026
:::

## How Codex is billed

Each job uses credits. A bigger job uses more. Codex and ChatGPT Work draw from one shared pool.

1. Open Codex settings.
2. Open the **Usage** panel.

You should see how much of your plan is left.

Read OpenAI's pricing article before you turn on auto-reload. Auto-reload buys more credits when you run out.

The AI behind Codex changes often. Since November 2026 the default is GPT-6.2 Sol. Stay on the default unless you have a reason to switch.

Do you also pay for Claude or Grok? The T3 Code course shows how to watch all your plans in one place.

:::figure
id: billing
kind: flow
eyebrow: How Codex is billed
title: Where your credits go
alt: Since April 2026 each Codex task uses credits priced by tokens, depending on the model and how much it reads and writes. Codex, ChatGPT Work and some other agents share one usage and credit pool. Check the Usage panel in Codex settings, read OpenAI's pricing article before turning on auto-reload, and use the default model unless you have a reason not to.
steps:
  - title: A task runs
    text: Reads and writes tokens
    icon: play
  - title: Credits used
    text: By model and size of the job
    icon: coins
  - title: One shared pool
    text: Codex, ChatGPT Work, other agents
    icon: layers
  - title: Check Usage
    text: Before auto-reload
    icon: gauge
    who: you
source: Lesson 1, How Codex is billed. OpenAI help center
:::

## Step 1: Set up your first project

1. Install the ChatGPT desktop app from OpenAI's site.
2. Sign in with your ChatGPT account.
3. Switch to Codex.
4. On your computer, make a folder called `rolling-ledger-tools`, or use your business name.
5. Add that folder as a project.

You should see the folder name in Codex.

A project is a folder Codex is allowed to work in. It cannot see the rest of your computer through the project.

## Step 2: Write the standing brief

Codex reads a file called `AGENTS.md` at the start of every job. It says who you are, how you build and what is off limits. Grok Build and GitHub Copilot read the same file.

Paste this and change the business details:

```text
I'm a non-technical founder. This folder is for small internal tools for
Rolling Ledger, a monthly bookkeeping service for independent food truck owners.
First, write AGENTS.md with: a two-line business summary; "build simple tools
a non-developer can run"; "never put passwords, API keys or client data in
files"; "ask before installing anything or using the internet"; "explain
changes in plain English". Show me the file before saving it.
```

You should see a draft of the file. Read it, then tell Codex to save it.

:::figure
id: agentsmd
kind: annotated
eyebrow: Your first project
title: The standing brief every Codex task reads
alt: Rolling Ledger's first AGENTS.md has a two-line business summary, a rule to build simple tools a non-developer can run, never put passwords, keys or client data in files, ask before installing anything or using the internet, and explain changes in plain English. The same file works in Grok Build and GitHub Copilot. A project is a folder Codex may work in and nothing else.
lang: text
code: |
  Monthly bookkeeping for independent food truck owners. [1]
  Build simple tools a non-developer can run. [2]
  Never put passwords, API keys or client data in files. [3]
  Ask before installing anything or using the internet. [4]
  Explain changes in plain English. [5]
notes:
  - title: Who you are
    text: Two lines is enough.
  - title: How you build
    text: Stops overbuilt tools.
  - title: Off limits
    text: Secrets stay out of every file.
  - title: Ask first
    text: Installs and the network need your yes.
  - title: Plain English
    text: So you can review what changed.
source: Lesson 1, Your first project
:::

## Step 3: Give it a small real job

```text
Build a one-page price quote calculator as a single HTML file. Inputs:
number of monthly transactions and number of bank accounts. Output: our
monthly fee using the rules in pricing-rules.md. Open it in the in-app
browser and test three examples. Show me the results and the changes.
```

You should see a working page in the browser inside the app, plus a list of what changed.

A patio builder could ask for a calculator that turns square feet and paver type into a rough materials list.

## Step 4: Review what Codex did

Every job ends with changes you can inspect. Run four checks.

:::figure
id: review
kind: checklist
eyebrow: Reviewing what Codex did
title: Four checks before you keep a change
alt: After every Codex task, read the summary first and check it matches the brief and only the brief. Open the changes panel, green added and red removed, and ask about anything unexpected. Check visual work yourself in the in-app browser and comment on parts of the page. Then commit good work with a clear message or open a pull request.
items:
  - status: check
    title: Read the summary
    text: The brief, and only the brief
  - status: check
    title: Open the changes panel
    text: Ask about anything unexpected
  - status: check
    title: Check it yourself
    text: In-app browser, comment on the page
  - status: pass
    title: Commit or open a PR
    text: A clear message
source: Lesson 1, Reviewing what Codex did
:::

- **Read the summary first.** Does it match the brief, and only the brief?
- **Open the changes panel.** Added lines are green. Removed lines are red. Ask about anything you did not expect.
- **Check it yourself.** Use the in-app browser for anything visual. You can comment on a part of the page, such as "make this button larger".
- **Save good work.** If the folder is on GitHub, ask Codex to save the change with a clear message or to open a pull request.

## Local, worktree or cloud

Codex can work in three places. A worktree is a separate copy of your project.

| Where | What it means | Use it for |
|---|---|---|
| Local | Edits your project folder directly | Small, quick changes you are watching |
| Worktree | Works on a separate copy, so your main folder stays untouched | Trying something risky, or running two jobs at once |
| Cloud | Works on OpenAI's servers, linked to your project on GitHub | Longer jobs that keep going after you close the laptop (Lesson 2) |

Since November 2026 you can also branch a chat into a worktree part way through a job.

Codex's settings decide what it may do without asking. Keep the defaults. They make Codex ask before it runs commands outside its folder or uses the internet.

:::figure
id: where
kind: picker
eyebrow: Local, worktree or cloud
title: Where should Codex do this job?
alt: Local edits your project folder directly and suits small quick changes you are watching. Worktree uses a separate copy of a Git project so your main folder stays untouched, for risky tries or two tasks at once. Cloud is a workspace on OpenAI's servers connected to a GitHub repo, for longer jobs that keep going after you close the laptop. Keep the default approval prompts on.
question: Are you watching, experimenting, or walking away?
options:
  - name: Local
    tag: Watching
    when: A small, quick change
    text: Edits your folder directly
  - name: Worktree
    tag: Experimenting
    when: Something risky, or two tasks at once
    text: A separate copy. Main folder untouched.
  - name: Cloud
    tag: Walking away
    when: A longer job, laptop closed
    text: OpenAI's servers and a GitHub repo. Lesson 2.
source: Lesson 1, Local, worktree or cloud
:::

## If it goes wrong

- **You cannot find Codex.** Update the ChatGPT desktop app. Codex is a switch inside it, next to Work.
- **Codex changed files you did not ask about.** Say "undo that change". Then give a narrower brief that names the one file to touch.
- **Credits run out fast.** Open the Usage panel. Give smaller jobs and stay on the default AI.
- **Codex keeps asking for permission.** That is the safe default. Read each request. Say no to anything you do not understand.

:::warning
Point Codex at a folder that holds only what the job needs, not your whole Documents folder. Never paste passwords, API keys or client data into the chat or into `AGENTS.md`. Keep approval prompts on. Codex can be wrong with confidence. You are the reviewer.
:::

:::try-it
Open Codex, add any small folder of documents as a project and ask: "List what's in this folder and suggest one small tool that would save me time with these files. Don't change anything." Notice what it reads and what it asks before acting.
:::

:::checkpoint
Q: You want Codex to try a risky redesign of your site while keeping your current version safe. Which mode fits best?
- [ ] Local, so you can see the changes appear in your folder right away
- [x] Worktree, so it works on a separate copy and your main folder stays untouched
- [ ] Any mode, since you can always undo
Why: A worktree isolates the experiment. If it goes badly, you discard the copy and your main folder never changed.
:::

:::takeaways
- Codex lives in the ChatGPT desktop app, next to ChatGPT Work.
- A project is a folder Codex may work in. `AGENTS.md` is its standing brief.
- Review every job: summary, changes, a test in the in-app browser, then save.
- Usage is billed in credits shared with ChatGPT Work. Watch the Usage panel.
:::

## Go deeper

- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - the April 2026 update: computer use, browser, images, memory, plugins
- [OpenAI Debuts ChatGPT Work](https://www.macrumors.com/2026/07/09/openai-chatgpt-work/) - the July 2026 merger of Codex into the ChatGPT desktop app
- [OpenAI is folding Codex into the ChatGPT app](https://thenewstack.io/openai-codex-work-atlas/) - how the Work and Codex sides differ
- [Codex pricing and credits](https://help.openai.com/articles/20001106) - how credits work and the shared pool
- [ChatGPT and Codex changelog](https://learn.chatgpt.com/docs/changelog) - the latest Codex app changes
