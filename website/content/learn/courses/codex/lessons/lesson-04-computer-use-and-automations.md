---
module: 1
lesson_number: 4
course: codex
template: v3
checked: 2026-12
needs: codex/1
pairs: always-on-agents/1, claude-for-founders/5
---

# Lesson 4: Computer Use and Automations

:::key-concept
Computer use lets Codex work in other apps on your computer. It sees the screen, clicks and types. Automations let it come back on a schedule, do a job and leave the result for you. Together they cover the repeat admin around your business. You decide which apps it may touch and what still needs your click.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Codex · Lesson 4 of 4
title: From admin in apps with no connector to a temp with limits
alt: Much small-business admin happens in apps with no connector, like a desktop accounting app or a weekly spreadsheet export. The lesson turns on computer use with only the permissions it needs, scopes each task to one app and one flow, turns a working task into a weekly automation you review, and writes a prepare, don't send approval rule.
start:
  title: Admin in apps with no connector
  text: Exports, portals, spreadsheets, every week.
steps:
  - title: Computer use, safely
    text: Two permissions, ask per app
  - title: One app, one flow
    text: A clear stopping point
  - title: Weekly automation
    text: Something you review
end:
  big: Prepare, don't send
  text: Codex drafts. Money and messages wait for you.
source: Codex, Lesson 4
:::

## What you'll be able to do

- Turn on computer use and grant only what it needs
- Write a computer use job for one app and one flow
- Set up a repeating automation that makes something you review
- Use an approval rule so nothing leaves the business, or touches money, without you

## Before you start

You need:

- Codex set up with a project folder and an `AGENTS.md` file (Lesson 1)
- A Mac or a Windows 11 computer
- One repeat chore in mind, such as a weekly export you tidy by hand

## Why this matters

A lot of small-business work happens in apps that no AI plugs into. Think of a desktop accounting app, a supplier website or a spreadsheet you export every Monday.

Computer use lets Codex work in those the way a temp would, by looking and clicking. Automations turn one good run into a weekly routine.

The risk is the same as handing a temp your laptop. It can click anything you can. So the setup is all about limits.

## Where computer use works

- **macOS.** Since the April 16, 2026 update.
- **Windows 11.** Since late May 2026. You can point Codex at the whole computer or at one app with an @-mention, such as `@Chrome`. You can steer Windows jobs from the ChatGPT phone app.
- **Linux.** It was not included when the Linux preview launched in August 2026. Check OpenAI's help pages for the current state.
- **Europe.** It was missing at launch. OpenAI opened it to the EEA, the UK and Switzerland in June 2026.

:::figure
id: where
kind: table
eyebrow: Where computer use works
title: Computer use by platform, December 2026
alt: Computer use works on macOS since the April 16, 2026 update, and on Windows 11 since late May 2026, where you can @-mention one app such as Chrome and steer from the ChatGPT mobile app. Native computer use was not available on Linux at the August preview. It reached the EEA, the UK and Switzerland in June 2026.
columns: Platform | Since | Note
rows:
  - macOS | April 16, 2026 | Screen Recording and Accessibility
  - "Windows 11 | Late May 2026 | @-mention one app, steer from your phone"
  - Linux | Not at launch | August preview had none
  - EEA, UK, Switzerland | June 2026 | Missing at launch, added later
source: Lesson 4, Where computer use works
:::

## Step 1: Turn it on safely (Mac)

1. Update the app. Open Codex settings and find **Computer Use**.
2. Click **Install** to add the Computer Use plugin.
3. Grant two macOS permissions when asked. **Screen Recording** lets it see. **Accessibility** lets it click and type.
4. During a job, Codex asks before it uses each app. Choose allow once, or **Always allow**.

You should see Computer Use listed as installed in settings.

Use Always allow only for low-risk apps you use the same way every time. You can review both permissions later in System Settings, under Privacy & Security.

Codex has built-in limits. It cannot drive command-line apps or itself. It cannot approve system security prompts. It cannot sign in as an administrator. Those are good limits. Do not try to work around them.

