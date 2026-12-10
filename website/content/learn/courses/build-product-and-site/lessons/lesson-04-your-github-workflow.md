---
module: 1
lesson_number: 4
course: build-product-and-site
template: v3
checked: 2026-12
needs: github-for-founders/2, build-product-and-site/2
pairs: claude-code/4
---

# Lesson 4: Your GitHub Workflow

:::key-concept
GitHub is where your site's files live, with every version saved. Your AI builder does the typing. It makes a branch, commits the change and opens a pull request. You do the approving. You look at the result and the list of changes, then click merge. Nothing reaches the live site without your click.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 4 of 8
title: From one folder on one laptop to every change approved by you
alt: Without version control your site lives in one folder and every agent session is a gamble. The lesson puts the site in a GitHub repository with secrets kept out, explains repo, commit, branch and pull request in plain English, runs a six-step loop where agents propose and you merge, reviews a pull request in two minutes without reading code, and shows that undo is a feature.
start:
  title: One laptop folder
  text: Every session a gamble.
steps:
  - title: A GitHub repo
    text: Secrets kept out
  - title: Agents open PRs
    text: Never merge
  - title: You review in 2 minutes
    text: Then merge
end:
  big: Your click
  text: Nothing reaches the live site without it.
source: Build the Product and the Site, Lesson 4
:::

## What you'll be able to do

- Put your site in a GitHub repository with a clean history
- Explain branch, commit, pull request and merge in one sentence each
- Run a simple loop where the builder proposes and you approve
- Keep secrets, private files and accidental deletions out of your repo

## Before you start

You need:

- Your site folder from Lessons 2 and 3
- A free GitHub account with two-factor sign-in turned on. GitHub Lesson 1 shows you how.
- GitHub's `gh` tool, installed and signed in. Claude Code Lesson 4 walks you through it.
- About 30 minutes

## Why this matters

Right now your site lives in one folder on one laptop. Every build session is a gamble.

With GitHub, every change is saved, labeled and easy to undo. You also get an approval step. A pull request is a change waiting for your yes.

That fits the rule of this whole program: AI prepares, and you approve anything that goes out into the world. Your website is out in the world.

## Four words in plain English

| Word | Plain English | Rolling Ledger example |
|---|---|---|
| Repository, or repo | The project folder, kept on GitHub with its full history | `rolling-ledger-site` |
| Commit | A saved snapshot with a note on what changed | "Add FAQ section from content/faq.md" |
| Branch | A safe copy to work on without touching the live version | `faq-section` |
| Pull request, or PR | A request to add a branch to the main version, with a list of changes to review | "Add FAQ section", waiting for your yes |

The main branch is called `main`. It is your live site. In Lesson 5, whatever is on `main` gets published.

:::figure
id: words
kind: cards
eyebrow: Four words in plain English
title: Repo, commit, branch, pull request
alt: A repository is the project folder stored on GitHub with its full history, rolling-ledger-site. A commit is a saved snapshot with a note, like add FAQ section. A branch is a safe copy to work on without touching the live version, like faq-section. A pull request asks to merge a branch into main, with a list of changes waiting for your approval. main is your live site.
items:
  - title: Repository
    tag: rolling-ledger-site
    text: The folder, with full history.
    icon: folder-git-2
  - title: Commit
    text: A saved snapshot with a note.
    icon: git-commit-horizontal
  - title: Branch
    tag: faq-section
    text: A safe copy, live site untouched.
    icon: git-branch
  - title: Pull request
    tag: Waits for you
    text: A change asking to join main.
    icon: git-pull-request
    key: true
source: Lesson 4, Four words
:::

## Set it up once

1. Open your site folder in Claude Code.
2. Paste this:

```text
Turn this folder into a git repository and publish it to GitHub as a new
repository called rolling-ledger-site under my account.
Before the first commit:
- Create a .gitignore that excludes .env files, any file with "secret" or "key"
  in the name, .DS_Store, node_modules and the /mockups folder.
- Check every file for passwords, API keys or tokens and tell me if you find any.
- Show me the list of files that will be committed and wait for my OK.
Use the gh tool. If I need to log in, tell me and wait.
```

You should see a list of files and a question asking for your OK.

3. Read the list. It should hold your page, your style file, SPEC.md, your rules file, `content` and `images`. Say OK.
4. Open github.com and click your new repo.

You should see the same files there.

**Public or private?** A landing page has nothing secret in it. Either choice works. But assume anything in the repo could be public one day. Keep client details, contracts and money records out of it.

## The everyday loop

Every change follows the same six steps, from a typo fix to a new section.

1. **You ask, on a branch.** Say what you want and tell the builder to use a new branch.
2. **The builder commits.** It makes the change, checks it and saves it with a clear note.
3. **The builder opens a pull request,** with a summary and a screenshot.
4. **You review.** Read the summary. Look at "Files changed". Check the result.
5. **You merge,** or you ask for changes in a comment.
6. **The live site updates** from `main`. You set this up in Lesson 5.

