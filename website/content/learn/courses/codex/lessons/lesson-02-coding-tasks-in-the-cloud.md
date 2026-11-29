---
module: 1
lesson_number: 2
course: codex
template: v2
---

# Lesson 2: Coding Tasks in the Cloud

:::key-concept
Codex Cloud runs coding tasks on OpenAI's servers instead of your computer. You set up an environment once (which repository, what to install, what network access), then send tasks from your desktop, the web or your phone. Each task gets its own workspace and comes back with changed files and test results for you to review and turn into a pull request.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Codex · Lesson 2 of 4
title: From tasks that stop when your laptop sleeps to a remote developer
alt: Local tasks stop when your laptop sleeps. The lesson connects a GitHub repository, publishes a Codex Cloud environment with narrow network access and no live secrets, sends several tasks written like work tickets from desktop, web or phone, and reviews each result before asking for changes, opening a pull request or discarding it. You finish with a remote developer who works whenever you hand over a ticket.
start:
  title: Work stops when the laptop sleeps
  text: And experiments run on your own computer.
steps:
  - title: Publish an environment
    text: Repo, setup, network
  - title: Send tickets
    text: Several at once, from anywhere
  - title: Review, then PR
    text: Or follow up, or discard
end:
  big: Remote dev
  text: Three improvements queued before a client meeting, reviewed after.
source: Codex, Lesson 2
:::

## What you'll be able to do

- Connect a GitHub repository and publish a Codex Cloud environment
- Choose sensible internet access and secrets settings for that environment
- Send several cloud tasks at once and review each result
- Turn a result into a pull request, or send it back with follow-up instructions

## Why this matters

Local tasks stop when your laptop sleeps. Cloud tasks keep going. That means you can queue three improvements before a client meeting and review them afterward, or fire off a fix from your phone while you're out. It also keeps experiments off your own computer. For a founder, it's the closest thing to a remote developer who works whenever you hand over a ticket.

## Before you start

You need:

- A GitHub account with your project in a repository (the GitHub for Non-Developers course covers this). Codex Cloud works from repositories, not loose folders.
- A ChatGPT plan that includes Codex. Cloud tasks use your Codex credits like any other task; check the Usage panel.
- A few minutes for the one-time environment setup.

When ChatGPT asks to connect to GitHub, grant access to the specific repositories Codex needs, not your whole account.

## Set up an environment

An environment is the saved recipe for the workspace each cloud task gets. Per OpenAI's Codex Cloud docs:

1. In ChatGPT on the web or the desktop app, choose **Work in**, then **Cloud**, then **Select environment** to create a new one.
2. Select the repository, for example `rolling-ledger-site`.
3. Codex inspects the repository, installs the dependencies and tools it needs, and tests that the workflow runs.
4. Review the setup and test results, save, and select **Publish**. Wait for "Environment published."

The settings you'll see include an install script, access (for example "Only me"), and network options. For a plain HTML site, there's almost nothing to install. For a small app, Codex works out the steps; read them before publishing.

:::figure
id: env
kind: flow
eyebrow: Set up an environment
title: The one-time recipe for every cloud workspace
alt: In ChatGPT choose Work in, Cloud, then Select environment. Select the repository, such as rolling-ledger-site. Codex inspects it, installs what it needs and tests that the workflow runs. You review the setup, install script, access and network options and test results, then select Publish and wait for Environment published. A plain HTML site needs almost nothing installed.
steps:
  - title: Work in, Cloud
    text: Select environment
    icon: cloud
    who: you
  - title: Pick the repository
    text: rolling-ledger-site
    icon: folder-git-2
    who: you
  - title: Codex sets it up
    text: Installs, then tests the workflow
    icon: wrench
  - title: Review and Publish
    text: Script, access, network
    icon: badge-check
    who: you
source: Lesson 2, Set up an environment. OpenAI Codex Cloud docs
:::

## Network access and secrets

This is where you make your main safety decisions.

- **Internet access.** Under **Networks** you can allow internet access, pick a preset such as **Package managers** (enough to install common building blocks), and add specific allowed domains. Start with the narrowest setting that lets the task work. An agent that can reach the whole internet can also be misled by what it reads there.
- **Network secrets** let tasks reach specific HTTPS services you allow; saving a secret also allows its domain. Use test or read-only keys, created just for Codex. Never your main account's key.
- **Environment variables** hold non-secret settings.

A good rule for a founder: a website or internal-tool environment should need no live secrets at all. If a task seems to need one, it's probably a task you should approve step by step instead.

:::figure
id: network
kind: table
eyebrow: Network access and secrets
title: Your main safety decisions, setting by setting
alt: For internet access, start with the narrowest setting that works, such as the Package managers preset plus specific domains, because an agent reaching the whole internet can be misled. Network secrets should be test or read-only keys made for Codex. Environment variables hold non-secret settings only. A website or internal-tool environment should need no live secrets at all.
columns: Setting | Founder choice | Why
rows:
  - Internet access | Package managers, plus named domains | What it reads can mislead it
  - Network secrets | Test or read-only keys for Codex | Never your main account key
  - Environment variables | Non-secret settings only | Visible configuration
takeaway: A website or internal-tool environment should need no live secrets.
source: Lesson 2, Network access and secrets
:::

## Send good cloud tasks

Each task gets a fresh workspace from the environment, so you can send several at once without them colliding. Write each like a work ticket:

