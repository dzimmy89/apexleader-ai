---
module: 1
lesson_number: 5
course: ai-marketing
template: v3
checked: 2026-12
needs: ai-marketing/1
pairs: ai-sales/7
---

# Lesson 5: Email Newsletter on Autopilot

:::video
id: mkt-l5-overview
kind: overview
status: paused
src: /learn/video/ai-marketing/mkt-l5-overview.mp4
captions: /learn/video/ai-marketing/mkt-l5-overview.vtt
poster: /learn/video/ai-marketing/mkt-l5-overview.jpg
transcript: Your email list is the one audience no platform can take away. This is AI Marketing, lesson five: an email newsletter on autopilot. Autopilot here means the gathering, drafting and formatting run themselves. The send stays yours. In this lesson: the tool and the legal basics, an issue template, a weekly draft routine, what can run on its own, and the numbers. Pick a tool where your agent can create drafts but can't send. Set the basics: an honest sender, a postal address, and a working unsubscribe link. Fix one issue shape your agent can fill from the week's content. Every Thursday, the agent drafts the issue and sends a test to you only. Every Friday, you spend ten minutes reviewing it, then schedule it yourself. New words never reach a subscriber without your click. First, the tool.
:::

:::figure
id: friday
kind: flow
track: marketing
eyebrow: Step 3 · your Friday routine
title: Ten minutes, then one click
alt: The agent drafts the issue in a writer seat that can't send. On Friday you open the test email on your phone, click every link, read it once out loud, fix what's off, and schedule it yourself.
steps:
  - title: Agent drafts
    text: A writer seat that can't send, plus an approval rule
    icon: file-pen-line
  - title: Test email on your phone
    text: Where most readers open it
    time: 2 min
  - title: Click every link
    time: 2 min
  - title: Read it out loud, fix it
    time: 5 min
    who: you
  - title: Schedule it yourself
    text: The send stays yours
    time: 1 min
    who: you
source: Lesson 5, Step 3
:::

:::key-concept
Your email list is the one audience no platform can take away. "Autopilot" here means the gathering, drafting and layout run by themselves each week. You spend ten minutes reviewing and one click scheduling. The send stays yours.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: AI Marketing · Lesson 5 of 6
title: From a newsletter that dies in week three to ten minutes on Fridays
alt: You start with a newsletter habit likely to die in week three. The lesson picks a tool where agents can draft but not send, fixes the shape of an issue, sets up a weekly draft routine, and decides which automations may send alone. You finish reviewing for ten minutes and scheduling with one click.
start:
  title: Dead by week three
  text: The habit most likely to die, on the channel no platform can take away.
steps:
  - title: A tool and the legal basics
    text: Draft-only roles, automations, an exportable list
  - title: An issue shape your agent can fill
    text: Five sections, fixed word counts
  - title: A weekly draft routine
    text: The agent assembles, you click send
end:
  big: 10 minutes
  text: Of review each Friday, then one click to schedule.
source: AI Marketing, Lesson 5
:::

## What you'll be able to do

- Choose a newsletter tool and set it up with the legal basics in place
- Build a fixed issue layout that AI fills from the week's posts
- Set up a weekly draft that ends in a test email to you, not a send to your list
- Decide which automatic emails are safe to run without a weekly click

## Before you start

You need:

- Your content calendar from Lesson 1, with a week or two of posts published
- Claude, with your marketing Project
- A postal address you are happy to show in emails. A P.O. box works.
- About 45 minutes

## Why this matters

Reach on social media rises and falls with each platform's mood. Email reaches the people who asked to hear from you.

A short weekly newsletter is often the best marketing habit a one-person business can keep. It is also the habit most likely to die in week three. Automating the assembly keeps it alive. Keeping the send click stops one bad draft from landing in a thousand inboxes.

## Step 1: Pick a tool and set the basics

Any mainstream newsletter tool works: beehiiv, Kit, Mailchimp, Buttondown and others. Free plans usually cover a new list. Ask three questions.

1. **Can a helper make drafts without being able to send?** Look for a writer or contributor role.
2. **Can it send a welcome email by itself** when someone signs up?
3. **Can I export my list** at any time? You should always own it.

Then set the legal basics. In the US, a law called CAN-SPAM covers business email. The FTC's guide lists what it asks for:

- An honest "From" name and subject line
- A real postal address in every email
- A clear way to opt out
- Opt-outs honored within 10 business days

