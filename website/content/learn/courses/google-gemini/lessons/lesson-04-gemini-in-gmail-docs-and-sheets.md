---
module: 1
lesson_number: 4
course: google-gemini
template: v3
checked: 2026-12
needs: google-gemini/1
pairs: ai-accounting/4, ai-sales/3
---

# Lesson 4: Gemini in Gmail, Docs and Sheets

:::key-concept
The fastest AI help is the kind you get without leaving your work. Gemini sits inside Gmail, Docs and Sheets. It can read the email, document or spreadsheet in front of you, plus related files in your Drive. Use it to sum up, draft and sort. Then you review and send.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 4 of 5
title: From copy-and-paste chatbots to help inside your work
alt: Copying text into a separate chatbot and pasting answers back is slow and leaks context. The lesson checks which accounts get Gemini inside Gmail, Docs and Sheets, then summarizes threads and drafts replies in Gmail, turns notes and Drive files into first drafts in Docs, and builds tables and classifies messy data with the AI function in Sheets. A 20-minute job becomes a 3-minute review.
start:
  title: Copy, paste, repeat
  text: Slow, and context leaks.
steps:
  - title: Gmail
    text: Summaries and drafts
  - title: Docs
    text: Notes to first draft
  - title: Sheets
    text: Tables and the AI function
end:
  big: 3 minutes
  text: A 20-minute job becomes a review. You stay the editor.
source: Google Gemini, Lesson 4
:::

## What you'll be able to do

- Check which of your accounts has Gemini inside Gmail, Docs and Sheets
- Sum up long email threads and draft replies that sound like you
- Turn notes and Drive files into a first draft in Docs
- Use Gemini in Sheets to build tables and sort messy data

## Before you start

You need:

- A Google account on a plan that includes Gemini in these apps. See the next section.
- One long email thread, some notes and a list of data to practice on
- About 40 minutes

## Why this matters

Most of your week is email, documents and spreadsheets.

Copying text into a separate chatbot and pasting the answer back is slow. Gemini inside the apps already sees the thread, the doc or the sheet. A 20-minute job becomes a 3-minute review.

You stay the editor. Gemini writes the first draft.

## Who gets it

Gemini in Gmail, Docs and Sheets comes with:

- **Google Workspace business plans.** It is built in for your business email address. Some features need higher plans.
- **Personal Google AI plans.** Google lists Gemini in Gmail on AI Plus, and Gmail, Docs and more on AI Pro and Ultra.