```text
Repository: rolling-ledger-site
Task: Add an FAQ section after "How it works" using the questions and
answers in content/faq.md, word for word.
Rules: Follow AGENTS.md. Plain HTML and CSS. Don't change other sections.
Done when: The section renders correctly at 375px and 1280px, all links
work, and you've listed the files changed and any open questions.
```

Good jobs for the cloud: content sections, accessibility fixes, broken-link repairs, small tools, tests, and tidy-ups. Keep for a closer, local session: anything touching payments, logins, or customer data.

:::figure
id: jobs
kind: compare
eyebrow: Send good cloud tasks
title: What goes to the cloud, and what stays close
alt: Good jobs for Codex Cloud are content sections, accessibility fixes, broken-link repairs, small tools, tests and tidy-ups. Keep anything touching payments, logins or customer data for a closer local session you approve step by step. Each cloud task gets a fresh workspace, so you can send several at once.
before:
  label: Keep it close
  title: A local session you watch
  items:
    - Payments
    - Logins
    - Customer data
after:
  label: Send to the cloud
  title: Several at once
  items:
    - Content sections and FAQs
    - Accessibility and broken links
    - Small tools, tests, tidy-ups
source: Lesson 2, Send good cloud tasks
:::

You can start cloud tasks from:

:::figure
id: ticket
kind: annotated
eyebrow: A cloud task, written like a ticket
title: Four parts Codex can finish without you
alt: A good cloud task names the repository, rolling-ledger-site, states the task, an FAQ section after How it works from content/faq.md word for word, gives rules, follow AGENTS.md with plain HTML and CSS and no other sections changed, and defines done, rendering at 375 and 1280 pixels with working links and a list of files changed and open questions.
lang: text
code: |
  Repository: rolling-ledger-site [1]
  Task: Add an FAQ section from content/faq.md, word for word. [2]
  Rules: Follow AGENTS.md. Don't change other sections. [3]
  Done when: Right at 375px and 1280px, files listed. [4]
notes:
  - title: Repository
    text: Which environment to use.
  - title: Task
    text: One job and its exact source.
  - title: Rules
    text: What it must not touch.
  - title: Done when
    text: What you'll check when it's back.
source: Lesson 2, Send good cloud tasks
:::

- The desktop app or the web (Work in, then Cloud)
- The ChatGPT mobile app (open Codex)
- The terminal, if you or a developer use the Codex command-line tool
- Slack, via OpenAI's ChatGPT in Slack integration, if your workspace has it

## Review, follow up, then pull request

When a task finishes, review the changed files and test results. Then do one of three things:

:::figure
id: next
kind: cards
eyebrow: Review, follow up, then pull request
title: Three things to do with a finished task
alt: When a cloud task finishes, review the changed files and test results, then do one of three things. Ask for changes in the task, such as fixing spacing on mobile with a 375 pixel screenshot. Open a pull request when it is right and merge after your two-minute review. Or discard it if it went the wrong way, since nothing reached main.
items:
  - title: Ask for changes
    text: '"Fix the spacing. Show a 375px screenshot."'
    icon: message-square
  - title: Open a pull request
    tag: When it's right
    text: Your two-minute review, then you merge.
    icon: git-pull-request
  - title: Discard it
    text: Nothing reached main.
    icon: trash-2
takeaway: Never push straight to main. The PR is your record and your undo.
source: Lesson 2, Review, follow up, then pull request
:::

- **Ask for changes.** Reply in the task: "The second FAQ answer is cut off on mobile. Fix the spacing and show a 375px screenshot."
- **Open a pull request** when it's right. Your repository's rules and review steps then apply, and you merge after your two-minute review.
- **Discard it** if it went the wrong way. Nothing reached your repository's main branch.

Don't skip the pull request step and push straight to `main`. The pull request is your record and your undo button.

:::warning
Cloud tasks run code on OpenAI's servers with whatever network access and secrets you give the environment. Keep internet access narrow, use only test or read-only keys created for Codex, and never give an environment keys that can send email, post publicly, issue refunds or move money. Grant GitHub access only to the repositories Codex needs, and merge every change yourself.
:::

:::try-it
In ChatGPT on the web or desktop, choose Work in, then Cloud, and open Select environment. Don't create anything yet. Look at which repositories it offers. If it shows every repository you own, tighten the GitHub access to only the ones Codex should see.
:::

:::checkpoint
Q: A cloud task to "fix the contact form" asks for your email provider's main API key so it can send a test message. What do you do?
- [ ] Add the key as a network secret so the task can finish
- [ ] Paste the key into the task message, then delete the message later
- [x] Decline, and ask Codex to fix the form without sending real email, then test sending yourself
Why: Sending email leaves the business and needs a human click. A main key in a cloud environment also gives the agent far more power than the task needs.
:::

:::takeaways
- Cloud tasks keep working with your laptop closed and come back as reviewable changes.
- Publish one environment per repository with the narrowest network access that works.
- Secrets: test or read-only keys only, never ones that send, post or pay.
- Every result goes through a pull request that you merge.
:::

## Go deeper

- [Codex Cloud](https://learn.chatgpt.com/docs/cloud) - environments, network access, secrets and pull requests
- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - the 2026 desktop app features, including GitHub review comment handling
- [OpenAI is folding Codex into the ChatGPT app](https://thenewstack.io/openai-codex-work-atlas/) - how Codex's coding tools sit beside ChatGPT Work
- [Codex pricing and credits](https://help.openai.com/articles/20001106) - how cloud and local tasks draw on your credits
