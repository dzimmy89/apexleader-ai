---
module: 1
lesson_number: 1
course: ai-accounting
template: v3
---

# Exercise 1: Open the Books and Write Your Back-Office Rules

:::key-concept
At the end your business money is separate from your personal money. You have an accounting app set up with your own list of categories. You also have a one-page set of rules that every AI helper in this course will follow.
:::

**Time:** 40 minutes · **You'll need:** your business bank account details (or a plan to open one), a QuickBooks Online or Wave account (a free trial or free plan is fine), Claude or ChatGPT · **Builds on:** Lesson 1

:::video
id: acct-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-accounting/acct-ex1-setup.mp4
captions: /learn/video/ai-accounting/acct-ex1-setup.vtt
poster: /learn/video/ai-accounting/acct-ex1-setup.jpg
transcript: One account, one app, and six rules every helper follows. Let's open your books. In this exercise you'll set up working books and write your back-office rules. First, the money: a business-only account and card, or time booked to open one. Choose QuickBooks Online or Wave, and write two sentences on why. Have Claude draft a category list with no more than fifteen expense categories, each mapped to Schedule C. Set up the app, and connect the bank feed if you can. Copy the six rules into a doc called Back office rules, and name each helper you plan to use. Check the app's user roles, so a helper can't pay bills or change bank details. Then turn on two-factor for your bank and your app. So: is there any path an agent could use to move money? Pause here and set up your books.
:::

## Warm-up

:::checkpoint
Q: You accidentally paid for a personal dinner with the business card. What's the right fix?
- [ ] Categorize it as Meals so it's a business expense
- [ ] Delete the transaction from the books
- [x] Record it as an owner draw and keep the card for business only from now on
Why: Personal spending from the business account is an owner draw, not an expense. Deleting it would make your books disagree with the bank.
:::

## Steps

:::figure
id: start
kind: compare
track: accounting
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with business money that may be mixed with personal and no written rules for AI helpers. You finish with a business-only account and card, or time booked to open one, an accounting app with 15 or fewer expense categories mapped to Schedule C, a read-only bank feed, a Back office rules doc that starts with agents never move money, and two-factor on.
before:
  label: Where you start
  title: Mixed money, no rules
  items:
    - Business and personal in one account, maybe
    - No app, or one set up years ago
after:
  label: What you'll have
  title: Working books and written rules
  items:
    - A business-only account and card, or time booked
    - 15 or fewer expense categories mapped to Schedule C
    - A read-only bank feed
    - '"Back office rules", starting with "Agents never move money"'
source: Exercise 1
:::

1. **Make the money decision.** No separate business bank account and card yet? List two banks to compare this week and book the time to open one. If you have one, write down its name and the last four digits only. Using the sample business? Treat it as a new one-owner LLC with a new account.

2. **Choose your app.** Use the table in Lesson 1 to pick QuickBooks Online or Wave. Write two sentences on why. If you have an accountant, ask which they prefer.

3. **Create your category list.** Run this in Claude or ChatGPT:

```text
I run [your business, or: a one-person bookkeeping service for food truck owners] as a [sole proprietor / single-member LLC] in the US.
Suggest a chart of accounts with no more than 15 expense categories, each mapped to the matching Schedule C line.
Add income categories and owner equity accounts (owner contribution, owner draw).
Flag any category with special tax rules so I can ask my accountant. No tax advice, only the mapping and flags.
```

   Read the list. Merge anything you will not use. Save it as `Chart of accounts` in a folder called `Finance`.

4. **Set up the app.** Create the company and enter your start date. Add or rename categories to match your list. Connect the business bank and card through the app's bank connection. On Wave this needs Pro. If you cannot connect yet, skip it and make a note.

   You should see your own categories in the app.

5. **Write your rules.** Copy the six rules from Lesson 1 into a doc called `Back office rules` in your Finance folder. Add one line for each helper you plan to use. For example: "Claude: Finance folder only."

6. **Plan the lowest access.** Look up your app's user roles in its help pages. Write down the role you would give an AI helper or a bookkeeper. Check that role cannot pay bills or change bank details.

7. **Turn on two-step sign-in.** Do it for your bank and your accounting app, tied to your own phone.

:::figure
id: route
kind: flow
track: accounting
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: Three minutes for the money decision, four to choose the app, eight to generate and trim your category list, ten to set up the app and connect the bank feed, six to write Back office rules, five to look up least-access user roles and four to turn on two-factor for your bank and accounting app.
steps:
  - title: Money decision
    text: Separate account, or two banks to compare
    time: 3 min
    who: you
  - title: Choose the app
    text: Two sentences on why
    time: 4 min
    who: you
  - title: Category list
    text: 15 or fewer, mapped to Schedule C
    time: 8 min
  - title: Set up the app
    text: Start date, categories, read-only feed
    time: 10 min
  - title: Back office rules
    text: Six rules plus one line per helper
    time: 6 min
    who: you
  - title: Least access
    text: A role that cannot pay or change bank details
    time: 5 min
  - title: Two-factor on
    text: Tied to your own phone
    time: 4 min
    who: you
