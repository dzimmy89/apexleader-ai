---
module: 1
lesson_number: 3
course: github-for-founders
template: v3
checked: 2026-12
needs: github-for-founders/2
pairs: build-product-and-site/0, get-found/0
---

# Lesson 3: Actions and Pages

:::key-concept
GitHub Actions is a robot that runs jobs when something happens in your repo. A pull request opens. A change is merged. A clock ticks. GitHub Pages turns a repo into a live website. Together they give you a site that checks itself on every pull request and publishes itself when you say yes.
:::

:::figure
id: map
kind: lessonmap
eyebrow: GitHub for Founders · Lesson 3 of 4
title: From what you can see in two minutes to a site that checks itself
alt: A two-minute review can't catch a broken link on page six or an 8 MB image. The lesson publishes a site with GitHub Pages, reads a workflow file in plain English, adds checks that run on every pull request and block merging when red, and stores secrets safely. You finish with a site that checks itself on every PR and publishes itself when you merge.
start:
  title: What two minutes can't see
  text: A broken link on page six, an 8 MB image.
steps:
  - title: Pages
    text: A website from a repo
  - title: Actions
    text: A robot on every PR
  - title: Secrets
    text: Settings, never files
end:
  big: Self-checking
  text: Checks on every PR, published on every merge.
source: GitHub for Founders, Lesson 3
:::

## What you'll be able to do

- Publish a simple website from a repository with GitHub Pages
- Read a workflow file well enough to know what it does and when it runs
- Use checks on pull requests as a second reviewer that never gets tired
- Store a secret key safely, and never paste it into a file

## Before you start

You need:

- A **public** practice repo. Pages on the Free plan needs a public repo. Make a new one called `rolling-ledger-site`, as you did in Lesson 1, and choose Public.
- About 25 minutes

## Why this matters

In Lesson 2 you became the approver. But you cannot see everything in two minutes. A broken link on page six. A huge image. A form that stopped loading.

Actions can check those things on every pull request. It shows a green or red mark before you merge.

Pages means a simple site costs nothing to put online. It publishes the moment you approve a change. Fewer tools, fewer logins, fewer things to break.

## Pages: a website from a repo

GitHub Pages puts simple websites online: pages, pictures and styles. That covers a landing page, a help center or a portfolio. It cannot run a store, a login or anything that saves customer records.

Your site gets an address like `yourname.github.io/rolling-ledger-site`. You can connect your own web address later.

### Turn it on

1. In your public repo, click **Add file**, then **Create new file**. Name it `index.html`.
2. Paste this and commit it to `main`:

```text
<h1>Rolling Ledger</h1>
<p>Monthly bookkeeping for food trucks. Site coming soon.</p>
```

3. Click **Settings**, then **Pages**.
4. Under **Build and deployment**, set the source to **Deploy from a branch**. Choose `main` and the root folder. Click **Save**.
5. Wait two minutes. Refresh the page.

You should see "Your site is live at" and a link. Click it. You should see your heading.

From now on, every merge to `main` publishes the site again. Your gate from Lesson 2 is now the gate for your live website.

:::figure
id: pages
kind: flow
eyebrow: Pages
title: From index.html to a live address
alt: Put an index.html at the top of the repo or in a docs folder. Open Settings, Pages and choose Deploy from a branch with main and the root folder. After a minute or two the live URL appears, like yourname.github.io/rolling-ledger-site. Optionally add your own domain and enforce HTTPS. From then on, every merge to main republishes the site.
steps:
  - title: index.html at the top
    text: An agent writes it from your spec
    icon: file-code
  - title: Settings, Pages
    text: Deploy from a branch, main
    icon: settings
    who: you
  - title: Live in a minute or two
    text: yourname.github.io/...
    icon: globe
  - title: Your domain, HTTPS
    text: Optional
    icon: link
    who: you
takeaway: Your PR gate is now the gate for your live website.
source: Lesson 3, Pages
:::

### Know its limits

