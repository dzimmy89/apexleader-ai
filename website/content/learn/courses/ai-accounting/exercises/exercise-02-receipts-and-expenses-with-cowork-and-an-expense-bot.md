---
module: 1
lesson_number: 2
course: ai-accounting
template: v3
---

# Exercise 2: Build Your Receipts Pipeline

:::key-concept
At the end you have a receipts system that runs each week. Claude renames, files and logs ten receipts from one folder. You check its work and get a short list of the ones that need your eyes.
:::

**Time:** 35 minutes · **You'll need:** the Claude desktop app on a paid plan, 10 receipts (from your email or the sample set below), your Finance folder from Exercise 1, Grok Bot (optional) · **Builds on:** Lesson 2

:::video
id: acct-ex2-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-accounting/acct-ex2-setup.mp4
captions: /learn/video/ai-accounting/acct-ex2-setup.vtt
poster: /learn/video/ai-accounting/acct-ex2-setup.jpg
transcript: Ten receipts, one Inbox, and a log you can trust. Let's build your receipts pipeline. In this exercise you'll set up the folders, file ten receipts with Claude Cowork, and find the gaps. Create Inbox and Filed inside your Finance folder, plus an Expense log with a sheet called Log. Gather ten receipts, real or sample. Connect only Finance in Cowork, paste the filing prompt, and read its plan before you approve it. Check at least five rows against the receipts, and look at the Needs review list. Did it catch the personal purchase? Correct any wrong category, add your notes to the prompt, and schedule it weekly. Write the Expense Bot job for three vendors behind a login. Then export thirty days of bank transactions and run the exceptions check. So: does every bank charge over twenty-five dollars have its paperwork? Pause here and build your pipeline.
:::

## Warm-up

:::checkpoint
Q: Which folder access should you give Claude Cowork for this job?
- [ ] Your whole Documents folder, so it can find stray receipts
- [x] Only the Finance folder
- [ ] Your Downloads folder, where receipts usually land
Why: Cowork can only work in folders you connect. Least access means the one folder the job needs.
:::

## Steps

:::figure
id: start
kind: compare
track: accounting
eyebrow: Exercise 2 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with receipts scattered across email, vendor sites and your pocket. You finish with Inbox and Filed folders, ten receipts renamed and logged with category, business or personal and confidence, a weekly scheduled Receipts job, an Expense Bot job that forbids paying, cancelling and changing payment methods, and an exceptions list with at least one item cleared.
before:
  label: Where you start
  title: Receipts everywhere
  items:
    - Your Finance folder from Exercise 1
    - Ten receipts, real or sample
after:
  label: What you'll have
  title: A weekly receipts pipeline
  items:
    - Ten receipts filed as YYYY-MM-DD_Vendor_Amount
    - A Log with category, Business or Personal, confidence
    - A Receipts job scheduled weekly
    - An Expense Bot job and a first exceptions list
source: Exercise 2
:::

1. **Create the folders.** Inside Finance, make `Receipts/Inbox` and `Receipts/Filed/2026`. Add an empty spreadsheet called `Expense log.xlsx` with a sheet named "Log".

2. **Gather ten receipts.** Put them in Inbox. Use real ones from your email, saved as PDF, or phone photos. None yet? Ask Claude: "Create 10 realistic sample receipts as separate short text files for a one-person bookkeeping business: software subscriptions, a coffee meeting, office supplies, a contractor invoice, and one obviously personal purchase. Vary the dates across October 2026." Save them into Inbox.

3. **Connect only Finance.** In Claude, connect the Finance folder and nothing else. Paste the filing request from Lesson 2. Read its plan before you approve it.

   You should see the receipts renamed and moved to Filed, with a row for each in the Log.

4. **Check its work.** Open the Log. Compare at least five rows with the receipts. Look at the "Needs review" list. Did it catch the personal purchase?

5. **Fix and teach.** Correct any wrong category. Then add to the request: "Notes from my review: [your corrections]." Save the final text as `Receipts job` in your Finance folder.

6. **Schedule it.** In Claude, type `/schedule`. Set the Receipts job for once a week at a time your computer is on.

7. **Write the Expense Bot job.** List three vendors whose invoices sit behind a login, such as your web host or phone company. Fill in the Expense Bot job from Lesson 2 with those vendors. If you have Grok Bot, create the Bot. Add **Ask first** rules for purchases, transfers, settings changes and deletions. Run it once and type the passwords yourself with **Open computer**. No Grok Bot? Keep the job for later and download those three invoices by hand.

8. **Run the exceptions check.** Export the last 30 days from your accounting app as `Bank export.csv` into Finance. Or ask Claude to make a matching sample file. Run the exceptions request from Lesson 2 and save the result.

:::figure
id: route
kind: flow
track: accounting
eyebrow: Exercise 2 · route map
title: Your 35 minutes, step by step
alt: Two minutes to create the folders and log, four to gather ten receipts, four to connect only Finance and run the filing prompt, six to check five rows and the Needs review list, five to correct categories, save the job and schedule it weekly, eight to write and optionally run the Expense Bot job, and six to export the bank file and run the exceptions check.
steps:
  - title: Folders and log
    text: Inbox, Filed/2026, Expense log.xlsx
    time: 2 min
  - title: Ten receipts
    text: Real, or samples including one personal
    time: 4 min
  - title: Cowork, Finance only
    text: Watch the plan before approving
    time: 4 min
    who: you
  - title: Check 5 rows
    text: Did it catch the personal one?
    time: 6 min
    who: you
  - title: Teach and schedule
    text: Add your corrections, weekly run
    time: 5 min
  - title: Expense Bot job
    text: Three vendors, Ask first rules
    time: 8 min
  - title: Exceptions check
    text: Bank export vs the Log
    time: 6 min