You stay responsible, even when a tool or an AI sends for you. Rules differ in other countries. The EU and Canada mostly require consent first. This is general information. If you have readers abroad, check with a lawyer.

Sign up for your tool now. Add your address and turn on double opt-in.

You should see your address at the foot of a test email, next to an unsubscribe link.

:::figure
id: basics
kind: checklist
track: marketing
eyebrow: Step 1 · the legal basics (US)
title: CAN-SPAM essentials, from the FTC's guide
alt: Under the US CAN-SPAM Act, use honest From and subject lines, include a valid physical postal address, give a clear way to opt out, and honor opt-outs within 10 business days. You stay responsible even if a tool or agent sends for you. Double opt-in and a clear signup promise cover most of the ground.
items:
  - title: Honest From and subject lines
    status: ok
  - title: A valid physical postal address
    text: A P.O. box can work
    status: ok
  - title: A clear way to opt out
    status: ok
  - title: Opt-outs honored within 10 business days
    status: ok
  - title: You're still responsible
    text: Even when a tool or agent sends for you
    status: ask
    tag: Always
action: Subscribers in the EU or Canada? Rules differ, usually prior consent. This is general information, not legal advice.
source: Lesson 5, Step 1
:::

:::video
id: mkt-l5-basics
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l5-basics.mp4
captions: /learn/video/ai-marketing/mkt-l5-basics.vtt
poster: /learn/video/ai-marketing/mkt-l5-basics.jpg
transcript: Before the first issue goes out, set three things up. One: the right tool. Ask whether your agent can create drafts without being able to send, whether it handles a welcome sequence, and whether you can export your list any time. You should always own it. Two: the legal basics. In the US, the CAN-SPAM Act covers commercial email. That means an honest From line and subject, a valid postal address, a clear way to opt out, and honoring every opt-out within ten business days. Outside the US, rules differ, so check with a lawyer. Double opt-in and a clear signup promise cover most of the ground. And three: your list is customer data. Don't paste it into a chat, and don't give an agent a role that can see or download it. The agent writes drafts. It never needs to know who's on the list. Next: the issue template.
:::

:::warning
Your subscriber list is customer data. Do not export it into a chat. Do not give an AI helper a role that can view or download the full list. The helper needs to write drafts. It does not need to see who is on the list.
:::

## Step 2: Design an issue AI can fill

Readers like a steady shape. So does AI. Fix the shape once:

```text
Subject: [one specific promise, under 50 characters]
Preview text: [one line that adds to the subject]

1. Opening (60 words): one observation from my week, in my voice
2. The main idea (200 words): from this week's article or answer page, with link
3. Quick wins (3 bullets): repurposed from this week's best social posts
4. One question for readers: invite replies
5. Soft offer (1 line): what we do and the link
Footer: physical address, unsubscribe link (the tool adds these)
```

Write your first three issues mostly by hand. They teach the AI your voice. Save them in your marketing Project as examples.

:::figure
id: issue
kind: annotated
track: marketing
eyebrow: Step 2 · a fixed issue shape
title: An issue your agent can fill
alt: A fixed issue shape. An opening of 60 words in your voice, the main idea in 200 words with a link, three quick wins, one question for readers and a one-line soft offer. The tool adds your address and the unsubscribe link.
file: newsletter issue
code: |
  Opening, 60 words, in your voice [1]
  The main idea, 200 words, with one link [2]
  Three quick wins [3]
  One question for readers [4]
  A one-line soft offer [5]
  Address and unsubscribe, added by the tool
notes:
  - title: Your voice up top
    text: Write the first three issues by hand so the agent learns it.
  - title: The reason to open it
    text: One idea, one link.
  - title: Easy value
    text: Readers skim for these.
  - title: Replies
    text: The real signal, more than opens.
  - title: Soft
    text: One line, never the whole issue.
source: Lesson 5, Step 2
:::

## Step 3: Draft this week's issue

Start by hand. Open your marketing Project in Claude and paste:

```text
Draft this week's newsletter.
Inputs: this week's published posts and my notes, pasted below.
Follow the issue template and the three example issues in this project.
Then give me: the subject line, 2 alternative subject lines,
and a list of every fact or link I should check.
```

You should see a full issue, three subject lines and a short list of things to check.

Paste the draft into your newsletter tool. Send a test email to yourself only.

Once this works for a few weeks, hand the job to your Marketing Bot from Lesson 3. Give it a writer seat that can make drafts and cannot send. Its job ends with a test email to you. Add the line: "Never schedule or send to the list."