:::figure
id: loop
kind: flow
eyebrow: The everyday loop
title: Six steps for every change, from a typo to a section
alt: Every change follows six steps. You ask the agent for a change on a new branch. The agent makes it, checks it and commits with a clear message. It opens a pull request with a summary, screenshots and the files changed. You review it. You merge or ask for changes in a comment. Then the host publishes main.
steps:
  - title: Ask on a branch
    icon: message-square
    who: you
  - title: Agent commits
    icon: git-commit-horizontal
    who: agent
  - title: Agent opens a PR
    text: Summary, screenshots
    icon: git-pull-request
    who: agent
  - title: You review
    icon: eye
    who: you
  - title: You merge
    icon: git-merge
    who: you
  - title: Host publishes main
    icon: globe
    who: tool
takeaway: '"Don''t merge. I''ll review and merge." Put it in your rules file too.'
source: Lesson 4, The everyday loop
:::

Here is the request you will reuse:

```text
On a new branch, make this change: [what you want].
Follow SPEC.md and AGENTS.md. Check it at 375px and 1280px.
Commit with a clear message, push, and open a pull request that includes:
- a two-line summary of what changed and why
- before and after screenshots
- the list of files changed
- anything you were unsure about
Don't merge. I'll review and merge.
```

Try it now with a small change, such as one new FAQ answer. You should see a link to a pull request.

"Don't merge" is the line that keeps you in charge. Add these two lines to your rules file, so the builder follows them every time:

```text
- Never commit directly to main. Always work on a branch and open a pull request.
- Never merge a pull request. The founder merges.
```

## Review a pull request without reading code

Open the pull request on github.com. Give it two minutes.

- **Read the summary.** Does it match what you asked for, and only that?
- **Scan "Files changed".** Expect your page file and your style file. Be wary of new files you did not ask for.
- **Look at the screenshots.** Lesson 5 adds a preview link, so you can open the changed site itself.
- **Check the red lines.** Removed lines show in red. A big red block you did not expect means something was deleted.

If it is right, click **Merge pull request**. You should see a purple "Merged" label.

If it is not right, leave a comment as you would for a contractor. Ask the builder to fix it on the same branch.

:::figure
id: review
kind: checklist
eyebrow: Review a pull request without reading code
title: Two minutes, four checks
alt: Review a pull request in about two minutes. Read the summary, does it match what you asked for and only that. Scan Files changed, expecting index.html and styles.css and suspicious of new files, script tags or gitignore changes. Look at the screenshots or preview link. And check the red lines, since a big red block you didn't expect means something was deleted.
items:
  - status: check
    title: The summary
    text: What you asked, and only that
  - status: ask
    title: Files changed
    text: New files, script tags, .gitignore?
  - status: check
    title: Screenshots or preview
  - status: ask
    title: The red lines
    text: An unexpected red block means a deletion
source: Lesson 4, How to review a pull request
:::

## Undo is a feature

The point of all this is that mistakes are cheap.

:::figure
id: undo
kind: cards
eyebrow: Undo is a feature
title: Three ways back
alt: Mistakes are cheap with GitHub. After a bad merge, ask the agent to revert the last merged pull request, or click GitHub's Revert button. To see the site as it was last Tuesday, open that commit's snapshot. If an agent session went sideways before committing, throw away the branch, because main never changed.
items:
  - title: Bad merge
    text: The Revert button, or ask for a revert PR.
    icon: undo-2
  - title: Last Tuesday's site
    text: Every commit is a snapshot.
    icon: history
  - title: Session went sideways
    text: Throw away the branch. main never changed.
    icon: trash-2
source: Lesson 4, Undo is a feature
:::

- **Bad merge?** Open the merged pull request and click **Revert**. Review and merge the new pull request it makes.
- **Want last Tuesday's version?** Every commit is a snapshot.
- **A session went sideways before it committed?** Throw away the branch. `main` never changed.

:::warning
Never put passwords, secret keys or customer details in a repository. That holds for a private one too. If one slips in, deleting the file is not enough, since it stays in the history. Replace the key at the service that gave it to you, then clean up. And keep "the founder merges" as a hard rule.
:::

:::try-it
Open any public repository on github.com. Click the **Pull requests** tab, open a closed one and click **Files changed**. Find the green lines, which were added, and the red lines, which were removed. That is all you need to check your builder's work.
:::

## If it goes wrong

- **The builder says it cannot reach GitHub.** Sign in to `gh` again, as in Claude Code Lesson 4.
- **The file list includes something private.** Say: "Do not commit that file. Add it to .gitignore."
- **The builder committed straight to `main`.** Add the two rules above to your rules file and start a new session.
- **The pull request has no screenshot.** Comment: "Add before and after screenshots at phone width."

:::checkpoint
Q: Your agent opens a pull request to fix a typo. "Files changed" shows edits to index.html, styles.css and a new file called analytics.js. What do you do?
- [ ] Merge it, since the typo is fixed
- [x] Ask the agent in a PR comment why analytics.js was added and to remove anything outside the typo fix
- [ ] Close GitHub and edit the live site by hand instead
Why: A pull request should do one thing. A script nobody asked for is just what review is for, and your spec says no tracking without asking.
:::

:::takeaways
- Repo, commit, branch, pull request: the builder types, you approve.
- The builder never commits to `main` and never merges. Put both rules in your rules file.
- Review a pull request in two minutes: summary, files changed, screenshots, red lines.
- Keep secrets and client details out of every repo.
:::

## Go deeper

- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - using the gh tool, committing and opening pull requests from a session
- [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) - the requests Claude Code understands for commits and branches
- [Claude Code desktop app](https://code.claude.com/docs/en/desktop) - reviewing changes before you create a pull request
