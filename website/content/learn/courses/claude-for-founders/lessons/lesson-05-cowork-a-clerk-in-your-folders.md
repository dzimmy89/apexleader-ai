---
module: 1
lesson_number: 5
course: claude-for-founders
template: v3
checked: 2026-12
needs: claude-for-founders/3
pairs: ai-accounting/2, claude-code/0
---

# Lesson 5: Cowork: A Clerk in Your Folders

:::key-concept
Claude can do a whole job on your files, not just answer a question. It plans the steps, reads and renames files, builds a spreadsheet and hands back the result. This used to be a separate mode called Cowork. Now it is part of Claude. Give it one folder and one clear finish line, and it works like a careful clerk you supervise.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude for Founders · Lesson 5 of 5
title: From hours of file chores to a clerk you supervise
alt: Founders lose hours renaming downloads and merging notes into reports. The lesson starts a Cowork task with one folder and one finish line, writes folder instructions, picks a permission mode, and schedules recurring work while knowing what it can reach. You finish with clerk jobs done end to end, inside boundaries you set.
start:
  title: Hours of file chores
  text: Renaming, merging notes, building spreadsheets by hand.
steps:
  - title: One folder, one finish line
    text: Review the plan before it runs
  - title: Pick a permission mode
    text: Manual first, Auto when checked
  - title: Schedule it
    text: Knowing what it can reach
end:
  big: 1 clerk
  text: Whole tasks done while you work on something else. Nothing deleted or sent without you.
source: Claude for Founders, Lesson 5
:::

## What you'll be able to do

- Give Claude one folder on your computer to work in
- Ask for a whole job with a clear finish line
- Choose how often it must ask before acting
- Set a job to run every week

## Before you start

You need:

- A paid Claude plan. Pro, at $20 a month, is enough. File jobs are not on the free plan.
- The Claude app on a Mac or Windows computer
- A new folder with five harmless files in it. Old drafts, screenshots, notes.
- About 14 minutes

Do not use a folder with tax records, ID documents or customer details for this lesson.

## Why this matters

Owners lose hours to file chores: renaming downloads, merging notes into a report, turning a pile of documents into a spreadsheet. These are perfect jobs for a clerk.

Because Claude works on your real files here, it also needs the clearest limits of any lesson in this course.

## How it works

:::figure
id: where
kind: org
eyebrow: What Cowork is in December 2026
title: Tasks run in the cloud, your folders stay home
alt: Since October 6, 2026, Cowork tasks on Pro and Max run on Anthropic's servers and keep going when you close your laptop. Your folders stay on your computer. Claude reaches only the folders you connect, through the Claude Desktop app while it is open, fetching a copy of just the file a task needs. Connectors and cloud files are reachable any time. Cowork needs a paid plan.
top:
  title: A Cowork task
  text: Runs in the cloud on paid plans, keeps going when your laptop closes
  icon: cloud
nodes:
  - role: Local
    name: Connected folders
    text: Only through the desktop app, while it's open
    gate: App open
    tone: signal
  - role: Cloud
    name: Connectors and cloud files
    text: Gmail, Drive and the rest, any time
    gate: Always
  - role: Not reachable
    name: Everything else on your computer
    text: Only folders you connect
    gate: Never
    tone: muted
takeaway: Need everything to stay on your machine? Use Claude Code in the desktop app instead.
source: Claude help center, Cowork on web, desktop and mobile
asof: December 2026
:::

- **The work runs on Anthropic's computers.** So a job keeps going if you close your laptop.
- **Your folders stay on your computer.** Claude reaches only the folders you connect, through the Claude app, and only while the app is open. It fetches a copy of a file when it needs one.
- **You can check in from anywhere.** Start a job at your desk and look at it on your phone.

You may still see the name "Cowork" in Anthropic's help pages. If your app still shows separate **Chat** and **Cowork** buttons, update it.

## Your first job: one folder, one finish line

The best jobs say exactly what should exist at the end. Compare these two.

:::figure
id: finishline
kind: compare
eyebrow: Your first task
title: Name the finish line, not the chore
alt: Clean up my files gives Cowork no finish line. A good task names the folder, the renaming pattern YYYY-MM-DD_source_topic, the subfolders Clients, Marketing, Admin and Unsure, the index spreadsheet it should produce with old name, new name, folder and summary, and the rule do not delete anything.
before:
  label: No finish line
  title: '"Clean up my files."'
  items:
    - Which folder? Which pattern?
    - What should exist when it's done?
