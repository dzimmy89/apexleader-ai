---
module: 1
lesson_number: 1
course: claude-for-founders
template: v3
checked: 2026-12
needs: ai-basics/3
pairs: ai-basics/4
---

# Lesson 1: Prompts, Files and Memory

:::key-concept
Claude does its best work when it knows your business. You tell it in three ways: a clear request, the files you attach, and memory, which carries what it learned into later chats. Get those three right and it stops sounding like anyone's helper and starts sounding like yours.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude for Founders · Lesson 1 of 5
title: From generic answers to a strategist that knows your business
alt: Without context Claude writes bland copy and gives safe advice. The lesson builds prompts like a freelancer brief, works from attached files, turns memory into something you check and prune, and keeps some chats incognito. You finish with a reusable founder brief that makes Claude sound like your strategist.
start:
  title: Generic answers
  text: A new hire with no briefing writes bland copy.
steps:
  - title: Prompt like a brief
    text: Role, context, task, output
  - title: Work from files
    text: Real numbers, no secrets
  - title: Memory you control
    text: Check it, prune it, go incognito
end:
  big: 1 brief
  text: A one-page founder brief you paste once and reuse in every important chat.
source: Claude for Founders, Lesson 1
:::

## What you'll be able to do

- Write a request, called a prompt, with a role, background, a task and the output you want
- Attach files so Claude works from your real numbers
- See what Claude remembers about you, and edit or delete it
- Keep a chat out of memory when you want to

## Before you start

You need:

- A Claude account. Free is enough for Lessons 1 to 4 of this course. Lesson 5 needs Pro, at $20 a month.
- One real file from your business, such as a price list or a sales sheet
- About 13 minutes

If you did AI Basics Lesson 3, the first part will feel familiar. This lesson goes one step further.

## Why this matters

You are the boss, the marketer and the bookkeeper. Claude is a writer and thinking partner who never gets tired.

But a new hire with no briefing writes bland copy and gives safe advice. Five minutes of background saves an hour of rewrites. And memory means you brief it once, not every morning.

## Build a prompt like a brief

A prompt is what you type to Claude. A good one reads like a brief you would hand a freelancer. It has four parts.

1. **Role.** Who Claude should act as.
2. **Background.** Who you are, who the customer is, what you already know. The lesson's figures call this "context".
3. **Task.** The one thing you want done.
4. **Output.** The form, length and tone you expect.

Here is a weak prompt and a strong one for the same job.

:::figure
id: brief
kind: annotated
eyebrow: Build a prompt like a brief
title: Four parts turn "write a cold email" into a usable draft
alt: A strong prompt has four parts. The role says who Claude should act as, a direct-response copywriter. The context says who you are and who the customer is, Rolling Ledger and busy food truck owners with a shoebox of receipts. The task is one thing, a first-touch cold email. The output sets format, length and tone, under 120 words, one call to action and two subject lines.
file: The strong prompt
code: |
  Act as a direct-response copywriter.  [1]
  Context: Rolling Ledger, books for food trucks.  [2]
    Owners hate paperwork, keep a shoebox of receipts.
  Task: a first-touch cold email to an owner.  [3]
  Output: under 120 words, one call to action,  [4]
    two subject lines.
notes:
  - title: Role
    text: Who Claude should act as
  - title: Context
    text: Who you are, who the customer is, what you know
  - title: Task
    text: The one thing you want done
  - title: Output
    text: Format, length and tone
action: 'End with "Before you write, ask me up to five questions." You will find what you forgot to say.'
source: Lesson 1, Build a prompt like a brief
:::

```text
Write a cold email for my business.
```

```text
Act as a copywriter for small service businesses.

Background: I run Rolling Ledger, a monthly bookkeeping service for
food trucks. Owners are busy, work with their hands all day, and hate
paperwork. Most have a card reader and a shoebox of receipts.
Our offer is flat-fee monthly books plus a one-page profit report.

Task: Write a first email to a food truck owner who has never heard of us.

Output: Under 120 words. Plain words. One clear next step: reply "yes"
for a free 15-minute books check. Give me two subject lines.
```

The second one gives Claude the facts it needs. Skip the background and it fills the gaps with guesses.

A contractor would write the same four parts with different facts: paver patios and retaining walls, homeowners in three named neighbourhoods, a free estimate as the next step.