source: Exercise 2, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **Claude asks for more folders.** Say no. This job needs Finance only.
- **A receipt photo is hard to read.** It should land in "Needs review". Type the amount and date yourself.
- **The personal purchase was filed as business.** Fix the row. Add "flag anything that looks personal" to the Receipts job.

## Done when

- [ ] Receipts/Inbox and Receipts/Filed exist, and filed receipts follow `YYYY-MM-DD_Vendor_Amount`
- [ ] The Log has ten rows with category, Business/Personal and confidence
- [ ] The Receipts job is saved and scheduled weekly
- [ ] An Expense Bot job description exists that forbids paying, cancelling and changing payment methods
- [ ] You have an exceptions list and have cleared at least one item

:::example
title: See an example result
Here is the first run for the sample business, Rolling Ledger, with ten October 2026 receipts.

:::video
id: acct-ex2-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-accounting/acct-ex2-reveal.mp4
captions: /learn/video/ai-accounting/acct-ex2-reveal.vtt
poster: /learn/video/ai-accounting/acct-ex2-reveal.jpg
transcript: For Rolling Ledger, nine of ten receipts filed themselves, and one waited for a human. Here's the example. Cowork read ten October receipts. Seven came back high confidence, two medium, and one low: a Target receipt for household items, which went to Needs review and was marked personal. The founder checked six rows and made one correction: Squarespace moved from advertising to software. That note went into the saved Receipts job, now scheduled for Fridays at nine. The Expense Bot covers three vendors: the web host, Google Workspace and the phone carrier. Then the exceptions check compared fourteen bank transactions with the log. Two charges over twenty-five dollars had no receipt: Adobe at fifty-nine ninety-nine, and the phone bill at sixty-five dollars. One receipt had no bank match: a Udemy course for nineteen ninety-nine, paid on a personal card. There were zero amount mismatches. The phone invoice from the portal cleared one item that same day.
:::

:::figure
id: result
kind: bars
track: accounting
eyebrow: Example result · Rolling Ledger
title: Ten October receipts, three exceptions
alt: Rolling Ledger filed ten October receipts, seven high confidence, two medium and one low. The low one, a Target receipt, was personal and stayed out of the books. Squarespace was corrected from Advertising to Software. Exceptions were two charges with no receipt and one receipt paid on a personal card. The Expense Bot cleared the phone carrier on the 3rd.
unit: receipts
items:
  - label: High confidence
    value: 7
    tone: ok
  - label: Medium confidence
    value: 2
    note: Squarespace corrected to Software and subscriptions
  - label: Low, sent to review
    value: 1
    note: Target, personal. Stays out of the books.
    tone: muted
takeaway: "Exceptions: Adobe and the phone carrier had no receipt, Udemy was paid on a personal card. One cleared the same day."
source: Exercise 2, example result
note: Example numbers
:::

| File name | Suggested category | Business or Personal | Confidence |
|---|---|---|---|
| 2026-10-01_Google-Workspace_14.00.pdf | Software and subscriptions | Business | High |
| 2026-10-03_Canva_15.00.pdf | Software and subscriptions | Business | High |
| 2026-10-06_Office-Depot_42.18.pdf | Office supplies | Business | High |
| 2026-10-08_Blue-Bottle-Coffee_11.50.pdf | Meals | Business | Medium |
| 2026-10-10_Lopez-Design_300.00.pdf | Contract labor | Business | High |
| 2026-10-12_Squarespace_23.00.pdf | Advertising, corrected to Software and subscriptions | Business | Medium |
| 2026-10-15_Target_64.37.pdf | (left in Inbox, Needs review) | Personal | Low |
| 2026-10-18_Udemy_19.99.pdf | Education | Business | High |
| 2026-10-22_Food-Truck-Association_75.00.pdf | Professional fees | Business | High |
| 2026-10-31_Stripe-fees_38.42.pdf | Bank and payment fees | Business | High |

The founder checked six rows against the receipts. The coffee was a meeting with a truck owner, so Meals stays. The Target receipt was household shopping and stays out of the books.

```text
RECEIPTS JOB (example, Rolling Ledger)
Filing prompt from Lesson 2, plus:
Notes from my review:
- Squarespace is our website: Software and subscriptions, not Advertising.
- Target and grocery receipts are personal unless I say otherwise.
Schedule: Fridays at 9am (the laptop is open then)

EXPENSE BOT VENDORS
1. Web host  2. Google Workspace  3. Phone carrier
Ask first: purchases, financial transfers, changing settings, deleting data

EXCEPTIONS (14 bank transactions, October)
(a) Over $25, no receipt: Adobe $59.99 (Oct 9), phone carrier $65.00 (Oct 21)
(b) Receipt, no bank match: Udemy $19.99 (paid on a personal card, ask the accountant how to record it)
(c) Amount mismatch: none
Cleared: phone carrier, the Expense Bot downloaded the invoice on the 3rd
```

A patio builder's Inbox fills with supplier tickets and fuel receipts. A phone photo at the counter is enough.
:::

:::coached
**For 1-on-1 coaching clients.** Run a full month of real receipts.

1. Put every receipt from last month through the pipeline.
2. Measure: receipts filed automatically, flagged for review, and missing from the exceptions list.
3. Rewrite the prompt to cut the flagged count in half without hiding real problems.

**Bring to your session:** the Log, the exceptions list, and your before and after counts.

**Your coach will:**
- Review category accuracy on a sample of rows
- Check your agents' access and approval rules
- Help you decide what to automate next and what stays manual
:::
