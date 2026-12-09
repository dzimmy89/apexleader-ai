---
module: 1
lesson_number: 2
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-accounting/1, claude-for-founders/5
pairs: ai-accounting/5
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
Receipts pile up in three places: your email, suppliers' websites and your pocket. Put them all in one folder. Claude files and logs what lands there. Later, a Grok Bot can fetch invoices from supplier websites each month. Your accounting app's bank feed stays the record of what was really spent. The AI matches paperwork to it and flags gaps. It never pays anything.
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

- Set up one receipts folder with a naming rule AI can follow
- Have Claude rename, log and sort receipts into a spreadsheet you review
- Set up an Expense Bot that downloads monthly invoices from supplier websites
- Match receipts to bank transactions and handle the odd ones yourself

## Before you start

You need:

- Your accounting app from Lesson 1, with the bank connected
- The Claude desktop app on a paid plan. Claude for Founders Lesson 5 shows how file jobs work.
- About 45 minutes

Step 3 is optional. It needs Grok Bot, which comes with X Premium at $30 a month or more.

## Why this matters

Receipts matter twice. Your accountant needs them to prepare your return. The IRS may ask for them to back up a deduction.

Most founders deal with receipts in a panic once a year. With one folder and 15 minutes a week, each expense has its paperwork within days.

## Step 1: One folder, one naming rule

1. On your computer, make these folders and one spreadsheet:

```text
Finance/
  Receipts/
    Inbox/        <- everything new goes here
    Filed/2026/   <- the agent moves filed receipts here, by month
  Expense log.xlsx
```

2. Learn the naming rule: `YYYY-MM-DD_Vendor_Amount.pdf`. For example, `2026-10-14_Canva_15.00.pdf`.

The same name pattern makes every receipt easy to find, for you and your accountant.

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

3. Get receipts into Inbox.

- **Email receipts.** Save each as a PDF into Inbox.
- **Paper receipts.** Photograph them with your phone and save the photo to Inbox. The QuickBooks and Wave phone apps can also capture receipts. On Wave this needs Pro or a paid add-on.
- **Supplier websites.** Download the invoice by hand for now. Step 3 hands this to a bot.

You should see a few files sitting in Inbox.

## Step 2: Claude files and logs

Claude's file jobs used to be called Cowork. You may still see that name in help pages.

1. Open the Claude desktop app.
2. Connect only the `Finance` folder.
3. Paste this job:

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

You should see the files renamed and moved, and a new row for each in the Log sheet.

4. Check the rows against the receipts. Fix the job's wording if something is off.
5. Once it runs cleanly twice, ask Claude to run it every week.

Claude can only reach a folder on your computer while the Claude app is open. Pick a time when your computer is on.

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

Claude asks before it deletes a file for good. You can watch each step and stop it. Review its work each week, and keep the original files.

:::video
id: acct-l2-cowork
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l2-cowork.mp4
captions: /learn/video/ai-accounting/acct-l2-cowork.vtt
poster: /learn/video/ai-accounting/acct-l2-cowork.jpg
transcript: Claude Cowork works on the files in folders you connect, and nothing else. So connect one folder: Finance. Then give it a five-part job. For every file in the receipts Inbox, read the date, vendor, total and currency. Rename it with the naming rule. Add a row to the Log sheet, with a suggested category from your list, business or personal, and a confidence of high, medium or low. Move the file into that month's Filed folder. And if a receipt is unreadable, a duplicate, or looks personal, leave it in Inbox and add it to a Needs review list. Two rules close the prompt: never delete a file, and never change an existing row. Run it by hand a couple of times. Once it runs cleanly, schedule it weekly, at a time your computer is awake and the desktop app is open. Next: the receipts that live behind a login.
:::

## Step 3: An Expense Bot for supplier websites (optional)

Some receipts only live behind a login, such as your web host, your software and your phone company. Downloading them each month suits an AI that can use a browser. Grok Bot can do this.

1. In Grok, create a new Bot. Name it "Expense Bot".
2. Paste this as its job:

