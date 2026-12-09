---
module: 1
lesson_number: 4
course: cursor
template: v3
checked: 2026-12
needs: cursor/2, github-for-founders/2
pairs: claude-code/5, agent-build-line/3
---

# Lesson 4: Code Review and Background Agents

:::key-concept
Two Grok Build features let work happen while you are away from the keyboard. A cloud agent takes a job, works on its own computer online and opens a pull request. Cloud agents were once called background agents. Bugbot reviews every pull request for bugs and security problems before you merge. One builds while you are away. The other double-checks. You still make the final call.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Grok Build · Lesson 4 of 4
title: From fixes that wait for your desk to a builder and a reviewer
alt: You think of fixes at the worst times, and you can't read every line of code. The lesson starts cloud agents from your phone or desktop that open pull requests, turns on Bugbot to review each one against your BUGBOT.md rules, and sets Autofix to a new branch. One agent builds, one checks, and you still make the final call.
start:
  title: Fixes wait for your desk
  text: And you can't read every line of code.
steps:
  - title: Cloud agents
    text: From phone, web or desktop
  - title: Bugbot
    text: Reviews every pull request
  - title: Autofix on a leash
    text: Create New Branch
end:
  big: Your call
  text: One builds, one checks, you merge.
source: Grok Build, Lesson 4
:::

## What you'll be able to do

- Start a cloud agent from your phone, the web or the desktop app, and review its pull request
- Turn on Bugbot for a project and give it review rules
- Decide when to let Bugbot's Autofix push fixes, and when not to
- Keep cloud agents away from secrets and money

## Before you start

You need:

- A Grok plan at Premium, $30 a month, or higher. Cloud agents are not on Free or Plus.
- Your site in a GitHub project, as in GitHub for Founders
- An `AGENTS.md` file from Lesson 3
- About 40 minutes

## Why this matters

You often think of a fix at the worst time: on a walk, in a client meeting or at 11 p.m.

A cloud agent lets you send that job off from your phone and review a finished pull request later.

You cannot read code line by line. So a second reviewer that looks for bugs and security holes is worth having. Bugbot is that reviewer. It does not replace your two-minute review. It makes it safer.

## How cloud agents work

A cloud agent has the same abilities as an agent on your computer. But it runs on a separate machine online. It copies your project, works on its own branch and pushes its changes for you to review, usually as a pull request. Your laptop can be closed.

:::figure
id: start
kind: cards
eyebrow: Cloud agents
title: Four ways to send a task to the cloud
alt: Start a cloud agent from the desktop app by choosing Cloud under the agent input, from cursor.com/agents or the iOS app on your phone, by mentioning @cursor in Slack or Linear, or by commenting @cursor on a GitHub issue or pull request. Each clones your repository into its own cloud machine, works on a branch and opens a pull request while your laptop is closed.
items:
  - title: Desktop
    text: Pick Cloud under the agent input.
    icon: monitor
  - title: Web and phone
    text: cursor.com/agents or the iOS app.
    icon: smartphone
  - title: Slack or Linear
    text: Mention @Build with the task.
    icon: message-square
  - title: GitHub
    text: Comment @cursor on an issue or PR.
    icon: git-pull-request
source: Lesson 4, Cloud agents
:::

There are four ways to start one.

- **Desktop.** In the agent's typing box, pick **Cloud** from the dropdown below it.
- **Web and phone.** Go to cursor.com/agents, or use the Grok Build iPhone app. On Android, open cursor.com/agents in Chrome and install it as an app.
- **Slack or Linear.** Mention `@Build` with the job.
- **GitHub.** Comment on an issue or pull request. Grok Build's guide lists `@cursor` there. Its announcement says `@Build` from December 7, 2026. Try `@Build` first.

## Step 1: Check three things first

:::figure
id: preflight
kind: checklist
eyebrow: Before your first cloud agent
title: Three checks, and one limit
alt: Before your first cloud agent, confirm you are on Premium or higher, connect GitHub with access only to the repositories the agent should touch, and check the environment, which needs no setup for a plain HTML site. Set a low spend limit when Grok Build asks on first use. Never put secrets in a prompt or file.
items:
  - status: check
    title: Plan is Premium or higher
    text: Or Teams and Enterprise
  - status: pass
    title: GitHub access for one repo
    text: Only what the agent should touch
  - status: pass
    title: Environment
    text: Nothing to set up for a plain HTML site
  - status: ask
    title: A low spend limit
    text: Grok Build asks on first use
  - status: fail
    title: Secrets in a prompt or file
    text: Dashboard only, test keys only
