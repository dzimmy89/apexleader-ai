---
module: 1
lesson_number: 4
course: ai-accounting
template: v3
---

# Exercise 4: Build Your 13-Week Cash Forecast

:::key-concept
At the end you have a Google Sheet that shows your cash for the next 13 weeks. It turns red in any week that drops below your safe level. You also test what happens if your biggest payment comes in late.
:::

**Time:** 40 minutes · **You'll need:** a Google account (Gemini in Sheets if your plan has it, or Claude or ChatGPT for formulas), your AR aging file and Expense log from Exercises 2 and 3 · **Builds on:** Lesson 4

:::video
id: acct-ex4-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-accounting/acct-ex4-setup.mp4
captions: /learn/video/ai-accounting/acct-ex4-setup.vtt
poster: /learn/video/ai-accounting/acct-ex4-setup.jpg
transcript: Thirteen columns, one link, and a Monday note that names your lowest week. Let's build your forecast. In this exercise you'll build a thirteen-week cash forecast with Gemini's help. Create the sheet, with thirteen Monday dates across the top and the row labels from the lesson. Have Gemini, Claude or ChatGPT write the formulas, then test them: type one thousand into a cash-in cell, and check that closing cash and next week's opening cash both change. Set a minimum buffer, and turn the weeks below it red. Fill cash in by expected pay date, and cash out with recurring costs, owner pay and taxes. Chart it. Then copy the tab, move your largest payment four weeks later, and write one line: the lowest point, which week, and one action. So: which week is your tightest, and what will you do about it? Pause here and build it.
:::

## Warm-up

:::checkpoint
Q: Which number makes a cash forecast link from week to week?
- [ ] Total income for the year
- [x] Each week's opening cash equals the previous week's closing cash
- [ ] The average monthly profit
Why: Linking closing cash to the next week's opening cash is what turns a list of numbers into a running forecast.
:::

## Steps

:::figure
id: start
kind: compare
track: accounting
eyebrow: Exercise 4 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with a bank balance and a rough sense of what is coming in. You finish with a 13-week Cash forecast sheet whose weeks link, cash in placed by expected pay date, taxes and owner pay in cash out, a Late payer tab showing which weeks fall below your buffer, a Monday note naming the lowest point and an action, and a recurring 10-minute Monday event.
before:
  label: Where you start
  title: A balance and a hunch
  items:
    - AR aging and Expense log from Exercises 2 and 3
    - No view past this month
after:
  label: What you'll have
  title: A 13-week forecast you update weekly
  items:
    - 13 linked weekly columns and a buffer in red
    - Cash in by real pay date, taxes and owner pay out
    - A Late payer tab
    - A Monday note and a recurring 10-minute event
source: Exercise 4
:::

1. **Create the sheet.** Make a new Google Sheet called `Cash forecast`. Put the next 13 Monday dates in B1 to N1. Put the row labels from Lesson 4 in column A.

2. **Build the formulas.** Open Gemini in the side panel and use the formula request from Lesson 4. No Gemini? Paste the same request into Claude or ChatGPT and copy the formulas in. Test it: type 1,000 into a cash-in cell.

   You should see closing cash change, and next week's opening cash change with it.

3. **Add the warning.** In row 21, set your minimum buffer. That is the cash level you would not want to drop below. Ask Gemini to turn closing cash red when it is under the buffer. Or use Format, then Conditional formatting.

4. **Fill cash in.** From your AR aging file, put each open invoice in the week you expect it to be paid. Go by how that client has paid before. Using the sample business? Assume clients pay 10 days after the due date.

5. **Fill cash out.** From your Expense log and bank export, put repeating costs in the right weeks. Add owner pay, a tax set-aside line and any quarterly tax payment due in these 13 weeks.

6. **Chart it.** Insert a line chart of closing cash and the minimum buffer. A chart Gemini inserts will not update when your numbers change. Build it with Insert, then Chart.

7. **Test a late payer.** Duplicate the tab as `Late payer`. Move your largest expected payment four weeks later. Check which weeks fall below the buffer.

8. **Write the Monday note.** In A23 write: "Lowest point: $X in week of Y. Action: Z." Pick a real action if the late-payer case dips below the buffer.

9. **Book the habit.** Add a 10-minute event every Monday: "Update cash forecast".

:::figure
id: route
kind: flow
track: accounting
eyebrow: Exercise 4 · route map
title: Your 40 minutes, step by step
alt: Three minutes to create the sheet with 13 Mondays, six to build and test the formulas, three to set the buffer and red warning, eight to fill cash in by expected pay date, eight to fill cash out with taxes and owner pay, three to chart it, five for the late-payer tab, and four to write the Monday note and book the recurring event.
steps:
  - title: Create the sheet
    text: 13 Mondays, Lesson 4 row labels
    time: 3 min
  - title: Formulas, tested
    text: Type 1,000 and watch the next week change
    time: 6 min
  - title: Buffer in red
    text: A number you'd feel uneasy below
    time: 3 min
    who: you
  - title: Cash in by pay date
    text: Each client's real history
    time: 8 min
    who: you
  - title: Cash out, taxes in
    text: Owner pay, tax set-aside, quarterly tax
    time: 8 min
  - title: Chart and late payer
    text: Largest payment four weeks later
    time: 8 min
  - title: Monday note
    text: Lowest point, week, action. Book the habit.
    time: 4 min
    who: you
