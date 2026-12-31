---
module: 1
lesson_number: 3
course: ai-marketing
template: v3
checked: 2026-12
needs: always-on-agents/4, ai-marketing/1
pairs: always-on-agents/0, get-found/8
---

# Lesson 3: A Marketing Bot That Posts and Reports

:::video
id: mkt-l3-overview
kind: overview
status: paused
src: /learn/video/ai-marketing/mkt-l3-overview.mp4
captions: /learn/video/ai-marketing/mkt-l3-overview.vtt
poster: /learn/video/ai-marketing/mkt-l3-overview.jpg
transcript: Writing posts is the easy part. The shuttling between tools is what eats a founder's week. Hand that to a bot. This is AI Marketing, lesson three: a Marketing Bot that posts and reports. In this lesson: its own logins, a written job, approval rules, a weekly brief, and supervision. A Grok Bot is a persistent agent with its own cloud computer. Give it smaller logins: a scheduler seat that can only queue drafts, one calendar sheet, and read-only analytics. Write its job: every weekday, queue approved rows as drafts. Every Monday, send a results brief. Then write what it may not do. Add Ask first rules for anything that leaves the business. And remember: all your Bots share one computer, so keep money tools off this account. The Bot prepares. You click publish. First, the logins.
:::

:::key-concept
A Grok Bot is an AI helper that keeps working when you are away. It has its own computer online. It can sign in to your tools, work on a timer and report back. Set one up as your Marketing Bot. It takes approved rows from your calendar, lines up posts for your click and sends you a weekly results brief. It never publishes by itself.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: AI Marketing · Lesson 3 of 6
title: From shuttling posts by hand to a bot that queues and reports
alt: You start doing the shuttling yourself, copying rows, resizing images and pasting into the scheduler. The lesson gives a Grok Bot its own small logins, a written job, Ask first rules and a weekly brief, then supervises it. You finish with posts queued for your click and a Monday report.
start:
  title: The shuttling eats your week
  text: Copy the row, resize the image, paste, check the link, repeat.
steps:
  - title: Small logins and a written job
    text: Scheduler drafts, one sheet, read-only analytics
  - title: Two locks on anything public
    text: The scheduler role, then Ask first rules
  - title: A weekly brief, then supervise
    text: Saved as a skill and a routine
end:
  big: Never publishes
  text: The bot queues, you click. Every Monday, a brief with linked numbers.
source: AI Marketing, Lesson 3
:::

## What you'll be able to do

- Make a Marketing Bot with a clear job and firm limits
- Give it small, separate logins to a scheduling tool and your calendar sheet
- Set rules so posting and sending always stop for your approval
- Save the weekly job, put it on a timer and test it safely

## Before you start

You need:

- Your approved content calendar from Lesson 1
- Grok Bot. It comes with The X Subscription on the Premium plan ($30 a month) and up. Check [grok.com/pricing](https://grok.com/pricing).
- A post scheduling tool, such as Buffer, with an approval step
- About an hour

Not sure you need this yet? The starter lesson in the Always-On Agents course has a five-question check.

## Why this matters

Writing posts is the easy part. What eats your week is the shuttling. Copy the approved row. Resize the picture. Paste into the scheduler. Check the link. Come back a week later to see what happened.

An always-on helper is good at just that. Your job is to give it a narrow job and firm limits.

## Grok Bot in plain terms

- **Bots** are named helpers, each with one job.
- **The online computer** is where Bots work. All Bots on your account share one computer and its logins.
- **Routines** run a job on a timer.
- **Approvals** stop an action until you say yes. You choose Allow once, Always allow or Deny.
- **Takeover** hands you the screen to type a password or a sign-in code. The Bot never sees it.

:::warning
Every Bot on your account shares one computer and its logins. Anything your Marketing Bot can open, your other Bots can open too. Keep money tools off this account: no bank, no payment service, no payroll. AI never moves money.
:::

## Step 1: Give it small logins of its own

Set these up before you make the Bot.

1. **In your scheduling tool,** add a team member seat for the Bot. Give it a role that can make drafts and cannot publish. Turn on the tool's approval step.
2. **Share your calendar sheet** with a separate marketing email address. Share that one file only.
3. **Give it view-only access** to the results pages of your social accounts.

You should have three logins. None of them can publish, and none is your own.

Do not give it your main email or admin rights on your social accounts. Type any password through Takeover, never in the chat.

:::figure
id: logins
kind: org
track: marketing
eyebrow: Step 1 · its own, smaller logins
title: Three small logins, and what it never gets
alt: The Marketing Bot gets three small logins. A scheduler seat that can only create drafts, edit access to one calendar sheet, and read-only analytics. It never gets your main email, your password manager, admin rights on your social accounts or any money tool.
top:
  title: Marketing Bot
  text: A Grok Bot with a narrow job and firm limits
  icon: megaphone
nodes:
  - role: Scheduler
    name: A team seat
    text: Buffer, Hootsuite or similar, approval workflow on
    gate: Drafts only
  - role: Calendar
    name: One sheet
    text: Shared with a separate marketing email
    gate: One file
  - role: Analytics
    name: Viewer role
    text: Social, Google Analytics or your site
    gate: Read only
  - role: Never
    name: Main email, passwords, social admin, bank
    text: All Bots share one computer, so keep money tools off the account
    gate: Never
    tone: muted
action: Enter any password through Takeover or the secure form, never in chat.
source: Lesson 3, Step 1
:::

## Step 2: Write the job description

1. In Grok Bot, make a new Bot. Name it `Marketing Bot`.
2. Paste this as its description. Fill in the brackets.

```text
Role: Marketing Bot for [business]. You report to me, the founder.

Your job:
1. Every weekday at 8:00 AM [time zone], read the Content Calendar sheet.
   Find rows dated in the next 3 days with Status = approved.
2. For each, prepare the post in [scheduler] as a draft for approval, using the
   exact approved copy. Fix only formatting for the channel. Add the link from the
   row. Set Status = queued in the sheet.
3. Every Monday at 9:00 AM, write a weekly results brief (format below) and post it
   in this conversation.

You may not:
- publish, send, reply to, or delete anything on any channel
- change approved copy beyond formatting
- create or change ads, budgets, billing or account settings
- open any tool not listed above

If a row is missing a link or image, leave it, set Status = needs info, and tell me.
```

You should see your new Bot in the list, with this description.

:::video
id: mkt-l3-job
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l3-job.mp4
captions: /learn/video/ai-marketing/mkt-l3-job.vtt
poster: /learn/video/ai-marketing/mkt-l3-job.jpg
transcript: A Bot's description is where its standing rules live. Write it like a job description, in three parts. First, the role: Marketing Bot for your business, reporting to you. Second, the job. Every weekday at eight, read the content calendar, and find rows dated in the next three days with status approved. Prepare each one in your scheduler as a draft for approval, using the exact approved copy, fixing only formatting. Then set the row to queued. Every Monday at nine, write the weekly brief. Third, the may-not list. No publishing, sending, replying or deleting on any channel. No changes to approved copy beyond formatting. No ads, budgets, billing or settings. And no tools beyond the ones listed. If a row is missing a link or an image, the Bot marks it needs info and tells you. If you can't write the may-not list in two minutes, the job is too broad. Next: approvals.
:::

## Step 3: Set the approval rules

Grok Bot has a feature called Auto-review. It checks each action before it runs.

Add an **Ask first** rule for anything that leaves the business: publishing, sending, replying, deleting, buying and changing account settings.

Treat this as your second lock. Your first lock is the scheduler role. If the Bot's seat cannot publish, the Bot cannot publish.

One detail matters. If the Bot asks for approval while you are away, the request runs out after about ten minutes and the action does not happen. That is fine here. The Bot does not ask to publish. It lines up drafts, and you approve them in the scheduler when you are ready.

:::figure
id: locks
kind: cards
track: marketing
eyebrow: Step 3 · Auto-review
title: Two locks, and the hard one comes first
alt: The first lock is the scheduler role. If the bot's seat can't publish, it can't publish. The second lock is Auto-review with Ask first rules for publishing, sending, replying, deleting, purchasing and settings. It is model-based, so it backs up the role rather than replacing it. Unattended approval requests expire after about ten minutes.
items:
  - title: "Lock 1: the scheduler role"
    text: A seat that can't publish can't publish. The hard lock
    icon: lock
    key: true
  - title: "Lock 2: Ask first rules"
    text: Publish, send, reply, delete, buy, change settings. Ask first wins when rules clash
    icon: shield-check
  - title: Approvals expire
    text: About ten minutes during unattended work, and the action doesn't run
    icon: timer
source: Lesson 3, Step 3
asof: Nov 2026
:::

:::video
id: mkt-l3-approvals
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l3-approvals.mp4
captions: /learn/video/ai-marketing/mkt-l3-approvals.vtt
poster: /learn/video/ai-marketing/mkt-l3-approvals.jpg
transcript: Auto-review decides which actions stop and wait for you. Add narrow Ask first rules for everything that leaves the business: publishing, sending messages, posting replies, deleting, purchasing, and changing account settings. When both kinds of rule match, Ask first wins. Now one detail that shapes the whole design. When a routine runs while you're asleep, its approval requests expire after about ten minutes, and the action doesn't run. So never design a job that needs your yes at eight in the morning. Design it so the Bot never asks to publish at all. It queues drafts in the scheduler, and you approve them there, whenever you're ready. Then the weekly brief: what was published, the best and worst post, calendar health, AI visibility, and three recommendations marked needs your decision. Every number links to its source. In the exercise, you'll hire your Bot.
:::

## Step 4: Teach it the weekly brief

1. In the Bot's chat, ask for a brief in this shape:

```text
Weekly marketing brief, week of [date]
1. Published last week: post, channel, reach, clicks, comments (table)
2. Best and worst performer, and one sentence on why
3. Calendar health: approved rows for the next 14 days, rows needing info
4. AI visibility: any change in this month's ask-the-assistants log (Get Found
   Lesson 8 adds a full SEO section to this brief)
5. Three recommendations for next week, each marked "needs your decision"
Sources: link every number to where you read it.
```

You should see a brief with five parts.

2. When it looks right, tell the Bot: "Save this as a routine on the schedule in your description."
3. Open **View conversation details**, then **Routines**. Click **Test run**.

You should see a draft waiting in your scheduler and the sheet row marked `queued`.

A test run does real work. That is why the scheduler role and the Ask first rules must be in place first.

:::figure
id: posted
kind: flow
track: marketing
eyebrow: Step 4 · the routine
title: From approved row to posted
alt: An approved row in the sheet becomes a draft the bot queues in the scheduler. Ask first rules stop anything public. The post goes out only after your click in the scheduler. Every Monday the bot sends a brief with a source link for each number.
steps:
  - title: Approved row
    text: The only status it reads
    icon: badge-check
  - title: Bot queues a draft
    text: In the scheduler, with the image and link
    icon: list-plus
  - title: Ask first stops anything public
    text: The second lock
    icon: shield-check
  - title: Your click
    text: In the scheduler
    who: you
  - title: Monday brief
    text: Each number links to its source
    icon: file-text
action: Run it once by hand, save it as a skill, then make a routine. Test runs do real work, so set the locks first.
source: Lesson 3, Step 4
:::

## Step 5: Watch it

For the first two weeks, read every draft before you approve it. Check the brief's numbers against the real results pages.

After that, look over its logins and routines once a month. When a project ends, pause the routines and remove its access.

:::figure
id: supervise
kind: timeline
track: marketing
eyebrow: Step 5 · supervise it
title: How much to watch, and when
alt: In the first two weeks, read every queued draft and compare the brief's numbers with the source dashboards. Each month, review connectors and routines. After a long quiet stretch, check routines Grok Bot may have paused. When a project ends, pause routines, sign out of sites and remove access.
items:
  - when: Weeks 1-2
    title: Read every draft
    text: And check the brief's numbers against the dashboards
    you: true
  - when: Monthly
    title: Review connectors and routines
    text: Remove anything it no longer needs
  - when: After a quiet stretch
    title: Check paused routines
    text: Grok Bot may ask whether to keep them running
  - when: Project ends
    title: Pause, sign out, remove access
    text: Nothing left logged in
takeaway: Using a Dot or Claude Duet instead? Same pattern. Scoped logins, a written job, approval on anything public, a fixed report.
source: Lesson 3, Step 5
:::

Do you use OpenAI Dots or Claude Duet instead? The pattern is the same: small logins, a written job, approval on anything public and a fixed report.

:::try-it
Write your Marketing Bot's "You may not" list now, before you have Grok Bot. If you cannot list it in two minutes, the job is too broad. Cut it down to one channel and one sheet.
:::

## If it goes wrong

- **The Bot cannot sign in to the scheduler.** Use Takeover and sign in yourself. Check the seat's email matches.
- **A draft changed your approved words.** Reject it. Add "Never change wording" to the job in capital letters.
- **Nothing was lined up this morning.** Check that rows for the next three days are marked `approved`, spelled just that way.
- **The Bot published something.** Pause every routine now. Lower its scheduler role so it cannot publish. Then find out what happened.
- **The routines stopped.** Grok Bot may pause them if you have been quiet for a long time. Turn them back on.

:::checkpoint
Q: Your Marketing Bot's weekly routine runs at 8:00 AM while you're asleep and asks to publish a post. You don't respond. What happens?
- [ ] It publishes after ten minutes because you didn't object
- [x] The request expires and the action doesn't run, which is why the Bot should queue drafts for you instead
- [ ] It asks another Bot to approve it
Why: Grok Bot approvals raised by unattended routines expire after about ten minutes without running. Design the job so publishing happens on your click in the scheduler.
:::

:::takeaways
- One Bot, one job, written limits. It drafts and lines up. It never publishes.
- Your strongest lock is the login: a scheduler seat that cannot publish.
- Ask first rules are the second lock.
- Save a working job as a routine and test it with safe inputs.
:::

## Go deeper

- [Grok Bot: Manage and protect](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - approvals, Auto-review, Takeover and the shared computer
- [Grok Bot: Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations) - saving jobs, timers and Test run
- [Grok Bot FAQ](https://docs.x.ai/grok-bot/faq) - current plans and limits
- [DataCamp: Grok Bot explained](https://www.datacamp.com/blog/grok-bot) - an outside look at what it can and cannot do
- [ContentStudio: We gave Grok Bot five social media jobs](https://contentstudio.io/blog/can-grok-run-social-media) - a real marketing test with approval before scheduling
