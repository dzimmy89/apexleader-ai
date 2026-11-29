---
module: 1
lesson_number: 4
course: ai-accounting
template: v2
---

# Lesson 4: A 90-Day Cash-Flow Forecast

:::video
id: acct-l4-overview
kind: overview
status: paused
src: /learn/video/ai-accounting/acct-l4-overview.mp4
captions: /learn/video/ai-accounting/acct-l4-overview.vtt
poster: /learn/video/ai-accounting/acct-l4-overview.jpg
transcript: Profit tells you if the business works. Cash tells you if it survives the next three months. This is AI Accounting, lesson four: a ninety-day cash forecast. In this lesson: the sheet, the formulas, honest numbers, a late-payer scenario, and a ten-minute Monday update. Build a Google Sheet with thirteen weekly columns. Cash in and cash out go in rows, and each week's closing cash becomes next week's opening cash. That one link is what makes it a forecast. Gemini in Sheets can write the formulas, turn the weeks below your minimum buffer red, and draw the chart. Fill it with honest numbers: money arrives when clients actually pay, not when invoices are due. Then move your biggest payment four weeks later, and see what breaks. AI helps build it. You decide what the numbers mean. First, the layout.
:::

:::key-concept
Profit tells you if the business works. Cash tells you if it survives the next three months. Build a simple 13-week cash forecast in Google Sheets, use Gemini to write the formulas and spot problems, and update it every Monday in ten minutes. The forecast is a planning tool you own: AI helps build it, you decide what the numbers mean.
:::

:::figure
id: map
kind: lessonmap
track: accounting
eyebrow: AI Accounting · Lesson 4 of 5
title: From "profit looks fine" to seeing the cash gap 13 weeks out
alt: Solo founders run out of cash in a gap, a late client, renewals and a tax payment landing together. The lesson lays out a 13-week sheet with one link between weeks, has Gemini write the formulas and chart, fills it with honest numbers from earlier lessons, adds a late-payer scenario and sets a ten-minute Monday update. You finish knowing your lowest cash point and your action.
start:
  title: Profit looks fine
  text: Then a late client, renewals and a tax payment land together.
steps:
  - title: Lay out 13 weeks
    text: Closing cash feeds next week
  - title: Gemini writes formulas
    text: You check them
  - title: Honest numbers, a late payer
    text: Real payment history, taxes in
end:
  big: 10 min
  text: Each Monday, ending in one line. Lowest point, week, and your action.
source: AI Accounting, Lesson 4
:::

## What you'll be able to do

- Lay out a 13-week (roughly 90-day) cash forecast with weekly columns
- Use Gemini in Sheets to build formulas, a chart and a quick analysis
- Add a "late payer" scenario so a slow client doesn't surprise you
- Run a ten-minute Monday update with an agent preparing the inputs

## Why this matters

Solo founders rarely fail because the idea was bad. They run out of cash during a gap: a big client pays 45 days late, the annual software renewals land in the same month, and the quarterly tax payment is due. A 13-week view shows those gaps while you still have time to act: chase an invoice, delay a purchase, or line up a small credit line before you need it.

## Step 1: Lay out the sheet

Create a Google Sheet called "Cash forecast." Use one row per item and one column per week, 13 weeks forward.

```text
Row 1:  Week starting (13 Monday dates)
Row 2:  Opening cash
Rows 4-8:  Cash in
   - Invoices expected (by expected pay date, not invoice date)
   - Recurring clients (retainers)
   - Other income
Rows 10-17: Cash out
   - Software and subscriptions
   - Contractors
   - Marketing
   - Owner pay (draw)
   - Tax set-aside transfer
   - Quarterly estimated tax payment
   - One-off purchases
Row 19: Net change (cash in minus cash out)
Row 20: Closing cash (opening plus net change)
Row 21: Minimum cash buffer (a fixed amount you never want to drop below)
```

Next week's opening cash is this week's closing cash. That single link is what makes it a forecast instead of a list.

