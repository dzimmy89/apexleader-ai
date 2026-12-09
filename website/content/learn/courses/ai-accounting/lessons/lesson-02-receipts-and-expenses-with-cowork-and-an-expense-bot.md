---
module: 1
lesson_number: 2
course: ai-accounting
template: v2
checked: 2026-12
needs: ai-accounting/1
pairs: claude-for-founders/5
---

# Lesson 2: Receipts and Expenses With Cowork and an Expense Bot

:::video
id: acct-l2-overview
kind: overview
status: paused
src: /learn/video/ai-accounting/acct-l2-overview.mp4
captions: /learn/video/ai-accounting/acct-l2-overview.vtt
poster: /learn/video/ai-accounting/acct-l2-overview.jpg
transcript: Receipts land in three places: your inbox, vendor websites, and your pocket. Two agents can gather all of them. This is AI Accounting, lesson two: receipts and expenses. In this lesson: one folder, Claude Cowork filing, an Expense Bot for vendor portals, and matching to the bank feed. Start with one Inbox folder and one naming rule: date, vendor, amount. Connect only your Finance folder to Claude Cowork, and it renames each receipt, logs it in a spreadsheet with a suggested category and a confidence score, and files it by month. A Grok Bot called Expense Bot signs in to vendor portals on the third of each month and downloads last month's invoices. You type every password yourself. Then the bank feed becomes the source of truth. The agents match paperwork to it and list the gaps, and they never pay anything. Your part is fifteen minutes a week. First, the folder.
:::

:::key-concept
Receipts pile up in three places: your email, vendor websites, and your pocket. Use Claude Cowork to file and log everything that lands in one folder on your computer, and a Grok Bot "Expense Bot" to collect invoices from vendor websites on a schedule. Your accounting app's bank feed is the source of truth. The agents match paperwork to it and flag gaps. They never pay anything.
:::

:::figure
id: map
kind: lessonmap
track: accounting
eyebrow: AI Accounting · Lesson 2 of 5
title: From a yearly receipt panic to 15 minutes a week
alt: Most founders hunt for receipts in a panic once a year. The lesson sets up one Inbox folder and a naming rule, has Claude Cowork rename, log and file receipts, hires a Grok Bot Expense Bot to download vendor invoices, and matches everything to the bank feed. You finish with paperwork attached within days of each charge and a 15-minute weekly review.
start:
  title: A yearly panic
  text: Receipts in email, vendor sites and your pocket.
steps:
  - title: One folder, one name
    text: YYYY-MM-DD_Vendor_Amount.pdf
  - title: Two agents collect and log
    text: Cowork files, the Expense Bot downloads
  - title: Match to the bank feed
    text: The feed is the source of truth
end:
  big: 15 min
  text: A week clearing exceptions. Tax season becomes a report you print.
source: AI Accounting, Lesson 2
:::

## What you'll be able to do

- Set up one receipts folder with a naming rule an agent can follow
- Have Claude Cowork rename, log and categorize receipts into a spreadsheet you review
- Hire a Grok Bot Expense Bot that downloads monthly invoices from vendor portals
- Match receipts to bank transactions and handle the exceptions yourself

## Why this matters

Receipts matter twice: when your accountant prepares your return, and if the IRS ever asks you to support a deduction. Most founders do this in a panic once a year. With two agents and a 15-minute weekly review, every expense has its paperwork attached within days of the charge, and tax season becomes a report you print.

## Step 1: One folder, one naming rule

Create this folder structure on your computer (or in a synced Google Drive or Dropbox folder):

```text
Finance/
  Receipts/
    Inbox/        <- everything new goes here
    Filed/2026/   <- the agent moves filed receipts here, by month
  Expense log.xlsx
```

The naming rule: `YYYY-MM-DD_Vendor_Amount.pdf`, for example `2026-10-14_Canva_15.00.pdf`. A consistent name makes receipts searchable forever, by you, your accountant, or any agent.

