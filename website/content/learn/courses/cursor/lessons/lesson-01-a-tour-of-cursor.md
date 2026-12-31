---
module: 1
lesson_number: 1
course: cursor
template: v3
checked: 2026-12
needs: cursor/0, claude-code/2
pairs: cursor/2, t3-code/1
---

# Lesson 1: A Tour of Grok Build

:::key-concept
Grok Build is a code editor built around AI agents. It was called Cursor until November 30, 2026. You describe the work. An agent reads your project, makes changes and shows you what it changed. The main screen is the Agents Window, where you supervise several agents at once. Your job is to brief, review and approve. You do not type code.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Grok Build · Lesson 1 of 4
title: From hiring a developer for each small tool to managing agents
alt: A solo founder needs small pieces of software, and hiring a developer for each is slow and expensive. The lesson covers what changed at Grok Build in 2026, installing it and opening a project folder, the Agents Window and Editor, starting an agent in Plan Mode and reviewing its diff, and picking a safe run mode. You finish as the manager who briefs, reviews and approves.
start:
  title: A developer for every small tool
  text: Slow, expensive, and you wait.
steps:
  - title: Install and open a folder
    text: A folder is a project
  - title: Learn the two views
    text: Agents Window and Editor
  - title: Plan, then build
    text: Shift+Tab, read the diff
end:
  big: Manager
  text: You brief, review and approve. Agents type the code.
source: Grok Build, Lesson 1
:::

## What you'll be able to do

- Install Grok Build, sign in and open a project folder
- Find your way around the Agents Window and the Editor
- Start an agent, use Plan Mode and review what it changed
- Pick a safe run mode, so agents do not run commands without your say

## Before you start

This is an advanced, optional course. Lesson 0 helps you decide if you need it.

You need:

- A computer running macOS, Windows or Linux
- A Grok account. The Free plan is enough for this lesson.
- About 40 minutes

## Why this matters

You will need small pieces of software: a landing page, a booking form, a script that tidies a spreadsheet. Hiring a developer for each is slow and costly.

Grok Build lets you hand that work to AI agents while you stay the manager.

## What changed in 2026

A few facts shape how you use it today.