after:
  label: A clear finish line
  title: One folder, named results
  items:
    - Rename as YYYY-MM-DD_source_topic
    - Sort into Clients, Marketing, Admin, Unsure
    - Build index.xlsx with a summary per file
    - Do not delete anything
source: Lesson 5, Your first task
:::

```text
Clean up my files.
```

```text
In the folder "Cowork Inbox", look at every file. Rename each one as
YYYY-MM-DD_source_topic. Use the date in the document if there is one.
Move them into folders: Clients, Marketing, Admin, Unsure.
Then make a spreadsheet called index.xlsx that lists the old name, the
new name, the folder and a one-line summary of each file.
Do not delete anything.
```

Now do it:

1. On your Desktop, make a folder called **Cowork Inbox** and put your five harmless files in it.
2. Open the Claude app on your computer and start a new chat.
3. Connect the **Cowork Inbox** folder. Look for the folder button near the typing box. Connect only this one folder.
4. Under the typing box, set the mode to **Manual**. The next section explains why.
5. Paste the second request above and press Enter.
6. Claude shows you a plan. Read it. If something is not what you meant, say so.
7. Click **Allow** for each step. Watch the first few.

You should see your five files renamed and sorted into folders, and a new file called index.xlsx.

## Standing rules for a folder

Each connected folder can have **folder instructions**. They are standing rules for any job in that folder.

```text
This folder holds working files for Rolling Ledger.
- File names: YYYY-MM-DD_source_topic, lower case, hyphens not spaces.
- Never delete files. Move anything you're unsure about to /Unsure.
- Client files go in /Clients/<truck-name>/.
- Reports go in /Reports/ as Word files.
```

A contractor's folder might say: one folder per job address, photos in Before, During and After, quotes as PDFs.

## How often it must ask

You choose a mode before you start. You can change it or stop Claude at any time.

:::figure
id: modes
kind: picker
eyebrow: Permission modes
title: How much rope to give
alt: Manual asks before each action and suits first runs, sensitive folders and email or web tasks. Auto, the default on Pro, Max and Team, acts alone while safety checks block risky actions, for routine work in a checked folder. Skip has no prompts or checks and is almost never right. Every mode asks before permanently deleting files.
question: Have you checked this folder, and does the task touch email, the web or money?
options:
  - name: Manual
    tag: Start here
    when: First runs, sensitive folders, email or the web
    text: Claude asks before each action
  - name: Auto
    tag: Default on Pro, Max, Team
    when: Routine file work in a folder you've checked
    text: Safety checks review and block risky actions
  - name: Skip
    tag: Almost never
    when: Fully trusted work, nothing to lose
    text: No prompts and no automatic checks
takeaway: In every mode, Claude asks before permanently deleting files on your computer.
source: Claude help center, Get started with Cowork
:::

| Mode | What happens | Use it when |
| --- | --- | --- |
| Manual | Claude asks before each action. You click Allow or Deny | First runs. Anything that touches email or the web |
| Auto | Claude acts on its own. Safety checks block risky actions | Routine file work in a folder you have checked |
| Skip | No questions and no checks | Almost never |

Whatever the mode, Claude asks before it deletes a file for good. Your connector settings from Lesson 3 still apply.

:::warning
Do not connect folders with money records, ID documents, passwords or customers' personal details until you have tested this on safe files. Work on copies. Keep a backup. Use Manual for anything that sends a message or touches money.
:::

## Good clerk jobs

```text
Read every Word file and PDF in /Customer Calls. Write a two-page report:
the top 5 problems customers mention, the top 5 objections, the exact
phrases they used, and 3 changes to our offer to think about.
Save it as /Reports/call-themes.docx. Quote only what is in the files.
```

```text
Combine the sheets in /Leads into one spreadsheet. Remove exact duplicates.
Add a column for which file each row came from. Flag rows with no email.
Save it as /Leads/leads-clean.xlsx. Do not contact anyone.
```

## Set a job to repeat

1. In the bar on the left, click **Scheduled**. Or type /schedule in a chat.
2. Describe the job and when it should run.

A good first one:

