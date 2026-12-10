---
module: 1
lesson_number: 5
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-accounting/1, ai-accounting/2
pairs: ai-accounting/4
---

# Lesson 5: Tax-Season Prep

:::video
id: acct-l5-overview
kind: overview
status: paused
src: /learn/video/ai-accounting/acct-l5-overview.mp4
captions: /learn/video/ai-accounting/acct-l5-overview.vtt
poster: /learn/video/ai-accounting/acct-l5-overview.jpg
transcript: If the earlier lessons are running, tax season is mostly a packaging job. This is AI Accounting, lesson five: tax-season prep. In this lesson: the forms, clean categories, contractor forms, the year-end packet, and better questions. This is general information for US sole proprietors and single-member LLCs, not tax advice. Your business usually shows up on your personal return, through Schedule C and Schedule SE, with quarterly estimates during the year. In December, run a full-year profit and loss, and clear anything uncategorized. Collect W-9s from contractors before year end, not in January. Then, in January, Claude Cowork assembles a packet: reports, a summary, and a list of questions for your accountant. You fill in the facts only you know. AI assembles and asks. Your accountant advises and prepares. You review and sign. First, the forms.
:::

:::key-concept
If the earlier lessons are running, tax season is mostly a packing job. AI gathers your year-end packet: reports, receipts, contractor forms and tax payments, plus a list of questions. Your accountant prepares and reviews the return. You sign it. This lesson is general information for US sole owners and one-owner LLCs. It is not tax advice.
:::

:::figure
id: map
kind: lessonmap
track: accounting
eyebrow: AI Accounting · Lesson 5 of 5
title: From a January scramble to a packet your accountant can use
alt: Most of a small business return's cost is your accountant chasing missing information. The lesson covers the usual federal forms, uses your Schedule C categories to clean the year, collects W-9s before year end, has Cowork assemble a year-end packet with questions, and uses AI to understand rather than decide. You hand over a complete packet and pay for judgment, not cleanup.
start:
  title: The January scramble
  text: Missing forms, forgotten deductions, an accountant billing for cleanup.
steps:
  - title: Know the forms
    text: Schedule C, SE, 1040-ES, W-9, 1099s
  - title: Clean the year in December
    text: Your categories already match the form
  - title: Packet and questions
    text: An agent assembles, nothing decided
end:
  big: 1 packet
  text: Reports, receipts, contractor totals and a questions list. Your accountant advises. You sign and pay.
source: AI Accounting, Lesson 5. General information, not tax advice
:::

## What you'll be able to do

- Name the federal forms a typical US sole owner or one-owner LLC deals with
- Have AI build a complete year-end packet for your accountant
- Collect contractor W-9 forms on time
- Use AI to prepare questions for your accountant, not to replace them

## Before you start

You need:

- A year of categorized transactions in your accounting app, from Lesson 1
- Your Finance folder and Expense log from Lesson 2
- An accountant, or a plan to hire one
- About an hour

## Why this matters

Accountants charge for time. Most of that time goes on chasing missing information.

Hand over a clean, complete packet and you pay for judgment, not cleanup. You also catch deductions you would forget, and you skip the January rush for contractor forms.

:::warning
Tax rules change. They depend on your state and your situation, and mistakes carry penalties. Everything here is general information. Check with a CPA or enrolled agent before you file or change how you pay yourself. AI can be confidently wrong about tax rules. Never file on an AI answer alone.
:::

## Step 1: Know your forms

For a US sole owner, or a one-owner LLC taxed the usual way, the business shows up on your personal return.

| Form | What it's for |
|---|---|
| Form 1040 with Schedule C | Your business income and expenses; the profit flows to your personal return |
| Schedule SE | Self-employment tax (Social Security and Medicare) on that profit |
| Form 1040-ES | Quarterly estimated tax payments during the year, generally due around April 15, June 15, September 15 and January 15 |
| Form W-9 | What you collect from contractors before you pay them |
| Form 1099-NEC | What you send contractors you paid above the reporting threshold, generally due to them and the IRS by January 31 |
| Form 1099-K | What payment platforms may send you; your income still counts whether or not you get one |

One change matters for the 2026 tax year. Under the 2025 tax law, the 1099-NEC limit rises from $600 to $2,000 for payments made in 2026. The 1099-K limits changed as well. Confirm the current numbers with your accountant or on IRS.gov.

