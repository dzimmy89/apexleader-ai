---
module: 1
lesson_number: 2
course: claude-for-founders
template: v2
---

# Lesson 2: Projects: Your Business Brain

:::key-concept
A Project is a workspace with its own instructions, its own files and its own chat history. Every chat inside it starts already knowing your business. Build one Project per area of the company and Claude becomes a briefed specialist instead of a stranger.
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

- Create a Project and write instructions that shape every chat inside it
- Load the right knowledge files and keep them current
- Decide how many Projects you need and what goes in each
- Control how memory flows between Projects and the rest of your account

## Why this matters

In Lesson 1 you pasted a founder brief into chats by hand. That works until you forget, or until you have ten documents Claude should know about. A Project fixes this. You set it up once, and every chat in it has your brief, your price list, your brand voice and your past decisions. It is the closest thing to an employee handbook for your AI team.

## What a Project holds

Each Project has three parts:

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

| Part | What it is | Founder example |
| --- | --- | --- |
| Instructions | Standing orders Claude follows in every chat in the Project | "You are the strategist for Rolling Ledger. Always write in our voice. Never give tax advice." |
| Knowledge | Files and text Claude uses as background | Founder brief, price list, customer interview notes, brand voice guide |
| Chats | The conversations you have inside the Project | "Plan the referral program," "Draft the welcome email" |

As of October 2026, Projects are available on every plan. Free accounts can create up to five. Paid plans (Pro, Max, Team, Enterprise) get more knowledge capacity: when your files approach the context limit, Claude switches to retrieval (RAG) mode, which Anthropic says expands capacity by up to ten times. Sharing a Project with other people is only on Team and Enterprise plans.

## Create your first Project

1. Open **Projects** in the left sidebar, or go to claude.ai/projects.
2. Click **+ New Project** in the upper right.
3. Give it a name and description. These are for you; Claude does not read them.
4. Click **Set project instructions**, write your standing orders, and click **Save instructions**.
5. In the knowledge panel on the right, click **+** and upload your files or paste text.

To move an existing chat in, open the dropdown next to the chat name, choose **Add to project**, and pick the Project.

If you have the Google Drive connector turned on (Lesson 3), you can add Drive files to a private Project from its Files section with **+** and **Drive**.

## Write instructions that actually steer

Project instructions are the most valuable 300 words you will write this month. Make them specific and testable. Here is a strong starting set for a "Company HQ" Project:

```text
You are the chief of staff and strategist for Rolling Ledger, a monthly
bookkeeping service for independent food trucks in the US.

Always:
- Read the founder brief and price list in project knowledge before answering.
- Write in our voice: plain, warm, practical, short sentences, no jargon.
- When you give a recommendation, give one clear pick and the main tradeoff.
- Flag any claim you are not sure about and say what would confirm it.

Never:
- Give tax or legal advice. Say "check with a CPA" or "check with a lawyer."
- Invent customer quotes, numbers or results.
- Draft anything that commits money without labeling it DRAFT FOR FOUNDER APPROVAL.

Default output: short answer first, then details. Use tables for comparisons.
```

The "Never" list matters. It is where you put your approval rules: anything that leaves the business or touches money is a draft until you click send.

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

## Choose the right knowledge files

Knowledge is only useful if it is current and focused. Start with five or fewer files:

1. **Founder brief** from Exercise 1
2. **Offer and pricing** sheet
3. **Brand voice** notes with two or three examples of writing you like
4. **Customer notes**: interview summaries or common questions (strip personal data)
5. **Decision log**: a running list of decisions and why you made them

The decision log is the secret weapon. When you finish an important chat, ask:

```text
Summarize the decisions we made in this chat as dated bullet points for my
decision log. Include the reason for each decision in one line.
```

Paste the result into the decision log file and re-upload it. Now every future chat knows what you already decided, and you stop relitigating old choices.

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
Treat knowledge files like anything you would hand a contractor. Remove bank details, passwords, ID numbers and customer personal data that Claude does not need. On Team and Enterprise plans, check who the Project is shared with before adding sensitive files.
:::

## How many Projects should a solo founder run?

Start with three. More than that and you will forget which one to open.

| Project | Use it for | Key knowledge |
| --- | --- | --- |
| Company HQ | Strategy, planning, weekly reviews, hard decisions | Founder brief, decision log, goals |
| Marketing and Sales | Emails, posts, landing page copy, proposals | Brand voice, offer, customer notes |
| Operations | Processes, checklists, vendor questions, SOPs | Process docs, tool list |

Free plans can hold five Projects, so this fits even before you upgrade.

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

Each Project has its own memory. A chat inside a Project uses that Project's memory plus your account memory from non-Project chats, but not the memory of other Projects. That keeps your marketing experiments from leaking into your finance planning.

If you want a Project fully sealed off, for example to explore a second business idea, turn off **Use account memory** on that Project's page.

## Keep it alive

A Project gets better only if you maintain it. Once a week:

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
- Replace any knowledge file that changed (prices, offer, goals)
- Read your instructions and cut anything Claude now does by default
- Archive Projects you no longer use (three dots in the upper right, then confirm). Archived Projects keep their files and settings.

A heads-up: Anthropic is testing a new version of Projects in which a Project becomes one ongoing conversation with a shared Library of files, rolling out first to some Pro and Max users in Claude Code. If your screen looks different from these steps, check the [current Projects help page](https://support.claude.com/en/articles/9517075-what-are-projects).

:::try-it
Create a Project called "Company HQ," paste your founder brief as a text knowledge item, and ask: "Based only on project knowledge, what are the three biggest risks to hitting this quarter's goal?" Notice that you did not have to explain your business.
:::

:::checkpoint
Q: You want Claude to stop giving tax opinions in every marketing and planning chat. Where is the best place to put that rule?
- [ ] Repeat it at the top of every message
- [ ] Save it as a memory in a single chat
- [x] In the Project instructions of each Project you use for business work
Why: Project instructions apply to every chat in the Project automatically, so the rule is enforced without you remembering to repeat it.
:::

:::takeaways
- A Project bundles instructions, knowledge files and chats so every conversation starts briefed.
- Write instructions with clear Always and Never lists, including your approval rules.
- Start with three Projects and five focused knowledge files each, including a decision log.
- Project memory is separate per Project; turn off "Use account memory" to seal one off completely.
:::

## Go deeper

- [What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects) - plans, RAG capacity, sharing and the new beta version
- [How to create and manage projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) - step-by-step setup, archive and delete
- [Chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) - how project memory is separated