:::figure
id: inbox
kind: flow
track: accounting
eyebrow: Step 1 · One folder, one naming rule
title: Three sources, one Inbox, filed by month
alt: Email receipts are forwarded or saved as PDF, paper receipts are photographed, and vendor portal invoices are downloaded by the Expense Bot. All of them land in one Receipts Inbox folder. The agent renames each file to the pattern YYYY-MM-DD_Vendor_Amount.pdf, for example 2026-10-14_Canva_15.00.pdf, and moves it to Filed/2026 by month.
steps:
  - title: Email receipts
    text: Forward or save as PDF, a filter helps
    icon: mail
  - title: Paper receipts
    text: Photograph into the synced folder
    icon: camera
  - title: Vendor portals
    text: The Expense Bot downloads them
    icon: download
  - title: Receipts/Inbox
    text: Everything new lands here
    icon: inbox
  - title: Renamed and filed
    text: 2026-10-14_Canva_15.00.pdf, into Filed/2026
    icon: folder-check
takeaway: A consistent name makes every receipt searchable forever, by you, your accountant or any agent.
source: Lesson 2, Step 1
:::

Getting receipts into Inbox:

- **Email receipts:** forward or save as PDF into Inbox. Many email apps can do this with a filter.
- **Paper receipts:** photograph them with your phone and save to the synced Inbox folder. QuickBooks and Wave mobile apps can also capture receipts directly (on Wave this is part of Pro or a paid add-on).
- **Vendor portals:** your Expense Bot handles these (Step 3).

## Step 2: Claude Cowork files and logs

Claude Cowork is Anthropic's agent in the Claude desktop app (macOS and Windows, paid plans). It works directly on files in the folders you connect, and nothing else. Connect only the `Finance` folder. Then give it this task:

```text
Work only in my Finance folder.

For every file in Receipts/Inbox:
1. Read the receipt. Find the date, vendor, total amount, and currency.
2. Rename it using the pattern YYYY-MM-DD_Vendor_Amount.pdf.
3. Add a row to the "Log" sheet in Expense log.xlsx with: Date | Vendor | Amount | Suggested category | Business or Personal | Confidence (High/Medium/Low) | File name.
   Use only these categories: Advertising, Contract labor, Software and subscriptions, Office supplies, Professional fees, Travel, Meals, Bank and payment fees, Education.
4. Move the file to Receipts/Filed/2026/<month>.
5. If you can't read a receipt, or it looks like a duplicate, or it looks personal, leave it in Inbox and add it to a "Needs review" list at the top of the Log sheet.

Never delete any file. Don't change any existing rows in the Log.
```

Once that runs cleanly a couple of times, make it weekly. In Cowork, type `/schedule` or use the Scheduled item in the sidebar. Anthropic's help center notes that scheduled tasks run only while your computer is awake and the desktop app is open, so pick a time you're usually at your desk.

:::figure
id: cowork
kind: annotated
track: accounting
eyebrow: Step 2 · Cowork files and logs
title: What each receipt becomes in the Expense log
alt: For every file in the Inbox, Cowork reads the date, vendor, amount and currency, renames the file, adds a row to the Log sheet with a suggested category from your fixed list, business or personal and a confidence level, then moves the file to Filed by month. Anything unreadable, duplicated or personal stays in the Inbox on a Needs review list. It never deletes files or changes existing rows.
file: Expense log.xlsx, Log sheet
code: |
  Date | Vendor | Amount  [1]
  Suggested category  [2]
  Business or Personal | Confidence  [3]
  File name  [4]
  Needs review: unreadable, duplicate, personal  [5]
notes:
  - title: Read from the receipt
    text: Date, vendor, total and currency
  - title: Your list only
    text: The nine categories you named, nothing invented
  - title: Confidence
    text: Medium and Low get your eyes in the weekly review
  - title: Renamed, then moved
    text: Into Filed/2026 by month
  - title: Left in Inbox
    text: Listed at the top of the Log for you to decide
takeaway: Connect only the Finance folder. Cowork never deletes files or edits existing rows.
source: Lesson 2, Step 2
:::

Cowork asks for permission before permanently deleting files, and you can watch each step and stop it. Anthropic also notes that Cowork activity isn't captured in its audit logs, so it isn't meant for regulated workloads. For a solo founder's receipts, the practical rule is: review its work weekly, and keep the original files.

:::video
id: acct-l2-cowork
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l2-cowork.mp4
captions: /learn/video/ai-accounting/acct-l2-cowork.vtt
poster: /learn/video/ai-accounting/acct-l2-cowork.jpg
transcript: Claude Cowork works on the files in folders you connect, and nothing else. So connect one folder: Finance. Then give it a five-part job. For every file in the receipts Inbox, read the date, vendor, total and currency. Rename it with the naming rule. Add a row to the Log sheet, with a suggested category from your list, business or personal, and a confidence of high, medium or low. Move the file into that month's Filed folder. And if a receipt is unreadable, a duplicate, or looks personal, leave it in Inbox and add it to a Needs review list. Two rules close the prompt: never delete a file, and never change an existing row. Run it by hand a couple of times. Once it runs cleanly, schedule it weekly, at a time your computer is awake and the desktop app is open. Next: the receipts that live behind a login.
:::

