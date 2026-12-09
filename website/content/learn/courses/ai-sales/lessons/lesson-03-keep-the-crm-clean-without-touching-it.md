---
module: 1
lesson_number: 3
course: ai-sales
template: v3
checked: 2026-12
needs: ai-sales/0
pairs: claude-for-founders/3, always-on-agents/2
---

# Lesson 3: Keep the CRM Clean Without Touching It

:::video
id: sales-l3-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l3-overview.mp4
captions: /learn/video/ai-sales/sales-l3-overview.vtt
poster: /learn/video/ai-sales/sales-l3-overview.jpg
transcript: A CRM is just a list of people and deals, each with a status and a next step. It goes stale because updating it is boring. So give that job to an agent. This is AI Sales, lesson three: keep the CRM clean without touching it. In this lesson: pick a CRM you'll keep, define six fields, hire a CRM keeper, split apply from propose, and read the report. Start with a Pipeline tab in a Google Sheet, or HubSpot's free CRM. Write six fields with allowed values and rules: stage, last touch, next step, next step date, value and notes. Then an agent runs every weekday at five. It reads today's email and calendar, but only for people in your pipeline. It updates the low-risk fields, proposes the judgment calls, and writes a short report. You read the report, not the CRM. First, the CRM.
:::

:::key-concept
A CRM is just a list of people and deals, each with a stage and a next step. It goes stale since updating it is boring. Give that job to an AI helper on a timer. It reads your email and calendar, proposes updates and makes the safe ones. You read a short report, and you stop typing into boxes.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 3 of 9
title: From a stale CRM to a ten-minute weekly report
alt: You start with a CRM three weeks stale that you no longer trust. The lesson picks a CRM you will keep, writes six fields with rules, hires a scheduled CRM Keeper that reads your email and calendar, and splits the changes it applies from the ones it only proposes. You finish reading a ten-minute weekly report instead of typing into fields.
start:
  title: Three weeks stale
  text: You forget who you emailed, so you stop trusting the CRM.
steps:
  - title: Six fields with rules
    text: The rules are the agent's instructions
  - title: A scheduled CRM Keeper
    text: Every weekday at 5pm
  - title: Apply or propose
    text: Safe changes alone, judgment calls to you
end:
  big: 10 min
  text: A week reading the report. No data entry.
source: AI Sales, Lesson 3
:::

## What you'll be able to do

- Pick a CRM that fits a one-person business
- Set the six fields that matter and the rules for each
- Set up a helper that keeps those fields current from your inbox and calendar
- Decide which changes the helper makes and which it only proposes

## Before you start

You need:

- Your follow-up sheet from the starter lesson, or your lead list from Lesson 1
- A paid Claude plan with Gmail and Google Calendar connected. Claude Lesson 3 shows you how.
- About 40 minutes

## Why this matters

You will forget who you emailed last Tuesday. Everyone does.

A CRM that is current tells you each morning who is waiting on you and which deal is about to go cold. One that is three weeks stale is worse than none, since you stop trusting it.

The fix is not discipline. The fix is taking yourself out of the typing.

## Step 1: Pick a CRM you will keep

| Option | Good when | Watch out for |
|---|---|---|
| Google Sheet | Under 100 active leads, you want total control, your Sales Bot already writes to Sheets | No built-in email logging; you rely on the agent |
| HubSpot (free CRM) | You expect to grow, want a real pipeline view, and want official connectors | Free-plan limits and upgrade prompts; check current features |
| Your accounting app's sales tools | You use QuickBooks and want leads, estimates and invoices in one place (QuickBooks' Customer AI ranks leads and drafts estimates on Plus and up) | Tied to that plan tier |

Not sure? Start with the Google Sheet. You can move to a full CRM in an afternoon later.

Add a tab called "Pipeline" to your lead list sheet.

