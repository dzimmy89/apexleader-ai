---
module: 1
lesson_number: 4
course: claude-code
template: v3
checked: 2026-12
needs: github-for-founders/1
pairs: github-for-founders/2, cursor/4
---

# Lesson 4: Tests, Review and Git

:::key-concept
Three habits make software built by AI safe to trust. Tests prove it works. A review by fresh eyes catches what the builder missed. Git saves every change so you can undo it. Claude Code can do all three. Your job is to insist on them before anything goes live.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Lesson 4 of 5
title: From trusting the builder to seeing the process
alt: When an AI builds for you, the process has to be visible. The lesson has Claude write and run tests from what you say should be true, gets an independent review with /code-review or a second session, and uses git through Claude for branches, commits and pull requests. You finish with a definition of done in CLAUDE.md and your own click as the merge.
start:
  title: Trust the builder
  text: You can't see how it was checked.
steps:
  - title: Tests
    text: You say what's true, Claude proves it
  - title: Review
    text: A fresh pair of eyes
  - title: Git
    text: Branch, commit, PR, your merge
end:
  big: Nothing ships until
  text: Tests pass, review is clean, and you clicked Merge.
source: Claude Code, Lesson 4
:::

## What you'll be able to do

- Ask Claude to write and run tests, and read the results
- Get a second opinion on changes with `/code-review`
- Use Git through Claude, without learning Git commands
- Set a simple "nothing ships until" rule for your project

## Before you start

You need:

- Your project with the pricing page from Lesson 3
- A free GitHub account. The GitHub course shows you how to make one.
- About 30 minutes

## Why this matters

When a developer builds for you, you trust their process. When an AI builds for you, you need to see the process.

Tests catch the bug before a customer does. A review catches what the builder missed. Git means a bad change is one step from undone.

## Tests: proof, not promises

A test is a small program that checks your code gives the right answer. You saw one in Lesson 3. Make it a habit for every feature.

You do not write tests. You say what should be true. Three requests that work:

```text
Find the parts of this project that have no tests and list them, most
important first, in plain English.
```

```text
Add tests for the savings calculator covering: normal inputs, zero, empty,
negative, very large numbers, and decimals. Run them and fix any failures.
Show me the output.
```

```text
Add a single command I can run to execute all tests, document it in CLAUDE.md,
and tell me what a passing result looks like.
```

After the third one, you should see the test command written in CLAUDE.md. From now on Claude runs it before it says "done". So can you.

When a test fails, do not ask Claude to "make the test pass". Ask it to fix the cause:

:::figure
id: fail
kind: compare
eyebrow: When a test fails
title: Fix the cause, not the test
alt: When a test fails, asking Claude to make the test pass can lead it to weaken the test. Instead paste the output and ask it to find the root cause and fix the code, changing the test only if the test itself is wrong, and explaining why.
before:
  label: Risky
  title: '"Make the test pass"'
  items:
    - Claude may loosen the test
    - The bug ships anyway
after:
  label: Reliable
  title: '"Find the root cause and fix the code"'
  items:
    - Paste the failing output
    - Test changes only if the test is wrong, with a reason
source: Lesson 4, Tests
:::

```text
This test fails: [paste output]. Find the root cause and fix the code.
Don't change the test unless the test itself is wrong, and if so, explain why.
```

## Review: a fresh pair of eyes

The one who wrote the code is not the best judge of it. Claude Code gives you three ways to get a second opinion.

:::figure
id: review
kind: picker
eyebrow: A fresh pair of eyes
title: Three ways to get a second opinion
alt: Use /code-review, a bundled skill on any plan, to review current changes in a fresh subagent. Open a second writer and reviewer session to check the first session's work against your plan, on any plan. On Team and Enterprise, Code Review on GitHub has several agents leave inline comments on each pull request ranked by severity, and never approves or blocks it.
question: How much review does this change need?
options:
  - name: /code-review
    tag: Any plan
    when: Every change, before you commit
    text: A fresh subagent reports bugs back to your session
  - name: Writer and reviewer
    tag: Any plan
    when: You want it checked against your plan
    text: A second session reviews the first one's work
  - name: Code Review on GitHub
    tag: Team and Enterprise
    when: Every pull request, automatically
    text: Inline comments ranked by severity. Never approves.
takeaway: Ask for "only gaps that affect correctness or the plan, not style".
source: Lesson 4, Review
:::

| Way | What it does | Plans |
| --- | --- | --- |
| `/code-review` | A built-in command. A fresh reviewer checks your current changes for bugs and reports back | Any plan with Claude Code |
| A second session | Open a new session and ask it to check the first one's work against your plan | Any plan |
| Code Review on GitHub | Several reviewers check each change on GitHub and leave comments. It never approves or blocks | Team and Enterprise |

Start with the first one. Type `/code-review` and press Enter.

You should see a short list of findings, or a note that it found none.

To check against your plan, use a second session and type:

```text
Review the Pricing page changes against PLAN-pricing.md. You did not write
this code. Check that every requirement is done, the calculator edge cases
have tests, no prices or copy changed without my approval, and nothing outside
the task changed. Report only gaps that affect correctness or the plan, not style.
```

The last sentence keeps the review useful. A reviewer asked to find problems will always find some. You want the ones that matter.

## Git: save points for your business

Git keeps a history of every change: what changed, when and why. GitHub is the website that stores that history online and lets you check a change before it goes live.

You do not need Git commands. Claude knows them. You need five words.