```text
You are my Expense Bot. Your one job: collect monthly invoices from my vendor portals.

On the 3rd of each month:
1. For each vendor in the "Vendor portals" list I give you, sign in (I will enter passwords myself the first time when you hand me the computer), open billing or invoices, and download last month's invoice as PDF.
2. Upload each PDF to my Google Drive folder Finance/Receipts/Inbox.
3. Message me a list: vendor, amount, downloaded yes/no, and anything unusual (price change, new charge, failed payment notice).

Never change a plan, cancel a subscription, update a payment method, or buy anything. If a page asks you to do any of those, stop and ask me.
```

3. Lock it down with Grok Bot's own controls.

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

- **Logins.** When the Bot reaches a sign-in page, click **Open computer** or **Take over**. Type the password and code yourself. Never put passwords in chat. If a supplier offers a "billing viewer" login, make one for the Bot.
- **Approvals.** In **Settings → General → Auto-review**, add **Ask first** rules for purchases, money transfers, changing settings and deleting data.
- **Shared computer.** All your Bots share one online computer, with the same signed-in browser. Never sign that computer in to your bank.

You should get a message from the Bot listing each supplier and whether the invoice was downloaded.

:::warning
AI never moves money. The Expense Bot reads billing pages and downloads PDFs. It does not pay invoices, change the card on file or accept new terms. If a page shows a "pay now" button for a failed charge, the Bot reports it and you pay it yourself.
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

Your accounting app already has every transaction. Now match the paperwork to it.

- **In QuickBooks Online.** Accounting AI, on Essentials and up, texts you when a card charge needs a receipt. Upload receipts from the Filed folder and let QuickBooks match them. Review them in the Business Feed.
- **In Wave.** Upload receipts on Pro, or on Starter with the receipts add-on. Match them to the imported transactions.

Then ask Claude for a list of what does not match.

1. Export your transactions from the accounting app. Save the file as "Bank export.csv" in the Finance folder.
2. Paste this into Claude:

```text
Compare "Bank export.csv" (from my accounting app) with the Log sheet in Expense log.xlsx.
List: (a) bank transactions over $25 with no matching receipt, (b) receipts with no matching bank transaction, (c) any amount mismatch.
Match on vendor and amount within 3 days. Don't change either file.
```

You should get three short lists.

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

1. Clear the "Needs review" list. Decide business or personal for each.
2. Approve or fix any category marked Medium or Low.
3. Chase missing receipts from the list. A quick search of your email usually finds them.
4. Read the Expense Bot's unusual items. Price rises are the most common surprise.

Ask your accountant how long to keep receipts. The IRS says to keep records for as long as they may matter for a return. That is usually at least three years.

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
Make the `Finance/Receipts/Inbox` folder now and drop in three receipts from your email. That is the whole input system. The rest of this lesson works on that folder.
:::

## If it goes wrong

- **Claude cannot read a photo.** Retake it in good light, flat, with the total showing.
- **A receipt was logged twice.** Delete the extra row yourself. Ask Claude to flag repeats next time.
- **The weekly job did not run.** The Claude app was closed. Open it and run the job by hand.
- **The Bot is stuck at a sign-in page.** Click **Take over** and type the password yourself.

:::checkpoint
Q: Your Expense Bot reports that a software vendor's portal shows a failed payment and offers to "update the card and retry." What should happen?
- [ ] Let it update the card, since it already has the portal open
- [ ] Use Always allow so it can fix failed payments next time
- [x] Deny it and update the payment method yourself
Why: Changing payment methods and paying are money movements. Agents report them; you do them.
:::

:::takeaways
- One Inbox folder and one naming rule make receipts easy for AI to handle.
- Claude renames, logs and files receipts in the folder you connect. It flags what it is not sure about.
- An Expense Bot downloads supplier invoices. You type its passwords. It never pays or changes plans.
- The bank feed is the record. AI gives you a list of gaps to clear each week.
:::

## Go deeper

- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - folders, scheduled jobs, safety and limits
- [Claude Cowork overview](https://claude.com/cowork) - plans, approvals and file types
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Ask first rules, Take over for logins, the shared computer
- [Get started with Grok Bot](https://cursor.com/docs/grok-bot/get-started) - creating a focused Bot and signing in safely
- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - receipt requests and reconciling