:::figure
id: pick
kind: picker
track: sales
eyebrow: Step 1 · Pick a CRM you'll keep
title: Which CRM fits a one-person business?
alt: Pick a Google Sheet when you have under 100 active leads and your Sales Bot already writes to Sheets, but you rely on the agent for email logging. Pick HubSpot's free CRM when you expect to grow and want a pipeline view and official Claude and ChatGPT connectors, whose write access is in beta. Pick your accounting app's sales tools when you use QuickBooks Plus or higher.
question: How many active leads, and what do you already use?
options:
  - name: Google Sheet
    tag: Start here if unsure
    when: Under 100 active leads, Sales Bot writes to Sheets
    text: No built-in email logging. You rely on the agent. Move later in an afternoon.
    pick: true
  - name: HubSpot free CRM
    tag: Expect to grow
    when: You want a real pipeline view and official connectors
    text: Claude connector reads all tiers. Its write access is in beta as of Oct 2026.
  - name: Your accounting app
    tag: Already on QuickBooks
    when: You want leads, estimates and invoices in one place
    text: Customer AI ranks leads on Plus and up. Tied to that tier.
source: Lesson 3, Step 1. HubSpot marketplace listing
asof: October 2026
:::

## Step 2: Set six fields and their rules

AI keeps a CRM clean only if "clean" is written down. Give your Pipeline tab these six columns.

| Field | Allowed values | Rule |
|---|---|---|
| Stage | New, Contacted, Replied, Call booked, Proposal sent, Won, Lost, Do not contact | Moves forward only on evidence (an email, a calendar event) |
| Last touch | Date | Date of the last email or call either way |
| Next step | Short text | Always filled unless Won, Lost or Do not contact |
| Next step date | Date | Never in the past for open deals |
| Value | Number | Your best estimate of first-year revenue |
| Notes | Short text | One line, newest first, with date |

Paste this table into a document called "CRM rules". It becomes the helper's instructions.

:::figure
id: fields
kind: table
track: sales
eyebrow: Step 2 · Six fields, six rules
title: Written rules are what keep an agent's CRM clean
alt: Six CRM fields and their rules. Stage moves forward only on evidence, an email or calendar event. Last touch is the date of the last email or call. Next step is always filled unless the deal is won, lost or do not contact. Next step date is never in the past for open deals. Value is a first-year revenue estimate. Notes is one dated line, newest first.
columns: Field | Allowed values | Rule
rows:
  - Stage | New to Won, Lost, Do not contact | Moves forward only on evidence
  - Last touch | Date | Last email or call, either way
  - Next step | Short text | Always filled for open deals
  - Next step date | Date | Never in the past for open deals
  - Value | Number | First-year revenue estimate
  - Notes | Short text | One dated line, newest first
highlight: Stage
action: Paste this into a "CRM rules" doc. It becomes the agent's instructions. Module 2 adds a seventh field, Source.
source: Lesson 3, Step 2
:::

## Step 3: Hire the CRM keeper

This lesson uses Claude's desktop app, which can run a job on a timer.

1. Open the Claude desktop app.
2. Type `/schedule`, or click **Scheduled** in the sidebar.
3. Set the job for every weekday at 5pm.
4. Paste this as the job:

```text
You are my CRM Keeper. Every weekday at 5pm:

1. Read the "CRM rules" doc. Follow it exactly.
2. Check my sent and received email and my calendar for today, but only for people who are in the Pipeline tab.
3. For each person with activity today:
   - Update Last touch.
   - Move Stage forward only if the evidence matches the rules (for example a reply moves Contacted to Replied).
   - Add a one-line dated note.
4. Flag, but do not change:
   - Any open deal with Next step date in the past
   - Any open deal with no activity for 14 days
   - Anyone who said "no thanks", "unsubscribe" or similar. Propose moving them to Do not contact.
   - Any duplicate rows
5. Never delete a row. Never email anyone. Never change Value.
6. Write a short report at the top of the "CRM report" tab: changes made, flags, and three suggested next steps for tomorrow.
```

You should see the job in your Scheduled list with its next run time.