:::figure
id: fit
kind: compare
eyebrow: Before relying on Pages
title: What Pages is for, and what it isn't
alt: GitHub Pages suits static sites such as landing pages, docs, help centers and portfolios, free from public repos. It runs no server code or databases, private repos need a paid plan, and a published site is public anyway. GitHub says it is not meant for online businesses, e-commerce or software as a service, so use a host built for a checkout.
before:
  label: Not for
  title: A store or an app
  items:
    - Server code or databases
    - E-commerce, checkout, SaaS
    - Anything that must stay private
after:
  label: Good for
  title: Static pages
  items:
    - Landing pages and portfolios
    - Docs and help centers
    - Free from a public repo
source: Lesson 3, GitHub Pages limits
:::

- **Plans.** Pages works with public repos on GitHub Free. Publishing from a private repo needs a paid plan. A published site is public on the internet even when the repo is private.
- **Rules of use.** GitHub's docs say Pages is not meant to run an online business, a store or paid software. A marketing page or a help site is normal use. For a store or checkout, use a service built for it.

## Actions: the robot in your repo

A workflow is a plain text file in the `.github/workflows` folder. It says when to run and what to do. You do not need to write one. You need to read one well enough to approve it.

Here is a small workflow an AI builder might propose:

```text
name: Check links
on:
  pull_request:
  schedule:
    - cron: "0 9 * * 1"
jobs:
  links:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Check every link on the site
        uses: lycheeverse/lychee-action@v2
```

Read it like this:

:::figure
id: workflow
kind: annotated
eyebrow: Actions
title: Reading a workflow like an approver
alt: The Check links workflow runs on every pull request and every Monday at 09:00 UTC. It uses a fresh GitHub-hosted computer, copies the repo onto it with GitHub's own checkout action, and runs a third-party link checker. The uses lines pull in code someone else wrote, so prefer actions from GitHub or well-known publishers and ask your agent about any you don't recognize.
lang: yaml
code: |
  on: pull_request [1]
    schedule: cron "0 9 * * 1" [2]
  runs-on: ubuntu-latest [3]
  - uses: actions/checkout@v4 [4]
  - uses: lycheeverse/lychee-action@v2 [5]
notes:
  - title: When it runs
    text: Every pull request.
  - title: And on a clock
    text: Mondays, 09:00 UTC.
  - title: Where
    text: A fresh GitHub-hosted computer.
  - title: GitHub's own code
    text: Copies your repo onto it.
  - title: Someone else's code
    text: The line to think about. Ask who maintains it.
source: Lesson 3, Actions
:::

| Line | Meaning |
|---|---|
| `on: pull_request` | Run on every pull request |
| `schedule:` and the line under it | Also run every Monday at 9:00, on the UTC clock |
| `runs-on: ubuntu-latest` | Use a fresh computer that GitHub lends you |
| `uses: actions/checkout` | Copy the repo onto that computer |
| `uses: lycheeverse/lychee-action` | Run a link checker made by someone else |

Think hardest about the last line. `uses:` pulls in code that someone else wrote. Prefer ones from GitHub itself, which start with `actions/`, or from well-known makers. Ask your AI builder to explain any you do not know.

When a workflow runs on a pull request, its result shows at the bottom of the Conversation tab and in the **Checks** tab.

Now make the checks count. Open your `protect-main` ruleset from Lesson 2 and tick **Require status checks to pass**. A red check then blocks the merge button.

:::figure
id: gate
kind: flow
eyebrow: Checks on pull requests
title: A second reviewer that never gets tired
alt: An agent opens a pull request. The workflow runs checks, such as every link for 404s, images over 400 KB and HTML validity. The result appears as a green or red mark in the PR's Checks tab. With Require status checks to pass in your protect-main ruleset, a red check blocks the merge button until it is fixed, and you merge when green.
steps:
  - title: A PR opens
    icon: git-pull-request
  - title: Checks run
    text: Links, image size, HTML
    icon: search-check
  - title: Green or red
    text: In the Checks tab
    icon: circle-check
  - title: Red blocks merging
    text: Required status checks
    icon: ban
    tone: bad
  - title: You merge when green
    icon: git-merge
    who: you