:::figure
id: forms
kind: org
track: accounting
eyebrow: Step 1 · Know your forms
title: The federal forms, in one picture
alt: For a typical US sole proprietor or default single-member LLC, the business appears on Form 1040. Schedule C reports business profit, Schedule SE self-employment tax and Form 1040-ES quarterly estimates. You collect a W-9 from contractors before paying them, send a 1099-NEC by January 31 to those above the threshold, which rises to 2,000 dollars for 2026 payments, and platforms may send you a 1099-K. Confirm with your accountant.
top:
  title: Form 1040
  text: Your personal return carries the business
  icon: file-text
nodes:
  - role: Schedule C
    name: Business profit
    text: Income and expenses, mapped by your categories
  - role: Schedule SE
    name: Self-employment tax
    text: Social Security and Medicare on that profit
  - role: 1040-ES
    name: Quarterly estimates
    text: Around Apr 15, Jun 15, Sep 15, Jan 15
  - role: W-9
    name: You collect
    text: From each contractor, before you pay
    gate: Private folder
  - role: 1099-NEC
    name: You send
    text: "$2,000 threshold for 2026 payments"
    gate: By Jan 31
    tone: signal
  - role: 1099-K
    name: Platforms may send
    text: Your income counts either way
takeaway: Multi-member LLC, S corp or C corp? Different forms and deadlines. State taxes are separate.
source: IRS. 2025 tax law changes for the 2026 tax year
note: General information, not tax advice
:::

If your LLC has more than one owner, or you chose to be taxed as a corporation, your forms and dates differ. Ask your accountant. State and local taxes, such as sales tax, are separate.

## Step 2: Check your full-year report

You matched your categories to Schedule C in Lesson 1. So your Profit and Loss report already has the shape of the form.

1. In December, run a full-year Profit and Loss report in QuickBooks or Wave.
2. Look for an "Uncategorized" or "Ask my accountant" total. Clear it.
3. Look for totals that surprise you. Meals are a common one. So is a large "Office supplies" purchase that was really equipment.
4. Look for empty months in a category that should be steady, such as software. That usually means missing transactions.

You should see a report with no uncategorized total.

QuickBooks has a Tax Deduction Maximizer. It runs through the year and suggests deductions you may be missing. Treat each suggestion as a question for your accountant.

:::figure
id: pnl
kind: checklist
track: accounting
eyebrow: Step 2 · The December P&L check
title: Three things to look for in a full-year P&L
alt: In December, run a full-year Profit and Loss in QuickBooks or Wave. Clear any Uncategorized or Ask my accountant balance. Question categories with surprising totals, such as meals or a big office supplies purchase that was really equipment. Look for months with no expenses in a steady category like software, which usually means missing transactions. Treat suggestions from QuickBooks' Tax Deduction Maximizer as questions for your accountant.
items:
  - title: An "Uncategorized" balance
    text: Clear it before anything else
    status: fail
  - title: Surprising totals
    text: Meals, or a big "Office supplies" buy that was really equipment
    status: check
  - title: A steady category with an empty month
    text: Software with no October usually means missing transactions
    status: check
  - title: Tax Deduction Maximizer suggestions
    text: Questions for your accountant, not answers
    status: ask
source: Lesson 5, Step 2
:::

## Step 3: Collect contractor forms now, not in January

If you paid contractors, such as a designer or a developer, you need a W-9 from each before the year ends.

1. Make a folder called `Finance/Tax/W-9`. Save each W-9 you already hold there.
2. In the Claude desktop app, with the Finance folder connected, paste this:

```text
Read "Expense log.xlsx" and "Bank export.csv" in my Finance folder.
List every person or business I paid in 2026 in the categories "Contract labor" or "Professional fees".
For each: total paid in 2026, how I paid them (bank transfer, card, or a payment platform), and whether a W-9 file exists in Finance/Tax/W-9.
Flag anyone paid $2,000 or more by bank transfer or check who has no W-9.
Don't contact anyone.
```

You should get a list of contractors, with the ones missing a W-9 flagged.

3. Email each flagged contractor yourself and ask for a W-9.

Payments by card or through some payment platforms are usually reported by the platform, not by you. Your accountant can confirm which of your payments need a 1099-NEC.

:::figure
id: w9
kind: picker
track: accounting
eyebrow: Step 3 · Contractor forms now
title: Which contractors need a W-9 chased before January?
alt: An agent lists everyone paid in Contract labor or Professional fees, with totals, how they were paid and whether a W-9 file exists. Chase a W-9 now for anyone paid 2,000 dollars or more by bank transfer or check with none on file. Payments by card or some platforms are typically reported by the platform. Below the threshold, keep the record. Your accountant confirms which need a 1099-NEC.
question: How much did you pay them in 2026, and how?
options:
  - name: Chase a W-9 now
    when: "$2,000 or more by bank transfer or check, no W-9 on file"
    text: You email them. The agent only checks the file exists.
  - name: Usually the platform's job
    when: Paid by card or through some payment platforms
    text: Typically reported by the platform. Confirm with your accountant.
  - name: Keep the record
    when: Under $2,000 for the year
    text: Still in your books, no 1099-NEC for 2026 payments
