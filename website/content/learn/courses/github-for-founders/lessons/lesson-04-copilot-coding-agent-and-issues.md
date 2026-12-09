---
module: 1
lesson_number: 4
course: github-for-founders
template: v3
checked: 2026-12
needs: github-for-founders/2
pairs: claude-code/5
---

# Lesson 4: Copilot Coding Agent and Issues

:::key-concept
An issue is a written work order. Assign it to Copilot and GitHub's own agent works on it in the background. Then it opens a pull request and asks you to review. Clear issues go in. Pull requests you can check come out. You stay the one who merges.
:::

:::figure
id: map
kind: lessonmap
eyebrow: GitHub for Founders · Lesson 4 of 4
title: From a laptop session for every fix to work orders on your phone
alt: Without an agent inside GitHub, each fix needs a laptop session. The lesson writes issues as work orders with acceptance criteria and an out of scope line, assigns them to Copilot cloud agent, steers its pull request with @copilot comments, and keeps it safe with workflow approval and standing instructions. You finish writing an issue between calls and reviewing the pull request that evening.
start:
  title: A laptop session per fix
  text: And a to-do list somewhere else.
steps:
  - title: Write a work order
    text: What, done when, files, out of scope
  - title: Assign to Copilot
    text: It opens a pull request
  - title: Steer and stay safe
    text: '@copilot comments, approvals on'
end:
  big: Issue in, PR out
  text: Written on your phone, reviewed that evening. You merge.
source: GitHub for Founders, Lesson 4
:::

## What you'll be able to do

- Write an issue that an agent can finish without guessing
- Assign an issue to Copilot and follow its progress
- Steer the work with `@copilot` comments on the pull request
- Keep the agent safe: approve its runs, give it house rules and never let it merge

## Before you start

This is an advanced lesson. It is optional. If Claude Code already does your building, you can skip it.

You need:

- A repo with your approval gate and checks, from Lessons 2 and 3
- A paid GitHub Copilot plan, to assign work. You can write issues on any plan.
- About 25 minutes

## Why this matters

Lessons 1 to 3 gave you a repo, a gate and automatic checks. This lesson adds a worker that lives inside GitHub.

You do not need a laptop session open. Write the issue on your phone between client calls. Assign it. Review the pull request that evening.

Issues also work as your to-do list for the site. The list and the work live in one place.

A note on names. In 2026, GitHub renamed "Copilot coding agent" to **Copilot cloud agent**. Older articles use the old name. It is the same feature.

## Issues: work orders, not wishes

An issue has a title, a description and a person it is assigned to. When you assign it to Copilot, the agent reads the title, the description and the comments already there. It treats them as its orders.

It does not see comments you add later. Put follow-ups on the pull request.

GitHub's guide asks for three things in a good task. Say what the problem is. Say what "done" looks like. Say which files to change.

```text
Title: Add a "Pricing" section to the homepage

What: Our homepage has no pricing. Add a section between "How it works" and
the FAQ with our three plans from content/pricing.md.

Done when:
- The section shows plan name, monthly price and three bullets per plan
- It looks right on a phone (375px wide) and desktop
- No new scripts, fonts or tracking are added
- Existing sections are unchanged

Files: index.html and styles.css only.
Out of scope: checkout, payment links, any change to the booking form.
```

Look at the "Out of scope" line. An agent does more than you asked when it is unsure. Fencing off payment and booking keeps the change small. It keeps money pages under your direct control.

:::figure
id: issue
kind: annotated
eyebrow: Issues are work orders
title: An issue Copilot can finish without guessing
alt: The Rolling Ledger issue names the job, add a Pricing section, says where it goes and its source file, lists done-when checks such as working at 375 pixels with no new scripts, names the only files to change, and fences off checkout, payment links and the booking form as out of scope. Agents expand scope when unsure, so the fence keeps money pages under your control.
lang: text
code: |
  Title: Add a "Pricing" section to the homepage [1]
  What: Between "How it works" and the FAQ, from content/pricing.md. [2]
  Done when: Right at 375px. No new scripts, fonts or tracking. [3]
  Files: index.html and styles.css only. [4]
  Out of scope: checkout, payment links, the booking form. [5]