:::figure
id: link
kind: annotated
track: accounting
eyebrow: Step 1 · Lay out the sheet
title: One link makes it a forecast
alt: The forecast sheet has 13 weekly columns. Row 2 is opening cash, which equals last week's closing cash. Rows 4 to 8 are cash in by expected pay date and rows 10 to 17 are cash out, taxes included. Row 19 is net change, row 20 closing cash and row 21 the minimum buffer you never want to drop below.
file: Cash forecast, one week's column
code: |
  Row 2   Opening cash = last week's row 20  [1]
  Rows 4-8   Cash in, by expected pay date  [2]
  Rows 10-17 Cash out, taxes included  [3]
  Row 19  Net change = in - out
  Row 20  Closing cash = row 2 + row 19  [4]
  Row 21  Minimum cash buffer  [5]
notes:
  - title: The link
    text: This one formula turns a list into a forecast
  - title: Cash in
    text: Invoices, retainers, other income, by when they will really pay
  - title: Cash out
    text: Software, contractors, marketing, owner pay, tax set-aside, quarterly tax
  - title: Closing cash
    text: The number you watch
  - title: Buffer
    text: A fixed amount you never want to drop below
source: Lesson 4, Step 1
:::

## Step 2: Let Gemini build the formulas

If your Google Workspace or Google AI plan includes Gemini in Sheets, open the Gemini side panel. Google's help page says it can create tables, write and fix formulas, build charts, run analysis, and do actions like conditional formatting. Try prompts like:

```text
In this sheet, row 19 should be the total of rows 4 to 8 minus the total of rows 10 to 17 for each week column.
Row 20 should be row 2 plus row 19. Row 2 for each week after the first should equal row 20 of the previous week.
Write these formulas for columns B through N.
```

```text
Highlight any cell in row 20 that is lower than the value in row 21 in red.
```

```text
Create a line chart of row 20 (closing cash) and row 21 (minimum buffer) by week.
```

Two notes from Google's help page. First, charts Gemini inserts go on a new tab and don't update when the source data changes, so recreate the chart after big edits or build it yourself with Insert, Chart. Second, the Gemini panel's conversation is lost when you reload or close the sheet, so insert anything useful into the sheet right away.

No Gemini? Ask Claude or ChatGPT for the same formulas and paste them in. The structure matters more than the tool.

:::figure
id: gemini
kind: checklist
track: accounting
eyebrow: Step 2 · Gemini builds the formulas
title: What Gemini in Sheets does, and two things to watch
alt: Gemini in Sheets can write the net change, closing cash and opening cash formulas across 13 columns, highlight any week below the buffer in red and draw a line chart of closing cash against the buffer. Two cautions from Google's help page. Charts it inserts do not update when data changes, and the side panel conversation is lost on reload, so insert anything useful right away.
items:
  - title: Net change, closing and opening cash formulas
    text: Columns B through N
    status: pass
  - title: Red cells below the buffer
    text: Conditional formatting
    status: pass
  - title: Its inserted charts
    text: Go on a new tab and do not update. Rebuild after big edits.
    status: check
  - title: The side panel conversation
    text: Lost on reload. Insert useful answers into the sheet now.
    status: check
takeaway: No Gemini? Ask Claude or ChatGPT for the same formulas. The structure matters more than the tool.
source: Google, Collaborate with Gemini in Google Sheets
:::

## Step 3: Fill it with honest numbers

Pull the inputs from the systems you set up earlier:

:::figure
id: inputs
kind: table
track: accounting
eyebrow: Step 3 · Honest numbers
title: Where each input comes from
alt: Opening cash comes from today's bank feed balance. Expected invoices come from the Lesson 3 receivables, in the week each client really pays. Recurring costs come from Lesson 2 expenses, vendors that charged twice in 90 days. Taxes are a set-aside percentage of every payment plus US quarterly estimates around April 15, June 15, September 15 and January 15.
columns: Input | From | Rule
rows:
  - Opening cash | Bank feed (Lesson 1) | Today's business balance
  - Invoices expected | Receivables (Lesson 3) | Their real pay date, not the due date
  - Recurring costs | Expenses (Lesson 2) | Vendors that charged twice in 90 days
  - Tax set-aside | Your accountant | A percentage of every payment
  - Quarterly estimates | US calendar | Around Apr 15, Jun 15, Sep 15, Jan 15
