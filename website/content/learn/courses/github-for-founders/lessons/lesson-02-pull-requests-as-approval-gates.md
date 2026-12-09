---
module: 1
lesson_number: 2
course: github-for-founders
template: v3
checked: 2026-12
needs: github-for-founders/1
pairs: claude-code/4, build-product-and-site/1
---

# Lesson 2: Pull Requests as Approval Gates

:::key-concept
A pull request is a change waiting for your yes. An AI builder does the work on a branch and opens a pull request. You read the summary, check the changed files and the result, then merge it or send it back. Add a rule so `main` can only change through a pull request, and the gate holds even when a tool forgets.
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
- Merge it, ask for changes or close it
- Turn on a rule that blocks direct changes to `main`
- Undo a merged change with one click

## Before you start

You need:

- Your practice repo from Lesson 1, with the `add-contact-info` branch
- About 20 minutes

## Why this matters

One rule runs through this whole program. AI prepares. You approve anything that goes out into the world.

For a website, the pull request is where that approval happens. Without a gate, a tool can push a broken page straight to customers at 2 a.m. With a gate, the worst case is a pull request you close.

People shorten pull request to PR. You will see both.

## Open your first pull request

1. Open your practice repo on GitHub.
2. Click the **Pull requests** tab, then **New pull request**.
3. Set "compare" to your `add-contact-info` branch. Leave "base" as `main`.
4. Click **Create pull request**. Type a title, such as "Add contact email". Click **Create pull request** again.

You should see a page with your title, a green "Open" label and a **Merge pull request** button. Do not click it yet.

## The parts of a pull request

A pull request has four tabs. Here is what each is for when you are the approver.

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
| Conversation | The summary, the comments and the checks at the bottom | Does the summary match what I asked for, and only that? |
| Commits | The list of snapshots on this branch | Do the notes make sense, or did the tool wander? |
| Checks | Automatic tests (Lesson 3) | Is everything green? |
| Files changed | Every added line in green and removed line in red | Are there files I did not expect? |

Give every AI builder this standing order, so its pull requests are quick to review:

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

1. **Read the summary.** One request, one pull request. Did you ask for a typo fix and the summary says "reworked the layout"? Stop and ask why.
2. **Scan Files changed.** For a change to the words on a page, expect a page file and maybe a style file. Be wary of new script files, changes to settings files, anything in a `.github` folder, and files with "secret" or "key" in the name.
3. **Look for big red blocks.** Large deletions you did not ask for are the most common AI mistake.
4. **Check the result.** Open the screenshots or the preview link.
5. **Check the checks.** Green means the automatic tests passed. Red means do not merge yet.

Then act:

- **Merge** when it is right. Click the green **Merge pull request** button.
- **Comment** when it needs changes. Write as you would to a contractor: "The new FAQ answer about pricing is wrong. Our fee is per month, not per client. Please fix on this branch."
- **Close** when it is the wrong idea. Closing deletes nothing. The branch and the talk stay.

Try it now. Review your own pull request with the five steps. Then click **Merge pull request** and **Confirm merge**.

You should see a purple "Merged" label. Your contact line is now on `main`.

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

## Make the gate a hard rule

A rule you type to a tool is a request. A rule on the branch is enforced. GitHub calls these rulesets.

1. Open the repo. Click **Settings**, then **Rules**, then **Rulesets**.
2. Click **New ruleset**, then **New branch ruleset**.
3. Name it `protect-main`. Set Enforcement status to **Active**.
4. Under Target branches, add the default branch.
5. Tick **Restrict deletions**, **Block force pushes** and **Require a pull request before merging**.
6. Leave required approvals at 0 if you work alone. You cannot approve your own pull request, so asking for one would lock you out.
7. Click **Create**.

You should see `protect-main` in the list, marked Active.

GitHub's docs say rulesets work on public repos with the Free plan, and on private repos with GitHub Pro, Team or Enterprise. On a free account with a private repo, the rule is not enforced. In that case, keep the rule in every tool's standing orders. Upgrading to Pro is worth it once a private repo runs your live site.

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
Some AI tools can be given permission to merge or to push to `main`. Do not give it. The tool opens pull requests. You merge. Also, never paste passwords, secret keys or customer details into a pull request. Everyone and every app with access to the repo can read it.
:::

## Undo is one click

Merged something wrong?

1. Open the merged pull request.
2. Click **Revert**. GitHub makes a new pull request that reverses the change.
3. Review it like any other, and merge it.

You should see the old version back on `main`. The history keeps both the mistake and the fix. That is what you want when you later ask what happened.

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

## How each tool reaches the gate

| Tool | How it gets there |
|---|---|
| Claude Code | Asks to commit, push and open a PR |
| Grok Build | Works on a branch and can open a PR for you to review |
| Codex | Ends a job with changes you can turn into a PR |
| GitHub Copilot | You assign it a task and it opens a PR (Lesson 4) |

The tools differ. The gate does not.

:::try-it
Open any pull request in a popular public repository on github.com. Click **Files changed** and spend two minutes on the review steps above. Write down one question you would ask the author.
:::

## If it goes wrong

- **"There isn't anything to compare."** The branch has no changes that `main` lacks. Make a change on a new branch first, as in Lesson 1.
- **The merge button is grey.** A check is red, or a rule is blocking. Read the message just above the button.
- **You cannot find Rulesets.** It is in the repo's Settings, not your account's Settings.
- **The rule locked you out.** Open the ruleset and set required approvals back to 0.

:::checkpoint
Q: An agent's PR for "fix typo on pricing page" also changes a file in the `.github/workflows` folder. What do you do?
- [ ] Merge it, since workflow files are just settings
- [ ] Approve it but tell the agent not to do that again
- [x] Ask in a comment why the workflow changed and request it be removed from this PR
Why: Workflow files control automation that runs with access to your repo. A typo fix should never touch them, so the surprise needs an answer before anything is merged.
:::

:::takeaways
- A pull request is your approval gate. The tool proposes. You merge.
- Review for scope, surprises and results: summary, files changed, red lines, the result, the checks.
- A ruleset that requires pull requests on `main` enforces the gate. If you work alone, leave approvals at 0.
- Revert is one click, so mistakes are cheap when everything goes through a pull request.
:::

## Go deeper

- [About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests) - what a PR holds and how merging works
- [About rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) - rules on branches, and which plans include them
- [Reverting a pull request](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/reverting-a-pull-request) - the one-click undo
- [The Agent Build Line, Lesson 3](/university/agent-build-line) - let an agent open pull requests for you, without the merge button
