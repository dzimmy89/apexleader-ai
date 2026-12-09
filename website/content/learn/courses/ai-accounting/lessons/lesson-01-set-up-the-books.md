---
module: 1
lesson_number: 1
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-accounting/0
pairs: ai-accounting/2, one-person-company/1
---

# Lesson 1: Set Up the Books

:::video
id: acct-l1-overview
kind: overview
status: paused
src: /learn/video/ai-accounting/acct-l1-overview.mp4
captions: /learn/video/ai-accounting/acct-l1-overview.vtt
poster: /learn/video/ai-accounting/acct-l1-overview.jpg
transcript: Every receipt bot, forecast and tax summary starts with the same question: was this business or personal? Answer it once, today. This is AI Accounting, lesson one: set up the books. In this lesson: separate the money, pick one app, connect a read-only feed, and write your back-office rules. Open one business account and one card, and put every business dollar through them. Pick one accounting app: QuickBooks Online if you want built-in agents and room to grow, or Wave if you want free and simple. Connect your bank inside the app, as a read-only feed. Set up a short category list that maps to Schedule C, so tax season becomes a report, not a project. Then write your rules before you hire a single agent. Rule one: agents never move money. First, separate the money.
:::

:::key-concept
AI can only keep clean books if the place it writes into is clean. Open a separate business bank account. Pick one accounting app. Connect the bank so the app can read it. Set up categories that match your tax form. Then write down what each AI helper may touch.
:::

:::figure
id: map
kind: lessonmap
track: accounting
eyebrow: AI Accounting · Lesson 1 of 5
title: From mixed accounts to books every agent can read
alt: You start with business and personal money mixed in one account, so every agent first has to guess which is which. The lesson opens a separate account and card, picks one accounting app, connects a read-only bank feed with categories mapped to Schedule C and writes back-office rules. You finish with clean books and agents that never touch money movement.
start:
  title: Mixed money
  text: Every receipt bot and tax summary starts by guessing what was personal.
steps:
  - title: One account, one card
    text: Every business dollar, from today
  - title: One app, a read-only feed
    text: Categories mapped to Schedule C
  - title: Write the rules first
    text: Agents never move money
end:
  big: 1 feed
  text: Every later lesson reads business transactions only. Tax season becomes a report.
source: AI Accounting, Lesson 1
:::

## What you'll be able to do

- Keep business and personal money apart with one account and one card
- Choose between QuickBooks Online and Wave
- Set up a short category list that matches your tax return
- Write rules that keep AI helpers away from moving money

## Before you start

You need:

- Your business name, and your EIN or Social Security number for the bank
- About an hour, plus the time the bank takes to open the account

If you did Lesson 0, bring your spreadsheet. It becomes your starting data.

## Why this matters

Every later lesson assumes one thing. When an AI tool reads your transactions, it reads only business ones.

Mixed accounts mean every job starts with "first, work out which of these were personal". That is the slowest job in small business bookkeeping, and AI does it badly.

An hour of setup now saves hours every quarter. It also makes your accountant's bill smaller.

## Step 1: Open a separate business account and card

1. Open a business checking account in the business's name. If you are a sole owner with no LLC, use your name plus your trading name.
2. Get a debit or credit card tied to it.

The bank will ask for your EIN or Social Security number. For an LLC it will also ask for your formation papers. The IRS issues an EIN free online. Never pay another website for one.

From today:

- All income lands in this account.
- All business spending goes on this card or from this account.
- If you pay for something personal by mistake, record it as an owner draw. If you pay a business cost with a personal card, record it as an owner contribution. Then stop doing it.

You should have one account and one card that hold only business money.

:::figure
id: separate
kind: table
track: accounting
eyebrow: Step 1 · Separate the money
title: What to do with every kind of transaction, from today
alt: From today, all income lands in the business account and all business spending goes on its card or from its account. A personal purchase made by mistake from the business account is recorded as an owner draw. A business cost paid with a personal card is recorded as an owner contribution. Then you stop doing either.
columns: Transaction | Record it as
rows:
  - Income from a client | Lands in the business account
  - A business cost | On the business card or account
  - Personal purchase from the business account | Owner draw, then stop
  - Business cost on a personal card | Owner contribution, then stop