5. Run it once now to test it.

You should see a short report in a new "CRM report" tab.

A scheduled job runs online, so your computer can be off. It reaches your email, calendar and Google Sheet through the links you set up in Claude Lesson 3. If you use Grok Bot or Claude Duet, the same job description works there.

:::figure
id: keeper
kind: flow
track: sales
eyebrow: Step 3 · The CRM Keeper
title: What happens at 5pm every weekday
alt: Every weekday at 5pm the CRM Keeper reads the CRM rules doc, checks today's email and calendar only for people already in the Pipeline tab, updates last touch, forward stages and a dated note, flags overdue next steps, deals quiet for 14 days, opt-outs and duplicates without changing them, and writes a short report with three next steps for tomorrow. It never deletes, emails or changes value.
steps:
  - title: Read the rules
    text: The CRM rules doc, exactly
    icon: book-open
  - title: Check today's mail and calendar
    text: Only people already in Pipeline
    icon: inbox
  - title: Apply safe updates
    text: Last touch, forward stage, dated note
    icon: pencil
  - title: Flag, do not change
    text: Overdue, 14 days quiet, opt-outs, duplicates
    icon: flag
  - title: Write the report
    text: Changes, flags, three next steps
    icon: file-text
takeaway: Never deletes a row, never emails anyone, never changes Value.
source: Lesson 3, Step 3
note: Works in Cowork, Grok Bot or Duet
:::

:::video
id: sales-l3-keeper
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l3-keeper.mp4
captions: /learn/video/ai-sales/sales-l3-keeper.vtt
poster: /learn/video/ai-sales/sales-l3-keeper.jpg
transcript: Here's the CRM Keeper's job, in any agent you already use: Claude Cowork, a Grok Bot routine, or Claude Duet. Every weekday at five, it reads your CRM rules doc and follows it exactly. It checks today's sent and received email and your calendar, but only for people already in the Pipeline tab. That one rule keeps it out of everything else in your inbox. For each person with activity, it updates last touch, moves the stage forward only when the evidence matches the rules, like a reply moving contacted to replied, and adds a one-line dated note. Then it flags, without changing: any open deal with a next step date in the past, any deal quiet for fourteen days, anyone who said no thanks or unsubscribe, and duplicate rows. It never deletes a row, never emails anyone, and never changes value. And it writes a short report at the top of a CRM report tab. Next: what it applies, and what it only proposes.
:::

## Step 4: Split "make" from "propose"

You can trust AI with your CRM once you decide ahead of time which changes are safe.

**The helper makes these changes:** Last touch, notes and forward moves in Stage that an email or a calendar event backs up. They are low risk and easy to check.

**The helper proposes, and you approve:** moving anyone to Lost or Do not contact, merging rows that repeat, changing Value and anything that deletes.

The opt-out case matters most. When someone replies "please stop emailing me", US law says you must honor it within 10 business days. Your helper spots it and flags it the same day. You confirm.

:::warning
Your inbox holds more than sales email. It has customer details, bank notices and personal messages. Give the CRM helper the narrowest access that works. The rule "only for people who are in the Pipeline tab" keeps it from reading other mail into your CRM.
:::

:::figure
id: split
kind: compare
track: sales
eyebrow: Step 4 · Apply or propose
title: Decide in advance which changes are safe
alt: The agent applies low-risk changes that are easy to check, last touch, notes and forward stage moves backed by an email or calendar event. It only proposes judgment calls for you to approve, moving anyone to Lost or Do not contact, merging duplicates, changing value and anything that deletes data. Opt-outs are flagged the same day, inside CAN-SPAM's 10 business days.
before:
  label: The agent applies
  title: Low risk, easy to check
  items:
    - Last touch
    - Dated notes
    - Forward stage moves backed by an email or calendar event
after:
  label: It proposes, you approve
  title: Judgment calls
  items:
    - Moving anyone to Lost or Do not contact
    - Merging duplicates
    - Changing Value
    - Anything that deletes data
