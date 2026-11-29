---
module: 1
lesson_number: 2
course: github-for-founders
template: v2
---

# Lesson 2: Pull Requests as Approval Gates

:::key-concept
A pull request is a change waiting for your yes. Agents do the work on a branch and open a pull request; you read the summary, check the changed files and the preview, then merge or send it back. Add a branch rule so `main` can only change through a pull request, and the gate holds even when an agent forgets.
:::

:::figure
id: map
kind: lessonmap
eyebrow: GitHub for Founders · Lesson 2 of 4
title: From agents pushing to customers to a gate you control
alt: Without a gate an agent can push a broken page to customers at 2 a.m. The lesson reads a pull request's four tabs, runs a two-minute review for scope, surprises and results, merges, comments or closes, makes the gate mandatory with a ruleset, and undoes a merged change with Revert. You finish with every change to your live site waiting for your yes.
start:
  title: Straight to customers
  text: A broken page at 2 a.m.
steps:
  - title: Read a PR in two minutes
    text: Scope, surprises, results
  - title: Merge, comment or close
  - title: Make it mandatory
    text: A ruleset on main
end:
  big: Your yes
  text: Worst case is a pull request you close.
source: GitHub for Founders, Lesson 2
:::

## What you'll be able to do

- Read any pull request in about two minutes without reading code
- Approve, request changes, or close a pull request with a clear comment
- Turn on a rule that blocks direct changes to `main`
- Undo a merged change with one click

## Why this matters

The rule that runs through this whole program is simple: agents prepare, you approve anything that goes out into the world. For code, the pull request (PR) is where that approval happens. Your website, your booking form and your intake tool are all out in the world. Without a gate, an agent can push a broken page straight to customers at 2 a.m. With a gate, the worst case is a PR you close.

## Anatomy of a pull request

Open any PR on GitHub and you'll see four tabs. Here's what each is for when you're the approver, not the coder.

:::figure
id: tabs
kind: table
eyebrow: Anatomy of a pull request
title: Four tabs, four questions for the approver
alt: On the Conversation tab, read the summary, comments and status checks, and ask if it matches what you asked for and only that. On Commits, check the messages are sensible. On Checks, see if everything is green. On Files changed, look at added green and removed red lines and ask if any files are unexpected.
columns: Tab | Question to ask
rows:
  - Conversation | Does the summary match what I asked, and only that?
  - Commits | Sensible messages, or did the agent wander?
  - Checks | Is everything green?
  - Files changed | Any files I didn't expect?
source: Lesson 2, Anatomy of a pull request
:::

| Tab | What you look at | Question to ask |
|---|---|---|
| Conversation | The summary, comments, and the status checks at the bottom | Does the summary match what I asked for, and only that? |
| Commits | The list of snapshots on this branch | Are the messages sensible, or did the agent wander? |
| Checks | Automated tests and builds (Lesson 3) | Is everything green? |
| Files changed | Every added (green) and removed (red) line | Are there files I didn't expect? |

Ask every agent to write PRs you can review fast. Use this as a standing instruction:

```text
When you open a pull request, include:
1. A two-line summary of what changed and why
2. The list of files changed, with one line each on why
3. Screenshots or a preview link for anything visible
4. Anything you were unsure about or did not finish
5. How to undo it if it goes wrong
Do not merge. The founder reviews and merges.
```

## The two-minute review

You are not checking whether the code is elegant. You are checking scope, surprises and results.

:::figure
id: review
kind: checklist
eyebrow: The two-minute review
title: Scope, surprises and results
alt: Read the summary and stop if it covers more than you asked. Scan Files changed for surprises such as new scripts, settings files, anything in .github, or files named env, secret or key. Look for big red blocks of deletions you didn't ask for. Open the screenshots or preview. And check the checks, since red means don't merge yet.
items:
  - status: check
    title: Read the summary
    text: One request, one PR
  - status: check
    title: Scan Files changed
    text: New scripts, .github, env, secret, key?
  - status: check
    title: Look for big red blocks
    text: The most common agent mistake
  - status: check
    title: Check the result
    text: Screenshots or preview link
  - status: pass
    title: Checks are green
    text: Red means don't merge yet
source: Lesson 2, The two-minute review
:::

1. **Read the summary.** One request, one PR. If you asked for a typo fix and the summary mentions "refactored the layout," stop there and ask why.
2. **Scan Files changed.** For a content change to a website, expect a page file and maybe a stylesheet. Be suspicious of new script files, changes to settings files, anything in a `.github` folder, and edits to `.gitignore` or files with "env," "secret" or "key" in the name.
3. **Look for big red blocks.** Large deletions you didn't ask for are the most common agent mistake.
4. **Check the result.** Open the screenshots or the preview link. Many hosts and GitHub Pages workflows (Lesson 3) can build a preview for each PR.
5. **Check the checks.** Green means automated tests passed. Red means don't merge yet.

Then act:

- **Merge** when it's right. Use the green **Merge pull request** button. "Squash and merge" combines the branch's commits into one tidy commit on `main`, which keeps history readable.
- **Comment** when it needs changes. Write it like you would to a contractor: "The new FAQ answer about pricing is wrong. Our fee is per month, not per client. Please fix on this branch."
- **Close** when it's the wrong idea. Closing doesn't delete anything; the branch and discussion stay for reference.

You can also leave a formal review with **Review changes**, choosing Comment, Approve or Request changes. On your own repos, GitHub doesn't let you formally approve a PR you authored, so if an agent opens PRs under your account, you'll merge without the Approve step. That's fine. The merge click is the approval.

