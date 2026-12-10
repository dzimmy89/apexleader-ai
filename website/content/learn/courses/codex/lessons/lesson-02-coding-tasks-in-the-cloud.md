---
module: 1
lesson_number: 2
course: codex
template: v3
checked: 2026-12
needs: codex/1, github-for-founders/2
pairs: cursor/4, claude-code/5
---

# Lesson 2: Coding Tasks in the Cloud

:::key-concept
Codex Cloud runs jobs on OpenAI's servers, not on your computer. You set up an environment once. It says which project to use, what to install and what the job may reach on the internet. Then you send jobs from your desktop, the web or your phone. Each job comes back with changed files for you to review and turn into a pull request.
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

- Link a GitHub project and publish a Codex Cloud environment
- Choose safe internet and secret settings
- Send several cloud jobs at once and review each result
- Turn a result into a pull request, or send it back with notes

## Before you start

You need:

- A GitHub account with your project on it. The GitHub course covers this. Codex Cloud works from GitHub projects, not loose folders.
- A ChatGPT plan that includes Codex. Cloud jobs use the same credits as any other job.
- A few minutes for the one-time setup

When ChatGPT asks to connect to GitHub, grant access only to the projects Codex needs. Do not grant your whole account.

## Why this matters

Jobs on your computer stop when the laptop sleeps. Cloud jobs keep going.

You can queue three improvements before a client meeting and review them after. You can send a fix from your phone while you are out. It also keeps experiments off your own computer.

It is the closest thing to a remote developer who works whenever you hand over a ticket.

## Step 1: Set up an environment

An environment is the saved recipe for the workspace each cloud job gets.

1. In ChatGPT on the web or the desktop app, choose **Work in**, then **Cloud**, then **Select environment**. Create a new one.
2. Pick the project, for example `rolling-ledger-site`.
3. Wait while Codex inspects the project, installs what it needs and tests that things run.
4. Review the setup and test results. Save.
5. Select **Publish**.

You should see "Environment published."

The settings include an install script, who has access (for example "Only me") and network options. A plain HTML site needs almost nothing installed. For a small app, Codex works out the steps. Read them before you publish.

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

## Step 2: Set network access and secrets

This is where you make your main safety choices.

- **Internet access.** Under **Networks** you can allow internet access. You can pick a preset such as **Package managers**, which is enough to install common building blocks. You can also add single allowed sites. Start with the narrowest setting that lets the job work. An AI that can reach the whole internet can be misled by what it reads there.
- **Network secrets.** These are keys that let a job reach one outside service. Saving a secret also allows that service's site. Use test or read-only keys made just for Codex. Never use your main account's key.
- **Environment variables.** These hold plain settings that are not secret.

A good rule: a website or internal tool should need no live secrets at all. If a job seems to need one, do that job step by step yourself.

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

## Step 3: Send good cloud jobs

Each job gets a fresh workspace, so you can send several at once. Write each one like a work ticket:

```text
Repository: rolling-ledger-site
Task: Add an FAQ section after "How it works" using the questions and
answers in content/faq.md, word for word.
Rules: Follow AGENTS.md. Plain HTML and CSS. Don't change other sections.
Done when: The section renders correctly at 375px and 1280px, all links
work, and you've listed the files changed and any open questions.
```

You should see the job appear in your list with a status. When it ends, it shows the changed files.

Good jobs for the cloud: content sections, broken-link repairs, small tools, tests and tidy-ups. A patio builder could send "add the three new project photos to the gallery page".

Keep these for a closer session on your own computer: anything that touches payments, logins or customer data.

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

You can start cloud jobs from four places.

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
- The ChatGPT phone app (open Codex)
- The command line, if you or a developer use it. Since December 2026 the command is `codex --cloud`.
- Slack, through OpenAI's ChatGPT in Slack, if your workspace has it

## Step 4: Review, follow up, then pull request

When a job ends, review the changed files and test results. Then do one of three things.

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

- **Ask for changes.** Reply in the job: "The second FAQ answer is cut off on mobile. Fix the spacing and show a 375px screenshot."
- **Open a pull request** when it is right. You approve it after your two-minute review.
- **Discard it** if it went the wrong way. Nothing reached your live site.

Do not skip the pull request and push straight to `main`. The pull request is your record and your undo button.

## If it goes wrong

- **Your project is not in the list.** GitHub access is too narrow. Open the ChatGPT connection in your GitHub settings and add that one project.
- **Setup fails.** Read the test results. Ask Codex: "Explain why setup failed in plain English and suggest a fix."
- **A job cannot download something it needs.** Internet access is off or too narrow. Add the **Package managers** preset, not full access.
- **The result is wrong.** Reply with what is wrong, or discard it. Nothing changes on your site until you approve a pull request.

:::warning
Cloud jobs run on OpenAI's servers with whatever internet access and secrets you give the environment. Keep internet access narrow. Use only test or read-only keys made for Codex. Never give an environment keys that can send email, post publicly, issue refunds or move money. Grant GitHub access only to the projects Codex needs, and approve every change yourself.
:::

:::try-it
In ChatGPT on the web or desktop, choose Work in, then Cloud, and open Select environment. Don't create anything yet. Look at which projects it offers. If it shows every project you own, tighten the GitHub access to only the ones Codex should see.
:::

:::checkpoint
Q: A cloud task to "fix the contact form" asks for your email provider's main API key so it can send a test message. What do you do?
- [ ] Add the key as a network secret so the task can finish
- [ ] Paste the key into the task message, then delete the message later
- [x] Decline, and ask Codex to fix the form without sending real email, then test sending yourself
Why: Sending email leaves the business and needs a human click. A main key in a cloud environment also gives the agent far more power than the task needs.
:::

:::takeaways
- Cloud jobs keep working with your laptop closed and come back as changes you review.
- Publish one environment per project with the narrowest internet access that works.
- Secrets: test or read-only keys only. Never ones that send, post or pay.
- Every result goes through a pull request that you approve.
:::

## Go deeper

- [Codex Cloud](https://learn.chatgpt.com/docs/cloud) - environments, network access, secrets and pull requests
- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - the 2026 desktop app features, including GitHub review comment handling
- [OpenAI is folding Codex into the ChatGPT app](https://thenewstack.io/openai-codex-work-atlas/) - how Codex's coding tools sit beside ChatGPT Work
- [Codex pricing and credits](https://help.openai.com/articles/20001106) - how cloud and local jobs draw on your credits
