---
module: 1
lesson_number: 2
course: github-for-founders
template: v3
---

# Exercise 2: Build Your Approval Gate

:::key-concept
At the end nothing can reach your site's main copy without your click. You make a site project with one page. You review and approve a change, undo a mistake on purpose and lock the main copy with a rule.
:::

**Time:** 30 minutes · **You'll need:** Your GitHub account and playbook from Exercise 1 · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with the playbook repo and a draft branch from Exercise 1, and nothing stopping a direct change to main. You finish with a public site repo with a starter page, a protect-main ruleset that blocked a direct commit, one pull request merged and then reverted through a second, and a two-minute review checklist merged into the playbook.
before:
  label: Where you start
  title: main is wide open
  items:
    - The playbook from Exercise 1
    - A draft branch waiting
after:
  label: What you'll have
  title: A gate on your site
  items:
    - A public site repo with index.html
    - protect-main, tested
    - One merge and one revert
    - Your review checklist
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: You work alone and set your ruleset to require one approving review. What happens when an agent opens a pull request under your account?
- [ ] You approve it and merge as usual
- [ ] GitHub approves it automatically because you're the owner
- [x] You can't approve your own pull request, so merging gets blocked
Why: Authors can't approve their own pull requests. Solo founders require a pull request but leave required approvals at 0; the merge click is the approval.
:::

## Steps

1. **Approve last exercise's draft.** In your playbook, GitHub shows a banner for `add-decisions-log`. Click **Compare & pull request**. A pull request is a change set out for review. Read the summary, open **Files changed**, then click **Merge pull request**. Delete the branch when GitHub offers.

   You should see the decisions file on `main` now.

2. **Create the site project.** Make a new repository called `<yourbusiness>-site`. Choose **Public**. Free publishing in Exercise 3 needs that, and a landing page has nothing secret in it. Tick **Add a README file**.

3. **Add a starter page.** Click **Add file**, then **Create new file**. Name it `index.html`, paste this and commit to `main`. It is the last time you will save straight to `main`:

```text
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rolling Ledger | Bookkeeping for food truck owners</title>
</head>
<body>
  <h1>Bookkeeping for independent food truck owners</h1>
  <p>Monthly books, done for you, so you can get back to the food truck table.</p>
  <h2>How it works</h2>
  <p>Connect your bank, send receipts by photo, get a clean report every month.</p>
  <p><a href="mailto:hello@example.com">Contact us</a></p>
</body>
</html>
```

4. **Lock `main`.** Open **Settings**, then **Rules**, then **Rulesets**, then **New ruleset**, then **New branch ruleset**. Name it `protect-main`. Set enforcement to **Active** and target the default branch. Tick **Restrict deletions**, **Block force pushes** and **Require a pull request before merging**, with required approvals at 0. Create it.

5. **Test the lock.** Edit `index.html` and try to commit to `main`.

   You should see GitHub block it or push you to make a branch.

6. **Make the change on a branch.** Call the branch `add-pricing-line`. Add this line after "How it works":

```text
<p>Plans from one simple monthly fee. No per-client charges.</p>
```

7. **Open the pull request.** Title it `Add pricing line to homepage`. In the description, use the template from the lesson: summary, files changed, anything unsure, how to undo.

8. **Do the two-minute review.** Check the summary. Open Files changed. Expect one file and one green line, with no red blocks. Then choose **Squash and merge**.

9. **Practise undo.** Open the merged pull request and click **Revert**. GitHub opens a new pull request that removes the line. Read it and merge it.

   You should see the line gone from `main`.

10. **Save your checklist.** In your playbook, add `notes/pr-review-checklist.md` on a branch, through a pull request:

```text
# Two-minute PR review
1. Summary matches what I asked, and only that
2. Files changed: no surprise files (.github, .gitignore, scripts, env, keys)
3. No big red blocks I didn't ask for
4. Preview or screenshots look right on phone and desktop
5. Checks are green
Merge / comment with requested changes / close
```

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 30 minutes, step by step
alt: Merge last exercise's branch through a pull request. Create a public site repo and add a starter index.html on main for the last time. Add the protect-main ruleset and test that it blocks a direct commit. Add a pricing line on a branch, open a proper pull request and squash-merge it after a two-minute review. Revert it, then save your review checklist through a pull request.
steps:
  - title: Merge last week's branch
    time: 3 min
    who: you
  - title: Site repo, starter page
    time: 5 min
  - title: protect-main ruleset
    time: 5 min
    who: you
  - title: Branch, PR, two-minute review
    text: Squash and merge
    time: 7 min
    who: you
  - title: Revert it
    time: 4 min
    who: you
  - title: Save your checklist
    text: Through a PR
    time: 6 min
source: Exercise 2, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **Rulesets is missing.** The project must be Public on a free account. Check its visibility in Settings.
- **GitHub let you save to `main`.** The ruleset is not Active, or it does not target the default branch. Open it and check both.
- **There is no Revert button.** Open the merged pull request itself, not the file.

## Done when

- [ ] A public site project exists with `index.html` on `main`
- [ ] The `protect-main` ruleset is active and blocked a direct save
- [ ] You merged one pull request and undid it through a second one
- [ ] Your review checklist is in the playbook, merged through a pull request

:::coached
**For 1-on-1 coaching clients.** Apply the gate to a real project and a real agent.

1. Ask a coding agent you use (Grok Build, Codex, Claude Code or Copilot) to make one small change to your real site repo on a branch and open a pull request with the description template.
2. Review it using your checklist and leave at least one change request as a comment before merging.
3. Decide your plan: if your live site's repo is private, decide whether to upgrade to GitHub Pro for enforced rulesets, or to make the site repo public.

**Bring to your session:** the pull request link, your review comment, and your plan decision.

**Your coach will:**
- Review the pull request with you and point out anything you missed
- Pressure-test your ruleset settings and bypass list
- Help you write a PR description template tuned to your business
:::

:::figure
id: result
kind: timeline
eyebrow: Finished example
title: Rolling Ledger's site history after the exercise
alt: Rolling Ledger's site history after the exercise. The starter index.html was the last direct commit to main. Then protect-main went active and a direct edit was blocked. The pricing line arrived through a squash-merged pull request. A revert pull request removed it again, and history keeps both the change and the undo.
items:
  - when: Commit
    title: Starter index.html on main
    text: The last direct commit
  - when: Ruleset
    title: protect-main active
    text: A direct edit was blocked
    tone: bad
  - when: PR 1
    title: Add pricing line to homepage
    text: Squash and merge
  - when: PR 2
    title: Revert "Add pricing line"
    text: History keeps both
    tone: ok
source: Exercise 2, Rolling Ledger example
:::

A patio builder's first pull request might add one line: "Free estimates within two days of the site visit."