- **New owner and new name.** SpaceX bought the company behind Cursor in August 2026. On November 30, 2026, it renamed the app Grok Build. The app works the way it did. Older guides and videos still say Cursor.
- **One subscription.** Grok Build now comes with the same subscription as Grok. The tiers are Free, Plus at $8, Premium at $30, Super at $100 and Ultra at $200 a month. Cloud agents start at Premium. Check [grok.com/pricing](https://grok.com/pricing) before you pick.
- **Other companies' AI costs extra.** Claude and other outside models are billed at their makers' list prices, from credit you buy in advance.
- **OpenAI is staying.** OpenAI planned to stop supplying its models. On December 2, 2026, it [signed a new agreement](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/) to keep them in Grok Build. They are not on the Free or Plus plans. From Premium up, you pay list price from prepaid credit. If you already pay for ChatGPT, OpenAI's own Codex may cost you less.
- **Keep it updated.** Desktop versions older than 3.18 stopped working on December 14, 2026.

None of this changes the core skill. You brief an agent, it works and you review.

:::figure
id: year
kind: timeline
eyebrow: Grok Build in 2026
title: The changes that shape how you use Grok Build today
alt: In April 2026 Cursor 3 rebuilt the app around parallel agents. In August SpaceX finished buying the maker of Cursor. On October 12 the app joined one subscription with Grok, with Free, Plus, Premium, Super and Ultra tiers. On November 12 OpenAI's planned cutoff was put off. On November 30 the app was renamed Grok Build. On December 2 OpenAI agreed to stay.
items:
  - when: Apr 2
    title: Cursor 3
    text: Rebuilt around agents in parallel, local and cloud
  - when: Aug
    title: SpaceX completes the purchase
    text: Announced June 16 at $60 billion
  - when: Oct 12
    title: One subscription
    text: Free, Plus, Premium, Super, Ultra. Plus is Grok only.
  - when: Nov 12
    title: OpenAI cutoff delayed
    text: Talks went on past the date
  - when: Nov 30
    title: Renamed Grok Build
    text: Same app, new name. Old guides still say Cursor.
  - when: Dec 2
    title: OpenAI models stay
    text: New agreement. Billed on top of your plan.
takeaway: Plan names change. Brief, work, review does not.
source: Lesson 1, Grok Build in December 2026. grok.com/pricing
:::

## Step 1: Install it and open a project

1. Download Grok Build from [grok.com/product/download](https://grok.com/product/download#build).
2. Open the file and install it. On a Mac, drag Grok Build into Applications. On Windows, run the installer.
3. Open Grok Build and sign in.
4. On your computer, make an empty folder called `rolling-ledger-site`, or use your business name.
5. In Grok Build, choose **File** > **Open Folder** and pick that folder.

You should see your folder's name in the app.

A folder is a project. Everything the agent does happens inside it.

If you did the GitHub course, open your site's folder from there. Then every change can go through a pull request.

## Step 2: Learn the two main views

**The Agents Window** is the home screen for managing agents.

1. Open the Command Palette. Press Cmd+Shift+P on a Mac or Ctrl+Shift+P on Windows.
2. Choose "Agents Window".

You should see:

- A sidebar that lists your agents across projects
- Your chat with the selected agent, with its plan and progress
- A view of what it changed
- A built-in browser where the agent can open your site and click around

**The Editor** is the classic layout. Files are on the left, open files are in the middle and the agent panel is at the side.

3. Press Cmd+I, or Ctrl+I on Windows, to open the agent panel there.

You can switch between the two views at any time. You will spend most of your time in the Agents Window. Use the Editor when you want to look at one file.

:::figure
id: views
kind: compare
eyebrow: The two main views
title: Agents Window for managing, Editor for looking closely
alt: The Agents Window, opened from the Command Palette, is where a founder spends most time. It has a sidebar of local and cloud agents, the conversation with plan and progress, a diff view with commit and pull request controls, and a built-in browser with Design Mode. The Editor is the classic file tree and open files with an agent panel opened by Cmd+I, useful for looking at one file.
before:
  label: The Editor, Cmd+I
  title: Look at one file
  items:
    - File tree, open files
    - Agent panel on the side
after:
  label: The Agents Window
  title: Where you'll spend most time
  items:
    - Every agent, local and cloud, in a sidebar
    - Plan, progress and the diff
    - Commit and pull request controls
    - A browser with Design Mode
source: Lesson 1, The two main views
:::

## Step 3: Set your safety rails

Agents in Grok Build can run commands on your computer. Choose how much freedom they get before you start.

1. Open **Settings > Agents > Approvals & Execution**.
2. Pick a run mode.

:::figure
id: modes
kind: picker
eyebrow: Your safety rails
title: Which run mode should agents use?
alt: Under Settings, Agents, Approvals and Execution. Auto-review is the default, where allowlisted commands run, others run in a sandbox, and the rest go to a classifier, which Grok Build says is not a security boundary. Allowlist runs only listed commands without approval, and an empty list means you approve every command. Run Everything runs every tool call with no checks, so avoid it.
question: How closely do you want to approve commands?
options:
  - name: Auto-review
    tag: Default
    when: Most everyday work
    text: Allowlist, sandbox, then a classifier. "Not a security boundary."
  - name: Allowlist, empty
    tag: Approve all
    when: A computer with client files or banking logins
    text: Every command waits for your OK
  - name: Run Everything
    tag: Avoid
    when: Never, for a founder
    text: No checks. You accept all the risk.
source: Lesson 1, Settings, Agents, Approvals and Execution
:::

| Run mode | What it does | Founder advice |
|---|---|---|
| Auto-review (default) | Allowlisted commands run; others run in a sandbox when possible; the rest go to a classifier | Fine for most work. Grok Build's docs say it is "not a security boundary" |
| Allowlist | Only commands on your list run without approval | Use an empty list if you want to approve every command |
| Run Everything | Every tool call runs with no checks | Avoid. You accept all the risk |

You should see Auto-review or Allowlist selected.

:::warning
Never paste passwords, secret keys or customer data into an agent chat. Do not keep them in plain files in your project. Do not use Run Everything on a computer that holds client files or your banking logins. When Grok Build asks to connect GitHub, choose only the projects it needs.
:::

## Step 4: Start an agent the right way

Start small. A good first request asks the agent to explain before it builds.

1. In the agent's typing box, press Shift+Tab until you reach **Plan**. This is Plan Mode.
2. Paste this:

```text
This folder will hold the website for Rolling Ledger, a monthly bookkeeping
service for independent food truck owners. It's empty right now.
Don't write any code yet. Propose a simple plan for a one-page site in plain
HTML and CSS: sections, files, and what you'll need from me (copy, images,
contact email). Ask me any questions first.
```

You should see questions, then a written plan. Nothing has been built.

3. Read the plan. Change anything you do not like.
4. Click **Build**.

In Plan Mode the agent looks around, asks questions, drafts a plan and waits for your approval. That is the habit you want: plan, approve, then build.

## Step 5: Review what it changed

1. Read the changes. Green lines were added. Red lines were removed.
2. Ask "why did you change this file?" about anything you did not expect.
3. Ask it to check its work. Paste: "Open the page in the browser at phone width and take a screenshot."

You should see a screenshot of your page.

If a change went badly, use **Revert** at the bottom right of an earlier chat message. It rolls the files back to that point.

You can keep typing while the agent works. Pressing Enter queues your message for after the current job.

:::figure
id: loop
kind: loop
eyebrow: Start an agent the right way
title: Plan, approve, build, check
alt: For anything bigger than a small edit, press Shift+Tab for Plan Mode. The agent researches and asks clarifying questions, drafts a plan and waits for your approval. Then it builds. You read the diff, green added and red removed, restore a checkpoint if needed, and ask it to open the page at phone width and screenshot it. Commit what you want to keep, because checkpoints are local.
center: Commit what you keep
steps:
  - title: Plan Mode
    text: Shift+Tab. It researches and asks.
  - title: You approve the plan
    who: you
  - title: Agent builds
    text: Checkpoints before big changes
  - title: Read the diff, check it
    text: '"Screenshot it at phone width"'
    who: you
source: Lesson 1, Start an agent the right way
:::

:::try-it
Open Grok Build and open any folder with a few documents in it. Press Cmd+I or Ctrl+I, and ask: "List the files in this folder and describe what each one is in one line. Don't change anything." Watch how the agent searches and reads before it answers.
:::

## If it goes wrong

- **The app says it is out of date.** Update it. Versions older than 3.18 stopped working on December 14, 2026.
- **You cannot find Plan Mode.** Click in the agent's typing box first. Then press Shift+Tab until it says Plan.
- **The agent started building before you approved.** You were not in Plan Mode. Use Revert and start again.
- **A guide tells you to open Cursor.** It is the same app under its old name.

:::checkpoint
Q: You want Grok Build to add a booking section that touches three files. What's the best first move?
- [ ] Switch to Run Everything so it finishes faster
- [x] Turn on Plan Mode, review the plan, then let it build
- [ ] Ask it to build immediately and fix problems later
Why: Plan Mode makes the agent research and propose before writing code, so you approve the approach while changes are still free.
:::

:::takeaways
- Grok Build is the new name for Cursor. The Agents Window manages many agents. The Editor is one click away.
- It comes with the Grok subscription. Outside models, including OpenAI's, cost extra.
- Plan first with Shift+Tab. Then build, read the changes and use Revert when needed.
- Keep Auto-review or a strict Allowlist. Never use Run Everything near private data.
:::

## Go deeper

- [Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build) - the November 30, 2026 announcement
- [Install Grok Build](https://docs.grok.com/build/agents-window/help/getting-started/install) - install steps for each system
- [Plan Mode](https://docs.grok.com/build/agents-window/help/ai-features/plan-mode) - plan, review, then Build
- [Run modes](https://docs.grok.com/build/agents-window/agent/security/run-modes) - Auto-review, Allowlist and Run Everything
- [Grok pricing](https://grok.com/pricing) - current tiers and what each includes
