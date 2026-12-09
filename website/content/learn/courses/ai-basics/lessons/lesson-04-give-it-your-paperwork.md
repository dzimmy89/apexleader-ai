---
module: 1
lesson_number: 4
course: ai-basics
template: v3
checked: 2026-12
needs: ai-basics/3
pairs: ai-accounting/2
---

# Lesson 4: Give It Your Paperwork

:::key-concept
You can hand Claude a photo, a PDF or a spreadsheet and ask about it in plain words. It reads the page for you. That turns a pile of paper into a list, a summary or a table in a minute or two.
:::

:::figure
id: map
kind: lessonmap
eyebrow: AI Basics · Lesson 4 of 8 · free
title: From a pile of paper to a clean table
alt: You start with paper receipts and long documents you have not read. The lesson shows how to add a photo or a file to a chat, ask a clear question about it, and check the answer against the page. You finish with one real document summed up and one set of receipts in a table.
start:
  title: A pile of paper
  text: Receipts in the truck, a contract you skimmed.
steps:
  - title: Add the photo or file
    text: The plus button, then pick it
  - title: Ask a clear question
    text: What you want out of it, and in what shape
  - title: Check it against the page
    text: Totals, dates and names
end:
  big: A table you can use
  text: One minute, not one evening.
source: AI Basics, Lesson 4
note: Free course
:::

## What you'll be able to do

- Add a photo, a PDF or a spreadsheet to a chat
- Ask for a summary, a list or a table
- Check the answer against the real page
- Know which papers to keep out of it

## Before you start

You need:

- The Claude app on your phone, from Lesson 2
- One paper receipt, or any letter or contract
- About 10 minutes

The free plan lets you add files, up to its limit.

## Three kinds of paperwork

| What you have | How it gets in | A good first ask |
|---|---|---|
| A paper receipt or letter | Take a photo with the phone app | "List the store, date, total and what it was for" |
| A PDF, such as a contract or quote | Add the file from your phone or computer | "Sum this up in five points. What do I have to do, and by when?" |
| A spreadsheet | Add the file | "Which customers owe me money, and how much?" |

A PDF is a document saved so it looks the same on every screen. Most contracts and bills sent by email are PDFs.

## Step by step: a receipt

1. Open the Claude app on your phone and start a **new chat**.
2. Press the **plus** button next to the typing box.
3. Press **Camera** and take a photo of the receipt. Hold the phone flat and get the whole receipt in.
4. Type: "Read this receipt. Give me the store, the date, the total and what it was for."
5. Press send.

You should see the four facts listed in a few seconds.

Now do three receipts at once:

1. Press **plus** and take three photos, one after the other.
2. Type: "Put these in a table with columns for date, store, total and type of cost."

You should see a table with one row for each receipt.

:::figure
id: receipt-flow
kind: flow
eyebrow: Receipts
title: From shoebox to table in four moves
alt: Take a photo of each receipt, ask for a table with date, store, total and type, check each total against the paper, then copy the table into your own spreadsheet. Checking the totals is your step.
steps:
  - title: Photo
    text: Flat, whole receipt in the frame
    icon: camera
  - title: Ask for a table
    text: Date, store, total, type
    icon: table
  - title: Check the totals
    text: Each one against the paper
    icon: circle-check
    who: you
  - title: Copy it out
    text: Into your own spreadsheet
    icon: clipboard
source: AI Basics, Lesson 4
:::

## Step by step: a long document

1. On your computer, open Claude and start a **new chat**.
2. Press **plus**, then pick the file. It may say "Upload a file".
3. Type your question. Be clear about what you want:

```text
This is a contract from a supplier.
Sum it up in plain words, in five points.
Then list anything I must do, with the date for each.
Then list anything that could cost me money.
```

You should see three short lists. Each point should match something in the document.

A food truck bookkeeper might do this with a new software contract. A contractor might do it with a supplier's terms for pavers and wall block.

## Check it against the page

It reads well, but not perfectly. A blurry photo or small print can trip it.

- **Check every total.** Look at the paper, then at the table.
- **Check dates.** 3/4 can be read as March 4 or April 3.
- **Ask where it found something.** Type "Which part of the document says that?" It will quote the line.

:::warning
Keep these out: bank logins, passwords, card numbers, and anything with a Social Security number on it. Cover them or leave that page out. Lesson 5 has the full list.
:::

## If it goes wrong

- **It can't read the photo.** Take it again in better light, closer, with no shadow.
- **A total is wrong.** Tell it: "The total on the second receipt is $48.12, fix the table." Then check the others.
- **"File too large."** Send fewer pages, or take photos of just the pages you need.
- **The table won't copy into my spreadsheet.** Ask: "Give me that as a file I can open in Excel." It will make one.

:::checkpoint
Q: The tool sums up a contract and says you can cancel at any time. That would be great news. What do you do first?
- [ ] Cancel right away
- [x] Ask "Which part of the document says that?" and read that line yourself
- [ ] Ask a second time and see if the answer changes
Why: For anything that costs money, read the real line. Asking where it found it takes ten seconds and shows you the exact wording.
:::

:::takeaways
- Press plus to add a photo, a PDF or a spreadsheet
- Say what you want out of it and in what shape
- Check totals and dates against the page every time
- Keep passwords, card numbers and bank logins out
:::
