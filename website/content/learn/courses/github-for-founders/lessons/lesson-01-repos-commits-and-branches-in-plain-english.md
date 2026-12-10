---
module: 1
lesson_number: 1
course: github-for-founders
template: v3
checked: 2026-12
needs: github-for-founders/0
pairs: claude-code/4
---

# Lesson 1: Repos, Commits and Branches in Plain English

:::key-concept
GitHub is the filing cabinet for everything your AI builders make. A repository is the project folder with its full history. A commit is a saved snapshot with a note. A branch is a safe copy where work happens before you approve it. Learn these three words and you can supervise any coding agent.
:::

:::figure
id: map
kind: lessonmap
eyebrow: GitHub for Founders · Lesson 1 of 4
title: From files only on your laptop to a cabinet that keeps everything
alt: If an agent's work lives only on your laptop, one bad run can lose last week's working version. The lesson explains repository, commit and branch in plain English, sets up your account with two-factor and app-based access, creates a private repo and commits in the browser, and shows how to read history like a manager. You finish ready to supervise any coding agent.
start:
  title: Files only on your laptop
  text: One bad agent run and last week is gone.
steps:
  - title: Three words
    text: Repo, commit, branch
  - title: A safe account
    text: Two-factor, apps not passwords
  - title: Commit and branch
    text: In the browser, nothing to install
end:
  big: Nothing lost
  text: Every change saved with a label, and always a way back.
source: GitHub for Founders, Lesson 1
:::

## What you'll be able to do

- Explain repository, commit and branch in one sentence each
- Make a private repository on github.com and add a file, with nothing to install
- Read a project's history and see who changed what, and when
- Set up your account so AI tools can work in it without your password

## Before you start

You need:

- A web browser and your business email
- Your phone, for the sign-in safety step
- About 20 minutes

## Why this matters

When Claude Code builds your website, the result is a pile of files. If those files live only on your laptop, every session is a gamble. One bad run and last week's working version is gone.

GitHub fixes that. Every change is saved with a label. Nothing is lost. You can always go back.

It is also where every coding tool in this program expects to work. You do not need to write code to run it. You need to know where to look and what to approve.

## The three words

| Word | Plain English | Like this in business |
|---|---|---|
| Repository, or repo | One project folder, kept on GitHub, with every past version | A client file in a cabinet that keeps every page ever added |
| Commit | A saved snapshot of the folder, with a short note on what changed | A dated line in a logbook: "Added pricing page" |
| Branch | A side copy of the folder, where changes happen without touching the live version | A draft of a contract you mark up before anyone signs |

The main branch is called `main`. Treat `main` as "the version that is live". Every other branch is a draft.

:::figure
id: words
kind: cards
eyebrow: The three words
title: Repo, commit, branch, in business terms
alt: A repository is one project folder on GitHub with every past version kept, like a client file that remembers every page ever added. A commit is a saved snapshot with a short note, like a dated logbook entry, added pricing page. A branch is a parallel copy where changes happen without touching the live version, like a draft contract you mark up before anyone signs. main is the live version.
items:
  - title: Repository
    tag: The client file
    text: One project folder, with every past version kept.
    icon: folder-git-2
  - title: Commit
    tag: A logbook entry
    text: A snapshot with a note, "Added pricing page".
    icon: git-commit-horizontal
  - title: Branch
    tag: A draft contract
    text: A copy you mark up before it goes live.
    icon: git-branch
takeaway: main is the version that's live. Every other branch is a draft.
source: Lesson 1, The three words
:::

You will hear two more words:

- **Push** means sending commits from a computer up to GitHub. Your AI tools do this for you.
- **Clone** means copying a repo down to a computer so a tool can work on it.

## Set up your account properly, once

Your GitHub account will control your website. Treat it like your business bank login.

:::figure
id: account
kind: checklist
eyebrow: Set up your account properly, once
title: Treat it like your business bank login
alt: Sign up with your business email on the Free plan. Turn on two-factor authentication with an authenticator app or passkey rather than SMS. Save recovery codes offline in your password manager. Pick plain repo names like rolling-ledger-site. And never give an agent your password. Approve a GitHub App or OAuth screen with Only select repositories instead.
items:
  - status: pass
    title: Business email, Free plan
  - status: pass
    title: Two-factor on
    text: Authenticator app or passkey, not SMS
  - status: pass
    title: Recovery codes saved offline
  - status: pass
    title: Plain repo names
    text: rolling-ledger-site
  - status: no
    title: Your password to an agent
    text: Approve an app with "Only select repositories"
source: Lesson 1, Set up your account
:::

