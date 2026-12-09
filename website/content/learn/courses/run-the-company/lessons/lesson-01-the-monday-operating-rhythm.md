---
module: 1
lesson_number: 1
course: run-the-company
template: v2
checked: 2026-12
needs: one-person-company/4
pairs: always-on-agents/5, ai-marketing/3
---

# Lesson 1: The Monday Operating Rhythm

:::key-concept
A company of agents runs on rhythm, not on heroics. Every department agent reports to one place by Monday morning, you read one page, make the week's decisions in one sitting, and hand each agent its priorities with the approval rules attached. Ninety minutes on Monday buys you a calm week.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Run the Company · Lesson 1 of 3
title: From notifications at random hours to one calm Monday
alt: Each agent works, but without a rhythm they bury you in drafts and approval requests at random hours. The lesson sets up one reports place every department agent writes to in one format, builds a one-page scorecard of five to seven numbers, runs a 90-minute Monday session to read, decide, assign and check access, and writes assignments agents can act on without guessing.
start:
  title: Random-hour pings
  text: Drafts and approvals all day.
steps:
  - title: One reports place
    text: One format, by 8 AM
  - title: One scorecard
    text: Five to seven numbers
  - title: One 90-minute session
    text: Decide, assign, check access
end:
  big: 90 minutes
  text: On Monday buys a calm week.
source: Run the Company, Lesson 1
:::

## What you'll be able to do

- Set up a single "reports" place every department agent writes to
- Build a one-page company scorecard with five to seven numbers
- Run a 90-minute Monday session: read, decide, assign, check access
- Write weekly assignments each agent can act on without guessing

## Why this matters

By now you have staff: a Marketing Bot, a sales agent, an accounting setup with Cowork and an expense bot, a builder (Claude Code, Cursor or Codex), and a research helper. Each one works. Together, without a rhythm, they bury you in notifications, drafts and approval requests at random hours. Human companies solved this long ago with a weekly meeting and a scorecard. Your version is the same idea, scaled down to one founder and a handful of agents, and it's the foundation the rest of this capstone runs on.

## The shape of the week

| When | What | Who |
|---|---|---|
| Monday 8:00 AM | Every department agent posts its weekly report to the reports place | Agents |
| Monday 8:30 AM | Claude Duet morning brief summarizes the reports and flags decisions | Duet |
| Monday 9:00 to 10:30 AM | Your operating session: scorecard, decisions, assignments, access check | You |
| Tuesday to Thursday | Daily brief, approvals, short check-ins (Lesson 2) | You and Duet |
| Friday afternoon | Review, fix and scale (Lesson 3) | You |

Claude Duet launched as a research preview on 21 October 2026. As of December 2026 it is open to Pro, Max and Ultra subscribers in the US, India, Indonesia, Brazil and Japan, through a waitlist or an invite. If you don't have access yet, the rhythm still works: a scheduled task in Claude, a Dot, or Gemini can compile the same summary from the same reports place. The rhythm matters more than the tool.

:::figure
id: week
kind: timeline
eyebrow: The shape of the week
title: Monday sets it, the brief runs it, Friday improves it
alt: At 8 AM Monday every department agent posts its weekly report. At 8:30 Duet's brief summarizes the reports and flags decisions. From 9 to 10:30 you run your operating session. Tuesday to Thursday you handle the daily brief, approvals and short check-ins. Friday afternoon you review, fix and scale. If you don't have Duet yet, a scheduled task can compile the same summary.
items:
  - when: Mon 8:00
    title: Agents post weekly reports
  - when: Mon 8:30
    title: Duet summarizes, flags decisions
  - when: Mon 9:00
    title: Your 90-minute session
    tone: signal
  - when: Tue to Thu
    title: Daily brief and approvals
    text: Lesson 2
  - when: Friday
    title: Review, fix, scale
    text: Lesson 3
takeaway: The rhythm matters more than the tool.
source: Lesson 1, The shape of the week
:::

## Step 1: One reports place

Duet reads from apps you connect: email, calendar, documents and more. So the simplest design is to make every agent report somewhere Duet (or your fallback) can read. Pick one:

- **An email label**: each agent emails a report to a reports address that forwards into your inbox with a label.
- **A shared folder**: each agent writes `YYYY-MM-DD <department>.md` or a doc into a `Reports` folder in Google Drive.
- **A chat channel**: each agent posts into one `#reports` channel in Slack.

