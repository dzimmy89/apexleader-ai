---
module: 1
lesson_number: 4
course: github-for-founders
template: v2
needs: github-for-founders/2
---

# Lesson 4: Copilot Coding Agent and Issues

:::key-concept
An issue is a written work order. Assign it to Copilot and GitHub's agent (now called Copilot cloud agent, formerly the coding agent) works on it in the background, then opens a pull request and asks you to review. Clear issues in, reviewable pull requests out, and you stay the one who merges.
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

- Write an issue that works as a good prompt for an agent
- Assign an issue to Copilot, or start a task from the Agents tab, and follow its progress
- Steer the work with `@copilot` comments on the pull request
- Keep the agent safe: approve its workflow runs, give it standing instructions, and never let it merge

## Why this matters

Lessons 1 to 3 gave you a repo, an approval gate and automated checks. This lesson adds a worker that lives inside GitHub itself. You don't need a laptop session open: write the issue on your phone between client calls, assign it, and review the pull request that evening. For a solo founder, issues also double as your to-do list for the product, so the backlog and the work live in the same place.

A note on names: GitHub renamed "Copilot coding agent" to **Copilot cloud agent** in 2026. Older articles and videos use the old name. Same feature.

## Issues: work orders, not wishes

An issue has a title, a description, labels and an assignee. When you assign it to Copilot, GitHub's docs say the agent receives the title, description, existing comments and any extra instructions you add, and treats the issue as its prompt. Comments added after you assign it are not seen; put follow-ups on the pull request instead.

GitHub's own best-practice guide asks for three things in a good task: a clear description of the problem, acceptance criteria that say what "done" looks like, and directions about which files to change. Here is the pattern:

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

Notice the "Out of scope" line. Agents expand scope when unsure. Fencing off payment and booking keeps the change small and keeps money-related pages under your direct control.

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

GitHub's guide suggests starting with small, clear tasks: fixing bugs, small interface changes, documentation, accessibility fixes and tests. It recommends you keep these yourself (or with a human developer):

- Broad, ambiguous work where the requirements aren't settled
- Production-critical fixes and incident response
- Anything touching security, personal data or logins

For a founder, translate that into: let the agent handle the FAQ update, the broken link and the new testimonial block. Keep the checkout, the client portal login and anything with customer data for a careful session with a human developer or a closely supervised agent.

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

## Assigning work to Copilot

The cloud agent is included in all paid Copilot plans (Pro, Pro+, Max, Business and Enterprise). Usage draws on the plan's monthly allowance of GitHub AI credits; check GitHub's Copilot plans page for current amounts.

From an issue:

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

1. Open the issue.
2. In the right sidebar, click **Assignees** and choose **Copilot**.
3. In the dialog, check the repository and starting branch, and add an optional prompt with extra guidance.
4. Confirm. Copilot starts a session, works in a temporary cloud environment, pushes to its own branch, opens a pull request and requests your review when it's done.

Other ways in:

- **Agents tab.** Open the repo's **Agents** tab (or github.com/copilot/agents) and type a task.
- **Dashboard.** On your github.com home page, click **Task**, pick the repo and describe the work.
- **New repository.** When creating a repo, you can enter a prompt and Copilot opens a draft pull request that builds a first version.
- **Failing check.** On a failed Actions run, click **Fix with Copilot**.

## Steering and reviewing

While it works, open the session to see its log: what it read, what it ran, what it changed. When the pull request arrives, review it exactly as in Lesson 2. If something needs to change, comment on the pull request:

```text
@copilot The Pro plan price is wrong. Use the numbers in content/pricing.md
exactly. Also remove the new font import you added; we only use system fonts.
```

Copilot reacts with an eyes emoji, starts a new session and pushes fixes to the same branch. You can also delegate individual review comments with **Fix with Copilot** on the Files changed tab.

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

Two safety features matter here:

- **Workflow runs wait for you.** By default, your Actions workflows don't run automatically when Copilot pushes. You click **Approve and run workflows** in the pull request's merge box after a look at the changes. GitHub's docs warn that turning this off can let unreviewed code reach your secrets. Leave it on.
- **Standing instructions.** Add a `.github/copilot-instructions.md` file with your house rules so you don't repeat them in every issue:

```text
# House rules for agents
- Work on a branch and open a pull request. Never merge.
- Keep changes to the files named in the issue.
- No new third-party scripts, trackers or fonts without asking.
- Never add API keys, passwords or customer data to any file.
- Plain HTML and CSS. Must work at 375px wide.
```

## Automations: recurring jobs

GitHub also lets you set up automations that run the cloud agent on a schedule or when an issue or pull request is opened, from the **Agents** tab under **Automations**. You pick the trigger, the prompt and the exact tools it may use, such as adding labels or opening a pull request. Per GitHub's docs they work only in private repositories, on Pro, Pro+, Max, Business and Enterprise plans. Sessions they start are visible to anyone with read access to the repo, so keep secrets out of the prompt.

A founder-friendly first automation: "When an issue is created, label it as bug, content or idea, and explain why." Give it only the label tool. Nothing leaves the repo, nothing merges.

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
Give the agent only what the task needs. Don't turn off workflow approval, don't add bypass permissions for Copilot in your ruleset, and don't let any automation merge, deploy, email customers or touch payment settings. Issues and agent session logs are visible to everyone with repo access, and to the whole internet on public repos, so never paste customer details, passwords or keys into them.
:::

:::try-it
Open your practice repo, click **Issues**, then **New issue**, and write a work order using the What / Done when / Files / Out of scope pattern above for a tiny change, like adding your business hours to the README. Don't assign it yet. Just check: could a stranger do this without asking you a question?
:::

:::checkpoint
Q: You assigned an issue to Copilot an hour ago, then remembered the button should say "Book a call," not "Contact us." Where do you tell it?
- [ ] Add a comment on the original issue
- [x] Comment on Copilot's pull request with @copilot and the change
- [ ] Edit the live website directly so it's right
Why: Copilot reads the issue when it's assigned and doesn't see later issue comments. An @copilot comment on its pull request starts a new session on the same branch.
:::

:::takeaways
- Issues are prompts: what, done when, files, out of scope.
- Copilot cloud agent (formerly coding agent) is in all paid Copilot plans; it opens a pull request and asks for your review.
- Steer with @copilot comments on the PR; keep workflow approval on.
- Standing rules go in `.github/copilot-instructions.md`; automations get only the tools they need.
:::

## Go deeper

- [Using Copilot cloud agent on GitHub](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github) - assigning issues, the agents tab, @copilot comments and workflow approval
- [Best practices for using Copilot to work on tasks](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results) - writing well-scoped issues and choosing the right tasks
- [Creating automations with Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/create-automations) - triggers, tools and plan requirements
- [Adding repository custom instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions) - the copilot-instructions.md file
- [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans) - which plans include agents and AI credits
