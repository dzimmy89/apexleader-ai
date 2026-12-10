---
module: 1
lesson_number: 4
course: claude-code
template: v3
---

# Exercise 4: Put Your Site Under Git, Review It and Open Your First PR

:::key-concept
At the end your website project is saved on GitHub with its full history. It has more tests, a second review and a written "done" rule. You have also approved your first pull request, which is a change set out for you to review before it goes in.
:::

**Time:** 35 minutes · **You'll need:** Claude Code, your website project from Exercise 3, a free GitHub account · **Builds on:** Lesson 4

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a website folder on your computer, no history, and a few calculator tests. You finish with a private GitHub repository with full history and no secrets, one documented test command in CLAUDE.md that passes, a /code-review with correctness findings fixed, a definition of done, and your first pull request merged by you.
before:
  label: Where you start
  title: A folder with no history
  items:
    - The site and calculator from Exercise 3
    - A free GitHub account
after:
  label: What you'll have
  title: A repo with a shipping process
  items:
    - A private GitHub repo, no secrets
    - One test command in CLAUDE.md
    - /code-review run and fixed
    - Your first PR, merged by you
source: Exercise 4
:::

## Warm-up

:::checkpoint
Q: A test fails after a change. What should you ask Claude to do?
- [ ] Delete the failing test so the suite passes
- [ ] Rewrite the test to match whatever the code does now
- [x] Find the root cause and fix the code, changing the test only if the test is wrong and explaining why
Why: Tests are your proof. Editing them to pass hides the bug instead of fixing it.
:::

## Steps

1. **Start the history.** Open your project in Claude Code and send:

```text
Turn this folder into a git repository if it isn't one. Create a .gitignore
that excludes system files, editor files, .env and any secrets files.
Make the first commit. Explain each step in plain English.
```

2. **Sign in to GitHub.** Ask Claude: "How do I install gh on my computer?" Follow its steps. Then run `gh auth login` yourself and sign in through the browser. Never paste a GitHub password into the chat.

3. **Put the project on GitHub:**

```text
Create a private GitHub repository for this project with gh, push main,
and give me the link.
```

4. **Check it.** Open the link.

   You should see your files, and the word **Private**.

5. **Add more tests on a branch.** A branch is a separate draft of your project:

```text
Create a branch called calculator-tests. Add tests for the calculator covering
normal inputs, zero, empty, negative, very large numbers and decimals.
Add one command to run all tests, document it in CLAUDE.md, run it, fix any
real bugs, and show me the output.
```

6. **Ask for a second review:**

```text
/code-review
```

   Read the findings. Ask Claude to fix the ones that affect whether the page works. Skip pure style notes.

7. **Write your "done" rule.** Add the "Definition of done" section from Lesson 4 to CLAUDE.md.

8. **Send it for approval:**

```text
Run all tests. If they pass, commit with a descriptive message, push the branch,
and open a pull request. In the description, explain the change for a
non-developer and list what I should check by hand.
```

   You should see a link to a pull request.

9. **Approve it yourself.** Open the pull request on GitHub. Read the summary. Click through the changed files. Then merge it. To merge is to approve the change into the main copy.

10. **Catch up.** Back in Claude Code, ask: "Switch to main, pull the latest, and show me the git history as a plain-English list."

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 35 minutes, step by step
alt: Turn the folder into a git repository with a .gitignore and first commit. Sign in with gh auth login yourself, then create a private repo and push. On a calculator-tests branch, expand the tests and add one test command. Run /code-review and fix correctness findings. Add the definition of done. Open the pull request, read it and merge it yourself, then view the history.
steps:
  - title: git init and .gitignore
    text: First commit
    time: 5 min
  - title: gh auth login, then push
    text: Private repo. You sign in.
    time: 7 min
    who: you
  - title: Branch and expand tests
    text: calculator-tests
    time: 8 min
  - title: /code-review
    text: Fix correctness, skip style
    time: 6 min
  - title: Definition of done, PR
    text: Plain-English description
    time: 4 min
  - title: Read and merge it
    text: Then the history as a list
    time: 5 min
    who: you
source: Exercise 4, steps 1 to 10
note: Times are estimates
:::

## If you get stuck

- **`gh` is not found.** Close and reopen Claude Code after installing it.
- **The project shows as Public.** Open its Settings on GitHub and change the visibility to Private.
- **The pull request has a file you did not expect.** Ask Claude what it is and why it changed, before you merge.

## Done when

- [ ] A private GitHub project holds your site, with no passwords or .env files in it
- [ ] The test command is in CLAUDE.md and the tests pass
- [ ] `/code-review` ran and the real problems were fixed
- [ ] You merged your first pull request yourself on GitHub

:::coached
**For 1-on-1 coaching clients.** Make the quality process stick on your real project:

1. Run a writer and reviewer setup: one session builds a small change, a second session reviews it against the plan.
2. Have Claude write a REVIEW-CHECKLIST.md for your business (prices, claims, privacy, accessibility) and use it in every PR description.
3. If you're on Team or Enterprise, ask your admin about Code Review on GitHub and compare its findings with `/code-review`.

**Bring to your session:** your repo link (or a screen share), one PR with its review findings, and your checklist.

**Your coach will:**
- Walk the PR with you and show you what to look for as a non-developer
- Check the repo for secrets, visibility and branch habits
- Tune your definition of done so it's strict but not slow
:::

:::figure
id: result
kind: timeline
eyebrow: What step 10 shows
title: Rolling Ledger's site history, in plain English
alt: After the exercise, asking Claude for the git history in plain English shows Rolling Ledger's saved snapshots, newest last. First commit of the one-page site. Pricing page with three plans and FAQ. Savings calculator with tests. Expanded tests for zero, empty, negative, large and decimal inputs, plus the test command. Pull request merged by you into main.
items:
  - when: Commit 1
    title: First version of the one-page site
    text: index.html, styles.css, .gitignore
  - when: Commit 2
    title: Pricing page with three plans and FAQ
  - when: Commit 3
    title: Savings calculator with tests
  - when: Branch
    title: Tests for zero, empty, negative, large, decimals
    text: Plus one test command in CLAUDE.md
  - when: Merge
    title: Pull request merged into main
    text: Your click on GitHub
    tone: ok
source: Exercise 4, Rolling Ledger example
:::

A patio builder's history might read: "Added gallery page", "Fixed phone number in footer", "Added quote form".