highlight: Invoices expected
action: Have Cowork build the cash-in and recurring tables from your files. You check its assumption per client.
source: Lesson 4, Step 3
:::

- **Opening cash:** today's business bank balance, read from your accounting app's bank feed.
- **Invoices expected:** from your receivables list in Lesson 3. Put each invoice in the week you expect it to be paid, using that client's actual history, not the due date. If a client always pays 20 days late, plan for 20 days late.
- **Recurring costs:** from your categorized expenses in Lesson 2. Sort the last 90 days by vendor and list every subscription with its billing date.
- **Taxes:** set aside a percentage of every payment in a separate savings account (your accountant can suggest the percentage). If you make US quarterly estimated tax payments, they're generally due around April 15, June 15, September 15 and January 15. Put each one in its week.

An agent can gather this for you. With Claude Cowork and the Finance folder from earlier lessons:

```text
In my Finance folder, read "AR aging.csv" and "Expenses last 90 days.csv".
Produce two small tables I can paste into my cash forecast:
1. Expected cash in by week for the next 13 weeks. Use each client's average days late from the paid invoices in the file, not the due date. Show your assumption per client.
2. Recurring expenses by week for the next 13 weeks, based on vendors that charged at least twice in the last 90 days.
Do not change any source files.
```

You check its assumptions, then paste the tables in. QuickBooks also offers cash flow scenarios and P&L forecasting in its business intelligence tools (all plans, with limited capacity), which you can use to cross-check.

:::video
id: acct-l4-honest
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l4-honest.mp4
captions: /learn/video/ai-accounting/acct-l4-honest.vtt
poster: /learn/video/ai-accounting/acct-l4-honest.jpg
transcript: A forecast is only as honest as its inputs. Here's where each one comes from. Opening cash is today's bank balance, read from your accounting app's feed. Cash in comes from your receivables list, placed by when each client actually pays. If a client always pays twenty days late, plan for twenty days late. Recurring costs come from your categorized expenses: every vendor that charged at least twice in the last ninety days, in the week it bills. Then taxes. Set aside a percentage of every payment, and put each quarterly estimated payment in its week: around April fifteenth, June fifteenth, September fifteenth and January fifteenth. Claude Cowork can gather these tables from your Finance folder, and show its assumption for each client. Check those assumptions before you paste anything in. Next: the scenario that tests your plan.
:::

## Step 4: Add the "what if a big client is late" scenario

Duplicate the forecast tab and call it "Late payer." Move your largest expected invoice four weeks later. Then ask Gemini:

```text
Compare the closing cash in row 20 of the tabs "Cash forecast" and "Late payer".
Which weeks fall below the minimum buffer in row 21 in each case? Summarize in three bullet points.
```

:::figure
id: latepayer
kind: chart
track: accounting
eyebrow: Step 4 · The late-payer scenario
title: What one late client does to cash
alt: An illustrative 13-week forecast with a 3,000 dollar minimum buffer. In the base case, closing cash stays between about 4,200 and 6,600 dollars. In the late-payer case, the largest invoice arrives four weeks later, so closing cash dips to about 2,600 and 2,400 dollars in weeks 5 and 6, below the buffer, then recovers when the payment lands in week 8.
chart:
  type: line
  x: [W1, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12, W13]
  prefix: "$"
  series:
    - name: Base case
      values: [5200, 4800, 5600, 4400, 5100, 4900, 4200, 5000, 5400, 4700, 5900, 6100, 6600]
    - name: Late payer
      values: [5200, 4800, 5600, 3300, 2600, 2400, 2700, 5000, 5400, 4700, 5900, 6100, 6600]
      tone: signal
      dashed: true
  threshold:
    value: 3000
    label: Minimum buffer
  marks:
    - x: 5
      series: 1
      label: Below the buffer
      note: Act now, not in week 5
    - x: 7
      series: 1
      label: Late payment lands
action: "Below the buffer? Decide now: a deposit on new work, move a purchase, or talk to your bank before you need it."
source: Lesson 4, Step 4
note: Illustrative numbers
:::

