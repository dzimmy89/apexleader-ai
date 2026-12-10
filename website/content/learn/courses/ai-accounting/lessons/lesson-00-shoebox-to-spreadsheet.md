---
module: 1
lesson_number: 0
course: ai-accounting
template: v3
checked: 2026-12
needs: ai-basics/4
pairs: ai-sales/0, ai-accounting/2
---

# Lesson 0: Shoebox to Spreadsheet: Receipts With Your Phone and Claude

:::key-concept
A receipt is only useful if you can find it and it is in a list. Take a photo the day you get it. Once a week, hand the photos to Claude and get a table back. Fifteen minutes a week saves you days at tax time.
:::

:::figure
id: map
kind: lessonmap
eyebrow: AI Accounting · Starter lesson · before Lesson 1
title: From a shoebox of receipts to a list your accountant can use
alt: You start with paper receipts in the truck and a scramble at tax time. The lesson sets up one photo album on your phone, a weekly table made by Claude, and one spreadsheet for the year. You finish with this week's receipts in a list and a 15-minute Friday habit.
start:
  title: A shoebox
  text: Receipts in the truck, the wallet and the glovebox.
steps:
  - title: Photo it the day you get it
    text: Into one album on your phone
  - title: Table it once a week
    text: Claude reads the photos
  - title: Keep one sheet for the year
    text: Paste each week under the last
end:
  big: A list your accountant can use
  text: Fifteen minutes every Friday.
source: AI Accounting, Lesson 0
:::

## What you'll be able to do

- Capture every receipt in seconds
- Turn a week of receipts into a table
- Keep one tidy list for the whole year
- Hand your accountant something they can use

## Before you start

You need:

- The Claude app on your phone
- A free Google account, for Google Sheets. Excel works too.
- This week's receipts
- About 15 minutes

The free plan is enough to start. This lesson is about keeping records. It is not tax advice. Your accountant decides what you can claim.

## Step 1: Make one album

1. Open the Photos app on your phone.
2. Make a new album. Name it **Receipts** and the year.
3. From today, every time you get a receipt, take a photo before you leave the counter. Add it to the album.

Lay the receipt flat. Get all of it in the frame. If a full card number shows, cover it with your thumb.

Once you have the photo, the paper matters much less. Ask your accountant how long to keep the paper itself.

## Step 2: Make the year's sheet

1. Go to **sheets.google.com** and click **Blank spreadsheet**.
2. Name it **Expenses** and the year.
3. Type these five headings in the first row:

| Date | Paid to | Amount | Type | What for |
|---|---|---|---|---|

For **Type**, keep a short fixed list. Ask your accountant for theirs. If you don't have one yet, start with: Materials, Fuel, Tools, Vehicle, Insurance, Office, Meals, Other.

## Step 3: Table the week

Every Friday:

1. Open the Claude app and start a **new chat**.
2. Press **plus** and add this week's photos from your Receipts album.
3. Type:

```text
Read these receipts. Make a table with these columns:
Date, Paid to, Amount, Type, What for.
For Type, use only one of these: Materials, Fuel, Tools, Vehicle,
Insurance, Office, Meals, Other.
If you can't read something, write UNSURE. Do not guess.
```

You should see a table with one row for each receipt.

:::figure
id: friday
kind: flow
eyebrow: The Friday habit · 15 minutes
title: Photo all week, table on Friday
alt: During the week you take a photo of each receipt as you get it. On Friday you add the photos to a Claude chat and ask for a table. You check each amount against the photo. Then you paste the rows into the year's sheet. Checking the amounts is your step.
steps:
  - title: Photo each receipt
    text: The day you get it
    icon: camera
    who: you
  - title: Ask for the table
    text: Five columns, your fixed types
    icon: table
  - title: Check each amount
    text: Against the photo
    icon: circle-check
    who: you
  - title: Paste into the year's sheet
    text: Under last week's rows
    icon: clipboard
source: AI Accounting, Lesson 0
:::

## Step 4: Check it

1. Look at each row next to its photo.
2. Check the **amount** and the **date** on every one.
3. Fix anything marked UNSURE. Tell Claude the right value, or type it in yourself later.

A blurry photo can turn $48 into $84. This check takes two minutes and it matters.

## Step 5: Add it to the year

1. Press and hold on the table in Claude and choose **Copy**. Or ask: "Give me this as a file I can open in Excel."
2. Open your Expenses sheet.
3. Click the first empty row under last week's and paste.

You should see this week's rows under the last ones, in the same five columns.

A food truck owner's week might be food, fuel and commissary rent. A contractor's might be the stone yard, a saw blade, fuel and a dump fee.

## At tax time

Share the sheet with your accountant. In Google Sheets, click **Share** and type their email. They get a clean list with dates, amounts and types, and you still have every photo if they ask.

## If it goes wrong

- **You forget to take photos.** Tie it to a habit. Photo first, then put your wallet away.
- **You missed a few weeks.** Do them in batches of ten photos. Don't try to do fifty at once.
- **Claude picks the wrong type.** Tell it once: "Anything from the stone yard is Materials." Add that line to your saved request.
- **The paste lands in one box.** Ask Claude for a file to open in Excel, then copy from that.
- **A receipt has faded.** Type the row in by hand, and write "faded" in the last column.

:::checkpoint
Q: It is Friday. Claude's table shows a fuel receipt for $612.40. You never spend that much on fuel. What do you do?
- [ ] Paste it into the year's sheet anyway
- [x] Look at the photo and fix the amount before you paste
- [ ] Delete the row
Why: The photo is the truth. Check the amount on every row before it goes into the year's sheet, because that sheet is what your accountant will trust.
:::

:::takeaways
- Photo every receipt the day you get it, into one album
- Once a week, Claude turns the photos into a table
- Check every amount and date against the photo
- One sheet for the year, shared with your accountant
:::