notes:
  - title: Title
    text: The job in one line.
  - title: What
    text: The problem, where, and the source.
  - title: Done when
    text: Acceptance criteria you can check.
  - title: Files
    text: Where it may work.
  - title: Out of scope
    text: The fence that keeps money pages yours.
source: Lesson 4, Issues. GitHub best-practice guide
:::

## Good jobs and bad jobs for the agent

GitHub's guide says to start with small, clear tasks: bug fixes, small changes to how a page looks, help pages and tests.

Keep these for yourself or a human developer:

- Big, vague work where you have not settled what you want
- Urgent fixes to a live site that is down
- Anything that touches security, personal details or logins

For an owner, that means: let the agent do the FAQ update, the broken link and the new photo block. Keep the checkout and anything with customer details for a closely watched session.

:::figure
id: jobs
kind: compare
eyebrow: Good jobs and bad jobs
title: What to hand Copilot, and what to keep
alt: GitHub suggests starting the agent on small, clear tasks such as bug fixes, small interface changes, documentation, accessibility fixes and tests, for a founder the FAQ update, a broken link or a testimonial block. Keep broad, unsettled work, production-critical incidents, and anything touching security, personal data, logins or checkout for a careful, closely supervised session.
before:
  label: Keep yourself
  title: Careful, supervised work
  items:
    - Unsettled, ambiguous requirements
    - Production incidents
    - Security, personal data, logins, checkout
after:
  label: Hand to Copilot
  title: Small and clear
  items:
    - The FAQ update, a broken link
    - Accessibility fixes and tests
    - A new testimonial block
source: Lesson 4, Good jobs and bad jobs
:::

## Assign work to Copilot

The cloud agent comes with every paid Copilot plan. Each job uses some of the plan's monthly AI credits. Check GitHub's Copilot plans page for the current amounts.

:::figure
id: assign
kind: flow
eyebrow: Assigning work to Copilot
title: From an issue to a pull request for your review
alt: Open the issue, click Assignees in the sidebar and choose Copilot. Check the repository and starting branch and add an optional prompt. Copilot works in a temporary cloud environment, pushes to its own branch, opens a pull request and requests your review. You can also start tasks from the Agents tab, the dashboard, a new repository or Fix with Copilot on a failed check.
steps:
  - title: Open the issue
    icon: circle-dot
    who: you
  - title: Assignees, Copilot
    text: Repo, branch, optional prompt
    icon: user-plus
    who: you
  - title: Works in the cloud
    text: Its own branch
    icon: cloud
  - title: Opens a PR
    text: And requests your review
    icon: git-pull-request
takeaway: Comments after you assign aren't seen. Follow up on the pull request.
source: Lesson 4, Assigning work to Copilot
:::

1. In your repo, click **Issues**, then **New issue**. Write the issue with the pattern above. Save it.
2. In the right sidebar, click **Assignees** and choose **Copilot**.
3. In the box that opens, check the repository and the starting branch.
4. Confirm.

You should see Copilot listed as the assignee. In a few minutes you should see a new pull request from Copilot, marked as a draft while it works. When it finishes, it asks for your review.

There are other ways to start a job:

- **Agents tab.** Open the repo's **Agents** tab and type a task.
- **Failing check.** On a failed Actions run, click **Fix with Copilot**.

## Steer and review

While it works, you can open the session and see its log: what it read, what it ran and what it changed.

When the pull request is ready, review it just as in Lesson 2. If something needs to change, comment on the pull request:

```text
@copilot The Pro plan price is wrong. Use the numbers in content/pricing.md
exactly. Also remove the new font import you added; we only use system fonts.
```

You should see Copilot react with an eyes emoji. It starts a new session and pushes fixes to the same branch.

:::figure
id: steer
kind: loop
eyebrow: Steering and reviewing
title: Review, comment, and it fixes the same branch
alt: When Copilot's pull request arrives, review it as in Lesson 2. If something is wrong, comment starting with @copilot, such as the Pro plan price is wrong, use content/pricing.md exactly, and remove the new font import. Copilot starts a new session and pushes fixes to the same branch. You review again, and merge when it's right.
center: Until it's right
steps:
  - title: Copilot's PR arrives
  - title: Two-minute review
    who: you
  - title: '@copilot comment'
    text: '"The Pro price is wrong. Use content/pricing.md."'
    who: you
  - title: Fixes pushed
    text: Same branch