If the late-payer case dips below your buffer, decide now: ask for a deposit on new work, move a purchase, or talk to your bank about a line of credit before you need it. Google's own help pages warn that Gemini can be wrong and is no substitute for a professional's judgment. Check the weeks it flags against the red cells yourself.

:::video
id: acct-l4-late-payer
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l4-late-payer.mp4
captions: /learn/video/ai-accounting/acct-l4-late-payer.vtt
poster: /learn/video/ai-accounting/acct-l4-late-payer.jpg
transcript: Your forecast assumes everyone pays on their usual schedule. Test what happens when one client doesn't. Duplicate the forecast tab, and name it Late payer. Find your largest expected payment and move it four weeks later. Then ask Gemini to compare closing cash on both tabs, and list the weeks that fall below your minimum buffer. Check its answer against the red cells yourself, because Gemini can be wrong. If the late-payer case dips below the buffer, decide now, while you still have time. Ask for a deposit on new work. Move a purchase. Or talk to your bank about a line of credit before you need one. And keep the sheet private: it holds your bank balance and your clients' names. Nothing in it can move money. It's a planning tool. In the exercise, you'll build your own.
:::

:::warning
A forecast sheet holds your bank balance and client names. Keep it private: don't share it with "anyone with the link," and remember Google notes that Gemini content in a file shared outside your organization may be visible to those people. Nothing in this sheet should be able to move money. It is a planning tool only.
:::

## Step 5: The Monday ten minutes

Every Monday:

:::figure
id: monday
kind: loop
track: accounting
eyebrow: Step 5 · The Monday ten minutes
title: Four moves, one sentence
alt: Every Monday, update opening cash from the bank feed, move paid invoices out of expected and add new ones, delete the past week and add a new week 13, then find the lowest closing cash in the next 13 weeks and write one sentence at the top, lowest point, which week and your action. Cowork can gather the inputs early Monday. The decision stays yours.
center: 10 min, Mondays
steps:
  - title: Update opening cash
    text: From the bank feed
  - title: Refresh invoices
    text: Paid out, new ones in
  - title: Roll the window
    text: Drop last week, add week 13
  - title: Write the sentence
    text: '"Lowest point: $X in week of Y. Action: Z."'
    who: you
source: Lesson 4, Step 5
:::

1. Update opening cash from the bank feed.
2. Move any paid invoices out of "expected," and add new ones.
3. Delete the past week's column and add a new week 13.
4. Look at the lowest closing cash in the next 13 weeks. Write one sentence at the top: "Lowest point: $X in week of Y. Action: Z."

You can schedule the input-gathering prompt from Step 3 in Cowork (type `/schedule`) to run early Monday, so the tables are waiting for you. The decision in step 4 stays yours.

:::try-it
Write down three numbers: today's business bank balance, the total you expect to collect in the next 30 days, and the total you expect to spend. Is the 30-day closing number above the amount you'd want as a buffer? That's a one-line forecast. Now you're building the 13-week version.
:::

:::checkpoint
Q: A client's invoice is due in week 2, but they've paid their last four invoices about three weeks late. Where should the cash go in your forecast?
- [ ] Week 2, because that's the due date
- [x] Around week 5, based on their actual payment history
- [ ] Leave it out entirely until it's paid
Why: A cash forecast predicts when money actually arrives. Using real payment history keeps you from planning around money that won't be there yet.
:::

:::takeaways
- 13 weekly columns, opening cash linked to last week's closing cash
- Gemini writes the formulas, formatting and analysis; you check them
- Use real payment history, include taxes, and run a late-payer scenario
- Ten minutes every Monday, ending in one sentence: lowest point and your action
:::

## Go deeper

- [Collaborate with Gemini in Google Sheets](https://support.google.com/docs/answer/14356410) - what the side panel can create, analyze and format
- [Use the AI function in Google Sheets](https://support.google.com/docs/answer/15877199) - the =AI() formula, limits and refresh behavior
- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - cash flow scenarios and forecasting
- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - scheduling recurring tasks on your files