:::figure
id: setup
kind: flow
eyebrow: Turn it on safely, Mac
title: Two permissions, then a yes for each app
alt: Update the app, open Codex settings and find Computer Use. Click Install to add the plugin. Grant Screen Recording so it can see and Accessibility so it can click and type. During tasks Codex asks before each app, and you allow once or choose Always allow only for low-risk apps. It can't automate terminals, approve security prompts or act as an administrator.
steps:
  - title: Settings, Computer Use
    icon: settings
    who: you
  - title: Install the plugin
    icon: download
    who: you
  - title: Screen Recording
    text: So it can see
    icon: monitor
    who: you
  - title: Accessibility
    text: So it can click and type
    icon: mouse-pointer-click
    who: you
  - title: Allow per app
    text: Always allow only for low-risk apps
    icon: shield-check
    who: you
source: Lesson 4, Turn it on safely
:::

For web pages you are building yourself, use the in-app browser. It is more contained than your whole desktop.

## Step 2: Write a narrow computer use job

One app, one flow and a clear stopping point:

```text
@Numbers Open "Client fees Oct.numbers" in my Rolling Ledger folder.
For each row where "Paid" is empty, copy client name and amount into a new
sheet called "Unpaid - review". Don't change any existing cells, don't email
anyone, and don't open any other app. Stop and show me the new sheet.
```

You should see a new sheet with the unpaid rows, and nothing else changed.

A patio builder could do the same with a jobs spreadsheet: list every job with no deposit recorded.

Before you start a computer use job:

:::figure
id: scoped
kind: annotated
eyebrow: A scoped computer use task
title: One app, one flow, a clear stopping point
alt: The Rolling Ledger task names one app with @Numbers and one file, Client fees Oct. It describes one flow, copying unpaid rows into a new Unpaid review sheet. It lists what not to do, change existing cells, email anyone or open another app. And it ends with a stopping point, show me the new sheet. Close email, banking and messaging apps first.
lang: text
code: |
  @Numbers Open "Client fees Oct.numbers" [1]
  Copy unpaid rows into a new sheet "Unpaid - review". [2]
  Don't change cells, don't email anyone, don't open another app. [3]
  Stop and show me the new sheet. [4]
notes:
  - title: One app, one file
    text: The @-mention keeps it in Numbers.
  - title: One flow
    text: A job you could check in a minute.
  - title: The fences
    text: What it must not touch.
  - title: A stopping point
    text: It waits for you.
takeaway: Close email, banking and messaging first. Its clicks count as yours.
source: Lesson 4, Write a scoped computer use task
:::

- Close apps the job does not need, above all email, banking and messaging.
- Treat any signed-in browser with care. Codex's clicks count as yours.
- Stay present for anything with accounts, payments, passwords or privacy settings. Cancel if it clicks into the wrong window.

## Step 3: Set up a weekly automation

An automation makes Codex return at a set time, do the work and show you the result. First get the job working in a normal chat. Then turn it into an automation.

Some automations return to the same chat and carry on from there. That suits ongoing work, like a weekly status note.

Good automations are exact, repeatable and easy to review:

```text
Every Monday at 8:00: read the newest CSV in /exports/bank, flag
transactions over $500 or with no description, and write a one-page
summary to /reports/weekly-<date>.md with a table of flagged items.
Don't change the CSV. Don't email anyone. End with "Ready for review."
```

You should see a new report in the `reports` folder after each run.

Other good ones: a Friday summary of what changed on your site, a morning brief of new files in a shared folder, or a check that your pricing page still matches your price list.

:::figure
id: auto
kind: timeline
eyebrow: Automations
title: Rolling Ledger's Monday routine
alt: First get the task working in a normal chat, then turn it into an automation. Every Monday at 8:00 Codex reads the newest bank CSV in /exports/bank, flags transactions over 500 dollars or with no description, writes a one-page summary with a table to /reports, and ends with Ready for review. It never changes the CSV or emails anyone. Local automations need the computer awake.
items:
  - when: Once
    title: Get it working in a normal chat
  - when: Mon 8:00
    title: Read the newest bank CSV
    text: /exports/bank, unchanged
  - when: Mon 8:05
    title: Flag over $500 or no description
  - when: Mon 8:10
    title: Write /reports/weekly-<date>.md
    text: Ends "Ready for review."
  - when: Mon, later
    title: You review the flagged table
    tone: ok
