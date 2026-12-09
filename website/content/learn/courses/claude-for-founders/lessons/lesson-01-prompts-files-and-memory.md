---
module: 1
lesson_number: 1
course: claude-for-founders
template: v2
checked: 2026-12
needs: ai-basics/3
---

# Lesson 1: Prompts, Files and Memory

:::key-concept
Claude does its best work when it knows your business. You give it that context three ways: a well-built prompt, the files you attach, and memory that carries what it learned into later chats. Get those three right and Claude stops sounding generic and starts sounding like your strategist.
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

- Write a prompt that names the role, the context, the task and the output you want
- Attach the right files so Claude works from your real numbers and documents
- Turn memory on, check what Claude remembers, and edit or delete it
- Choose when to use an incognito chat or a chat with memory turned off

## Why this matters

As a solo founder you are the CEO, the marketer and the bookkeeper. Claude is the first hire on your AI team: a strategist and writer who never gets tired. But a new hire with no briefing writes bland copy and gives safe advice. Five minutes spent on context saves an hour of rewrites, and memory means you brief Claude once instead of every morning.

## Which plan you need

Claude has four individual plans: Free, Pro ($20 a month), Max (from $100) and Ultra ($200). As of December 2026, every plan includes chat, web search, file creation, memory, connectors, skills and artifacts. Pro adds more usage, Claude Code, Research and full Projects (Free is capped at five projects). Max adds more of Pro's usage. Ultra, which replaced the old Max 20x in November 2026, adds 10x Pro's weekly usage, drops the five-hour limit once your account is verified, and gets new features first. Check the [current plan comparison](https://claude.com/pricing) before you pay, because limits and prices change.

For this course, Free is enough for Lessons 1 to 4. Lesson 5 (file work, formerly called Cowork) needs a paid plan.

## Build a prompt like a brief

A good prompt reads like a brief you would hand a freelancer. It has four parts:

1. **Role**: who Claude should act as.
2. **Context**: who you are, who the customer is, what you already know.
3. **Task**: the one thing you want done.
4. **Output**: the format, length and tone you expect.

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
Act as a direct-response copywriter for small service businesses.

Context: I run Rolling Ledger, a monthly bookkeeping service for independent
food trucks in the US. Owners are busy, work with their hands all day,
and hate paperwork. Most use a card reader and a shoebox of receipts.
Our offer is flat-fee monthly books plus a one-page profit report.

Task: Write a first-touch cold email to a food truck owner.

Output: Under 120 words. Plain language, no jargon. One clear call to action:
reply "yes" for a free 15-minute books check. Give me two subject line options.
```

The second version gives Claude the facts it needs to be specific. If you skip the context, Claude fills the gaps with guesses.

Two habits make prompts better fast:

- **Ask Claude to ask first.** End with "Before you write, ask me up to five questions that would make this better." You will often discover what you forgot to say.
- **Iterate in the same chat.** Say "shorter," "warmer," or "rewrite the opening for an owner who has been burned by an accountant before." Claude keeps the earlier context.

## Work from files, not memory of files

Claude reads what you attach. Drag files into the message box or use the "+" button. Good candidates for a founder:

- A pricing sheet or a spreadsheet export of last quarter's sales
- A competitor's brochure saved as a PDF
- Your notes from customer calls
- A draft you want edited

Then point Claude at the file and tell it what to do with it:

```text
Attached is a CSV of my last 90 days of sales. Find my three best-selling
services by revenue, flag anything that looks like a pricing mistake, and give me
the answer as a short table plus three plain-English takeaways.
```

Claude can also create files for you, such as a Word document, a spreadsheet with working formulas, or a slide deck, when "Code execution and file creation" is turned on in Settings > Capabilities. Ask for the file by name: "Give me this as an Excel file with a totals row."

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
Don't paste secrets into a chat: no passwords, API keys, full card numbers or bank logins. If a file contains customer personal data, remove the columns Claude doesn't need before you upload it.
:::

## Memory: brief Claude once

Memory lets Claude carry useful facts from one chat into the next. Since July 2026, memory is stored as individual, categorized entries that Claude updates as you talk, and since August 2026 those entries appear under **Topics** in Settings > Memory.

What you should know, as of December 2026:

- **It is on by default** for Free, Pro, Max and Ultra. Team and Enterprise owners turn it on for their organization.
- **Turn it on or off** in Settings > Memory with "Generate memory from chats." When you turn it off you can **Pause memory** (keep what exists, stop using it) or **Reset memory** (delete everything, including project memories).
- **See and edit it** in Settings > Memory under Topics. Open a topic, edit it, or delete it. You can also just say "Remember that our fee is flat monthly, never hourly" or "Forget what I said about the bakery idea."
- **Sensitive topics** such as health or politics are not saved unless you turn on "Include sensitive topics in memory."
- **Chat search** ("Search and reference chats" in the same settings page) lets Claude look up past conversations. It is available on paid plans, not Free.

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

### When to switch memory off

Not every chat should shape how Claude sees your business.

- **Incognito chat**: click the ghost icon in the upper right of a new chat. It is not saved to history or memory. Use it for one-off questions, a sensitive personal matter, or testing a prompt with a clean slate.
- **Memory off for one chat**: start a new chat, open "+", switch "Memory" off, then send your first message. The setting locks after that first message. Unlike incognito, the chat stays in your history.

A good rule: business strategy chats use memory. Brainstorms about a different idea, or anything personal, go incognito.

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
Open Claude and type: "What do you remember about me and my business? List it as bullets and tell me where each item came from." Then open Settings > Memory and compare. Delete anything that is out of date.
:::

## Put it together: your founder brief

The fastest way to get value is a reusable founder brief: a short block of context you paste at the start of important chats (and later put into a Project in Lesson 2). Keep it under a page:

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
Business: Rolling Ledger, monthly bookkeeping for independent food trucks (US).
Customer: food truck owner-operators, 1 to 5 staff, $150k to $600k revenue.
Offer: flat monthly fee, books closed by the 10th, one-page profit report.
Voice: plain, warm, practical. No accounting jargon. Short sentences.
Goals this quarter: 10 paying clients, a simple website, a referral program.
Rules: never promise tax outcomes; tax questions go to a licensed CPA.
```

If you don't have a business yet, use Rolling Ledger as your practice business through this course.

:::checkpoint
Q: You want Claude to help plan a surprise party for your partner, and you don't want that to show up in future business chats. What should you use?
- [ ] A normal chat, then ask Claude to forget it later
- [x] An incognito chat
- [ ] A project with "Use account memory" turned on
Why: Incognito chats are not saved to history or memory, so nothing carries over. Asking Claude to forget after the fact works, but it is an extra step you might miss.
:::

:::takeaways
- Brief Claude like a freelancer: role, context, task, output.
- Attach real files and say exactly what to do with them; keep secrets and unneeded personal data out.
- Memory is on by default on individual plans; review and prune it in Settings > Memory.
- Use incognito or memory-off chats for anything that should not shape future answers.
:::

## Go deeper

- [Use Claude's chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) - memory settings, incognito, project memory
- [Claude release notes](https://support.claude.com/en/articles/12138966-release-notes) - dated changes to memory, Cowork and artifacts
- [Claude plans and pricing](https://claude.com/pricing) - current plan comparison
