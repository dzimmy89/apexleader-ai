---
module: 1
lesson_number: 2
course: claude-for-founders
template: v3
checked: 2026-12
needs: claude-for-founders/1
pairs: brand-in-a-day/3, ai-marketing/1
---

# Lesson 2: Projects: Your Business Brain

:::key-concept
A Project is a folder inside Claude that holds your instructions and your files. Every chat you start in it already knows your business. Set it up once and you never paste your brief again.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude for Founders · Lesson 2 of 5
title: From pasting your brief every time to chats that start briefed
alt: In Lesson 1 you pasted the founder brief into chats by hand. This lesson builds Projects that hold instructions, knowledge files and chats, writes instructions with Always and Never lists, picks five focused files including a decision log, and sets three Projects with their own memory. You finish with every chat starting already briefed.
start:
  title: Paste, every time
  text: Until you forget, or have ten documents to share.
steps:
  - title: Instructions that steer
    text: Always, Never, default output
  - title: Five focused files
    text: Including a decision log
  - title: Three Projects
    text: HQ, Marketing and Sales, Operations
end:
  big: 3 Projects
  text: Each one a briefed specialist with its own memory. An employee handbook for your AI team.
source: Claude for Founders, Lesson 2
:::

## What you'll be able to do

- Make a Project and write instructions for every chat inside it
- Add the right files and keep them up to date
- Decide how many Projects you need
- Keep one Project's memory separate from the rest

## Before you start

You need:

- Your founder brief from Lesson 1
- Your price list, as a file or pasted text
- About 13 minutes

The free plan lets you make up to five Projects. That is enough for this lesson.

## Why this matters

In Lesson 1 you pasted your founder brief into chats by hand. That works until you forget, or until there are ten documents Claude should know.

A Project fixes this. It is the closest thing to a staff handbook for your AI team.

## What a Project holds

:::figure
id: parts
kind: org
eyebrow: What a Project holds
title: Three parts, set up once
alt: A Project holds three parts. Instructions are standing orders followed in every chat, such as always write in our voice and never give tax advice. Knowledge is files and text used as background, such as the founder brief, price list and interview notes. Chats are the conversations inside it, such as plan the referral program. Free accounts get five Projects and sharing is Team and Enterprise only.
top:
  title: A Project
  text: Every chat inside it starts knowing your business
  icon: folder-open
nodes:
  - role: Part 1
    name: Instructions
    text: '"Always write in our voice. Never give tax advice."'
    gate: Every chat
    tone: signal
  - role: Part 2
    name: Knowledge
    text: Founder brief, price list, interview notes, voice guide
  - role: Part 3
    name: Chats
    text: '"Plan the referral program", "Draft the welcome email"'
takeaway: Free plans get five Projects. Paid plans switch to retrieval when files near the context limit.
source: Claude help center, What are projects
asof: October 2026
:::

| Part | What it is | Example |
| --- | --- | --- |
| Instructions | Standing orders Claude follows in every chat in the Project | "Always write in our voice. Never give tax advice." |
| Knowledge | Files and text Claude uses as background | Founder brief, price list, notes from customer calls |
| Chats | The conversations you have inside it | "Plan the referral scheme", "Draft the welcome email" |

## Make your first Project

1. Click **Projects** in the bar on the left.
2. Click **New Project** at the top right.
3. Give it a name, such as "Company HQ". The name is for you. Claude does not read it.
4. Click **Set project instructions**. Paste the instructions from the next section, with your own details. Click **Save instructions**.
5. In the knowledge panel on the right, click **plus**. Add your founder brief and your price list.

You should see your two files listed on the right, and a typing box in the middle.

Now test it. Type: "Based only on what is in this Project, who are my customers and what do I charge?"

You should see an answer that uses your real facts, with no explaining from you.

## Write instructions that steer

Project instructions are the most useful 300 words you will write this month. Make them specific.

```text
You are the chief of staff for Rolling Ledger, a monthly bookkeeping
service for food trucks.

Always:
- Read the founder brief and price list in this Project before answering.
- Write in our voice: plain, warm, practical, short sentences, no jargon.
- When you recommend something, give one clear pick and the main downside.
- Flag anything you are not sure about and say what would confirm it.

Never:
- Give tax or legal advice. Say "check with a CPA" or "check with a lawyer".
- Make up customer quotes, numbers or results.
- Write anything that commits money without the label DRAFT FOR MY APPROVAL.

Default output: short answer first, then details. Use tables to compare.
```

The "Never" list is where your approval rules go. Anything that leaves the business or touches money is a draft until you send it yourself.

:::figure
id: instructions
kind: annotated
eyebrow: Instructions that steer
title: The most valuable 300 words you'll write this month
alt: Strong Project instructions open with a role, Rolling Ledger's chief of staff. An Always list says read the brief first, write in our voice and give one clear pick with its tradeoff. A Never list holds the approval rules, no tax or legal advice, no invented numbers and DRAFT on anything that commits money. A default output sets the shape.
file: Company HQ, project instructions
code: |
  You are the chief of staff for Rolling Ledger.  [1]
  Always: read the brief first, write in our voice,  [2]
    give one clear pick and its tradeoff.
  Never: tax or legal advice, invented numbers,  [3]
    money commitments not marked DRAFT.
  Default: short answer first, tables to compare.  [4]
notes:
  - title: Role
    text: Who Claude is inside this Project
  - title: Always
    text: Specific and testable habits
  - title: Never
    text: Your approval rules live here
  - title: Default output
    text: The shape every answer takes
source: Lesson 2, Write instructions that actually steer
:::

A contractor's version would name the services and service area, and add: "Never promise a price or a start date. Say the owner will confirm."

## Choose the right files