```text
Every Monday at 8am: search my Gmail for customer emails from the last
7 days that I haven't answered. Write a one-page brief: who, what they
need, and a suggested reply for each. Draft only. Do not send anything.
```

You should see the job in the Scheduled list with its next run time.

:::figure
id: schedule
kind: table
eyebrow: Schedule it
title: What a scheduled task can reach, and when
alt: Scheduled tasks run in the cloud, so your computer can be off. Connectors like Gmail and cloud files are always reachable. Local folders are reachable only while the Claude Desktop app is open on your computer. A nightly task that reads a laptop folder fails when the app is closed, so pair schedules with connectors or cloud files, or keep the app running.
columns: Source | Reachable by a scheduled task?
rows:
  - Gmail, Calendar and other connectors | Yes, any time
  - Cloud files | Yes, any time
  - A folder on your laptop | Only while the desktop app is open
highlight: A folder on your laptop
action: 'A good first schedule: Monday 8am, a draft-only brief of unanswered customer emails.'
source: Lesson 5, Schedule it
:::

One catch. A scheduled job runs even when your computer is off, but then it can't reach folders on that computer. So use schedules for jobs that work through connectors, such as Gmail. Or leave the app open.

## Five habits

:::figure
id: habits
kind: checklist
eyebrow: Safety habits that scale
title: Five habits for every Cowork task
alt: Five Cowork habits. Start narrow with one folder in Manual mode, then widen. Name the finish line, the files that should exist at the end. Forbid what you fear in the prompt, do not delete, send or contact anyone. Watch for injection, stopping any task that proposes something you did not ask for. And read Anthropic's guidance before turning on computer use, which skips the permission checks other tools have.
items:
  - title: Start narrow
    text: One folder, Manual mode, then widen
    status: pass
  - title: Name the finish line
    text: Exactly which files should exist at the end
    status: pass
  - title: Forbid what you fear
    text: '"Do not delete." "Do not send." "Do not contact anyone."'
    status: pass
  - title: An action you didn't ask for
    text: Possible injection. Stop the task.
    status: fail
  - title: Computer use
    text: Skips the checks other tools have. Read the guidance first.
    status: ask
source: Lesson 5, Safety habits that scale
:::

- **Start narrow.** One folder, Manual mode. Widen later.
- **Name the finish line.** Say which files should exist at the end.
- **Forbid what you fear.** "Do not delete." "Do not send." "Do not contact anyone."
- **Watch for hidden instructions.** Files and web pages can carry them, as you saw in Lesson 3. If Claude proposes something you didn't ask for, stop the job.
- **Leave computer use off for now.** It lets Claude click and type on your screen. It is a beta and skips some of these checks.

:::try-it
Run the Cowork Inbox job above in Manual mode. Say Deny to one step on purpose and see what Claude does next.
:::

## If it goes wrong

- **You can't connect a folder.** You are in the web browser. Folders need the Claude app on your computer. Download it at claude.com/download.
- **It asks you to upgrade.** File jobs need a paid plan.
- **It did something to the wrong files.** Stop the job. Nothing is deleted without asking, so look in the folders it made. Next time connect a smaller folder.
- **A scheduled job keeps failing.** It needs a folder on your computer and the app was closed. Keep the app open, or change the job to use connectors only.
- **The plan it shows is not what you meant.** Say so before you allow anything. "Don't rename the PDFs. Only sort them."

:::checkpoint
Q: You set a job to read a folder on your laptop every night. It keeps failing. What is the most likely reason?
- [ ] Scheduled jobs only run on the most expensive plan
- [x] The Claude app was closed, so the job could not reach the folder on your laptop
- [ ] Claude cannot read files
Why: The work runs on Anthropic's computers and reaches your folders only through the app while it is open. For jobs that run while you sleep, use connectors or keep the app open.
:::

:::takeaways
- Claude can do whole file jobs: plan, read, rename, build, hand back
- Give it one folder, standing rules and a clear finish line
- Start in Manual. Use Auto for routine work you have checked. Avoid Skip
- Keep sensitive files out, and forbid deletes and sends in the request
:::

## Go deeper

- [Claude Cowork and chat are one Claude](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude) - what changed when the two were joined
- [Get started with Claude Cowork](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) - plans, folders, modes and scheduling
- [Use Claude Cowork safely](https://support.claude.com/en/articles/13364135-use-claude-cowork-safely) - risks and good habits