source: Exercise 4, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **Next week's opening cash does not change.** It must equal last week's closing cash. Ask Gemini to fix that one formula.
- **You do not know your buffer.** Start with one month of fixed costs.
- **The numbers look too good.** Check that owner pay and the tax set-aside are both in cash out.

## Done when

- [ ] The sheet has 13 weekly columns, and opening cash links to the prior week's closing cash
- [ ] Cash in uses expected pay dates, not invoice due dates
- [ ] Taxes and owner pay are included in cash out
- [ ] A Late payer tab exists, and you know which weeks (if any) fall below your buffer
- [ ] The Monday note names the lowest point and one action

:::example
title: See an example result
Here is the first forecast for the sample business, Rolling Ledger, for the 13 weeks starting Monday, November 9, 2026.

:::video
id: acct-ex4-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-accounting/acct-ex4-reveal.mp4
captions: /learn/video/ai-accounting/acct-ex4-reveal.vtt
poster: /learn/video/ai-accounting/acct-ex4-reveal.jpg
transcript: For Rolling Ledger, the base case stays above the buffer, and one late client changes that. Here's the example. The forecast starts the week of November ninth with six thousand, two hundred dollars of opening cash, and a minimum buffer of three thousand. Monthly client fees arrive by card every week. The big unknown is a one-time catch-up project for a three-truck client: twelve hundred dollars, expected the week of December seventh. In the base case, the lowest point is three thousand, six hundred dollars, the week of December twenty-eighth, when the annual software renewals land. In the late-payer tab, that twelve hundred dollars moves to the week of January fourth. Now two weeks drop below the buffer: twenty-eight fifty on December twenty-first, and twenty-four hundred on December twenty-eighth. The Monday note says: ask for a fifty percent deposit on the next catch-up project, and move the four-hundred-dollar printer to February.
:::

:::figure
id: result
kind: chart
track: accounting
eyebrow: Example result · Rolling Ledger
title: One late $1,200 payment takes two weeks below the buffer
alt: Rolling Ledger's forecast from November 9, 2026, with a 3,000 dollar buffer. In the base case, closing cash for the weeks of December 7 to January 4 runs 4,500, 4,300, 4,050, 3,600 and 3,950 dollars, lowest on December 28. If the 1,200 dollar project payment arrives four weeks late, it runs 3,300, 3,100, 2,850, 2,400 and 3,950, below the buffer on December 21 and 28.
chart:
  type: line
  x: [Dec 7, Dec 14, Dec 21, Dec 28, Jan 4]
  prefix: "$"
  series:
    - name: Base case
      values: [4500, 4300, 4050, 3600, 3950]
    - name: Late payer
      values: [3300, 3100, 2850, 2400, 3950]
      tone: signal
      dashed: true
  threshold:
    value: 3000
    label: Minimum buffer
  marks:
    - x: 3
      series: 1
      label: "$2,400, the lowest point"
      note: Annual renewals land the same week
    - x: 4
      series: 1
      label: The $1,200 payment lands
takeaway: "Action: ask for a 50% deposit on the next catch-up project and move the $400 printer purchase to February."
source: Exercise 4, example result
note: Example numbers
:::

```text
CASH FORECAST INPUTS (example, Rolling Ledger)
Weeks: 13 Mondays from Nov 9, 2026
Opening cash: $6,200 (bank feed, Nov 9)
Minimum buffer: $3,000
Cash in:  24 clients x $149 a month, about $825 a week by card
          Catch-up project for a 3-truck client: $1,200, expected week of Dec 7
          (this client pays about 10 days after the due date)
Cash out: owner draw $2,000, first week of each month
          software $180 a month, plus $900 of annual renewals, week of Dec 28
          contractor $300 a month
          tax set-aside 25% of cash in, moved to tax savings every week
          Q4 estimated tax, Jan 15, paid from tax savings
```

| Week of | Base case closing cash | Late payer closing cash |
|---|---|---|
| Dec 7 | $4,500 | $3,300 |
| Dec 14 | $4,300 | $3,100 |
| Dec 21 | $4,050 | $2,850 (below buffer) |
| Dec 28 | $3,600 (lowest) | $2,400 (below buffer, lowest) |
| Jan 4 | $3,950 | $3,950 |

```text
A23: Lowest point: $2,400 in week of Dec 28 (late payer). Action: ask for a 50% deposit
on the next catch-up project, and move the $400 printer purchase to February.
Calendar: "Update cash forecast", Mondays, 10 minutes, recurring.
```

A patio builder's forecast swings with deposits and material orders. Put each job's deposit, supplier bill and final payment in its own week.
:::

:::coached
**For 1-on-1 coaching clients.** Make the forecast decision-ready.

1. Add a third scenario: your best realistic month (a new client starts in week 3).
2. Compare your forecast for the past four weeks against what actually happened, and note the biggest miss.
3. Write your cash rules: buffer amount, when you'd delay a purchase, when you'd talk to your bank about credit.

**Bring to your session:** the forecast with three scenarios, your forecast-vs-actual note, and your cash rules.

**Your coach will:**
- Check your assumptions on timing of cash in and taxes
- Stress-test the plan with one more "what if"
- Agree on the one number you'll watch each Monday
:::