Knowledge only helps if it is current and focused. Start with five files or fewer.

1. **Founder brief**
2. **Offer and price list**
3. **Voice notes**, with two or three bits of writing you like
4. **Customer notes**: common questions, with names taken out
5. **Decision log**: a running list of what you decided and why

The decision log is the secret weapon. At the end of an important chat, ask:

```text
Sum up the decisions we made in this chat as dated bullet points for my
decision log. Give the reason for each in one line.
```

Paste the result into your decision log file and add it again. Now every later chat knows what you already decided.

:::figure
id: files
kind: cards
eyebrow: Choose the right knowledge
title: Five files or fewer, kept current
alt: Start each Project with five or fewer knowledge files. The founder brief from Exercise 1. The offer and pricing sheet. Brand voice notes with two or three examples you like. Customer notes with personal data stripped. And a decision log of dated decisions and reasons, which stops you relitigating old choices. After an important chat, ask Claude to summarize decisions for the log and re-upload it.
items:
  - title: Founder brief
    text: From Exercise 1
    icon: file-text
  - title: Offer and pricing
    text: What people buy, and for how much
    icon: tag
  - title: Brand voice
    text: Notes plus two or three examples you like
    icon: message-circle
  - title: Customer notes
    text: Interview summaries, personal data stripped
    icon: users
  - title: Decision log
    text: Dated decisions and why. Stops you relitigating.
    icon: history
    key: true
action: 'After an important chat: "Summarize the decisions we made as dated bullets for my decision log."'
source: Lesson 2, Choose the right knowledge files
:::

:::warning
Treat these files like anything you would hand to a contractor. Take out bank details, passwords, ID numbers and customers' personal details that Claude does not need.
:::

## How many Projects?

Start with three. More than that and you will forget which one to open.

| Project | Use it for | Key files |
| --- | --- | --- |
| Company HQ | Planning, weekly reviews, hard decisions | Founder brief, decision log, goals |
| Marketing and Sales | Emails, posts, web page copy, quotes | Voice notes, offer, customer notes |
| Operations | Checklists, supplier questions, how-we-do-it notes | Process notes, list of tools |

:::figure
id: three
kind: table
eyebrow: How many Projects
title: Start with three, each with its own memory
alt: A solo founder starts with three Projects. Company HQ handles strategy, planning, weekly reviews and hard decisions, with the founder brief, decision log and goals. Marketing and Sales handles emails, posts, landing pages and proposals, with brand voice, offer and customer notes. Operations handles processes, checklists and SOPs, with process docs and a tool list. Each has its own memory and does not read the others'.
columns: Project | Use it for | Key knowledge
rows:
  - Company HQ | Strategy, weekly reviews, hard decisions | Brief, decision log, goals
  - Marketing and Sales | Emails, posts, landing pages, proposals | Voice, offer, customer notes
  - Operations | Processes, checklists, SOPs | Process docs, tool list
highlight: Company HQ
takeaway: Each Project's memory stays inside it. Turn off "Use account memory" to seal one off completely.
source: Lesson 2, How many Projects and Projects and memory
:::

## Projects and memory

Each Project has its own memory. A chat inside a Project uses that Project's memory, plus what Claude remembers from your chats outside Projects. It does not see other Projects' memory. So your marketing tests don't leak into your money planning.

To seal a Project off fully, for example to explore a second business idea, open the Project's page and turn off **Use account memory**.

## Keep it alive

A Project only gets better if you look after it. Five minutes a week:

:::figure
id: weekly
kind: loop
eyebrow: Keep it alive
title: Five minutes a week keeps every Project sharp
alt: Once a week, update the decision log, replace any knowledge file that changed such as prices, offer or goals, reread your instructions and cut anything Claude now does by default, and archive Projects you no longer use. Archived Projects keep their files and settings.
center: Weekly
steps:
  - title: Update the decision log
  - title: Replace changed files
    text: Prices, offer, goals
  - title: Trim the instructions
    text: Cut what Claude now does by default
    who: you
  - title: Archive unused Projects
    text: Files and settings are kept
source: Lesson 2, Keep it alive
:::

- Update the decision log
- Replace any file that changed: prices, offer, goals
- Read your instructions and cut anything Claude now does anyway
- Archive Projects you no longer use. Click the three dots at the top right. Archived Projects keep their files.

:::try-it
In your new Project, ask: "Based only on what is in this Project, what are the three biggest risks to this quarter's goal?" Notice that you did not have to explain your business.
:::

## If it goes wrong

- **Claude ignores your instructions.** They are too long or too vague. Cut them to the ten lines that matter and use "Always" and "Never".
- **It gives old prices.** An old file is still in the Project. Remove it and add the new one.
- **You hit the five Project limit.** Archive one you don't use, or move to Pro.
- **You can't find a chat.** It may be inside a Project. Open the Project and look at its list of chats.
- **Your screen looks different.** Anthropic is testing a new look for Projects. The parts are the same: instructions, files and chats. Check the [Projects help page](https://support.claude.com/en/articles/9517075-what-are-projects).

:::checkpoint
Q: You want Claude to stop giving tax opinions in every planning chat. Where is the best place for that rule?
- [ ] At the top of every message
- [ ] Said once in a single chat
- [x] In the instructions of each Project you use for business
Why: Project instructions apply to every chat in the Project, so the rule holds without you having to repeat it.
:::

:::takeaways
- A Project holds instructions, files and chats, so every chat starts briefed
- Write instructions with clear Always and Never lists, including your approval rules
- Start with three Projects and five files each, one of them a decision log
- Each Project has its own memory
:::

## Go deeper

- [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects) - plans, limits and sharing
- [How to create and manage projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) - setup, archive and delete