Two habits make prompts better fast:

- **Ask Claude to ask first.** End with: "Before you write, ask me up to five questions that would make this better." You will find what you forgot to say.
- **Fix it in the same chat.** Say "shorter" or "warmer". Claude keeps what you told it before.

## Work from your files

Claude reads what you attach.

1. Press the **plus** button next to the typing box.
2. Pick a file. A price list, a sales sheet, notes from customer calls, a draft you want fixed.
3. Say what to do with it.

```text
Attached is a list of my last 90 days of sales. Find my three best-selling
services by revenue. Flag anything that looks like a pricing mistake.
Give me a short table and three plain-English points.
```

You should see a table and three points that use numbers from your file.

Claude can also make a file for you. Ask by name: "Give me this as an Excel file with a totals row."

:::figure
id: files
kind: compare
eyebrow: Work from files
title: What to attach, and what never goes in a chat
alt: Attach real files and say exactly what to do with them, such as a pricing sheet, a sales export, a competitor brochure, customer call notes or a draft to edit. Never paste passwords, API keys, full card numbers or bank logins, and remove customer personal data columns Claude does not need before you upload.
before:
  label: Attach
  title: Your real numbers and documents
  items:
    - A pricing sheet or last quarter's sales export
    - A competitor's brochure as a PDF
    - Notes from customer calls
    - A draft you want edited
after:
  label: Keep out
  title: Secrets and unneeded personal data
  items:
    - Passwords and API keys
    - Full card numbers and bank logins
    - Customer columns Claude does not need
action: Point Claude at the file and say what to do with it, and what the answer should look like.
source: Lesson 1, Work from files
:::

:::warning
Keep secrets out of a chat: no passwords, full card numbers or bank logins. If a file has customers' personal details, remove the columns Claude doesn't need before you add it.
:::

## Memory: brief Claude once

Memory lets Claude carry useful facts from one chat into the next. It is on by default on Free, Pro, Max and Ultra.

To see what it remembers:

1. Click your name in the bottom corner, then **Settings**.
2. Click **Memory**.
3. Look under **Topics**. Open one to read it.

You should see short notes about you and your business, sorted by topic.

You can change it three ways:

- **Edit or delete a topic** on that page.
- **Tell it in a chat.** "Remember that our fee is flat monthly, never hourly." Or "Forget what I said about the bakery idea."
- **Switch it off.** On the same page, turn off **Generate memory from chats**. You can pause it, which keeps what is there, or reset it, which deletes everything.

:::figure
id: memory
kind: table
eyebrow: Memory
title: Where each memory control lives
alt: Memory is on by default for Free, Pro and Max. In Settings, Memory you turn it on or off, pause or reset it, and see each entry under Topics to edit or delete. You can also say remember or forget in any chat. Sensitive topics stay out unless included, and chat search is Pro and Max only.
columns: Control | Where | Does
rows:
  - Generate memory from chats | Settings, Memory | On by default for Free, Pro and Max
  - Pause or Reset | Same page, when turning off | Keep but stop using, or delete all
  - Topics | Settings, Memory | See, edit or delete each entry
  - '"Remember" or "Forget" | In any chat | Change memory in plain words'
  - Sensitive topics | Settings, Memory | Not saved unless you include them
  - Search and reference chats | Settings, Memory | Pro and Max only
highlight: Topics
source: Claude help center, memory and chat search
asof: October 2026
:::

### When to keep a chat out of memory

Not every chat should shape how Claude sees your business.

- **Incognito chat.** Click the ghost icon at the top right of a new chat. It is not saved anywhere. Use it for a one-off question or anything personal.
- **Memory off for one chat.** Start a new chat, press **plus**, and switch **Memory** off before your first message. The chat stays in your list, but nothing is learned from it.

A simple rule: business chats use memory. Anything personal, or about a different idea, goes incognito.

