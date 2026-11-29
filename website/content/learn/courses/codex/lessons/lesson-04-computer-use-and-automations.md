---
module: 1
lesson_number: 4
course: codex
template: v2
---

# Lesson 4: Computer Use and Automations

:::key-concept
Computer use lets Codex operate other apps on your computer by seeing the screen, clicking and typing with its own cursor. Automations let it come back on a schedule, do a task and leave the result for your review. Together they cover the repetitive admin around your business, as long as you decide which apps it may touch and what still needs your click.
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

- Turn on computer use and grant only the permissions it needs
- Write a computer use task scoped to one app and one flow
- Set up a recurring automation that produces something you review
- Apply an approval rule so nothing leaves the business, or touches money, without you

## Why this matters

A lot of small-business work happens in apps that have no connector: a desktop accounting app, a supplier portal, a spreadsheet you export every Monday. Computer use lets Codex work in those the way a temp would, by looking and clicking. Automations turn one good run into a weekly routine. The risk is the same as handing a temp your laptop: it can click anything you can. So the setup is all about limits.

## Computer use: where it works

- **macOS:** since the April 16, 2026 update.
- **Windows 11:** since late May 2026. You can point Codex at the whole computer or a specific app with an @-mention, for example `@Chrome`, and steer Windows tasks from the ChatGPT mobile app.
- **Linux:** native computer use wasn't available when the Linux preview launched in August 2026.
- **Regions:** at launch it wasn't available in the EEA, the UK or Switzerland. Check OpenAI's current docs for your country.

:::figure
id: where
kind: table
eyebrow: Where computer use works
title: Computer use by platform, October 2026
alt: Computer use works on macOS since the April 16, 2026 update, and on Windows 11 since late May 2026, where you can @-mention one app such as Chrome and steer from the ChatGPT mobile app. Native computer use was not available on Linux at the August preview. At launch it was not available in the EEA, the UK or Switzerland, so check OpenAI's docs for your country.
columns: Platform | Since | Note
rows:
  - macOS | April 16, 2026 | Screen Recording and Accessibility
  - "Windows 11 | Late May 2026 | @-mention one app, steer from your phone"
  - Linux | Not at launch | August preview had none
  - EEA, UK, Switzerland | Not at launch | Check OpenAI's docs
source: Lesson 4, Computer use, where it works
:::

## Turn it on safely (Mac)

Per OpenAI's setup steps as summarized in independent guides:

1. Update the app, open Codex settings and find **Computer Use**.
2. Click **Install** to add the Computer Use plugin.
3. Grant two macOS permissions when asked: **Screen Recording** (so it can see) and **Accessibility** (so it can click and type). You can review them later in System Settings, Privacy & Security.
4. During tasks, Codex asks before using each app. You can allow once or choose **Always allow**. Use Always allow only for low-risk apps you use the same way every time.

Built-in limits: computer use can't automate terminal apps or Codex itself, can't approve system security or privacy prompts, and can't authenticate as an administrator. Those are good boundaries. Don't try to work around them.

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

For web apps you're building yourself, use the in-app browser instead. It's more contained than driving your whole desktop.

## Write a scoped computer use task

One app, one flow, a clear stopping point:

```text
@Numbers Open "Client fees Oct.numbers" in my Rolling Ledger folder.
For each row where "Paid" is empty, copy client name and amount into a new
sheet called "Unpaid - review". Don't change any existing cells, don't email
anyone, and don't open any other app. Stop and show me the new sheet.
```

Before you start a computer use task:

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

- Close apps the task doesn't need, especially email, banking and messaging.
- Treat any signed-in browser as privileged: Codex's clicks count as yours.
- Stay present for anything involving accounts, payments, passwords or privacy settings, and cancel if it clicks into the wrong window.

## Automations: the weekly routine

Automations let Codex return at a scheduled time, do the work, and present the result for review. OpenAI's guidance is to first get a task working in a normal chat, then turn it into an automation. Some automations return to the same thread and continue with its context, which suits ongoing work like a weekly status note.

Good founder automations are specific, repeatable and easy to review:

```text
Every Monday at 8:00: read the newest CSV in /exports/bank, flag
transactions over $500 or with no description, and write a one-page
summary to /reports/weekly-<date>.md with a table of flagged items.
Don't change the CSV. Don't email anyone. End with "Ready for review."
```

Other good ones: a Friday summary of what changed in your site repository, a morning brief of new files in a shared folder, or a check that your pricing page still matches your price list.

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

Two practical notes. Local automations need your computer awake and the app running. And if you want scheduled work that runs in the cloud with the laptop closed, ChatGPT Work's Scheduled Tasks and OpenAI's always-on agents (dots) are built for that; the Always-On Agents course covers them.

## The approval rule

Write this into your `AGENTS.md` and repeat it in every automation prompt:

```text
Prepare, don't send. You may read files and draft documents, emails and
posts. You may not send emails, publish posts, submit forms to outside
services, change prices, or make or approve any payment. Put drafts in
/drafts and tell me they're ready.
```

Codex works under your login, so it should get its own limited accounts wherever possible: a read-only export instead of your bank login, a separate spreadsheet copy instead of the live file.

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

:::warning
Never let computer use or an automation move money, approve payments, send messages to clients or post publicly. Don't sign Codex into your bank, payment processor or main email. Never type passwords or one-time codes into the chat; if a task hits a login, take over and sign in yourself, or stop the task. Close sensitive apps before any computer use session.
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
- Computer use works on Mac and Windows 11; grant Screen Recording and Accessibility, and approve apps one at a time.
- Scope tasks to one app and one flow, close sensitive apps, and stay present for logins and payments.
- Automations run a proven task on a schedule and leave results for review.
- Prepare, don't send: no emails, posts or payments without your click.
:::

## Go deeper

- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - computer use, automations and plugins announcement
- [Codex automations](https://openai.com/academy/codex-automations) - OpenAI Academy guide with use cases and tips
- [Codex computer use setup](https://anotherwrapper.com/blog/codex-computer-use) - independent walkthrough of permissions, limits and safety tips
- [OpenAI's Codex can control Windows 11 PCs](https://www.pcworld.com/article/3154677/openai-codex-can-finally-control-windows-11-pcs-on-its-own.html) - Windows availability and @app mentions
