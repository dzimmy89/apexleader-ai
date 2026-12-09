---
module: 1
lesson_number: 0
course: ai-sales
template: v3
checked: 2026-12
needs: ai-basics/3
pairs: ai-marketing/0, ai-accounting/0
---

# Lesson 0: Never Lose a Lead: A Follow-Up List in a Spreadsheet

:::key-concept
Most lost jobs are not lost on price. They are lost because nobody followed up. One simple list of every lead, with a next step and a date, fixes that. Claude helps you build it and writes the follow-up messages.
:::

:::figure
id: map
kind: lessonmap
eyebrow: AI Sales · Starter lesson · before Lesson 1
title: From leads in your head to a list that reminds you
alt: You start with leads scattered across texts, emails and scraps of paper. The lesson has you set up a six-column spreadsheet, put in every open lead, and use Claude to write a follow-up for each one that is waiting. You finish with one list, a next step and date on every row, and a ten-minute routine twice a week.
start:
  title: Leads in your head
  text: Texts, emails, a note on the dash. Some get forgotten.
steps:
  - title: Make a six-column list
    text: Name, contact, job, stage, next step, date
  - title: Put in every open lead
    text: From the last 60 days
  - title: Write the follow-ups
    text: Claude drafts, you send
end:
  big: No lead forgotten
  text: Ten minutes, twice a week.
source: AI Sales, Lesson 0
:::

## What you'll be able to do

- Keep every lead in one list
- Give each lead a next step and a date
- Have Claude write a follow-up for each one that is waiting
- Run a ten-minute check twice a week

## Before you start

You need:

- A free Google account, for Google Sheets. Excel works too.
- Your Claude account
- Your texts and emails from the last 60 days
- About 20 minutes

Nothing to pay.

## Why a list beats your memory

Think about the last quote you sent that got no reply. Did you follow up? Twice?

Most owners don't, because they are busy on the next job. The customer has not said no. They got busy too. A short, friendly nudge a few days later wins a lot of those jobs.

A list makes the nudge happen.

## Step 1: Make the list

1. Go to **sheets.google.com** and click **Blank spreadsheet**.
2. Name it **Leads**.
3. In the first row, type these six headings, one in each box:

| Name | Phone or email | Job | Stage | Next step | Date |
|---|---|---|---|---|---|

That's the whole thing.

For **Stage**, use only these five words: **New**, **Quoted**, **Waiting**, **Won**, **Lost**.

## Step 2: Put in every open lead

1. Scroll back through 60 days of texts, emails and voicemails.
2. For each person who asked about work, add one row.
3. Fill in all six boxes. If there is no next step, write "Follow up" and give it tomorrow's date.

A food truck bookkeeper's row: Dana, her email, monthly books for one truck, Quoted, follow up, Thursday. A contractor's row: the Lees, their phone, paver patio about 400 square feet, Quoted, follow up, Friday.

You should now see a list of every job that could still happen.

:::figure
id: stages
kind: flow
eyebrow: The five stages
title: Where a lead is, and what you do next
alt: A lead moves through stages. New means reply the same day. Quoted means follow up in three days. Waiting means nudge again in a week. Then it is Won, so book the job, or Lost, so note why and move on.
steps:
  - title: New
    text: Reply the same day
  - title: Quoted
    text: Follow up in three days
  - title: Waiting
    text: Nudge again in a week
  - title: Won or Lost
    text: Book the job, or note why and move on
source: AI Sales, Lesson 0
:::

## Step 3: Let Claude write the follow-ups

1. In your sheet, select the rows where the stage is Quoted or Waiting. Copy them.
2. Open Claude and start a **new chat**.
3. Paste the rows, then type:

```text
These are leads I quoted and have not heard back from.
I run [business] in [town].
Write a short follow-up text for each one. Friendly, no pressure.
Use their name and the job. Ask one easy question they can answer
with yes or no. Under 40 words each.
Do not mention a price unless it is in my notes.
```

You should see one short message for each row.

## Step 4: Send, then update the list

1. Read each message. Check the name and the job.
2. Send it yourself, from your phone, as a text or email.
3. Back in the sheet, change **Next step** to "Nudge again" and move the **Date** one week out.

When a lead says yes, change the stage to Won. When they say no, change it to Lost and add why in the job box. Those "whys" are worth reading every few months.

## The twice-a-week routine

Pick two times. Monday and Thursday at lunch works well.

1. Open the sheet. Sort by the Date column.
2. Look at every row dated today or earlier.
3. Do the next step, or have Claude draft it.
4. Give the row a new date.

Ten minutes. That is your whole sales system for now.

## If it goes wrong

- **The list feels like too much work.** Add only leads from the last two weeks. A short true list beats a long stale one.
- **You forget to open it.** Put the two times in your phone calendar with an alarm.
- **The follow-ups sound pushy.** Say: "Softer. One sentence shorter. No 'just checking in'."
- **A lead goes quiet after three tries.** Mark it Lost and write "no reply". Let it go. You can check back in six months.

:::checkpoint
Q: You sent a quote on Monday. It is now Thursday and you have heard nothing. What does your list tell you to do?
- [ ] Wait until they call
- [x] Send a short, friendly follow-up today and set a new date a week out
- [ ] Lower the price
Why: Quoted leads get a follow-up in three days. Most have not said no. They got busy. A nudge wins many of them.
:::

:::takeaways
- Most lost jobs are lost for lack of a follow-up
- One list, six columns, five stages
- Every row has a next step and a date
- Claude drafts the nudge, you check it and send it
:::