## Step 3: Hire an Expense Bot for vendor portals

Some receipts only live behind a login: your web host, your software subscriptions, your phone carrier. Downloading them monthly is a classic job for an agent that can operate a browser. Grok Bot (SpaceXAI, version 1.0 since November 2026) lists "Expense Manager" among its example roles.

Create a new Bot named "Expense Bot" and give it one job:

```text
You are my Expense Bot. Your one job: collect monthly invoices from my vendor portals.

On the 3rd of each month:
1. For each vendor in the "Vendor portals" list I give you, sign in (I will enter passwords myself the first time when you hand me the computer), open billing or invoices, and download last month's invoice as PDF.
2. Upload each PDF to my Google Drive folder Finance/Receipts/Inbox.
3. Message me a list: vendor, amount, downloaded yes/no, and anything unusual (price change, new charge, failed payment notice).

Never change a plan, cancel a subscription, update a payment method, or buy anything. If a page asks you to do any of those, stop and ask me.
```

Lock it down using Grok Bot's own controls:

:::figure
id: expensebot
kind: table
track: accounting
eyebrow: Step 3 · The Expense Bot's limits
title: It downloads invoices, and nothing that touches money
alt: On the 3rd of each month the Expense Bot downloads last month's vendor invoices to the Inbox and reports anything unusual. You type passwords and codes yourself. Purchases, transfers, settings changes and deletes need Ask first. It never changes a plan, cancels, updates a payment method or buys anything, and its shared computer never signs in to your bank.
columns: Action | Rule
rows:
  - Download last month's invoice | Allowed, on the 3rd
  - Report price changes and new charges | Allowed, to you
  - Passwords and two-factor codes | You type them via Take over
  - Purchases, transfers, settings, deletes | Ask first
  - Change plan, cancel, update payment method | Never. Stop and ask.
  - Sign in to your bank | Never. Bots share one computer.
highlight: Change plan
source: Lesson 2, Step 3. Grok Bot approvals and security docs
:::

- **Logins:** when the Bot reaches a sign-in page, click **Open computer** or **Take over** and type the password and two-factor code yourself. Grok Bot's docs say not to put passwords or codes in chat. Where a vendor offers a separate "billing viewer" or limited user, create one for the Bot.
- **Approvals:** in **Settings → General → Auto-review**, add **Ask first** rules for purchases, financial transfers, changing settings, and deleting data. The docs list purchases and financial transfers among actions that need explicit approval.
- **Separation:** all your Bots share one cloud computer, including signed-in browser sessions. Never sign that computer in to your bank, and don't assume your Sales Bot can't see the Expense Bot's sessions.

:::warning
Agents never move money. The Expense Bot reads billing pages and downloads PDFs. It doesn't pay invoices, change cards on file, or accept new terms. If a vendor portal shows a "pay now" button for a failed charge, the Bot reports it and you pay it yourself.
:::

:::video
id: acct-l2-expense-bot
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l2-expense-bot.mp4
captions: /learn/video/ai-accounting/acct-l2-expense-bot.vtt
poster: /learn/video/ai-accounting/acct-l2-expense-bot.jpg
transcript: Some receipts only live behind a login: your web host, your software, your phone carrier. That's a job for an Expense Bot. Give it one job. On the third of each month, sign in to each vendor portal, download last month's invoice as a PDF, upload it to the receipts Inbox, and message you a list of vendors, amounts, and anything unusual, like a price change or a failed payment. Then lock it down three ways. Logins: when the Bot reaches a sign-in page, take over and type the password and code yourself. Approvals: add Ask first rules for purchases, transfers, settings changes and deletions. And separation: your Bots share one cloud computer, so never sign it in to your bank. If a portal offers to update the card and retry, the Bot stops and reports it. You make that change yourself. In the exercise, you'll build both agents.
:::

## Step 4: Match receipts to the bank feed

Your accounting app's bank feed already has every transaction. Now match paperwork to it.