Your Friday then takes ten minutes. Open the test email on your phone. Tap every link. Read it once out loud. Fix what is off. Then schedule it yourself.

:::video
id: mkt-l5-routine
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l5-routine.mp4
captions: /learn/video/ai-marketing/mkt-l5-routine.vtt
poster: /learn/video/ai-marketing/mkt-l5-routine.jpg
transcript: The draft job can belong to your Marketing Bot, a Dot, or a scheduled Claude task. The pattern is the same. Every Thursday at two, the agent reads this week's published calendar rows, the latest answer page, and your notes. It fills the issue template, in the voice of your three example issues. It creates the issue as a draft, and sends a test to you only. Then it posts the subject line, two alternatives, and a list of every fact and link to check. It never schedules or sends to the list, and never touches subscribers or settings. Give it a writer seat that can't send, and add an approval rule for sending as a second lock. Your Friday part is ten minutes. Open the test on your phone. Click every link. Read it once out loud. Fix what's off. Then schedule it yourself. In the exercise, you'll launch yours.
:::

:::try-it
Open the last three emails you sent to customers or friends. Ask Claude: "Describe my writing voice in five rules, with an example of each, based on these emails." Paste the rules into your newsletter layout. That is your voice guide.
:::

## Step 4: Decide what runs without a weekly click

Some emails can send without you. That is fine when you approved the words once and they do not change.

| Automation | Runs on its own? | Why it's acceptable |
|---|---|---|
| Welcome sequence (3 emails over a week) | Yes | You write and approve each email once; every subscriber gets the same approved copy |
| RSS-to-email (sends when you publish a blog post) | Yes, if you choose | It only sends articles you already approved and published. beehiiv describes its RSS-to-Send as fully automated once enabled, so preview the format first |
| Weekly newsletter drafted by an agent | No | New copy every week needs your eyes |
| Replies to subscribers | No | Draft only; you send |

The test is simple. New words that you have not approved never reach a subscriber without your click.

:::figure
id: alone
kind: table
track: marketing
eyebrow: Step 4 · what runs without a weekly click
title: New words never reach a subscriber without your click
alt: A welcome sequence and RSS-to-email can run on their own because you approved that copy once. The weekly newsletter drafted by an agent and replies to subscribers always need your click, because the words are new each time.
columns: Automation | Runs on its own? | Why
rows:
  - Welcome sequence, 3 emails | yes | You approved each email once
  - RSS-to-email | yes | If you turn it on. It only sends articles you published
  - Weekly newsletter | no | New copy every week
  - Replies to subscribers | no | Draft only, you send
source: Lesson 5, Step 4
:::

## Step 5: Read the numbers and change one thing

Each week, look at five numbers in your newsletter tool: new subscribers, opens, clicks, replies and unsubscribes.

Treat opens as a rough sign. Mail apps inflate them. Clicks and replies are the real ones.

Each month, change one thing: the subject line style, the send day or the length. Note what you changed and what happened.

## If it goes wrong

- **Your test email lands in spam.** Your tool has a setup step for your sending address. Finish it. The tool's help pages walk you through it.
- **The draft does not sound like you.** Add more of your own emails as examples, and your five voice rules.
- **A link in the draft is wrong.** Fix it in the tool. Then tell the AI which link was wrong, so it checks next time.
- **You missed a week.** Send the next one as normal. Do not apologize in the email.

:::checkpoint
Q: Your agent drafted Thursday's newsletter and you haven't reviewed it by Friday's usual send time. What should happen?
- [ ] The agent sends it on schedule so you don't break the streak
- [x] Nothing sends until you review and schedule it yourself
- [ ] The agent sends it to half the list as a test
Why: New copy that leaves the business needs a human click. A late issue costs little; a wrong one sent to your whole list costs trust you can't recall.
:::

:::takeaways
- Autopilot means the assembly runs by itself. The send is your click.
- Pick a tool where a helper can make drafts with no send rights and no list access.
- The basics: honest names and subjects, a postal address and an opt-out you honor within 10 business days.
- Emails you approved once can run alone. New words cannot.
:::

## Go deeper

- [FTC: CAN-SPAM Act compliance guide for business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - the US rules for business email, in plain language
- [beehiiv: RSS-to-Send](https://www.beehiiv.com/features/rss-to-send) - an example of a tool that emails your published posts
- [Grok Bot: Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations) - putting a weekly draft on a timer, with an approval step
