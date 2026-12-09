---
module: 1
lesson_number: 1
course: claude-code
template: v3
checked: 2026-12
needs: claude-code/0
pairs: github-for-founders/1
---

# Lesson 1: Install Claude Code and Run Your First Session

:::key-concept
Claude Code is a builder you talk to. You say what you want in plain English. It reads your files, writes the code, runs it and checks its own work. You do not need to know how to code. You need a paid plan, a folder and a clear request.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Lesson 1 of 5
title: From hiring a developer for every page to building it yourself
alt: Hiring a developer for every website, page or small tool is slow and expensive. The lesson picks the desktop app, terminal or web, installs and signs in, runs a first session that builds a one-page site in a folder and shows how to steer and stop Claude. You finish with a working web page and the habit of describing outcomes and checking results.
start:
  title: A developer for every page
  text: Slow, expensive, and you wait on someone else.
steps:
  - title: Pick a surface
    text: Desktop app, terminal or web
  - title: Install and sign in
    text: One command, or the Code tab
  - title: First session
    text: A one-page site, then iterate
end:
  big: 1 page
  text: Your site built in a folder on your computer. You decide and check, Claude types.
source: Claude Code, Lesson 1
:::

## What you'll be able to do

- Pick the way to run Claude Code that suits you
- Install it and sign in
- Run a first session that builds a real web page in a folder on your computer
- Approve, steer and stop Claude while it works

## Before you start

You need:

- **A paid Claude plan.** Claude Code comes with Pro ($20 a month), Max ($100), Ultra ($200), Team and Enterprise. The Free plan does not include it. See [current plans](https://claude.com/pricing).
- **A computer** with macOS 13 or later, Windows 10 or later, or a recent Ubuntu or Debian
- **An internet connection**
- About 20 minutes

New to all of this? Do the starter lesson first. It builds a page in the desktop app with nothing to install.

## Why this matters

Every business needs things built. A website. A pricing page. A small tool that cleans up a spreadsheet.

Hiring a developer for each one is slow and costs a lot. Claude Code is your builder. You stay the owner who decides what gets built and checks the result. It does the typing.

## Three ways to run it

| Way | Best for | What it needs |
| --- | --- | --- |
| Desktop app, Code tab | Owners who want buttons and no typed commands | The Claude desktop app for Mac or Windows |
| Terminal | Every feature, and jobs that run on their own later | One install command |
| Web, claude.ai/code | Starting a job from any browser or your phone | A GitHub account with your project in it |

A terminal is the window where you type commands to your computer instead of clicking.

All three run the same engine. What you learn in one carries over. **Start with the desktop app if a terminal makes you nervous.**

:::figure
id: surfaces
kind: picker
eyebrow: Three ways to run it
title: Which way should you start?
alt: The desktop app's Code tab suits non-developers who want buttons and visual diffs with no terminal. The terminal gives the full feature set, scripting and automation after a one-line install. The web at claude.ai/code runs tasks in the cloud from any browser or phone and needs your code on GitHub. All three run the same engine, so start with whichever feels easiest.
question: Does a terminal make you nervous, and is your code on GitHub yet?
options:
  - name: Desktop app, Code tab
    tag: No terminal
    when: You want buttons, visual diffs and no command line
    text: Included in the Claude desktop app
  - name: Terminal (CLI)
    tag: Full feature set
    when: You want scripting and automation
    text: A one-line install, then "claude" in your folder
  - name: Web, claude.ai/code
    tag: Lesson 5
    when: Your code is on GitHub and you want to work from anywhere
    text: Runs in the cloud, pushes a branch when done
takeaway: All three run the same engine. What you learn on one carries over.
source: Lesson 1, Three ways to run it
:::

## Option A: the desktop app

1. Download the Claude desktop app from the [desktop quickstart](https://code.claude.com/docs/en/desktop-quickstart). Install it.
2. Open it and sign in with your Claude account.
3. Click the **Code** tab at the top of the sidebar.
4. Under the typing box, open the environment selector. Choose the top entry under **Local**.
5. Use the folder control and choose **Open folder…**. Make a new empty folder called `rolling-ledger-site` and pick it.

You should see the folder name under the typing box. You are ready. Skip to "Your first session".

## Option B: the terminal

1. Open a terminal. On a Mac, press Cmd + Space, type Terminal and press Enter. On Windows, press Win + X and choose Terminal or Windows PowerShell.
2. Paste the install line for your computer and press Enter.

```text
# Mac or Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell (the line starts with PS)
irm https://claude.ai/install.ps1 | iex
```

3. Wait. Nothing moves on screen while it downloads. You should see "Claude Code successfully installed!"
4. Open a new terminal window. Type this and press Enter.

:::figure
id: install
kind: flow
eyebrow: Option B · the terminal
title: Install, check, start
alt: Open a terminal and paste the one-line install command for your system. Wait for Claude Code successfully installed, since it shows no progress. Open a new terminal and run claude --version to see a version number, or claude doctor for a health check. Then make a project folder, move into it and run claude. A browser opens the first time to sign in.
steps:
  - title: Paste the install line
    text: curl on Mac and Linux, irm on Windows
    icon: terminal
  - title: Wait for "successfully installed"
    text: No progress bar while it downloads
    icon: hourglass
  - title: claude --version
    text: In a new window. Not found? Fix PATH.
    icon: badge-check
  - title: mkdir, cd, claude
    text: One project folder
    icon: folder-plus
  - title: Sign in once
    text: A browser window opens
    icon: log-in
    who: you
source: Lesson 1, Option B. Claude Code terminal guide
:::

```text
claude --version
```

You should see a version number.

5. Make a project folder, move into it and start Claude.

```text
mkdir rolling-ledger-site
cd rolling-ledger-site
claude
```

The first time, a browser window opens so you can sign in. You should then see a welcome message and a place to type.

## Option C: the web

Go to [claude.ai/code](https://claude.ai/code) and connect your GitHub account. The work runs on Anthropic's computers, so it keeps going if you close your laptop.

You will use this in Lesson 5. For today, use Option A or B, so you can watch files appear on your own computer.

## Your first session

Use our sample business if you do not have one yet. Rolling Ledger does monthly bookkeeping for food trucks. A trade works just as well: swap in "patios and retaining walls for homeowners".

Type this request:

```text
I'm not a developer. Build a simple one-page website for my business in this
folder using plain HTML and CSS, no frameworks. Business: Rolling Ledger, monthly
bookkeeping for independent food trucks. Sections: headline, three
benefits, how it works in 3 steps, pricing "from $X per month" as a placeholder,
and a contact email link. Mobile friendly. When you're done, tell me exactly
how to open it in my browser.
```

:::figure
id: first
kind: loop
eyebrow: Your first session
title: Describe, check in the browser, say what to change
alt: Your first session is a loop. Describe the outcome in plain English, such as a one-page site with a headline, three benefits, three steps and pricing. Claude plans the files and writes index.html and a stylesheet. You open the page in your browser and check it. Then you say what to change, such as a shorter headline, a warm green and a booking button, and the loop repeats.
center: Until it's right
steps:
  - title: Describe the outcome
    text: Sections, style, "tell me how to open it"
    who: you
  - title: Claude plans and writes
    text: index.html and a stylesheet
  - title: Open it in your browser
    text: Double-click index.html
    who: you
  - title: Say what to change
    text: '"Shorter headline, warm green, a booking button"'
    who: you
source: Lesson 1, Your first session
:::

Here is what happens:

1. Claude looks at the folder, which is empty, and plans the files.
2. It may ask before it makes files. Say yes.
3. It writes a file called `index.html` and a style file. Then it tells you how to open the page.

Open the folder and double-click `index.html`. You should see your page in your browser.

Now ask for changes in plain English:

```text
Make the headline shorter and punchier. Use a warm green as the main color.
Add a "Book a free 15-minute books check" button that opens an email to me.
```

Refresh the browser. You should see the new headline, the green and the button.

## Steering and stopping

- **Stop.** In the terminal, press **Esc**. In the desktop app, click the stop button. Claude keeps what it has done so far, so you can give a new direction.
- **Decide how much it asks.** Claude Code has modes. **Auto** lets it work while a safety check blocks risky actions. **Manual** asks you before each edit and each command. In the terminal, press **Shift+Tab** to switch. In the desktop app, use the mode selector under the typing box.
- **Get help.** Type **/help** to list the commands. Type **exit** to leave the terminal session.

:::figure
id: steer
kind: table
eyebrow: Steering and stopping
title: Stay in charge while Claude works
alt: Press Esc in the terminal, or the stop button in the desktop app, to stop Claude mid-action while keeping context. Shift+Tab in the terminal, or the mode selector in the app, cycles permission modes. Auto lets a safety classifier block risky actions. Manual asks before edits and commands. Plan mode comes in Lesson 2. Type /help for commands and exit to leave.
columns: You want to | Terminal | Desktop app
rows:
  - Stop mid-action, keep context | Esc | Stop button, or type a correction
  - Change permission mode | Shift+Tab | Mode selector under the prompt
  - See commands | /help | /help
takeaway: "Modes: Auto (a classifier blocks risky actions), Manual (asks first), Plan (Lesson 2)."
source: Lesson 1, Steering and stopping
:::

:::warning
Run Claude Code inside one project folder. Do not run it in your whole home folder or on your Desktop. Never paste passwords, secret keys or bank details into the typing box. If Claude wants to run a command you do not understand, ask "What will this command do and why do you need it?" before you say yes.
:::

:::try-it
In your session, ask: "Explain what each file in this folder does, in two sentences each, for a non-developer." Reading the answer is the fastest way to learn your own project.
:::

## If it goes wrong

- **The Code tab asks you to upgrade.** Your plan does not include Claude Code. You need Pro or higher.
- **"command not found" or "not recognized".** Close the terminal and open a new one. If it still fails, the installer printed a fix under "Setup notes". The [terminal guide](https://code.claude.com/docs/en/terminal-guide) walks you through it.
- **The install seems stuck.** It shows no progress while it downloads. Give it two minutes.
- **The page looks plain or broken.** Tell Claude what you see: "The page has no colors. Find out why and fix it."
- **Claude is doing the wrong thing.** Stop it. Say what you wanted instead.

:::checkpoint
Q: You're on the Free Claude plan and the Code tab asks you to upgrade. What's going on?
- [ ] The desktop app is broken and needs reinstalling
- [x] Claude Code needs a paid plan such as Pro or Max
- [ ] You need to install the terminal version first
Why: Claude Code comes with Pro, Max, Ultra, Team and Enterprise plans. The Free plan does not include it, whichever way you run it.
:::

:::takeaways
- Claude Code is your builder. You describe the result and check the work.
- The desktop app, the terminal and the web all run the same engine. Start with the one that feels easiest.
- Work inside one project folder.
- Stop Claude any time, and ask before you approve a command you do not understand.
:::

## Go deeper

- [Claude Code overview](https://code.claude.com/docs/en/overview) - every way to run it and what it can do
- [Terminal guide for new users](https://code.claude.com/docs/en/terminal-guide) - opening a terminal, installing and fixing errors
- [Get started with the desktop app](https://code.claude.com/docs/en/desktop-quickstart) - the Code tab step by step
- [Advanced setup](https://code.claude.com/docs/en/setup) - system needs, updates and uninstall