If you do not see the Gemini button, check your plan on the [Google AI plans page](https://gemini.google/subscriptions/). On Workspace, check that Gemini is not turned off in the Admin console.

## Step 1: Gmail, get through the inbox faster

**Sum up a thread.**

1. Open a long thread.
2. Click the Gemini button at the top right. A side panel opens.
3. Ask for a summary. Then paste a follow-up like this:

```text
What exactly is this client asking me to do, and by when?
List any open questions I haven't answered yet.
```

You should see a short summary and a list of what is still open.

**Draft a reply.**

4. In a reply window, open Gemini's writing help. Give it the facts, not just the mood:

```text
Reply yes to the Thursday 2pm call, but say I need their last 3 bank statements before then.
Keep it friendly and under 80 words.
```

5. Read the draft. Fix anything wrong. Then send it yourself.

**Ask about your inbox.**

6. In the side panel, ask across many emails:

```text
Find emails from the last 30 days where a customer asked about pricing. List sender, date and what they asked.
```

Read every draft before you send. Gemini can get names, dates and amounts wrong. It does not know what you promised on the phone.

:::figure
id: gmail
kind: table
eyebrow: Gmail
title: Three inbox jobs, three prompts
alt: In Gmail, summarize a long thread from the Gemini side panel and ask what the client wants and by when. Draft a reply by giving the facts, yes to Thursday at 2pm but send three bank statements first, under 80 words. Ask across the inbox to list customers who asked about pricing in 30 days. Read every draft, because Gemini can get names, dates and amounts wrong.
columns: Job | Prompt
rows:
  - Summarize a thread | What is this client asking, and by when?
  - Draft a reply | Yes to Thursday 2pm, but I need 3 bank statements first. Under 80 words.
  - Ask the inbox | Customers who asked about pricing in the last 30 days
takeaway: Read every draft. Gemini doesn't know what you promised on the phone.
source: Lesson 4, Gmail
:::

## Step 2: Docs, from notes to first draft

Gemini in Docs can write from a request and pull in your Drive files. Use it for proposals, welcome guides and how-to documents.

1. Open a new Google Doc.
2. Open Gemini and paste this, with your own file names:

```text
Using @Client onboarding notes and @Service description, draft a one-page welcome guide for a new client.
Sections: what happens in week 1, what I need from you, how to reach me, what we don't do.
Plain language, short paragraphs.
```

Typing @ lets you point at a file. If @ does not work for you, open the file and attach it in the side panel.

You should see a one-page draft built from your two files.

:::figure
id: docs
kind: annotated
eyebrow: Docs
title: From two Drive files to a client welcome guide
alt: In Docs, a prompt references two Drive files with @, Client onboarding notes and Service description, and asks for a one-page welcome guide. It names four sections, week 1, what I need from you, how to reach me and what we don't do, and sets the style, plain language and short paragraphs. If @ doesn't work in your version, attach the files in the side panel.
lang: text
code: |
  Using @Client onboarding notes and @Service description, [1]
  draft a one-page welcome guide for a new client. [2]
  Sections: week 1, what I need from you, how to reach me, what we don't do. [3]
  Plain language, short paragraphs. [4]
notes:
  - title: '@ your Drive files'
    text: The real source, not Gemini's memory.
  - title: One page
    text: A length you can review fast.
  - title: Named sections
    text: The shape you want, in order.
  - title: Your style
    text: For a client, not an accountant.
source: Lesson 4, Docs
:::

3. Tidy it with short requests like these:

- "Make this section shorter and clearer for someone who is not an accountant."
- "Turn these notes into numbered steps with a checklist at the end."
- "Proofread for spelling. Do not change my voice."

## Step 3: Sheets, tables and messy data

Sheets is where Gemini saves the most time, because most of your data starts messy.

**Build a table from a description.**

1. Open a new Google Sheet.
2. In the Gemini side panel, paste this:

```text
Create a lead tracker with columns: name, business, city, source, first contact date, status (dropdown: new, contacted, call booked, won, lost), next step, notes.
```

You should see a table with those columns.

**Sort text with the AI function.**

Sheets has an AI function that you type in a cell, like a formula. It runs your request on each row.

3. Put customer messages in column B.
4. In cell C2, type this:

```text
=AI("Classify this message as one of: pricing question, booking request, complaint, other. Reply with the category only.", B2)
```

5. Fill it down the column.
6. Check ten rows by hand.
7. Filter or count by category.

You should see a label next to every message.

:::figure
id: sheets
kind: flow
eyebrow: Sheets
title: Messy messages to counted categories
alt: Paste customer messages into column B. In C2 write the AI function asking Gemini to classify the message as a pricing question, booking request, complaint or other, replying with the category only. Fill it down the column, then filter or count by category. Check a sample of rows by hand before trusting the totals.
steps:
  - title: Messages in column B
    icon: table
  - title: =AI(...) in C2
    text: Pricing, booking, complaint, other
    icon: sparkles
  - title: Fill down
    icon: arrow-down-to-line
  - title: Count by category
    icon: chart-column
  - title: Check a sample by hand
    icon: search-check
    who: you
source: Lesson 4, Sheets
:::

**Ask questions about the sheet.**

```text
Which lead source brought the most "won" customers this quarter? Show me the numbers and suggest a chart.
```

## What is new across apps

Google keeps moving Gemini from "helper in one app" to "assistant across apps". In September 2026 it said you can create content and schedule events across Workspace from whichever app you are in. In October 2026 it said you will be able to @mention Gemini in Gmail, Docs, Sheets, Slides and Chat to hand it bigger jobs. Lesson 5 covers that.

These features arrive bit by bit. If one is not in your account yet, it is probably still on its way.

:::figure
id: cross
kind: timeline
eyebrow: The newer cross-app features
title: From helper in one app to assistant across apps
alt: In September 2026 Google announced creating content, scheduling events and coordinating tasks across Workspace from whichever app you're in. On September 30 it announced skills, reusable instructions rolling out to Workspace apps. In October 2026 it announced you'll be able to @mention Gemini in Gmail, Docs, Sheets, Slides and Chat to hand it bigger jobs. Features arrive gradually, some in preview.
items:
  - when: September
    title: Work across apps from any app
    text: Content, events, tasks
  - when: Sep 30
    title: Skills announced
    text: Rolling out to Workspace apps
  - when: October
    title: '@mention Gemini anywhere'
    text: Bigger jobs, Lesson 5
takeaway: Not in your account yet? It's probably still rolling out.
source: Lesson 4, The newer cross-app features
:::

:::try-it
Open the longest unread thread in your inbox. Ask Gemini: "Summarize this in three bullets and tell me what reply is needed." Have it draft the reply. Edit one sentence before you send.
:::

:::warning
Gemini drafts. You send. Anything that leaves the business, such as an email, a proposal or a quote, needs your review and your click. Do not let a draft go out with a price, date or promise you have not checked.
:::

## If it goes wrong

- **There is no Gemini button.** Your plan may not include it, or it is turned off in the Admin console.
- **The reply has a wrong date or amount.** Give Gemini the facts in your request. Always read before you send.
- **The AI function shows an error.** Check the quotation marks and the cell name. See the [Sheets help center](https://support.google.com/docs/) for its limits.
- **The labels look wrong.** Make the categories clearer in your request and fill down again.

:::checkpoint
Q: You have 300 customer messages pasted into column B of a sheet and want to know how many are complaints. What's the best approach?
- [ ] Paste all 300 messages into a chat and ask for a count
- [x] Use the AI function to label each row, spot-check some labels, then count with a filter or pivot
- [ ] Ask Gemini in Gmail to search your inbox for the word "complaint"
Why: Row-by-row labeling keeps every result visible and checkable, and the count comes from the sheet, not from the AI's estimate.
:::

:::takeaways
- Gemini in Gmail, Docs and Sheets comes with Workspace business plans and higher personal plans.
- Gmail: sum up, find and draft. Then you review and send.
- Docs: give it your Drive files with @ and a clear outline.
- Sheets: build tables from a description and label messy data with the AI function. Then check a sample.
:::

## Go deeper

- [Google Workspace Updates: Create content, schedule events, and coordinate tasks across Workspace](https://workspaceupdates.googleblog.com/2026/09/create-content-schedule-events-and-coordinate-tasks-across-Workspace-regardless-of-what-app-you-are-in.html) - the September 2026 update
- [New ways to create faster with Gemini in Docs, Sheets, Slides and Drive](https://blog.google/products-and-platforms/products/workspace/gemini-workspace-updates-march-2026/) - Google's March 2026 update
- [Google AI plans](https://gemini.google/subscriptions/) - which personal plans include Gemini in Gmail and Docs
- [Introducing skills in the Gemini app and Workspace](https://workspaceupdates.googleblog.com/2026/09/skills-gemini-app-workspace.html) - which Workspace plans get skills