takeaway: W-9s hold tax ID numbers. Keep them in a private folder, out of every AI chat.
source: Lesson 5, Step 3. Confirm with your accountant
:::

:::warning
A W-9 holds a Social Security or tax ID number. Store W-9s in a private folder. Never paste what is in them into an AI chat. Never let AI email them. To check for a W-9, AI only needs to know the file exists.
:::

:::video
id: acct-l5-w9
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l5-w9.mp4
captions: /learn/video/ai-accounting/acct-l5-w9.vtt
poster: /learn/video/ai-accounting/acct-l5-w9.jpg
transcript: January thirty-first comes fast when you're chasing contractors for tax forms. Start now. If you paid a designer, an assistant or a developer, you need a W-9 from each one. Have Claude Cowork read your expense log and bank export, and list everyone you paid for contract labor or professional fees: total paid, how you paid, and whether a W-9 file exists. It flags anyone paid two thousand dollars or more by bank transfer or check, with no W-9 on file. That two-thousand-dollar threshold is new for payments made in twenty twenty-six, so confirm it with your accountant. Payments by card or some payment platforms are usually reported by the platform instead. Then you email the flagged contractors yourself. W-9s carry tax ID numbers, so store them privately, never paste them into a chat, and never let an agent email them. The agent only needs to know the file exists. Next: the packet.
:::

## Step 4: Build the year-end packet

1. In January, export the full-year Profit and Loss and Balance Sheet as PDFs. Save them in `Finance/Reports`.
2. Make a folder called `Finance/Tax/2026 packet`.
3. Paste this into Claude:

```text
Build my 2026 year-end packet in Finance/Tax/2026 packet. Work only in my Finance folder.

1. Copy in: the full-year Profit and Loss and Balance Sheet PDFs (I'll export them into Finance/Reports), the Expense log, and the receipts folder index.
2. Create "Summary.xlsx" with: total income by month, total expenses by category, estimated tax payments made (from the bank export, payee IRS or my state), and contractor totals.
3. Create "Questions for my accountant.docx" listing:
   - Any expense over $2,500 that might be equipment rather than a regular expense
   - Meals and travel totals, for them to apply the right rules
   - Any transaction still marked Unsure or Personal in the business account
   - Home office, vehicle mileage and health insurance: ask me for the facts and leave blanks
4. Don't make tax conclusions. Write everything as questions or facts with sources.
Never delete or modify original files.
```

You should see the reports, a Summary file and a Questions file in the packet folder.

4. Fill in the blanks: home office size, mileage, retirement payments and health insurance.
5. Read the questions. Add your own.
6. Share the packet through your accountant's secure upload page. Do not send it as a plain email attachment.

:::figure
id: packet
kind: cards
track: accounting
eyebrow: Step 4 · The year-end packet
title: What goes in Finance/Tax/2026 packet
alt: Cowork assembles the year-end packet in January. It copies in the full-year Profit and Loss and Balance Sheet, the Expense log and receipts index, builds a Summary with income by month, expenses by category, estimated payments and contractor totals, and writes a Questions for my accountant document. You fill the blanks for home office, mileage, retirement and health insurance, then share it through the accountant's secure portal.
items:
  - title: Reports
    text: Full-year Profit and Loss and Balance Sheet
    icon: file-text
  - title: Expense log and receipts index
    text: Every receipt, already filed
    icon: receipt
  - title: Summary.xlsx
    text: Income by month, expenses by category, estimates paid, contractor totals
    icon: sheet
  - title: Questions for my accountant
    text: Possible equipment over $2,500, meals and travel, anything Unsure
    icon: message-circle
    key: true
  - title: Blanks you fill
    text: Home office, mileage, retirement, health insurance
    icon: pencil
    tag: You
action: Share it through your accountant's secure portal, not as a plain email attachment.
source: Lesson 5, Step 4
:::

