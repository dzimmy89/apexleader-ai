---
module: 1
lesson_number: 0
course: github-for-founders
template: v3
checked: 2026-12
needs: ai-basics/7
pairs: claude-code/0, build-product-and-site/0
---

# Lesson 0: GitHub Is a Filing Cabinet With History

:::key-concept
GitHub is a website that keeps your project's files safe and remembers every change ever made to them. Nothing is ever lost, and nothing goes live until you say yes. In this lesson you make a free account and one private project, using only buttons.
:::

:::figure
id: map
kind: lessonmap
eyebrow: GitHub · Starter lesson · before Lesson 1
title: From "that's for programmers" to your own safe filing cabinet
alt: You start thinking GitHub is only for programmers. The lesson explains it as a filing cabinet that keeps every old version, then has you make a free account and one private project with a single file. You finish with a place where your website's files can live safely, and you can see the history of every change.
start:
  title: '"That''s for programmers"'
  text: You have heard the name. It sounds technical.
steps:
  - title: See what it is
    text: A filing cabinet that keeps every old version
  - title: Make a free account
    text: With your business email
  - title: Make one private project
    text: One drawer, one file, by clicking
end:
  big: Your own filing cabinet
  text: Every change saved. Nothing live without your yes.
source: GitHub for Non-Developers, Lesson 0
:::

## What you'll be able to do

- Explain what GitHub is for, in one sentence
- Make a free account and keep it safe
- Make a private project and add a file to it
- Find the history of changes

## Before you start

You need:

- Your business email address
- A computer or a phone with a web browser
- About 12 minutes

It is free. You will not type any commands.

## What it is

Think of a filing cabinet in your office.

- Each **drawer** holds one project. Your website is one drawer. GitHub calls a drawer a repository, or **repo** for short.
- Each time a file changes, the cabinet keeps the old copy too, with a note saying who changed it, when and why.
- You can open any old copy, any time. So a mistake is never the end of the world.

Why does a business owner need this? Because it is where your website's files will live. When Claude builds or changes your site, it puts the files here. You can see every change. And you decide which changes go live.

:::figure
id: cabinet
kind: compare
eyebrow: Why it matters
title: Files on one laptop, or files in the cabinet
alt: Files kept only on one laptop can be lost if the laptop breaks, have no record of what changed, and leave you stuck if your web person disappears. Files kept on GitHub are safe online, show every change with a date and a note, and belong to your account whoever does the work.
before:
  label: Without it
  title: Files on one laptop
  items:
    - Lost if the laptop breaks
    - No record of what changed
    - Stuck if your web person vanishes
after:
  label: With it
  title: Files in your cabinet
  items:
    - Safe online, in your account
    - Every change dated, with a note
    - Yours, whoever does the work
source: GitHub for Non-Developers, Lesson 0
:::

## Step 1: Make your account

1. Go to **github.com** and click **Sign up**.
2. Use your business email. Pick a password you do not use anywhere else.
3. Pick a username. Your business name works well.
4. Choose the **Free** plan when it asks.

You should see a welcome page with your username in the top corner.

## Step 2: Make it safe

This account will hold your website. Lock it well.

1. Click your picture in the top right, then **Settings**.
2. Click **Password and authentication**.
3. Turn on **two-factor authentication** and follow the steps. This means you need your phone as well as your password to get in.
4. Save the recovery codes it gives you. Print them or write them down.

## Step 3: Make your first drawer

1. Click the **+** in the top right and choose **New repository**.
2. Name it **my-business-notes**.
3. Choose **Private**. Only you can see it.
4. Tick **Add a README file**. That is a front page for the drawer.
5. Click **Create repository**.

You should see your new project with one file in it, called README.

## Step 4: Change a file and see the history

1. Click the **README** file, then the pencil button to edit it.
2. Type one line about your business.
3. Click **Commit changes**. That is GitHub's word for "save, with a note". Click it again to confirm.
4. Go back to the project's front page. Click the small clock, or the word **commits**.

You should see two lines: the first save and yours, each with a time. That list is the history. Every change to your website will show up in a list like this.

## If it goes wrong

- **The username is taken.** Add your town or "co" to the end.
- **No code arrives for two-factor.** Use an authenticator app on your phone. It works with no signal.
- **You made the project Public by mistake.** Open the project, click **Settings**, scroll to the bottom and change it to Private.
- **You can't find your project.** Click your picture, then **Your repositories**.

:::checkpoint
Q: Someone changes your website and it breaks. Your files are on GitHub. What does that mean for you?
- [ ] The old version is gone for good
- [x] The old version is still there, and you can go back to it
- [ ] You have to rebuild the site from nothing
Why: GitHub keeps every old copy. Going back to the version that worked is a normal thing to do.
:::

:::takeaways
- GitHub keeps your project's files and every old version
- A repo is one drawer, for one project
- Start private and turn on two-factor authentication
- The history shows who changed what, and when
:::
