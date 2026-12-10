---
module: 1
lesson_number: 0
course: claude-code
template: v3
checked: 2026-12
needs: ai-basics/3
pairs: build-product-and-site/0, github-for-founders/0
---

# Lesson 0: Your First Web Page, With No Terminal

:::key-concept
Claude Code is the part of Claude that builds things on your computer. You tell it what you want in plain words. It makes the files. In this lesson you use it inside the normal Claude app, with buttons, to make one simple web page for your business.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Starter lesson · before Lesson 1
title: From "I can't build websites" to a page on your screen
alt: You start sure that building a web page needs a developer. The lesson has you install the Claude desktop app, pick an empty folder, and ask for a one-page site in plain words. You finish with a real web page open in your browser and one change made by asking.
start:
  title: "I can't build websites"
  text: You think it takes code, or a developer.
steps:
  - title: Open the Code tab
    text: In the Claude app on your computer
  - title: Pick an empty folder
    text: This is where the page will live
  - title: Ask in plain words
    text: Say what the page is for and what goes on it
end:
  big: A page on your screen
  text: Made by asking. Changed by asking.
source: Claude Code, Lesson 0
:::

## What you'll be able to do

- Open Claude Code without typing a single command
- Have it build a one-page website in a folder
- Open that page and look at it
- Ask for a change and see it happen

## Before you start

You need:

- A computer. A Mac or a Windows PC. This one does not work on a phone.
- A paid Claude plan. Claude Code comes with Pro, which is $20 a month. It is not on the free plan.
- About 15 minutes

Nothing you do here goes on the internet. The page stays on your computer.

## Step 1: Get the app

1. On your computer, go to **claude.com/download**.
2. Download the Claude app for your computer and install it, the way you install any program.
3. Open it and sign in with your Claude account.

You should see the same chat screen you know from the website.

## Step 2: Make an empty folder

A folder is where the page will be kept.

1. Go to your Desktop.
2. Make a new folder. On a Mac, right-click and choose **New Folder**. On Windows, right-click and choose **New**, then **Folder**.
3. Name it **my-first-page**.

## Step 3: Open the Code tab

1. In the Claude app, click **Code** in the bar on the left.
2. Find the folder button under the typing box. Click it and choose **Open folder**.
3. Pick the **my-first-page** folder on your Desktop.

You should see the folder name near the typing box. Claude can now make files in that folder, and only there.

If it asks you to upgrade, your plan does not include Claude Code yet.

## Step 4: Ask for the page

Type this, with your own details:

```text
I'm not a developer. Build a simple one-page website in this folder.
Business: [name], [what you do], in [town].
On the page: a headline, three things we do, our phone number,
and a "Get a quote" button that opens an email to [your email].
Make it look good on a phone.
When you're done, tell me exactly how to open it.
```

Press Enter. It will ask before it makes files. Click **Allow**.

You should see it work for a minute or two, then tell you it is done and how to open the page.

:::figure
id: loop
kind: loop
eyebrow: How building by asking works
title: Ask, look, say what to change
alt: Building by asking is a loop. You say what you want in plain words. Claude makes the files. You open the page and look at it. You say what to change. Then it goes round again until the page is right.
steps:
  - title: Say what you want
    text: Plain words, real details
    who: you
  - title: Claude makes the files
    text: You click Allow
  - title: Open the page and look
    text: In your web browser
    who: you
  - title: Say what to change
    text: '"Bigger phone number. Green, not blue."'
    who: you
center:
  title: Until it's right
source: Claude Code, Lesson 0
:::

## Step 5: Look at it

1. Open the **my-first-page** folder on your Desktop.
2. Double-click the file called **index**. It may show as index.html.

You should see your page open in your web browser, with your business name at the top.

## Step 6: Change it by asking

Go back to the Claude app. Type what you want changed:

```text
Make the phone number bigger and put it at the top.
Change the main colour to dark green.
```

When it is done, go back to your browser and press refresh. You should see the changes.

A food truck bookkeeper might ask for a line that says "From $149 a month". A contractor might ask for a list of services: paver patios, retaining walls, driveways.

## If it goes wrong

- **There is no Code tab.** Update the app. Close it and download it again from claude.com/download.
- **It asks you to upgrade.** Claude Code needs a paid plan. Pro is enough.
- **The page looks broken or blank.** Tell Claude: "The page is blank when I open it. Fix it and tell me how to check." It can fix its own work.
- **You don't like how it looks.** Say so in plain words. "Simpler. Less text. More space." You can't break anything.
- **It did something you didn't want.** Type "undo that last change".

:::checkpoint
Q: Your new page is open in the browser, but the headline is wrong. What do you do?
- [ ] Open the file and try to edit the code
- [x] Go back to Claude and type the headline you want
- [ ] Delete the folder and start again
Why: You change the page the same way you made it, by asking. You never have to touch the code.
:::

:::takeaways
- Claude Code builds files on your computer from plain requests
- The Code tab in the Claude app needs no typed commands
- Give it one folder and it works only there
- Look at the result, then say what to change
:::