- **In QuickBooks Online:** Accounting AI (Essentials and up) texts you when a card transaction needs a receipt and helps categorize and reconcile. You can upload receipts from the Filed folder and let QuickBooks match them, then review in the Business Feed.
- **In Wave:** upload receipts (Pro, or Starter with the receipts add-on) and match them to imported transactions.

Then ask Cowork for an exceptions list:

```text
Compare "Bank export.csv" (from my accounting app) with the Log sheet in Expense log.xlsx.
List: (a) bank transactions over $25 with no matching receipt, (b) receipts with no matching bank transaction, (c) any amount mismatch.
Match on vendor and amount within 3 days. Don't change either file.
```

:::figure
id: match
kind: funnel
track: accounting
eyebrow: Step 4 · Match to the bank feed
title: What does not match becomes your weekly list
alt: The bank feed is the source of truth. Receipts in the Log are matched to bank transactions on vendor and amount within 3 days. What does not match becomes one of three exceptions, a bank charge over 25 dollars with no receipt, a receipt with no bank charge, or amounts that differ. Cowork lists them without changing either file, and you clear them in your weekly 15 minutes.
sources:
  - label: Bank feed
    icon: landmark
  - label: Expense log
    icon: sheet
stages:
  - n: All
    label: Transactions in the feed
    note: The source of truth
  - n: Matched
    label: Vendor and amount within 3 days
    note: QuickBooks or Wave attaches the receipt
  - n: 3 kinds
    label: Exceptions for you
    note: Over $25 with no receipt, receipt with no charge, amounts differ
action: Ask Cowork for the exceptions list. It changes neither file.
source: Lesson 2, Step 4
:::

## Step 5: The weekly 15 minutes

1. Clear the "Needs review" list: decide business or personal for each.
2. Approve or fix suggested categories marked Medium or Low confidence.
3. Chase the missing receipts from the exceptions list (a quick search in your email usually finds them).
4. Glance at the Expense Bot's unusual items: price increases are the most common surprise.

Ask your accountant how long to keep receipts for your situation. The IRS says to keep records that support income and deductions for as long as they may matter for a return, which is generally at least three years.

:::figure
id: weekly
kind: checklist
track: accounting
eyebrow: Step 5 · The weekly 15 minutes
title: Four jobs, then you're done for the week
alt: The weekly review has four jobs. Clear the Needs review list by deciding business or personal. Approve or fix categories marked Medium or Low confidence. Chase missing receipts from the exceptions list, usually with a quick email search. Glance at the Expense Bot's unusual items, where price increases are the most common surprise. Ask your accountant how long to keep receipts. The IRS says generally at least three years.
items:
  - title: Clear "Needs review"
    text: Business or personal, for each
    status: check
  - title: Medium and Low confidence
    text: Approve or fix the category
    status: check
  - title: Missing receipts
    text: A quick email search usually finds them
    status: check
  - title: The Expense Bot's unusual items
    text: Price increases are the most common surprise
    status: check
  - title: How long to keep receipts
    text: Generally at least three years, per the IRS. Ask your accountant.
    status: ask
source: Lesson 2, Step 5. IRS recordkeeping guidance
:::

:::try-it
Make the `Finance/Receipts/Inbox` folder right now and drop in three receipts from your email. That's the whole input system. Everything else in this lesson works on that folder.
:::

:::checkpoint
Q: Your Expense Bot reports that a software vendor's portal shows a failed payment and offers to "update the card and retry." What should happen?
- [ ] Let it update the card, since it already has the portal open
- [ ] Use Always allow so it can fix failed payments next time
- [x] Deny it and update the payment method yourself
Why: Changing payment methods and paying are money movements. Agents report them; you do them.
:::

:::takeaways
- One Inbox folder and one naming rule make receipts agent-friendly
- Cowork renames, logs and files receipts in a folder you connect, and flags what it isn't sure about
- A Grok Bot Expense Bot downloads vendor invoices; you type its passwords, and it never pays or changes plans
- The bank feed is the source of truth; agents produce an exceptions list you clear weekly
:::

## Go deeper

- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - folders, scheduled tasks, safety and limits
- [Claude Cowork overview](https://claude.com/cowork) - plans, approvals and file types
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Ask first rules, Take over for logins, shared computer
- [Get started with Grok Bot](https://cursor.com/docs/grok-bot/get-started) - creating a focused Bot and signing in safely
- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - Accounting AI receipt requests and reconciliation