source: Lesson 4, Steering and reviewing
:::

Two safety features matter here.

**Workflow runs wait for you.** When Copilot pushes, your Actions workflows do not run by themselves. You look at the changes, then click **Approve and run workflows** on the pull request. GitHub's docs warn that turning this off can let code nobody has read reach your secrets. Leave it on.

**House rules.** Add a file at `.github/copilot-instructions.md` with your rules. Then you do not repeat them in every issue:

```text
# House rules for agents
- Work on a branch and open a pull request. Never merge.
- Keep changes to the files named in the issue.
- No new third-party scripts, trackers or fonts without asking.
- Never add secret keys, passwords or customer data to any file.
- Plain HTML and CSS. Must work at 375px wide.
```

## Automations: jobs that repeat

GitHub can also run the cloud agent on a timer, or each time an issue or pull request opens. You set these up in the **Agents** tab under **Automations**. You pick when it runs, what it is told and the exact tools it may use.

GitHub's docs say automations work only in private repositories on paid Copilot plans. Anyone who can read the repo can see the sessions they start. Keep secrets out of the instructions.

A safe first one: "When an issue is created, label it as bug, content or idea, and explain why." Give it only the label tool. Nothing leaves the repo. Nothing is merged.

:::figure
id: safety
kind: checklist
eyebrow: Keep the agent safe
title: Four settings that keep you the one who merges
alt: Keep workflow approval on, so Actions don't run on Copilot's pushes until you click Approve and run workflows. Add .github/copilot-instructions.md with your house rules. Give automations only the tools they need, such as just the label tool. And never add a bypass for Copilot in your ruleset or let anything merge, deploy, email customers or touch payments.
items:
  - status: pass
    title: Workflow approval stays on
    text: Approve and run workflows, after a look
  - status: pass
    title: copilot-instructions.md
    text: House rules, so issues stay short
  - status: pass
    title: Automations get one tool
    text: Labels only, to start
  - status: no
    title: Bypass, merge, deploy, email or payments
    text: Never for any agent
source: Lesson 4, Steering and reviewing. Automations
:::

:::warning
Give the agent only what the task needs. Do not turn off workflow approval. Do not let Copilot bypass your ruleset. Do not let any automation merge, publish, email customers or touch payment settings. Everyone with access to the repo can read issues and session logs. On a public repo, that is the whole internet. Never paste customer details, passwords or keys into them.
:::

:::try-it
Open your practice repo. Click **Issues**, then **New issue**. Write a work order with the What, Done when, Files and Out of scope pattern for a tiny change, such as adding your business hours to the README. Do not assign it yet. Just check: could a stranger do this without asking you a question?
:::

## If it goes wrong

- **Copilot is not in the Assignees list.** Your account has no paid Copilot plan, or the agent is turned off for this repo. Check your Copilot settings.
- **The pull request does too much.** Comment with `@copilot` and name what to remove. Next time, add an "Out of scope" line.
- **The checks did not run.** Click **Approve and run workflows** on the pull request.
- **It ignored your later comment on the issue.** It only reads the issue once. Comment on the pull request.

:::checkpoint
Q: You assigned an issue to Copilot an hour ago. Then you remembered the button should say "Book a call", not "Contact us". Where do you tell it?
- [ ] Add a comment on the original issue
- [x] Comment on Copilot's pull request with @copilot and the change
- [ ] Edit the live website directly so it's right
Why: Copilot reads the issue when it is assigned. It does not see later comments there. An @copilot comment on its pull request starts a new session on the same branch.
:::

:::takeaways
- An issue is a work order: what, done when, files, out of scope.
- Copilot cloud agent comes with paid Copilot plans. It opens a pull request and asks for your review.
- Steer with @copilot comments on the pull request. Keep workflow approval on.
- House rules go in `.github/copilot-instructions.md`. An automation gets only the tools it needs.
:::

## Go deeper

- [Using Copilot cloud agent on GitHub](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github) - assigning issues, the Agents tab, @copilot comments and workflow approval
- [Best practices for using Copilot to work on tasks](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results) - writing clear issues and picking the right tasks
- [Creating automations with Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-automations) - when they run, tools and plan needs
- [Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) - the copilot-instructions.md file
- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) - which plans include agents and AI credits
