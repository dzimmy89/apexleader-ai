---
module: 1
lesson_number: 4
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-accounting/2, ai-accounting/3
pairs: google-gemini/2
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
Profit tells you if the business works. Cash tells you if it survives the next three months. Build a simple 13-week cash forecast in Google Sheets. Let Gemini write the formulas and spot problems. Update it every Monday in ten minutes. AI helps build the forecast. You decide what the numbers mean.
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

- Lay out a 13-week cash forecast with one column per week
- Use Gemini in Sheets to build the formulas, a chart and a quick check
- Add a "late payer" version, so a slow client does not surprise you
- Run a ten-minute Monday update

## Before you start

You need:

- A Google account and Google Sheets
- Your unpaid invoices list from Lesson 3 and your expenses from Lesson 2
- Today's business bank balance
- About 45 minutes

Gemini in Sheets needs a Google plan that includes it. If you do not have one, Claude or ChatGPT can write the same formulas.

## Why this matters

One-person businesses rarely fail because the idea was bad. They run out of cash during a gap.

A big client pays 45 days late. The yearly software bills land in the same month. The quarterly tax payment comes due.

A 13-week view shows those gaps while you still have time to act. You can chase an invoice, delay a purchase or arrange a small credit line before you need it.

## Step 1: Lay out the sheet

1. Create a Google Sheet called "Cash forecast".
2. Use one row per item and one column per week, for 13 weeks.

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

You should see 13 dated columns and the row labels down the side.

Next week's opening cash is this week's closing cash. That one link turns a list into a forecast.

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

1. In your sheet, open the Gemini side panel.
2. Paste this:

```text
In this sheet, row 19 should be the total of rows 4 to 8 minus the total of rows 10 to 17 for each week column.
Row 20 should be row 2 plus row 19. Row 2 for each week after the first should equal row 20 of the previous week.
Write these formulas for columns B through N.
```

3. Insert the formulas it offers. Then paste this:

```text
Highlight any cell in row 20 that is lower than the value in row 21 in red.
```

4. Then this:

```text
Create a line chart of row 20 (closing cash) and row 21 (minimum buffer) by week.
```

You should see formulas in rows 19 and 20, and a chart on a new tab.

Google's help page gives two cautions. A chart that Gemini inserts does not update when your numbers change, so make it again after big edits. And the side panel forgets the chat when you close the sheet, so insert anything useful right away.

No Gemini? Ask Claude or ChatGPT for the same formulas and paste them in.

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

Take each number from the systems you set up earlier.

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

- **Opening cash.** Today's business bank balance, from your accounting app.
- **Invoices expected.** From your Lesson 3 list. Put each invoice in the week you expect to be paid. Use that client's real history, not the due date. If a client always pays 20 days late, plan for 20 days late.
- **Regular costs.** From your Lesson 2 expenses. List each subscription with its billing date.
- **Taxes.** Set aside part of every payment in a separate savings account. Your accountant can suggest how much. US quarterly tax payments are usually due around April 15, June 15, September 15 and January 15. Put each in its week.

Claude can gather the first two for you.

1. Export your last 90 days of expenses from your accounting app. Save the file as "Expenses last 90 days.csv" in your Finance folder.
2. In the Claude desktop app, with the Finance folder connected, paste this:

```text
In my Finance folder, read "AR aging.csv" and "Expenses last 90 days.csv".
Produce two small tables I can paste into my cash forecast:
1. Expected cash in by week for the next 13 weeks. Use each client's average days late from the paid invoices in the file, not the due date. Show your assumption per client.
2. Recurring expenses by week for the next 13 weeks, based on vendors that charged at least twice in the last 90 days.
Do not change any source files.
```

3. Check what it assumed for each client. Then paste the tables into your sheet.

You should see closing cash filled in for all 13 weeks.

QuickBooks also has cash flow forecasting. You can use it as a second check.

:::video
id: acct-l4-honest
kind: inline
status: paused
src: /learn/video/ai-accounting/acct-l4-honest.mp4
captions: /learn/video/ai-accounting/acct-l4-honest.vtt
poster: /learn/video/ai-accounting/acct-l4-honest.jpg
transcript: A forecast is only as honest as its inputs. Here's where each one comes from. Opening cash is today's bank balance, read from your accounting app's feed. Cash in comes from your receivables list, placed by when each client actually pays. If a client always pays twenty days late, plan for twenty days late. Recurring costs come from your categorized expenses: every vendor that charged at least twice in the last ninety days, in the week it bills. Then taxes. Set aside a percentage of every payment, and put each quarterly estimated payment in its week: around April fifteenth, June fifteenth, September fifteenth and January fifteenth. Claude Cowork can gather these tables from your Finance folder, and show its assumption for each client. Check those assumptions before you paste anything in. Next: the scenario that tests your plan.
:::

## Step 4: Add the "late payer" version

1. Copy the forecast tab. Name the copy "Late payer".
2. In the copy, move your largest expected invoice four weeks later.
3. Paste this into Gemini:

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

You should get three short points naming the weak weeks.

4. Check those weeks against the red cells yourself. Google warns that Gemini can be wrong.

If the late version dips below your buffer, decide now. Ask for a deposit on new work, move a purchase or talk to your bank about a credit line.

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
This sheet holds your bank balance and client names. Keep it private. Do not share it with "anyone with the link". Nothing in this sheet should be able to move money. It is for planning only.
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

1. Update opening cash from your bank balance.
2. Remove invoices that were paid. Add new ones.
3. Delete last week's column and add a new week 13.
4. Find the lowest closing cash in the 13 weeks. Write one sentence at the top: "Lowest point: $X in week of Y. Action: Z."

You can ask Claude to run the Step 3 request early each Monday, so the tables are waiting. The Claude app must be open for it to reach your folder.

The decision in step 4 stays yours.

:::try-it
Write down three numbers: today's business bank balance, what you expect to collect in the next 30 days and what you expect to spend. Is the result above the buffer you would want? That is a one-line forecast. Now build the 13-week version.
:::

## If it goes wrong

- **Closing cash shows an error.** A formula points at the wrong row. Paste the Step 2 request again.
- **The chart looks out of date.** Gemini's charts do not refresh. Make a new one.
- **The forecast is always too rosy.** You are using due dates. Use each client's real pay history.
- **Every week is below the buffer.** Lower the buffer to a number you can really hold, then work on the two weakest weeks.

:::checkpoint
Q: A client's invoice is due in week 2, but they've paid their last four invoices about three weeks late. Where should the cash go in your forecast?
- [ ] Week 2, because that's the due date
- [x] Around week 5, based on their actual payment history
- [ ] Leave it out entirely until it's paid
Why: A cash forecast predicts when money actually arrives. Using real payment history keeps you from planning around money that won't be there yet.
:::

:::takeaways
- Use 13 weekly columns. Opening cash equals last week's closing cash.
- Gemini writes the formulas and highlights. You check them.
- Use real pay history, include taxes and run a late payer version.
- Ten minutes every Monday, ending in one sentence: the lowest point and your action.
:::

## Go deeper

- [Collaborate with Gemini in Google Sheets](https://support.google.com/docs/answer/14356410) - what the side panel can create, check and format
- [Use the AI function in Google Sheets](https://support.google.com/docs/answer/15877199) - the =AI() formula and its limits
- [New and ongoing feature updates in QuickBooks in 2026](https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/) - cash flow forecasting
- [Get started with Claude Cowork](https://support.claude.com/articles/13345190) - repeat jobs on your files