source: Lesson 3, Actions
:::

## Good first workflows

Ask your AI builder for these, one at a time, each in its own pull request:

```text
Create a GitHub Actions workflow that runs on every pull request and:
1. Checks every link on the site for 404s
2. Fails if any image in /images is larger than 400 KB
3. Validates the HTML
Use only actions published by GitHub or widely used publishers, and list each
one with a one-line explanation of who maintains it. Open a pull request.
Don't add any secrets. Don't merge.
```

You should see a pull request that adds one file in `.github/workflows`. After you merge it, the next pull request shows a new check.

Each run uses Actions minutes. Public repos get them free on GitHub's standard computers. Private repos get a monthly allowance that depends on the plan.

## Secrets: where keys go

Some workflows need a key. One example is a key that lets a workflow post a note to your team chat. Never put a key in a file in the repo.

1. Click **Settings**, then **Secrets and variables**, then **Actions**.
2. Click **New repository secret**.
3. Give it a name, such as `CHAT_KEY`. Paste the value. Save.

You should see the name in the list. Nobody can read the value back from that page, and that includes you. The workflow uses it by name.

Make a separate, limited key for each workflow. Never use one tied to your main account. Replace it if it ever leaks.

:::figure
id: secrets
kind: compare
eyebrow: Secrets
title: Where keys go, and where they never go
alt: Never put a key in a file in the repo, a PR description or a comment. Instead open Settings, Secrets and variables, Actions, and add a repository secret such as SLACK_WEBHOOK. The workflow refers to it by name and nobody can read it back. Use a dedicated, limited key for each workflow and rotate it if it leaks.
before:
  label: Never
  title: In a file or a comment
  items:
    - A key committed to the repo
    - A key pasted into a PR
after:
  label: Always
  title: A repository secret
  items:
    - Settings, Secrets and variables, Actions
    - Referred to by name, never readable again
    - One limited key per workflow
source: Lesson 3, Secrets
:::

:::warning
A workflow runs with access to your repo and to any secrets you give it. Treat a pull request that adds or edits anything in `.github/workflows` as high risk. Before you merge, read when it runs, what it uses and which secrets it touches. A workflow must never send email, post in public or touch money without a human step.
:::

:::try-it
Open the **Actions** tab of any popular public repository on GitHub. Click a recent run and look at the green and red steps. Then open its `.github/workflows` folder and find the `on:` line in one file. You just read a workflow.
:::

## If it goes wrong

- **Pages shows a 404.** Wait two more minutes. Then check that the file is named `index.html`, all lower case, at the top of the repo.
- **You cannot find Pages in Settings.** The repo is private on a Free plan. Make it public or use a public practice repo.
- **A check is red.** Click **Details** next to it. Copy the error and give it to your AI builder: "This check failed. Fix the cause on this branch."
- **A check never starts.** The workflow file may be on a branch that has not been merged yet. Merge the pull request that adds it.

:::checkpoint
Q: You want a weekly report built from your sales numbers. Your AI builder suggests putting your payment provider's secret key straight into the workflow file. What is the right move?
- [ ] Accept it if the repo is private
- [ ] Put the key in the README so it is easy to find
- [x] Store a limited, read-only key as an Actions secret and use it by name in the workflow
Why: A key in a file lives in the history for good and spreads to every copy. A secret is locked away and never shown again. A read-only key limits the harm if something goes wrong.
:::

:::takeaways
- Pages publishes a simple site from your repo. Every merge to `main` updates it.
- Actions runs workflows when a pull request opens, when a change is merged or on a timer.
- Checks on pull requests are a second reviewer that never tires. Require them in your ruleset.
- Keys go in Actions secrets, never in files.
:::

## Go deeper

- [What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) - what Pages can hold, which plans have it and its limits
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) - publish from a branch or with Actions
- [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) - workflows and when they run, in plain terms
- [Using secrets in GitHub Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) - storing and using keys safely