source: Exercise 1, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **The category list is long.** Ask for "no more than 15 categories" and merge the rest into Other.
- **Your bank will not connect.** Skip it for now. You can upload a bank export in Exercise 2.
- **You paid for something personal with the business card.** Mark it as an owner draw, not an expense. Then pay the business back.

## Done when

- [ ] You have (or have booked time to open) a business-only bank account and card
- [ ] Your accounting app is set up with a category list of 15 or fewer expense categories mapped to Schedule C
- [ ] The bank feed is connected, or you've noted why not yet
- [ ] "Back office rules" exists, starting with "Agents never move money"
- [ ] Two-factor authentication is on for your bank and accounting app

:::example
title: See an example result
Here is the finished setup for the sample business, Rolling Ledger, run as a single-member LLC. Line numbers are from the current Schedule C; confirm the mapping with your accountant.

:::video
id: acct-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-accounting/acct-ex1-reveal.mp4
captions: /learn/video/ai-accounting/acct-ex1-reveal.vtt
poster: /learn/video/ai-accounting/acct-ex1-reveal.jpg
transcript: For Rolling Ledger, the books are open, and no helper can touch a dollar. Here's the example. The business is a single-member LLC, with a new business checking account and one debit card. The app is QuickBooks Online Essentials, because later lessons use its receipt and invoicing agents. The chart of accounts has one income category, eleven expense categories mapped to Schedule C, and two owner accounts. Two categories are flagged for the accountant: meals, which are usually only half deductible, and car costs, where mileage and actual expenses are two different methods. The bank feed is connected, read only. The back office rules name two helpers: Claude Cowork, with the Finance folder only, and an expense bot that may read and download from vendor portals. Their user role can't pay bills or change bank details. And two-factor is on for both the bank and the app.
:::

:::figure
id: result
kind: stats
track: accounting
eyebrow: Example result · Rolling Ledger
title: Rolling Ledger's books in QuickBooks Online Essentials
alt: Rolling Ledger's setup in QuickBooks Online Essentials, chosen for its receipt and invoicing agents at about 35 transactions a month. It has 1 income category, 11 expense categories mapped to Schedule C and 2 owner equity accounts. Two categories are flagged for the accountant, car costs and business meals. The bank feed is read-only and two-factor is on.
items:
  - value: "1"
    label: Income category
    note: Service revenue, Line 1
  - value: "11"
    label: Expense categories
    note: Each mapped to a Schedule C line
    key: true
  - value: "2"
    label: Owner accounts
    note: Contribution and draw, not on Schedule C
  - value: "2"
    label: Flags for the accountant
    note: Car costs (pick one method), meals
takeaway: "Helpers get a limited user, checked: it cannot pay bills or change bank details."
source: Exercise 1, example result
note: Example setup. Confirm line mapping with your accountant.
:::

**Money:** a new business checking account and one debit card in the LLC's name. Notes record the bank name and last four digits only.

**App:** QuickBooks Online Essentials. Why: later lessons use its receipt and invoicing agents, and the business expects about 35 transactions a month.

| Account | Schedule C line | Flag for the accountant |
|---|---|---|
| Service revenue (income) | Line 1 | |
| Advertising | Line 8 | |
| Car and truck expenses | Line 9 | Yes: mileage or actual costs, pick one method |
| Commissions and fees (payment processing) | Line 10 | |
| Contract labor | Line 11 | |
| Insurance | Line 15 | |
| Legal and professional services | Line 17 | |
| Office expense | Line 18 | |
| Supplies | Line 22 | |
| Travel | Line 24a | |
| Meals (business) | Line 24b | Yes: usually only 50% deductible |
| Other expenses: software, bank fees, education | Line 27a | |
| Owner contribution, Owner draw (equity) | Not on Schedule C | |

```text
BACK OFFICE RULES (example, Rolling Ledger)
1-6: copied from Lesson 1, starting with "Agents never move money."
Helpers:
- Claude Cowork: the Finance folder only
- Expense Bot: vendor portals, read and download only
User role for helpers: limited user, checked: cannot pay bills or change bank details
Two-factor: on for the bank and QuickBooks, tied to the founder's phone
Bank feed: connected, read-only
```

A patio builder's categories would add Materials, Equipment rental, Subcontractors, Fuel and Dump fees.
:::

:::coached
**For 1-on-1 coaching clients.** Clean up your real starting point.

1. Export your last three months of transactions from every account you've used for the business.
2. Have Claude mark each row Business, Personal or Unsure using your vendor and client list, then review every Unsure yourself.
3. Import only business rows, and list any owner contributions or draws you need to record.

**Bring to your session:** your chart of accounts, the cleaned transaction file, and your Back office rules.

**Your coach will:**
- Review your categories against how your business actually earns and spends
- Check your access plan for any path an agent could use to move money
- Agree on which questions to take to your accountant
:::