Then give each agent the same report format, so you can read five reports in ten minutes:

:::figure
id: report
kind: annotated
eyebrow: Step 1 · One report format
title: Five reports you can read in ten minutes
alt: Every agent uses the same weekly report format. Numbers, the one to three metrics its department owns against last week, linked to their source. Done, what shipped. Stuck, what's blocked and why. Needs your decision, a numbered list each with a recommendation. And access used, every tool and account it touched, which feeds Monday's access check. Under 300 words.
lang: text
code: |
  1. Numbers: the 1 to 3 metrics this department owns, vs last week [1]
  2. Done: what shipped (links) / 3. Stuck: what is blocked [2]
  4. Needs your decision: numbered, each with a recommendation [3]
  5. Access used: tools and accounts touched this week [4]
notes:
  - title: Linked numbers
    text: Every number to its source.
  - title: Done and stuck
    text: Progress, and what needs unblocking.
  - title: Decisions
    text: A recommendation, so you can say yes or no.
  - title: Access used
    text: Feeds the Monday access check.
source: Lesson 1, Step 1
:::

```text
Weekly report: [department], week ending [date]
1. Numbers: [the 1 to 3 metrics this department owns], vs last week
2. Done: what shipped or was completed (links)
3. Stuck: what is blocked and why
4. Needs your decision: numbered list, each with a recommendation
5. Access used: tools and accounts touched this week
Keep it under 300 words. Link every number to its source.
```

| Department | Agent (from earlier courses) | Owns these numbers |
|---|---|---|
| Marketing | Marketing Bot (Grok Bot) | posts published, site visits, newsletter signups |
| Sales | Sales Bot, Origami or Explee, plus Duet call prep | new leads, positive replies per channel, calls booked, pipeline value |
| Accounting | Cowork and Expense Bot | cash in bank, invoices overdue, receipts unfiled |
| Builder | Claude Code, Cursor or Codex | pull requests merged, open bugs, site uptime |
| Research | Deep Research, NotebookLM or a Dot | questions answered, competitor changes spotted |

:::warning
Reports are a place where sensitive data piles up. Agents should report totals and links, not full customer records, card numbers or bank details. Keep the reports place shared only with you and the agents' scoped logins, and never paste passwords or API keys into a report or a chat.
:::

:::figure
id: org
kind: org
eyebrow: Who reports what
title: Five departments, each owning its numbers
alt: Five department agents report into one reports place. Marketing, the Marketing Bot, owns posts, site visits and signups. Sales, the Sales Bot with Origami or Explee, owns leads, positive replies, calls booked and pipeline. Accounting, Cowork and the Expense Bot, owns cash, overdue invoices and unfiled receipts. The builder owns merged pull requests, bugs and uptime. Research owns questions answered.
top:
  title: The reports place
  text: Email label, Drive folder, or #reports
  icon: inbox
nodes:
  - name: Marketing
    role: Marketing Bot
    text: Posts, visits, signups
  - name: Sales
    role: Sales Bot, Origami or Explee
    text: Leads, replies, calls booked
  - name: Accounting
    role: Cowork, Expense Bot
    text: Cash, overdue invoices
  - name: Builder
    role: Claude Code, Cursor or Codex
    text: Merged PRs, bugs, uptime
  - name: Research
    role: Deep Research or a Dot
    text: Questions answered
takeaway: Reports carry totals and links, never card numbers or bank details.
source: Lesson 1, Step 1
:::

## Step 2: The scorecard

Pick five to seven numbers that tell you if the business is healthy. Each one has an owner (an agent reports it), a target, and a red line that triggers action.

```text
Build me a one-page scorecard from these weekly reports (attached). Columns:
Metric | Owner | This week | Last week | Target | Red line | Status (on track,
watch, off track). Use only numbers that appear in the reports, with links.
If a number is missing, mark it "missing" rather than estimating.
```

For Rolling Ledger, a first scorecard might be: newsletter signups, discovery calls booked, new customers, monthly recurring revenue, cash in bank, invoices overdue more than 14 days, and hours you spent on approvals. That last one matters. If approvals take more than four hours a week, an agent's job is too loose. If you built the Scorecard tab in AI Sales Exercise 9, add it to the reports: positive replies per channel is often the best early sales number. If you took Get Found, add two marketing numbers from your weekly SEO brief and AI-visibility dashboard: organic search clicks, and mentions in your monthly prompt panel.