1. Sign up at [github.com](https://github.com) with your business email. The Free plan is enough for this course.
2. Click your picture at the top right, then **Settings**, then **Password and authentication**.
3. Turn on two-factor authentication. This means GitHub asks for a code from your phone when you sign in. Use an authenticator app or a passkey if you can.
4. Save your recovery codes somewhere safe, such as your password manager.

You should see two-factor authentication marked as on.

:::warning
An AI tool never gets your GitHub password. When a tool needs access, it shows you a GitHub approval screen and you choose which repositories it can see. Pick "Only select repositories" when the screen offers it. You can review and remove these later under Settings, then Applications.
:::

## Make your first repo in the browser

1. Click the **+** at the top right of github.com. Choose **New repository**.
2. Give it a plain name, such as `rolling-ledger-playbook`.
3. Choose **Private**. If you are not sure something should be public, start private.
4. Tick **Add a README file**. A README is the front page of the repo. It is a plain text file that says what the project is.
5. Click **Create repository**.

You should see your new repo with one file in it, called README.md.

Now click the clock icon near the top of the file list. You should see one line. That page is the logbook. Every future change shows up there with an author, a time and a note.

:::figure
id: create
kind: flow
eyebrow: Your first repo, in the browser
title: Five clicks, no software
alt: Click the plus at the top right of github.com and choose New repository. Name it, for example rolling-ledger-playbook. Choose Private, since anything you aren't sure should be public starts private. Tick Add a README file, the repo's front page. Click Create repository. You now have one commit, visible on the commits page, the repo's logbook.
steps:
  - title: + then New repository
    icon: plus
    who: you
  - title: Name it
    text: rolling-ledger-playbook
    icon: pen-line
    who: you
  - title: Private
    text: Unsure? Private.
    icon: lock
    who: you
  - title: Add a README
    text: The front page
    icon: file-text
    who: you
  - title: Create repository
    text: Your first commit
    icon: check
    tone: ok
source: Lesson 1, Create your first repo
:::

## Make a commit yourself

1. Click the README file. Click the pencil icon to edit it.
2. Add these lines:

```text
# Rolling Ledger playbook

What this repo is: the source files for our website and internal tools.
Who works here: the founder (approves everything) and AI coding agents.
Rule: agents work on branches and open pull requests. Only the founder merges.
```

3. Click **Commit changes**.
4. GitHub asks for a commit message. Write one a stranger could follow, such as "Add house rules to README".
5. Leave it set to commit to `main`, just this once. Confirm.

You should see your new lines on the page. The logbook now has two lines.

Good messages are short and specific:

| Weak | Strong |
|---|---|
| update | Add FAQ section to homepage |
| fixes | Fix broken link to booking form |
| stuff | Replace top image with a smaller version |

You will ask your AI tools to write messages like the right-hand column. It makes the history easy to read months later.

:::figure
id: messages
kind: compare
eyebrow: Commit messages
title: Messages a stranger could understand
alt: Weak commit messages like update, fixes and stuff from agent tell you nothing months later. Strong messages are short and specific, such as Add FAQ section to homepage, Fix broken link to booking form, and Replace hero image with compressed version. Ask agents to write the strong kind so history stays readable.
before:
  label: Weak
  title: Says nothing later
  items:
    - '"update"'
    - '"fixes"'
    - '"stuff from agent"'
after:
  label: Strong
  title: Short and specific
  items:
    - Add FAQ section to homepage
    - Fix broken link to booking form
    - Replace hero image with compressed version
source: Lesson 1, Make a commit yourself
:::

## Branches: where the work should always happen

1. Edit the README again. Add one line with your contact email.
2. Click **Commit changes**.
3. This time choose **Create a new branch for this commit**. Name it `add-contact-info`. Confirm.
4. If GitHub shows a pull request form, leave it for now. Lesson 2 covers it.
5. Go back to the repo's front page. Look at the branch menu at the top left of the file list. It should say `main`.

You should see the README without your new line. The change lives only on the branch. Drafts stay apart until you approve them.

This is the rule you will give every AI builder:

```text
Never commit directly to main. Create a new branch for each task with a
short descriptive name, commit there with clear messages, and open a pull
request when you're done. Do not merge. The founder reviews and merges.
```

Put that in the README now. Later it goes in the rules files your tools read. Lesson 2 shows how the pull request becomes your approval step.

:::figure
id: branchrule
kind: flow
eyebrow: Branches
title: The rule you'll give every agent
alt: Every agent follows the same rule. Never commit directly to main. Create a new branch for each task with a short descriptive name. Commit there with clear messages. Open a pull request when done. Do not merge, because the founder reviews and merges. Drafts stay separate until you approve them.
steps:
  - title: A new branch per task
    text: add-contact-info
    icon: git-branch
  - title: Commit with clear messages
    icon: git-commit-horizontal
  - title: Open a pull request
    icon: git-pull-request
  - title: The founder merges
    text: Never the agent
    icon: git-merge
    who: you
takeaway: Put this in the README now, and in every agent's rules file later.
source: Lesson 1, Branches
:::

## Read history like a manager

You do not need to read code to supervise. Open any repo and look at three things.

- **The commit list.** Who changed what, when and why.
- **One commit.** Click it. Green lines were added. Red lines were removed. A big red block you did not expect is worth a question.
- **The branch list.** Click "branches". Old branches that never joined `main` are left-over drafts.

:::try-it
Open your new repo, click the clock icon and click your README commit. Find the green lines you added. Added against removed: that view is the core habit for checking any AI builder's work.
:::

## If it goes wrong

- **You cannot find the pencil icon.** Click the file name first. The pencil is at the top right of the file.
- **You committed to `main` by mistake.** No harm done in a practice repo. Make one more change and pick the branch option this time.
- **You lost your phone and cannot sign in.** Use a recovery code. This is why you saved them.
- **You made the repo public by mistake.** Go to Settings, scroll to the Danger Zone and change the visibility to private.

:::checkpoint
Q: A coding agent says it "pushed the fix". Where do you check what really changed?
- [ ] In the agent's chat summary, since agents report accurately
- [x] In the repo's commit list on GitHub, opening the commit to see added and removed lines
- [ ] On the live website, by refreshing until it looks different
Why: The commit is the record of what really changed. A summary can miss things, and the live site shows only the result.
:::

:::takeaways
- A repo is the project folder with history. A commit is a labeled snapshot. A branch is a safe draft.
- `main` is the live version. AI builders always work on branches.
- Turn on two-factor authentication. Give tools access through GitHub's approval screen, never your password.
- The commit list is your logbook.
:::

## Go deeper

- [About repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories) - what a repo holds, and public against private
- [About branches](https://docs.github.com/en/pull-requests/reference/branches) - how branches keep work apart from `main`
- [Configuring two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication) - account safety step by step
