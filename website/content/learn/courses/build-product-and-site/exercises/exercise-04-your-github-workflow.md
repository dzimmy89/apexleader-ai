---
module: 1
lesson_number: 4
course: build-product-and-site
template: v3
---

# Exercise 4: Put Your Site in GitHub and Ship One Change by Pull Request

:::key-concept
At the end your site folder is saved on GitHub with a list of files that must never be uploaded. Your rules say AI builders never approve their own work. And you have run one real change through a pull request that you reviewed and approved yourself.
:::

**Time:** 30 minutes · **You'll need:** a GitHub account with two-factor authentication on, your AI builder, your project folder from Exercise 3 · **Builds on:** Lesson 4

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a site in one folder on your laptop. You finish with the site in a GitHub repository with a gitignore and no secrets, AGENTS.md saying agents never commit to main or merge, at least two agent pull requests merged by you, one review comment addressed on the same branch, and a RUNBOOK.md on how to undo a bad merge.
before:
  label: Where you start
  title: One folder, one laptop
  items:
    - The site from Exercise 3
    - No history, no gate
after:
  label: What you'll have
  title: Every change through you
  items:
    - A repo with no secrets
    - Never main, never merge
    - Two PRs merged by you
    - RUNBOOK.md for undo
source: Exercise 4
:::

## Warm-up

:::checkpoint
Q: Your agent accidentally committed a file containing an API key and pushed it. What is the first thing to do?
- [ ] Delete the file in a new commit and move on
- [ ] Make the repository private
- [x] Revoke or rotate the key at the service that issued it, then clean up the repo
Why: Once pushed, a key stays in the history and may already be copied. Rotating it makes the leaked copy useless; cleanup comes after.
:::

## Steps

1. **Secure your account.** On github.com, open Settings, then Password and authentication. Check two-factor authentication is on.

2. **Put the folder on GitHub.** Paste into your builder:

    ```text
    Turn this folder into a git repository and publish it to GitHub as a new
    repository named [your-business]-site under my account.
    Before the first commit:
    - Create a .gitignore excluding .env files, any file with "secret" or "key" in the
      name, .DS_Store, node_modules and /mockups.
    - Scan every file for passwords, API keys, tokens and personal data; report findings.
    - Show me the list of files to be committed and wait for my OK.
    Use the gh tool. If I need to log in, stop and tell me.
    ```

    You should see a list of files, and the builder waiting for your OK.

3. **Read the list.** Approve only if it is what you expect. If the builder asks you to log in to GitHub, do that yourself in the browser.

4. **Add the approval rules.** Ask the builder to add these lines to AGENTS.md, on a branch, through a pull request. A branch is a draft copy. A pull request sets a change out for your review:

    ```text
    - Never commit directly to main. Always work on a branch and open a pull request.
    - Never merge a pull request. The founder reviews and merges.
    - Every pull request includes a summary, screenshots and the list of files changed.
    ```

5. **Approve it yourself.** Open the pull request on github.com. Read **Files changed**. Click **Merge pull request**.

    You should see the three new lines in AGENTS.md on GitHub.

6. **Ship one real change.** Pick a small fix from your [TODO]s. Paste:

    ```text
    On a new branch, make this change: [your change].
    Follow SPEC.md and AGENTS.md. Check it at 375px and 1280px.
    Commit with a clear message, push, and open a pull request with a two-line summary,
    before and after screenshots, the files changed, and anything you were unsure about.
    Don't merge.
    ```

7. **Review it like an owner.** Read the summary. Scan Files changed for surprises. Look at the screenshots. Leave one comment asking for a tweak. When the builder has fixed it, merge.

8. **Learn the undo.** On the merged pull request, find the **Revert** button. Do not click it. Write where it is in a file called `RUNBOOK.md`, added through a pull request.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 30 minutes, step by step
alt: Confirm two-factor authentication on GitHub. Have the agent create the repository with a gitignore and a secrets check, showing the file list for your OK. Add the approval rules to AGENTS.md through a pull request you merge. Ship one real change by pull request and review it, leaving a comment. Then practice undo and write it in RUNBOOK.md.
steps:
  - title: Two-factor on
    time: 3 min
    who: you
  - title: Create the repo
    text: File list for your OK
    time: 6 min
    who: agent
  - title: Approval rules, merged
    time: 5 min
    who: you
  - title: One real change
    text: Review with a comment
    time: 11 min
    who: agent
  - title: Practice undo
    time: 5 min
    who: you
source: Exercise 4, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **The file list includes something private.** Say no. Ask the builder to add it to .gitignore, the list of files that stay off GitHub, and show the list again.
- **The builder merged its own pull request.** Check the three rules are in AGENTS.md. Lesson 4 shows how to lock the main copy.
- **You prefer buttons to commands.** Use GitHub Desktop: **Add an existing repository**, then **Publish repository**.

## Done when

- [ ] Your site is in a GitHub repository, with a .gitignore and no secrets or personal data in any file
- [ ] AGENTS.md says agents never commit to main and never merge
- [ ] At least two pull requests have been opened by an agent and merged by you
- [ ] You left a review comment on one pull request and the agent addressed it on the same branch
- [ ] RUNBOOK.md explains, in your words, how to undo a bad merge

:::coached
**For 1-on-1 coaching clients.** Make the approval gate enforced, not just written down.

1. In your repository settings, add a rule (a branch ruleset or branch protection) for `main` that requires a pull request before merging. Check GitHub's current docs for the exact menu.
2. Create a separate, limited way for agents to access GitHub (for example a fine-grained token scoped to this one repository, stored in your password manager, never in the repo) and write down which agent uses it.
3. Open three GitHub Issues for your next improvements, each written as a mini-spec, and have an agent turn one into a pull request.

**Bring to your session:** the repository link, your ruleset settings, the list of who or what has access, and the three issues.

**Your coach will:**
- Review access with you: who can push, who can merge, what each agent can touch
- Walk through one pull request review live and tighten your review habit
- Check your RUNBOOK.md is clear enough to follow under stress
:::

:::figure
id: result
kind: annotated
eyebrow: What step 3 adds
title: The two lines that keep you in charge
alt: Step 3 adds two rules to AGENTS.md through a pull request, the first one you merge. Never commit directly to main, always work on a branch and open a pull request. And never merge a pull request, because the founder merges. Every agent that reads the file follows both by default.
lang: text
code: |
  - Never commit directly to main. Always work on a branch and open a pull request. [1]
  - Never merge a pull request. The founder merges. [2]
notes:
  - title: Branches and PRs
    text: Every change waits for review.
  - title: You merge
    text: Nothing goes live without your click.
source: Exercise 4, step 3
:::

A patio builder's first real change might be adding the service area to the footer.