:::figure
id: act
kind: picker
eyebrow: Then act
title: Merge, comment or close?
alt: Merge when it is right with the green button, using Squash and merge to keep one tidy commit on main. Comment when it needs changes, written like a note to a contractor naming what is wrong and where to fix it. Close when it is the wrong idea, which deletes nothing. If an agent opens PRs under your account, the merge click is your approval.
question: Is the change right, nearly right, or the wrong idea?
options:
  - name: Merge
    tag: Right
    when: Scope, result and checks all good
    text: Squash and merge keeps main tidy
  - name: Comment
    tag: Nearly
    when: It needs changes
    text: '"Our fee is per month, not per client. Fix on this branch."'
  - name: Close
    tag: Wrong idea
    when: It solved the wrong problem
    text: Deletes nothing. The discussion stays.
source: Lesson 2, The two-minute review
:::

## Make the gate mandatory with a ruleset

A rule in a prompt is a request. A rule on the branch is enforced. GitHub calls these rulesets (the older version is called branch protection rules).

1. Open the repo, then **Settings**, then **Rules**, then **Rulesets**.
2. Click **New ruleset**, then **New branch ruleset**.
3. Name it `protect-main`, set Enforcement status to **Active**.
4. Under Target branches, add the default branch.
5. Tick **Restrict deletions**, **Block force pushes**, and **Require a pull request before merging**.
6. If you work alone, leave required approvals at 0. You can't approve your own PRs, so requiring one approval would lock you out. The PR requirement is still the gate.
7. Later, after Lesson 3, add **Require status checks to pass** so a red check blocks merging.
8. Click **Create**.

Per GitHub's docs, rulesets work on public repos with GitHub Free, and on private repos with GitHub Pro, Team or Enterprise Cloud. On a free account with a private repo, you won't get enforcement, so keep the rule in every agent's instructions and never give an agent permission to merge. Upgrading to Pro is worth it once a private repo runs your live site.

:::figure
id: ruleset
kind: flow
eyebrow: Make the gate mandatory
title: A protect-main ruleset in five steps
alt: Open Settings, Rules, Rulesets and create a new branch ruleset named protect-main with enforcement Active. Target the default branch. Tick Restrict deletions, Block force pushes and Require a pull request before merging, leaving approvals at 0 if you work alone. After Lesson 3 add required status checks. Rulesets enforce on public repos on Free, and private repos need Pro or higher.
steps:
  - title: Settings, Rules, Rulesets
    text: New branch ruleset
    icon: settings
    who: you
  - title: protect-main, Active
    icon: shield
  - title: Target the default branch
    icon: git-branch
  - title: Three ticks
    text: No deletions, no force pushes, PR required
    icon: list-checks
  - title: Approvals at 0
    text: If you work alone
    icon: user
takeaway: Private repos need Pro to enforce it. Until then, never give an agent merge rights.
source: Lesson 2, Rulesets. GitHub docs
:::

:::warning
Some agent tools can be granted permission to merge or push to `main`. Don't grant it. Agents open pull requests; the founder merges. Also never paste passwords, API keys or customer data into a PR description or comment. PRs on public repos are public, and even private ones are visible to everyone and every app with access to the repo.
:::

## Undo is one click

Merged something wrong? Open the merged PR and click **Revert**. GitHub creates a new PR that reverses the change. Review it like any other PR and merge it. History keeps both the mistake and the fix, which is exactly what you want when you're trying to figure out later what happened.

If the PR was never merged, there's nothing to undo. Close it and delete the branch.

:::figure
id: undo
kind: flow
eyebrow: Undo is one click
title: Reverting a merged mistake
alt: If you merged something wrong, open the merged pull request and click Revert. GitHub creates a new pull request that reverses the change. Review it like any other and merge it. History keeps both the mistake and the fix, which helps you work out later what happened. If it was never merged, just close it and delete the branch.
steps:
  - title: Open the merged PR
    icon: git-pull-request
    who: you
  - title: Click Revert
    icon: undo-2
    who: you
  - title: A new PR reverses it
    icon: git-pull-request-arrow
  - title: Review and merge
    text: History keeps both
    icon: git-merge
    who: you
source: Lesson 2, Undo is one click
:::

## How this looks with each agent

| Agent | How it reaches the gate |
|---|---|
| Cursor | Agents work on branches; cloud agents can open PRs for you to review |
| Codex | Cloud tasks end with a diff you can turn into a PR |
| GitHub Copilot | Assign it an issue and it opens a PR (Lesson 4) |
| Claude Code | Asks to commit, push and open a PR with the `gh` tool |

The tools differ. The gate doesn't.

:::try-it
Open any pull request in a popular public repository on github.com, click **Files changed**, and spend two minutes on the review steps above. Write down one question you'd ask the author. That's the habit.
:::

:::checkpoint
Q: An agent's PR for "fix typo on pricing page" also changes a file in the `.github/workflows` folder. What do you do?
- [ ] Merge it, since workflow files are just settings
- [ ] Approve it but tell the agent not to do that again
- [x] Ask in a comment why the workflow changed and request it be removed from this PR
Why: Workflow files control automation that runs with access to your repo. A typo fix should never touch them, so the unexpected change needs an explanation before anything merges.
:::

:::takeaways
- A pull request is your approval gate: agents propose, you merge.
- Review for scope, surprises and results: summary, files changed, red lines, preview, checks.
- A ruleset that requires pull requests on `main` enforces the gate; solo founders leave approvals at 0.
- Revert is one click, so mistakes are cheap if everything goes through PRs.
:::

## Go deeper

- [About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests) - what a PR contains and how merging works
- [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) - enforcing rules on branches, and which plans include them
- [Reverting a pull request](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/reverting-a-pull-request) - the one-click undo
- [The Agent Build Line, Lesson 3](/university/agent-build-line) - let an agent open pull requests through the GitHub MCP server, without the merge button