source: Lesson 4, Cloud agents
:::

1. **Plan.** Cloud agents need Premium or higher. They use your plan's allowance. Grok Build asks you to set a spend limit the first time. Set a low one.
2. **GitHub access.** Connect GitHub. Grant access only to the projects the agent should touch.
3. **Setup.** For a plain HTML site there is nothing to set up. For an app that needs other software installed, Grok Build can set that up with the agent's help.

You should see a spend limit saved and one GitHub project connected.

## Step 2: Send your first job

1. Open cursor.com/agents on your phone, or pick **Cloud** on the desktop.
2. Paste a brief like this:

```text
In rolling-ledger-site: add a "Testimonials" section after "How it works"
using the three quotes in content/testimonials.md, word for word.
Follow AGENTS.md. Plain HTML and CSS. Screenshot it at 375px and 1280px.
Open a pull request with a short summary and the screenshots. Don't merge.
```

3. Wait for the pull request.
4. Review it as you would any other: the summary, the files changed, the screenshots and the checks.

You should see a new pull request on GitHub with two screenshots.

You can also move a job between your computer and the cloud. Send a job to the cloud so it keeps running after you close the laptop. Or pull a cloud job down to test it on your machine.

## Step 3: Turn on Bugbot

Bugbot reviews pull requests for bugs, security issues and quality problems. It leaves comments with an explanation and a suggested fix.

1. Open the Grok dashboard and connect your projects. GitHub, GitLab, Bitbucket and Azure DevOps are supported.
2. Open **Bugbot** under Automations and choose which projects it reviews.
3. Open a pull request. To ask for a review by hand, comment `bugbot run` or `cursor review` on it.

You should see Bugbot's comments appear on the pull request.

From then on it reviews each pull request update by itself. To control cost, you can set it to run only when mentioned, or only once per pull request. Bugbot is billed by use. Check the pricing page for your tier.

:::figure
id: bugbot
kind: flow
eyebrow: Bugbot
title: Your second reviewer on every pull request
alt: Connect your repositories in the Grok Build dashboard and choose which ones Bugbot reviews under Automations. Then each pull request update is reviewed automatically, or on demand when you comment bugbot run. Bugbot leaves comments explaining bugs, security issues and quality problems with a suggested fix, checked against your .cursor/BUGBOT.md rules. You read them and decide before merging.
steps:
  - title: Connect repositories
    text: Dashboard, then Automations
    icon: plug
    who: you
  - title: A pull request updates
    text: Or comment "bugbot run"
    icon: git-pull-request
  - title: Bugbot reviews
    text: Against .cursor/BUGBOT.md
    icon: bug
  - title: Comments with a fix
    text: Bugs, security, quality
    icon: message-square
  - title: You decide and merge
    icon: git-merge
    who: you
source: Lesson 4, Bugbot
:::

## Step 4: Teach Bugbot what matters to you

Bugbot does not read your project rules from Lesson 3. It has its own file: `.cursor/BUGBOT.md`. The one in the top folder always applies.

1. Create `.cursor/BUGBOT.md` in your project.
2. Paste this and change it to fit:

```text
# Review rules for Rolling Ledger
- Flag any new third-party script, tracker, font or external request.
- Flag any file that looks like it contains a key, password, token or email list.
- Flag changes to pricing text outside content/pricing.md.
- Flag any form that sends data anywhere other than our booking provider.
- Flag links that use http instead of https.
- Flag images over 250 KB or missing alt text.
```

3. Save it through a pull request, like any other change.

You should see Bugbot apply these rules on your next pull request.

Bugbot can also learn rules from your past pull requests, with the **Automatically Learn Rules** switch. You can teach it on the spot by commenting `@cursor remember` and then a fact. For example: `@cursor remember we never load Google Fonts`.

:::figure
id: rules
kind: annotated
eyebrow: Teach Bugbot what matters
title: Rolling Ledger's .cursor/BUGBOT.md
alt: Bugbot ignores Grok Build project rules and reads its own .cursor/BUGBOT.md. Rolling Ledger's flags new third-party scripts or trackers, files that look like they hold keys or email lists, pricing changes outside content/pricing.md, and images over 250 KB. Teach it more by commenting @cursor remember followed by a fact, such as we never load Google Fonts.
lang: text
code: |
  - Flag any new third-party script, tracker, font or external request. [1]
  - Flag any file that looks like it contains a key, password or email list. [2]
  - Flag changes to pricing text outside content/pricing.md. [3]
  @cursor remember we never load Google Fonts [4]