takeaway: Local automations need the computer awake and the app running.
source: Lesson 4, Automations
:::

Two practical notes. Automations on your computer need it awake with the app running. For scheduled work that runs with the laptop closed, see the Always-On Agents course.

## Step 4: Add the approval rule

Write this into your `AGENTS.md`. Repeat it in every automation:

```text
Prepare, don't send. You may read files and draft documents, emails and
posts. You may not send emails, publish posts, submit forms to outside
services, change prices, or make or approve any payment. Put drafts in
/drafts and tell me they're ready.
```

Codex works under your login. Where you can, give it less. Use a read-only export, not your bank login. Use a copy of the spreadsheet, not the live file.

:::figure
id: rule
kind: compare
eyebrow: The approval rule
title: Prepare, don't send
alt: Under the approval rule, Codex may read files and draft documents, emails and posts into a drafts folder and tell you they are ready. It may not send emails, publish posts, submit forms to outside services, change prices, or make or approve any payment. Give it limited accounts where possible, like a read-only export instead of your bank login.
before:
  label: Never
  title: Anything that leaves the business
  items:
    - Send emails or publish posts
    - Submit forms to outside services
    - Change prices
    - Make or approve payments
after:
  label: Allowed
  title: Prepare it, then tell you
  items:
    - Read files
    - Draft documents, emails, posts
    - Save to /drafts
takeaway: A read-only export instead of your bank login. A copy instead of the live file.
source: Lesson 4, The approval rule
:::

## If it goes wrong

- **Codex clicks into the wrong window.** Cancel the job. Close the other apps and start again with one app named.
- **It cannot see the screen.** Check that Screen Recording and Accessibility are both on in System Settings.
- **The automation did not run.** Your computer was asleep or the app was closed. Run it by hand, then keep the app open at that time.
- **A job hits a login.** Take over and sign in yourself, or stop the job. Never type a password into the chat.

:::warning
Never let computer use or an automation move money, approve payments, send messages to clients or post publicly. Don't sign Codex into your bank, payment processor or main email. Never type passwords or one-time codes into the chat. Close sensitive apps before any computer use session.
:::

:::try-it
Open Codex settings and find the Computer Use section. Don't install anything yet. Read what it asks for, then open System Settings, Privacy & Security (or Windows privacy settings) and see which apps already have screen recording or accessibility access. Remove any you don't recognize.
:::

:::checkpoint
Q: Your Monday automation finds three unpaid invoices. What should it do next?
- [ ] Email the three clients a payment reminder automatically
- [ ] Charge the cards on file through your payment app
- [x] Draft the three reminder emails into /drafts and tell you they're ready
Why: Anything that leaves the business or touches money needs a human click. The automation prepares; you review and send.
:::

:::takeaways
- Computer use works on Mac and Windows 11. Grant Screen Recording and Accessibility, and approve apps one at a time.
- Keep each job to one app and one flow. Close sensitive apps. Stay present for logins and payments.
- Automations run a proven job on a schedule and leave results for review.
- Prepare, don't send: no emails, posts or payments without your click.
:::

## Go deeper

- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - computer use, automations and plugins announcement
- [Codex automations](https://openai.com/academy/codex-automations) - OpenAI Academy guide with use cases and tips
- [Codex computer use setup](https://anotherwrapper.com/blog/codex-computer-use) - independent walkthrough of permissions, limits and safety tips
- [OpenAI's Codex can control Windows 11 PCs](https://www.pcworld.com/article/3154677/openai-codex-can-finally-control-windows-11-pcs-on-its-own.html) - Windows availability and @app mentions
- [Codex features come to Europe](https://community.openai.com/t/now-in-europe-computer-use-the-codex-chrome-extension-personalized-memory-and-chronicle/1383925) - computer use in the EEA, the UK and Switzerland
