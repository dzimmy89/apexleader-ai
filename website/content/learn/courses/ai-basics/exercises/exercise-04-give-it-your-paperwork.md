---
module: 1
lesson_number: 4
course: ai-basics
template: v3
---

# Exercise 4: Turn Receipts Into a Table

:::key-concept
At the end you have a table of at least five real receipts with the date, store, total and type of cost, and every total checked against the paper.
:::

**Time:** 15 minutes · **You'll need:** The Claude app on your phone and five paper receipts, or five photos of them · **Builds on:** Lesson 4

## Warm-up

:::checkpoint
Q: The table shows a total of $84.21 but the receipt says $48.21. What do you do?
- [ ] Trust the table, the tool reads better than you
- [x] Tell it the right number, then check the other rows too
- [ ] Throw out the whole table
Why: A blurry photo can flip numbers. Fix the row and check the rest. The paper is always right.
:::

## Steps

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · 15 minutes
title: Your route through this exercise
alt: The exercise in order. Gather and cover, 2 minutes. Photo and ask, 4 minutes. Check and fix, 6 minutes. Save, 3 minutes.
steps:
  - title: Gather and cover
    text: Five receipts, card numbers hidden
    time: 2 min
  - title: Photo and ask
    text: One table, four columns
    time: 4 min
  - title: Check and fix
    text: Each row against the paper
    time: 6 min
  - title: Save
    text: A file or your own sheet
    time: 3 min
source: AI Basics, Exercise 4
note: Times are estimates
:::

1. **Gather five receipts.** Any five from the last month. Cover any full card number with your thumb or a sticky note.

2. **Start a new chat** in the Claude app on your phone.

3. **Add the photos.** Press plus, then Camera. Take one photo of each receipt, flat and in good light.

4. **Ask for the table.** Type: "Put these in a table with columns for date, store, total and type of cost. If you can't read something, write UNSURE."

5. **Check each row.** Hold each receipt next to the screen. Check the date and the total. You should see them match.

6. **Fix what is wrong.** Tell it the right number: "Row 3 total is $48.21."

7. **Ask for the sum.** Type: "Add a total row." Add it up yourself too.

8. **Save it.** Ask: "Give me this as a file I can open in Excel." Or copy the table into your own sheet.

## Done when

- [ ] The table has at least five rows
- [ ] Every date and total matches the paper
- [ ] There is a total row and you checked it
- [ ] The table is saved somewhere outside the chat

:::example
title: See an example result
Here is the table for the sample business, Rolling Ledger, from five of a food truck's receipts.

| Date | Store | Total | Type |
|---|---|---|---|
| Dec 1 | Restaurant Depot | $212.40 | Food |
| Dec 1 | Shell | $61.18 | Fuel |
| Dec 2 | City Commissary | $150.00 | Kitchen rent |
| Dec 3 | Home Depot | $48.21 | Repairs |
| Dec 4 | Shell | $58.02 | Fuel |
| | **Total** | **$529.81** | |

One fix was needed: the Home Depot total first came back as $84.21.

A contractor's five might be the stone yard, the rental shop, fuel, the dump fee and lunch for the crew.
:::

:::coached
**For 1-on-1 coaching clients.** Take it one step further.

1. Do a full month of receipts, not five.
2. Ask for the types to match the categories your accountant uses. Paste in the list of categories.
3. Note how long the month took you and how many rows you had to fix.

**Bring to your session:** the month's table, the time it took and the number of fixes.

**Your coach will:**
- Check your categories against what your tax preparer needs
- Show you a faster way to do this each week
- Decide whether the AI Accounting course is your next step
:::