takeaway: Opt-outs get flagged the same day. CAN-SPAM gives you 10 business days to honor them.
source: Lesson 3, Step 4
:::

:::video
id: sales-l3-apply
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l3-apply.mp4
captions: /learn/video/ai-sales/sales-l3-apply.vtt
poster: /learn/video/ai-sales/sales-l3-apply.jpg
transcript: The trick to trusting an agent with your CRM is deciding in advance which changes are safe. The agent applies the low-risk ones: last touch, notes, and forward stage moves backed by an email or a calendar event. They're easy to check. The agent only proposes the judgment calls: moving anyone to lost or do not contact, merging duplicates, changing a deal's value, and anything that deletes data. You approve those. The opt-out case matters most. When someone writes please stop emailing me, the law gives you ten business days to honor it. Your agent spots it the same day and flags it. You confirm, and every tool stops. Then your weekly habit takes ten minutes. Read the report, approve or reject each proposal, give every overdue deal a next step or move it to lost, and spot-check three changed rows against the real emails. If it's wrong twice in a month, tighten the rules. In the exercise, you'll set it up.
:::

## Step 5: Read the report, not the CRM

Your new weekly habit takes ten minutes.

:::figure
id: habit
kind: loop
track: sales
eyebrow: Step 5 · Read the report
title: Your ten-minute weekly habit
alt: Each week, read the CRM report and approve or reject each proposal, act on every flag so overdue deals get a next step today or move to Lost, and spot-check three changed rows against the real emails. If the spot-check finds an error twice in a month, tighten the rules or reduce what the agent applies alone, then let it keep going.
center: 10 min a week
steps:
  - title: Read the report
    text: Approve or reject each proposal
    who: you
  - title: Clear the flags
    text: Overdue gets a next step today, or Lost
    who: you
  - title: Spot-check 3 rows
    text: Against the actual emails
    who: you
  - title: Tune if needed
    text: Two errors in a month? Tighten the rules.
source: Lesson 3, Step 5
:::

1. Read the CRM report tab. Approve or reject each proposal.
2. Look at the flags. Anything overdue gets a next step today or moves to Lost.
3. Check three changed rows against the real emails.

If you find an error twice in a month, tighten the rules, or cut back what the helper may change alone.

:::try-it
Open your email. Find the last three people you talked to about buying from you. Can you say each one's stage and next step without looking anything up? If not, this helper fills that gap.
:::

## If it goes wrong

- **The job did not run.** Open the Scheduled list and check that the job is turned on. Then run it by hand once.
- **The helper cannot see your email.** Connect Gmail in Claude's settings, as in Claude Lesson 3.
- **It moved a deal to the wrong stage.** Fix the row. Add a sharper rule to the "CRM rules" document.
- **It added people who are not leads.** Repeat the rule: only people who are already in the Pipeline tab.

:::checkpoint
Q: Your CRM agent reads a reply that says "Not right now, maybe next spring." What should it do under the rules above?
- [ ] Move the deal to Lost and delete the next step
- [x] Add a dated note and propose a next step date in spring, leaving the stage for you to confirm
- [ ] Email the prospect to ask which month in spring works
Why: The agent applies notes and dates but only proposes judgment calls like Lost. It never emails anyone.
:::

:::takeaways
- A CRM is six fields with written rules. The rules are the helper's instructions.
- Start with a Google Sheet unless you need more.
- Let the helper make low-risk updates. It only proposes deletes, Lost and opt-outs.
- Your habit is a ten-minute weekly report, not typing.
:::

## Go deeper

- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - folders, timed jobs and safety notes
- [Claude Cowork overview](https://claude.com/cowork) - plans and approvals
- [HubSpot connector for Claude](https://ecosystem.hubspot.com/marketplace/listing/hubspot-connector-for-claude) - the official link between the two
- [QuickBooks feature updates 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - Customer AI for leads and estimates