:::figure
id: incognito
kind: picker
eyebrow: When to switch memory off
title: Which kind of chat is this?
alt: Use a normal chat with memory for business strategy that should shape future answers. Use a memory-off chat, set in the plus menu before the first message, when you want it kept in history but not shaping memory. Use incognito, the ghost icon, for one-off questions, sensitive personal matters or testing a prompt with a clean slate, since it is saved to neither history nor memory.
question: Should this chat shape how Claude sees your business?
options:
  - name: Normal chat, memory on
    when: Business strategy, your offer, your customers
    text: Builds on what Claude already knows
  - name: Memory off for one chat
    when: A different idea you still want in history
    text: "+ menu, switch Memory off before your first message"
  - name: Incognito
    when: Personal matters, one-off questions, clean-slate tests
    text: The ghost icon. Not saved to history or memory.
source: Lesson 1, When to switch memory off
:::

:::try-it
Open Claude and type: "What do you remember about me and my business? List it as bullets." Then open Settings, Memory and compare. Delete anything that is out of date.
:::

## Put it together: your founder brief

The quickest win is a founder brief: a short block of facts you paste at the start of important chats. Keep it under a page. In Lesson 2 you will store it so you never paste it again.

:::figure
id: founderbrief
kind: cards
eyebrow: Your founder brief
title: Six lines that brief Claude in every important chat
alt: A founder brief fits on one page with six lines. Business says what you do, Rolling Ledger monthly bookkeeping for food trucks. Customer names owner-operators with 1 to 5 staff. Offer is a flat monthly fee and a one-page profit report. Voice is plain and warm. Goals are 10 paying clients this quarter. Rules say never promise tax outcomes.
items:
  - title: Business
    text: Monthly bookkeeping for independent food trucks
    icon: briefcase
  - title: Customer
    text: Owner-operators, 1 to 5 staff
    icon: users
  - title: Offer
    text: Flat monthly fee, books closed by the 10th
    icon: tag
  - title: Voice
    text: Plain, warm, practical. Short sentences.
    icon: message-circle
  - title: Goals
    text: 10 paying clients, a website, referrals
    icon: target
  - title: Rules
    text: Never promise tax outcomes
    icon: shield
    key: true
action: Keep it under a page. Lesson 2 moves it into a Project so you never paste it again.
source: Lesson 1, Put it together
note: Rolling Ledger example
:::

```text
FOUNDER BRIEF
Business: Rolling Ledger, monthly bookkeeping for food trucks.
Customer: food truck owner-operators, 1 to 5 staff.
Offer: flat monthly fee, books closed by the 10th, one-page profit report.
Voice: plain, warm, practical. No accounting jargon. Short sentences.
Goals this quarter: 10 paying clients, a simple website, a referral scheme.
Rules: never promise a tax result. Tax questions go to a licensed CPA.
```

If you don't have a business yet, use Rolling Ledger as your practice business through this course.

## What it costs

| Plan | Price | What changes |
|---|---|---|
| Free | $0 | Chat, files and memory, with a limit on how much you can use |
| Pro | $20 a month | More use, Claude Code, and more than five Projects |
| Max | $100 a month | Much more use |
| Ultra | $200 a month | The most use, for people who build all day |

Check the [plan page](https://claude.com/pricing) before you pay. Prices and limits change.

## If it goes wrong

- **The answer is still bland.** Your background was thin. Add three real facts: who the customer is, what you charge, what makes you different.
- **It ignored your file.** Name the file in your prompt: "Using the attached price list, ..."
- **It remembers something wrong.** Open Settings, Memory, find the topic and fix or delete it. Or say "That's wrong. Our fee is $149, not $129. Remember that."
- **It remembers something private.** Delete that topic. Next time use an incognito chat.
- **You can't find Memory in Settings.** Update the app. On a work account, your organisation's owner may have it switched off.

:::checkpoint
Q: You want Claude to help plan a surprise party, and you don't want that turning up in your business chats. What should you use?
- [ ] A normal chat, then ask Claude to forget it later
- [x] An incognito chat
- [ ] A chat with memory switched on
Why: An incognito chat is not saved to your history or to memory, so nothing carries over. Asking it to forget later works, but it is a step you might miss.
:::

:::takeaways
- Brief Claude like a freelancer: role, background, task, output
- Attach real files and say what to do with them. Keep secrets out
- Memory is on by default. Check and tidy it in Settings
- Use an incognito chat for anything that should not shape later answers
:::

## Go deeper

- [Use Claude's chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) - memory settings and incognito chats
- [Claude plans and pricing](https://claude.com/pricing) - the current plan comparison