:::figure
id: words
kind: flow
eyebrow: Git in five words
title: Repository, branch, commit, pull request, merge
alt: Git in five words. The repository is the project folder with its full history. A branch is a separate copy where you try something without touching the live version. A commit is a saved snapshot with a message. A pull request proposes merging the branch into main so you can review it. A merge accepts the pull request, and that click is yours.
steps:
  - title: Repository
    text: The folder and its full history
    icon: folder-git-2
  - title: Branch
    text: A safe copy to try things
    icon: git-branch
  - title: Commit
    text: A snapshot with a message
    icon: git-commit-horizontal
  - title: Pull request
    text: A proposal you review
    icon: git-pull-request
  - title: Merge
    text: It goes live. Your click.
    icon: git-merge
    who: you
source: Lesson 4, Git
:::

| Word | Plain meaning |
| --- | --- |
| Repository | The project folder with its full history |
| Commit | A saved snapshot, with a note that says what changed |
| Branch | A separate copy where you try something without touching the live version |
| Pull request | A request to add a branch to the main version. You check it first |
| Merge | Saying yes, so the change joins the main version |

### Set it up once

1. In your project, type:

```text
Turn this folder into a git repository. Create a .gitignore that excludes
system files, editor files, and any secrets files. Make the first
commit with a clear message. Explain each step in plain English.
```

You should see Claude confirm a first commit.

2. Install GitHub's command tool, called `gh`, from [cli.github.com](https://cli.github.com). Claude uses it to talk to GitHub.
3. Open a new command window, as you did in Lesson 1. Type `gh auth login` and follow the questions. You should see "Logged in as" and your GitHub name.
4. Back in Claude Code, type:

```text
Create a private GitHub repository for this project using gh, push the main
branch, and give me the link.
```

You should see a link. Open it. Your files are on GitHub, and only you can see them.

### The everyday loop

For every feature from now on:

1. Type: "Create a branch called pricing-page for this work."
2. Build and test as you did in Lesson 3.
3. Type:

```text
Run all tests. If they pass, commit with a descriptive message and open a
pull request. In the description, explain the change for a non-developer
and list anything I should check by hand.
```

You should see a link to the pull request.

4. Open the link on GitHub. Read the description and the changes.
5. Click **Merge pull request** yourself. That click is your approval.

:::figure
id: loop
kind: loop
eyebrow: The everyday loop
title: Every feature, the same five moves
alt: For every feature, ask Claude to create a branch such as pricing-page, build and test it, run all tests, commit with a descriptive message, and open a pull request whose description explains the change for a non-developer and lists what to check by hand. You read it on GitHub and click Merge yourself, then the next feature starts a new branch.
center: One branch per feature
steps:
  - title: Create a branch
    text: pricing-page
  - title: Build and test
    text: Small steps, evidence
  - title: Commit and open a PR
    text: Plain-English description
  - title: Read and merge
    text: Your approval click
    who: you
source: Lesson 4, The everyday loop
:::

:::warning
Never commit passwords, secret keys or a file that holds them. If a secret ever lands in a commit, deleting it later is not enough. Treat it as leaked. Go to the provider and replace it right away. Keep the repository private unless you mean to publish it.
:::

## Your "nothing ships until" rule

Add this to CLAUDE.md so every session follows it:

```text
## Definition of done
- All tests pass (run: [your test command]) and show me the output.
- Run /code-review on the changes and fix correctness findings.
- Work happens on a branch, never directly on main.
- Commit with a clear message and open a PR. Never merge; I merge.
```

Rules in CLAUDE.md are guidance, not locks. In Lesson 5 you will add an automatic check for anything that must never be skipped.

:::figure
id: done
kind: checklist
eyebrow: Your "nothing ships until" rule
title: The definition of done for every change
alt: Nothing ships until all tests pass and Claude shows you the output, /code-review has run and correctness findings are fixed, the work is on a branch rather than main, and there is a clear commit and an open pull request that you merge yourself. Secrets such as .env files never go in a commit.
items:
  - status: pass
    title: All tests pass
    text: And you've seen the output
  - status: pass
    title: /code-review has run
    text: Correctness findings fixed
  - status: pass
    title: On a branch, never main
  - status: pass
    title: Clear commit, open PR
    text: Claude never merges
  - status: fail
    title: A password, key or .env in a commit
    text: If it happens, rotate the secret right away
source: Lesson 4, Definition of done
:::

:::try-it
In your project, ask: "Show me the history of this project as a short plain-English list." Seeing your work as a list of saved snapshots makes Git click.
:::

## If it goes wrong

- **Claude says `gh` is not found.** Close Claude Code and open it again so it notices the new tool.
- **`gh auth login` asks things you do not know.** Pick GitHub.com, then HTTPS, then "Login with a web browser".
- **Claude changed the test to make it pass.** Say: "Undo the change to the test. Fix the code."
- **The review list is long.** Ask: "Which of these would a customer notice? Fix only those."
- **You committed a secret.** Replace it with the provider now. Then ask Claude to help clean up.

:::checkpoint
Q: Claude finished a feature on a branch. Tests pass and a pull request is open. Who should merge it?
- [ ] Claude, by itself, as soon as tests pass
- [x] You, after reading the description and the changes
- [ ] Nobody. Leave it open so it can't break anything
Why: The merge is the moment the change joins the live version. It is your approval click, just like hitting send on an email Claude drafted.
:::

:::takeaways
- Say what should be true. Claude writes and runs the tests and shows you the output.
- Get a second opinion with `/code-review` or a second session before you merge.
- Use Git through Claude: a branch per feature, clear commits, a pull request you read, and your own merge.
- Keep secrets out of the repository. Write your definition of done into CLAUDE.md.
:::

## Go deeper

- [Common workflows](https://code.claude.com/docs/en/common-workflows) - test and pull request recipes
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - checks, second sessions and tough reviews
- [Code Review](https://code.claude.com/docs/en/code-review) - automatic reviews on Team and Enterprise, and local options