:::figure
id: scorecard
kind: table
eyebrow: Step 2 · The scorecard
title: Rolling Ledger's first scorecard
alt: Rolling Ledger's first scorecard has seven numbers, each with an owner. Newsletter signups from marketing. Discovery calls booked and new customers from sales. Monthly recurring revenue, cash in bank and invoices overdue over 14 days from accounting. And hours you spent on approvals, reported by you, where more than four a week means an agent's job is too loose.
columns: Metric | Owner
rows:
  - Newsletter signups | Marketing
  - Discovery calls booked | Sales
  - New customers | Sales
  - Monthly recurring revenue | Accounting
  - Cash in bank | Accounting
  - Invoices overdue 14+ days | Accounting
  - Your hours on approvals | You
takeaway: Over four hours of approvals a week means an agent's job is too loose.
source: Lesson 1, Step 2
:::

## Step 3: The 90-minute session

Run the same agenda every Monday. Put it in your calendar as a recurring event with the agenda in the description.

1. **Scorecard (15 min).** Read it top to bottom. Anything off track becomes a decision.
2. **Decisions (30 min).** Go through every "needs your decision" item from every report. For each: approve, reject, or ask for more information. Write the answer in one line.
3. **Priorities (20 min).** Pick the week's three company priorities. No more than three.
4. **Assignments (20 min).** Turn priorities and decisions into one message per agent.
5. **Access check (5 min).** Did any report list a tool outside that agent's job? If so, find out why and remove it.

:::figure
id: session
kind: bars
eyebrow: Step 3 · The 90-minute session
title: The same agenda every Monday
alt: The Monday session runs 90 minutes with the same agenda. 15 minutes reading the scorecard, where anything off track becomes a decision. 30 minutes on every decision from every report, answered in one line. 20 minutes picking the week's three priorities. 20 minutes writing one assignment per agent. And 5 minutes on the access check, removing anything outside an agent's job.
unit: min
items:
  - label: Scorecard
    value: 15
  - label: Decisions
    value: 30
    tone: signal
  - label: Three priorities
    value: 20
  - label: Assignments
    value: 20
  - label: Access check
    value: 5
source: Lesson 1, Step 3
:::

## Step 4: Assignments agents can act on

A good assignment says what, by when, what done looks like, what the agent may not do, and where the approval point is.

```text
Marketing Bot, this week:
1. Queue the 9 approved posts for Mon to Fri. Done = drafts in the scheduler,
   sheet updated. Approval point: I publish.
2. Draft the newsletter by Thursday 2 PM, test email to me only.
3. Add a section to Friday's report: which 2 posts drove the most site visits.
Not this week: no new channels, no replies to comments, no ads changes.
```

Send each assignment in that agent's own channel (its Grok Bot conversation, the Dot's thread, your Claude Code session), then tell Duet the week's three priorities so its daily briefs rank items against them:

```text
This week's priorities: 1) book 5 discovery calls, 2) send the overdue invoice
reminders I approve, 3) ship the new pricing page. Rank everything you flag this
week against these. Don't send, pay, sign or delete anything without asking me.
```

:::try-it
Write your scorecard on paper right now: five numbers, who owns each, and the target. If you can't name an owner for a number, that's a gap in your org chart, not in your scorecard.
:::

:::checkpoint
Q: On Monday your accounting report lists "Marketing Bot accessed invoicing tool" under access used. What do you do?
- [ ] Nothing, since agents sometimes need to cross departments
- [x] Find out why during the access check and remove the access if it isn't part of that agent's written job
- [ ] Give the Marketing Bot full accounting access so it stops getting blocked
Why: Least access is a standing rule. An agent touching a tool outside its job is either a loose job description or a risk, and both get fixed on Monday.
:::

:::takeaways
- Every agent reports to one place, in one format, by Monday 8:00 AM
- Five to seven numbers on one scorecard, each with an owner, a target and a red line
- One 90-minute session: scorecard, decisions, three priorities, assignments, access check
- Assignments name the approval point and what the agent may not do this week
:::

## Go deeper

- [SiliconANGLE: Anthropic introduces Claude Duet](https://siliconangle.com/2026/10/22/anthropic-introduces-claude-duet-a-proactive-ai-agent-for-professionals/) - what Duet does for professionals and small business owners
- [MacRumors: Anthropic launches Claude Duet](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) - availability, approvals and how often Duet checks your apps
- [Grok Bot: Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations) - scheduling each department Bot's weekly report as a routine