:::video
id: acct-l5-packet
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l5-packet.mp4
captions: /learn/video/ai-accounting/acct-l5-packet.vtt
poster: /learn/video/ai-accounting/acct-l5-packet.jpg
transcript: Accountants charge for time, and most of that time goes into chasing missing information. Hand them a packet instead. In January, create a packet folder for the year, and have Claude Cowork assemble it. It copies in the full-year profit and loss, the balance sheet, your expense log and the receipts index. It builds a summary: income by month, expenses by category, estimated tax payments made, and contractor totals. And it writes a document called Questions for my accountant: any expense over twenty-five hundred dollars that might be equipment, your meals and travel totals, anything still marked unsure, and blanks for the facts only you know, like home office size, mileage and health insurance. The prompt forbids tax conclusions. Everything is a question, or a fact with a source. Fill in your blanks, then share the packet through your accountant's secure portal, not as an email attachment. In the exercise, you'll build yours.
:::

## Step 5: Ask better questions with AI

Before you meet your accountant, use Claude or ChatGPT to understand, not to decide.

1. Paste this, changed to fit your business:

```text
I'm a US single-member LLC owner with a bookkeeping service, taxed as a sole proprietor.
Explain in plain English what Schedule SE is and why my tax bill is higher than I expected based on my profit.
Then list 5 questions I should ask my CPA about reducing next year's tax legally, like retirement accounts or an S corp election.
Do not tell me what to do; I will decide with my CPA.
```

2. Add the five questions to your Questions file.

You arrive informed and the meeting is shorter. The decisions stay with you and your accountant.

## The rule for every tax step

AI gathers, sums up and asks. Your accountant advises and prepares. You review and sign.

AI never pays taxes, files returns or sends forms for you. Paying tax moves money, so you do it yourself through IRS Direct Pay or your accountant's process.

:::figure
id: roles
kind: compare
track: accounting
eyebrow: The rule for every tax step
title: AI assembles, your accountant advises, you sign and pay
alt: At tax time, AI assembles the packet, summarizes and asks questions. Your accountant advises and prepares the return. You review, sign and pay, for example estimated taxes through IRS Direct Pay or your accountant's process. No agent files a return, pays a tax or submits a form on your behalf.
before:
  label: AI does
  title: Assemble, summarize, ask
  items:
    - Builds the packet and the questions list
    - Explains Schedule SE in plain English
    - Never files, pays or submits anything
after:
  label: You and your accountant
  title: Advise, prepare, review, sign, pay
  items:
    - Your accountant advises and prepares
    - You review and sign the return
    - You pay estimated taxes yourself, through IRS Direct Pay
source: Lesson 5
note: General information, not tax advice
:::

:::try-it
Search your business bank account for payments to people, not companies, this year. How many did you pay by bank transfer? Do you hold a W-9 for each? That is the first item on your tax checklist.
:::

## If it goes wrong

- **A contractor will not send a W-9.** Tell your accountant. Do not pay the next invoice until you have it.
- **The Summary totals do not match your accounting app.** Trust the app. Ask Claude which rows it counted.
- **AI stated a tax rule as fact.** Move it to the Questions file and ask your accountant.
- **You missed a quarterly payment.** Tell your accountant now. Waiting makes it cost more.

:::checkpoint
Q: Your agent's summary says "You can deduct 100% of your client meals." What should you do?
- [ ] Trust it, since it read all your receipts
- [x] Add it to your questions list and confirm the rule with your accountant
- [ ] Recategorize all meals as Advertising so they're fully deductible
Why: Meals have special deduction rules that change and depend on facts. AI summaries are prompts for your accountant, not tax decisions.
:::

:::takeaways
- Sole owners and one-owner LLCs usually file Schedule C and Schedule SE with Form 1040, and pay tax each quarter.
- Collect W-9s during the year. The 1099-NEC limit rises to $2,000 for 2026 payments.
- AI builds the packet and the questions list. Your accountant gives the advice.
- AI never files, pays or sends anything. You sign and you pay.
:::

## Go deeper

- [IRS: Schedule C and Schedule SE FAQs](https://irs.gov/help-resources/tools-faqs/faqs-for-individuals/frequently-asked-tax-questions-answers/small-business-self-employed-other-business/schedule-c-schedule-se/schedule-c-schedule-se-1) - common questions from the IRS
- [1099 reporting threshold increases to $2,000 (Patriot Software)](https://www.patriotsoftware.com/blog/accounting/1099-reporting-threshold/) - the 2026 change explained
- [Intuit Intelligence and Tax Deduction Maximizer in QuickBooks](https://quickbooks.intuit.com/r/product-update/intuit-intelligence-ai-business-tax-2026/) - the tax features and their plans
- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - working on files in your Finance folder
