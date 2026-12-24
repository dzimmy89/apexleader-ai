---
module: 1
lesson_number: 5
course: claude-for-founders
template: v3
---

# Exercise 5: Hand Cowork a Real Filing Job and a Weekly Brief

:::key-concept
At the end a messy folder on your computer is clean. The files are renamed and sorted, with a spreadsheet that lists them and a short report. You also have a brief of your inbox that runs every Monday and only drafts.
:::

**Time:** 30 minutes · **You'll need:** A paid Claude plan (Pro, Max or Ultra), the Claude Desktop app, 10 to 20 business files with nothing sensitive in them, Gmail connected from Exercise 3 · **Builds on:** Lesson 5

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a folder of unsorted files and customer emails you check by hand. You finish with a backed-up Cowork Inbox renamed and sorted, an index spreadsheet and a one-page themes report, at least one step you denied and explained, and a draft-only Monday brief scheduled and run once.
before:
  label: Where you start
  title: Unsorted files, unread emails
  items:
    - 10 to 20 non-sensitive files
    - Gmail connected from Exercise 3
after:
  label: What you'll have
  title: A clerk on a schedule
  items:
    - Files renamed and sorted, nothing deleted
    - index.xlsx and a one-page themes.docx
    - One step denied, with your reason
    - A draft-only Monday brief, run once
source: Exercise 5
:::

## Warm-up

:::checkpoint
Q: It's your first Cowork run on a new folder. Which permission mode should you pick?
- [x] Manual, so you approve each action and learn how Claude works
- [ ] Skip, so it finishes faster
- [ ] It doesn't matter because Claude never changes files
Why: Manual lets you see and approve every step on a new folder. Move to Auto once you trust the task and the folder.
:::

## Steps

1. **Make the folder.** Call it "Cowork Inbox". Copy in 10 to 20 files: drafts, notes, screenshots, call notes. No bank statements, IDs, passwords or client details.

2. **Back it up.** Copy the whole folder somewhere else before you start.

3. **Connect the folder.** Open the Claude Desktop app and connect "Cowork Inbox". If you see Chat and Cowork, choose Cowork. Set the mode to **Manual**.

   You should see the folder name in the app.

4. **Add folder instructions:**

```text
Working files for my business. Name files YYYY-MM-DD_source_topic in lowercase
with hyphens. Never delete. Move anything unclear to /Unsure. Reports go in
/Reports as .docx. Spreadsheets go in /Reports as .xlsx.
```

5. **Give the job:**

```text
Rename every file in this folder using the folder naming rule. Sort them into
/Clients, /Marketing, /Admin and /Unsure. Create /Reports/index.xlsx with columns:
old name, new name, folder, one-line summary. Then write /Reports/themes.docx:
one page on the recurring themes across these files and 3 suggested next actions.
Do not delete anything. Show me your plan before you start.
```

   You should see a plan before anything moves.

6. **Review the plan.** Correct anything that looks off. Approve steps as they come. Deny at least one step and tell Claude why.

7. **Check the result.** Open index.xlsx and themes.docx. Spot-check five renamed files. Look in /Unsure.

8. **Schedule the Monday brief.** Type `/schedule` or open **Scheduled** in the sidebar. Then send:

```text
Every Monday at 8am: search my Gmail for customer or prospect emails from the
last 7 days that I haven't replied to. Write a one-page brief: who, what they
need, urgency, and a suggested reply. Draft only. Do not send, label or delete.
```

9. **Run it once now.** Start the scheduled job by hand and read what it makes.

   You should see a short brief and drafts, with nothing sent.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: Your 30 minutes, step by step
alt: Four minutes to fill and back up the Cowork Inbox folder, three to connect it in Manual mode, two to add folder instructions, three to give the task and review its plan, eight to approve steps and deny at least one, five to check the index, themes report and Unsure folder, and five to schedule and test the Monday brief.
steps:
  - title: Fill and back up
    text: No statements, IDs or client data
    time: 4 min
  - title: Connect, Manual mode
    text: One folder only
    time: 3 min
    who: you
  - title: Folder instructions
    text: Naming rule, never delete
    time: 2 min
  - title: Task and plan
    text: Show me your plan first
    time: 3 min
  - title: Approve and deny
    text: Deny one step and say why
    time: 8 min
    who: you
  - title: Check the result
    text: Five files, index, themes, Unsure
    time: 5 min
    who: you
  - title: Schedule Monday
    text: Draft only, run it once
    time: 5 min
source: Exercise 5, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **Claude wants to delete a file.** Deny it. The folder rule says never delete. Ask it to move the file to /Unsure.
- **A file got the wrong name.** Tell Claude the right date or topic. It will rename it.
- **The Monday brief did not run.** Scheduled jobs that use a folder need the Claude app open. Leave it open on Monday morning.

## Done when

- [ ] The folder is sorted into subfolders with tidy file names and nothing deleted
- [ ] index.xlsx and themes.docx exist in /Reports and match the files
- [ ] You approved and denied at least one action in Manual mode
- [ ] A weekly draft-only inbox brief is scheduled and has run once

:::coached
**For 1-on-1 coaching clients.** Make Cowork part of your operating rhythm:

1. Pick your messiest real folder (with sensitive files removed) and run the same filing job on it.
2. Design a monthly Cowork task that turns your customer call notes into an offer-improvement report.
3. Write a one-page "Cowork rules" file covering which folders are allowed, default mode, and what always needs approval.

**Bring to your session:** before and after screenshots of the folder, the monthly task prompt, and your Cowork rules.

**Your coach will:**
- Review your folder boundaries and permission choices
- Tighten the scheduled task prompts so they are safe to run unattended
- Help you decide which recurring chores to hand off next
:::

:::figure
id: result
kind: funnel
eyebrow: Example result · Rolling Ledger
title: Ten sample files, sorted and indexed
alt: An illustrative Rolling Ledger run on ten sample files. All ten were renamed with the YYYY-MM-DD_source_topic rule and sorted, four into Clients, three into Marketing, two into Admin and one into Unsure for the founder to decide. Cowork wrote index.xlsx and a one-page themes report, and deleted nothing.
sources:
  - label: Cowork Inbox
    icon: inbox
stages:
  - n: 10
    label: Files renamed
    note: YYYY-MM-DD_source_topic
  - n: 9
    label: Sorted automatically
    note: 4 Clients, 3 Marketing, 2 Admin
  - n: 1
    label: Left in /Unsure
    note: For you to decide
takeaway: index.xlsx and themes.docx written to /Reports. Nothing deleted.
source: Exercise 5, steps 5 to 7
note: Illustrative example
:::

A patio builder could point Cowork at a folder of job photos and supplier quotes, sorted by customer and date.