action: Need an EIN for your LLC? The IRS issues them free online. Never pay a third-party site.
source: Lesson 1, Step 1
:::

## Step 2: Pick one accounting app

Both common choices work for a one-person business. Pick one and stay with it.

| | QuickBooks Online | Wave |
|---|---|---|
| Best for | Founders who expect to grow, hire, or want built-in AI agents | Freelancers and very small service businesses watching costs |
| Plans | Several tiers (Simple Start, Essentials, Plus, Advanced, plus lighter options). Prices for Essentials and up rose on renewals from August 1, 2026 | Starter (free core accounting and invoicing) and Pro (paid) |
| Bank feeds | Yes | Pro plan, through Plaid where your bank supports it |
| AI help (as of October 2026) | Intuit Intelligence and named agents: Accounting AI texts you when a card charge needs a receipt and reconciles against PDF statements (Essentials and up); Payments AI and Invoicing on Autopilot (beta) draft invoices you review and send | Auto-import, auto-merge and categorize on Pro; receipt scanning on Pro or as a Starter add-on |
| Accountant access | Accountant user invite | Collaborator access |

Plan names and features change often. Check [QuickBooks updates](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) and [Wave pricing](https://www.waveapps.com/pricing) before you buy.

Here is a simple rule. If you want the built-in AI help and expect more than a few dozen transactions a month, choose QuickBooks. If you want free and simple, start with Wave.

Moving later is possible but slow. Ask your accountant which one they like to work in.

:::figure
id: app
kind: picker
track: accounting
eyebrow: Step 2 · Pick one app
title: QuickBooks Online or Wave?
alt: Pick QuickBooks Online if you expect to grow or hire, want its built-in agents, and have more than a few dozen transactions a month. Accounting AI asks for receipts and reconciles on Essentials and up. Pick Wave if you want free and simple, with core accounting and invoicing free on Starter and bank feeds on Pro. Ask your accountant which they prefer.
question: Will you use in-app agents, with more than a few dozen transactions a month?
options:
  - name: QuickBooks Online
    tag: Yes, and growing
    when: You want Accounting AI, Payments AI and room to hire
    text: Accounting AI on Essentials and up. Renewal prices rose from Aug 1, 2026.
  - name: Wave
    tag: No, keep it free
    when: Freelancer or very small service business
    text: Starter is free. Bank feeds and auto-categorize need Pro.
action: Moving later is tedious. Ask your accountant which one they prefer to work in.
source: Lesson 1, Step 2. QuickBooks and Wave pricing pages
asof: October 2026
:::

## Step 3: Connect the bank and set up categories

1. Inside your accounting app, connect your business bank account and card.

This is a **bank feed**. The app can read your transactions. It cannot send money. Always do this inside the accounting app. Never give an AI chat your bank password.

You should see your recent transactions appear in the app.

:::figure
id: feed
kind: flow
track: accounting
eyebrow: Step 3 · A read-only feed
title: One account, one feed, one app
alt: Your business account and card feed transactions into the accounting app through a read-only connection set up inside the app, which cannot send money. The app sorts them into categories mapped to Schedule C. AI helpers read from the app through their own limited logins. No helper ever gets a bank login.
steps:
  - title: Business account and card
    text: Every business dollar
    icon: landmark
  - title: Read-only bank feed
    text: Imports transactions. Cannot send money.
    icon: arrow-down-to-line
  - title: Your accounting app
    text: Categories mapped to Schedule C
    icon: book-open
  - title: AI helpers
    text: Their own limited logins, never the bank
    icon: user-cog
takeaway: Connect the bank inside the accounting app, never by giving an AI chat your bank password.
source: Lesson 1, Step 3
:::

2. Set up your categories. Keep the list short. Match it to Schedule C, the US tax form most sole owners and one-owner LLCs file.

```text
Income: Service revenue
Expenses:
- Advertising
- Contract labor
- Software and subscriptions
- Office supplies
- Professional fees (legal, accounting)
- Travel
- Meals (business)
- Bank and payment processing fees
- Education and training
Equity: Owner contribution, Owner draw
```

3. To fit the list to your business, paste this into Claude or ChatGPT:

```text
I run a one-person bookkeeping service for food truck owners, as a single-member LLC in the US.
Suggest a chart of accounts of no more than 15 expense categories, each mapped to the matching Schedule C line.
Flag any category where the tax treatment has special rules (for example meals) so I can ask my accountant.
Do not give tax advice, just the mapping and the flags.
```

4. Show the result to your accountant once. A 15-minute review now prevents a year of wrong categories.

:::figure
id: categories
kind: cards
track: accounting
eyebrow: Step 3 · A short category list
title: Categories that turn tax season into a report
alt: A short chart of accounts for a one-person service business. One income line, service revenue. Expense categories for advertising, contract labor, software and subscriptions, professional fees, travel, business meals, and bank and payment fees, each mapped to a Schedule C line. Meals has special tax rules, so ask your accountant. Owner contribution and owner draw sit in equity.
items:
  - title: Service revenue
    text: Your one income line
    icon: banknote
    tag: Income
  - title: Software and subscriptions
    text: Your AI plans live here
    icon: app-window
  - title: Advertising and contract labor
    text: Each maps to its own Schedule C line
    icon: megaphone
  - title: Professional fees, travel
    text: Legal, accounting, trips for work
    icon: briefcase
  - title: Meals (business)
    text: Special tax rules. Flag it for your accountant.
    icon: utensils
    key: true
  - title: Bank and payment fees
    text: Processing fees, account fees
    icon: credit-card
  - title: Owner contribution and draw
    text: Equity, not income or expense
    icon: scale
    tag: Equity
action: Keep it to 15 expense categories or fewer, and have your accountant review it once.
source: Lesson 1, Step 3. US Schedule C
:::

:::video
id: acct-l1-feed
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l1-feed.mp4
captions: /learn/video/ai-accounting/acct-l1-feed.vtt
poster: /learn/video/ai-accounting/acct-l1-feed.jpg
transcript: Your AI helpers need to see your transactions. They never need your bank password. Here's how the money data flows. Your business account and card hold every business dollar. Inside your accounting app, connect them as a read-only feed. The app imports transactions. It can't send money. Your categories live in the app too. Keep them short, fifteen expense categories at most, each mapped to a line on Schedule C, like advertising, contract labor, and legal and professional fees. Then your AI helpers read from the app, through their own limited logins, and never through your bank. Ask Claude to draft the category list, and have your accountant review it once. Fifteen minutes now prevents a year of miscategorized expenses. Next: the rules every helper follows.
:::

## Step 4: Write your back office rules

You will set up several AI helpers in this course. Decide what each may touch before you start.

1. Make a document called "Back office rules".
2. Paste this in:

```text
Back office rules

1. Agents never move money. No agent gets bank logins, can initiate transfers, pay bills, or change payment details. I do those myself.
2. Each agent gets its own login with the lowest role that works (for example a limited or view-only user in the accounting app). Never my main password.
3. Agents may: read transactions, attach receipts, suggest categories, draft invoices and reminders, build reports.
4. Anything that leaves the business (invoices, reminders, messages to my accountant) waits for my click.
5. No passwords, full card numbers, SSNs or bank account numbers pasted into any AI chat.
6. I review the agent's work weekly. If it gets something wrong twice, I reduce its access.
```

:::figure
id: rules
kind: compare
track: accounting
eyebrow: Step 4 · Back office rules
title: What agents may touch, and what they never do
alt: Agents may read transactions, attach receipts, suggest categories, draft invoices and reminders, and build reports, each with its own lowest-role login. They never get bank logins, make transfers, pay bills or change payment details. Anything that leaves the business waits for your click, and no passwords, card numbers, SSNs or account numbers go into any chat. Two mistakes mean less access.
before:
  label: Agents may
  title: Read, attach, suggest, draft
  items:
    - Read transactions
    - Attach receipts and suggest categories
    - Draft invoices and reminders
    - Build reports
after:
  label: Agents never
  title: Move money
  items:
    - Get bank logins
    - Make transfers or pay bills
    - Change payment details
    - See passwords, full card numbers, SSNs
takeaway: Anything that leaves the business waits for your click. Wrong twice? Reduce its access.
source: Lesson 1, Step 4
:::

QuickBooks lets you add users with different roles. Wave lets you invite collaborators. Role names vary by plan. Check the help pages and pick the least access that still lets the helper do its job.

:::warning
Some AI helpers can sign in to websites and click around like a person. That is why rule 1 matters. A helper with your bank login can do anything you can. Give it nothing it would need to move money. Keep the sign-in codes for your bank and accounting app on your own phone.
:::

:::video
id: acct-l1-rules
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l1-rules.mp4
captions: /learn/video/ai-accounting/acct-l1-rules.vtt
poster: /learn/video/ai-accounting/acct-l1-rules.jpg
transcript: You're about to hire several AI helpers. Decide what each one may touch before you hire it. Write six back-office rules. One: agents never move money. No bank logins, no transfers, no paying bills. Two: each agent gets its own login, with the lowest role that works. Three: agents may read transactions, attach receipts, suggest categories, and draft invoices and reports. Four: anything that leaves the business waits for your click. Five: no passwords, card numbers or account numbers in any AI chat. Six: review the work weekly, and if an agent gets something wrong twice, reduce its access. Some agents can sign in to websites like a person. That's why rule one matters most. Keep two-factor on your bank and your accounting app, tied to your own phone. In the exercise, you'll write your own rules.
:::

## Step 5: Clean the starting line

1. Pick a start date. Use the day you opened the business account, or January 1.
2. Enter your opening balance in the app.
3. If you have a few months of mixed transactions, export them to a spreadsheet. Then paste this into Claude with the file:

```text
Here is a CSV of my personal checking account from March to June.
Mark each row Business, Personal, or Unsure, using this list of business vendors and customers: [paste list].
Add a short reason for every Unsure. Do not change any amounts.
```

4. Review every "Unsure" yourself.
5. Import only the business rows.

You should see your books start from a clean date, with business transactions only.

:::try-it
Open your bank app and count the last 20 transactions. How many were business? If the answer is not 0 or 20, you have your first task. Open the separate account this week.
:::

## If it goes wrong

- **The bank will not connect.** Some small banks are not supported. Download a statement file each month and import it.
- **You paid a business cost from your personal card.** Record it as an owner contribution. Keep the receipt.
- **You have too many categories.** Merge any that you use less than once a quarter.
- **You are unsure which tax form you file.** Ask your accountant before you set up categories.

:::checkpoint
Q: Your new expense agent asks for your bank login so it can "match receipts faster." What's the right move?
- [ ] Share it, but change the password afterward
- [x] Decline, and let it read transactions through the accounting app's bank feed with its own limited user
- [ ] Share it only if the agent promises not to make payments
Why: Agents never get bank logins. The accounting app's read-only feed gives the agent everything it needs to match receipts without any ability to move money.
:::

:::takeaways
- One business account and one card, from today, for every business dollar.
- QuickBooks Online for built-in AI help and growth. Wave for free and simple.
- Categories that match Schedule C turn tax season into a report.
- Write your back office rules first. AI helpers never move money.
:::

## Go deeper

- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - the AI features and which plans include them
- [Intuit Intelligence and Tax Deduction Maximizer in QuickBooks](https://quickbooks.intuit.com/r/product-update/intuit-intelligence-ai-business-tax-2026/) - the 2026 lineup
- [Wave pricing](https://www.waveapps.com/pricing) - Starter and Pro features
- [Early fall 2026 QuickBooks changes](https://mbchx.cpa/blog/early-fall-brings-big-quickbooks-changes-new-ai-features-new-pricing-and-what-users-should-know) - a CPA firm's summary of new features and pricing