notes:
  - title: Privacy
    text: Nothing new phones home.
  - title: Secrets
    text: Catches leaks before merge.
  - title: Your prices
    text: One source of truth.
  - title: Teach on the spot
    text: A comment on the PR becomes a rule.
source: Lesson 4, Teach Bugbot what matters
:::

## Step 5: Keep Autofix on a leash

Autofix starts a cloud agent to fix what Bugbot finds. It pushes the fix and comments on the pull request. It has three modes: **Off**, **Create New Branch** and **Commit to Existing Branch**. The last one is limited to three tries per pull request. Autofix is billed like a cloud agent.

1. In Bugbot's settings, set Autofix to **Create New Branch**.

You should see fixes arrive as their own change that you can review.

With the other mode, a fix lands quietly on the branch you were about to merge. Whatever you choose, nothing should merge without your click.

:::figure
id: autofix
kind: picker
eyebrow: Autofix
title: Which Autofix mode should you use?
alt: Autofix starts a cloud agent to fix what Bugbot finds, billed at cloud agent rates. Off means Bugbot only comments. Create New Branch, the right default for a founder, delivers the fix as its own change you review. Commit to Existing Branch pushes up to three fixes straight onto the branch you were about to merge. Whatever the mode, nothing merges without your click.
question: Do you want to review each fix as its own change?
options:
  - name: Create New Branch
    tag: Founder default
    when: Always, to start
    text: The fix arrives as a change you can inspect
  - name: Off
    tag: Comments only
    when: You want to fix things yourself
    text: Bugbot explains, you ask an agent
  - name: Commit to Existing Branch
    tag: Up to 3 tries
    when: Rarely, and only with a re-review
    text: Lands on the branch you were about to merge
takeaway: Nothing merges without your click.
source: Lesson 4, Autofix
:::

Team and Enterprise plans also have Security Review. It posts one comment per pull request on bugs that could be attacked. It is useful once you have a team.

:::warning
Cloud agents do not use the run modes from Lesson 1. They run commands freely inside their own machine. So the limits go around them. Add only the secrets a job truly needs, in Grok Build's dashboard, never in a request or a file. Use test or read-only keys, never your main accounts. Never give a cloud agent a job that sends emails, posts in public, charges cards or moves money. It prepares the change. You approve and launch it. Set a spend limit on first use.
:::

:::try-it
Open any pull request on a project where Bugbot is installed and comment `bugbot run`. If you have not installed it, open cursor.com/agents on your phone and look at what it asks you to connect. Do not grant access to every project. Pick one.
:::

## If it goes wrong

- **There is no Cloud option.** Your plan is Free or Plus. Cloud agents start at Premium.
- **The agent cannot see your project.** GitHub access was not granted for it. Add that one project.
- **Bugbot stays silent.** Check the project is switched on under Bugbot. Comment `bugbot run`.
- **Costs climb.** Lower the spend limit. Set Bugbot to run once per pull request.

:::checkpoint
Q: Bugbot flags a possible bug on your pull request and Autofix offers to fix it. You plan to merge tonight. Which Autofix mode fits best?
- [ ] Commit to Existing Branch, then merge without looking again
- [x] Create New Branch, then review the fix like any other change before merging
- [ ] Turn Bugbot off so it stops slowing you down
Why: A fix on its own branch is a separate change you can inspect, so nothing lands on your merge branch without review.
:::

:::takeaways
- Cloud agents work online on their own branch and return a pull request. Start them from your phone, the web, the desktop, Slack, Linear or GitHub.
- They need Premium or higher and use your allowance. Set a spend limit.
- Bugbot reviews every pull request. Give it rules in `.cursor/BUGBOT.md`.
- Keep Autofix on a new branch and keep secrets out. You always merge.
:::

## Go deeper

- [Cloud agents](https://docs.grok.com/build/agents-window/cloud-agent) - ways to start, setup, secrets and plans
- [Bugbot](https://docs.grok.com/build/agents-window/bugbot) - setup, review rules, learned rules and Autofix
- [Grok Build changelog](https://grok.com/product/build/changelog) - recent cloud features
- [Grok pricing](https://grok.com/pricing) - which tiers include cloud agents
