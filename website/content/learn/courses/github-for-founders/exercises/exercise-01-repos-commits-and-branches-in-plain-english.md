---
module: 1
lesson_number: 1
course: github-for-founders
template: v3
---

# Exercise 1: Set Up Your Company's Code Home

:::key-concept
At the end you have a secure GitHub account and a private project called your playbook. It holds house rules for every AI builder. You have saved one change to the main copy and one to a draft copy, and you have read your own history like a manager.
:::

**Time:** 25 minutes · **You'll need:** A GitHub account (free), an authenticator app or passkey, a password manager · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with a free GitHub account, or none, and no rules for agents. You finish with two-factor on and recovery codes stored, a private playbook repo with house rules for every agent on main, a branch holding a file main doesn't have, the ability to read a commit's added and removed lines, and unfamiliar app access removed.
before:
  label: Where you start
  title: An account and no rules
  items:
    - A free GitHub account
    - An authenticator app or passkey
after:
  label: What you'll have
  title: Your company's code home
  items:
    - Two-factor on, codes saved
    - A private playbook with house rules
    - A branch main doesn't have
    - App access you've reviewed
source: Exercise 1
:::

## Warm-up

:::checkpoint
Q: Your coding agent offers to save time by committing straight to `main`. What's the right answer?
- [ ] Yes, as long as it writes a good commit message
- [x] No. It works on a branch and opens a pull request, and you merge
- [ ] Yes, but only on weekends when traffic is low
Why: `main` is the live version. Branches keep drafts separate until you approve them, which is the whole point of the setup.
:::

## Steps

1. **Secure the account.** Sign in to github.com. Go to Settings, then Password and authentication. Turn on two-factor authentication. Save the recovery codes in your password manager.

2. **Pick your business.** Use your own, or the sample: **Rolling Ledger**, monthly bookkeeping for food truck owners.

3. **Create the playbook.** Click **+**, then **New repository**. A repository, or repo, is a project folder on GitHub. Name it `<yourbusiness>-playbook`. Choose **Private**. Tick **Add a README file**. Create it.

   You should see a new project with one file, README.

4. **Write the house rules.** Click the pencil icon on the README. Replace the text with this, changed to fit your business:

```text
# Rolling Ledger playbook

What this repo is: the home for our website and internal tools.
Owner and approver: [your name]. Agents prepare, the founder approves.

## House rules for every agent
- Work on a new branch for each task. Never commit to main.
- Open a pull request when done. Never merge. The founder merges.
- Keep each pull request to one task.
- Never add passwords, API keys, tokens or customer data to any file.
- Write commit messages a stranger could understand.

## What lives here
- /site    our public website (coming in Exercise 2)
- /notes   decisions and specs
```

5. **Save it.** A saved change is called a commit. Commit to `main`, the main copy, with the message `Add house rules for agents`.

6. **Make a draft on a branch.** A branch is a separate draft copy. Click **Add file**, then **Create new file**. Name it `notes/decisions.md` and add:

```text
# Decisions log

- [today's date] Chose GitHub as the home for all code and site files.
- [today's date] Rule: every change goes through a pull request.
```

7. **Save it to a new branch.** At the commit step, choose **Create a new branch for this commit**. Name it `add-decisions-log`. If GitHub offers to open a pull request, close that page for now.

8. **Prove the branch is separate.** Use the branch dropdown to switch between `main` and `add-decisions-log`.

   You should see `notes/decisions.md` only on the branch.

9. **Read your history.** On `main`, click the commits link. Open your house-rules commit and find the green lines. Green means added.

10. **Check app access.** Go to Settings, then Applications. Look at **Authorized OAuth Apps** and **Installed GitHub Apps**. Remove anything you do not recognise.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Turn on two-factor and save recovery codes. Create a private playbook repo with a README. Write the house rules on main. Add a decisions log on a new add-decisions-log branch and switch between branches to see it only exists there. Read the commit history and branch list. Finally review authorized apps and remove anything unfamiliar.
steps:
  - title: Two-factor, codes saved
    time: 4 min
    who: you
  - title: Private playbook repo
    time: 3 min
    who: you
  - title: House rules on main
    time: 5 min
    who: you
  - title: Decisions log on a branch
    text: Then switch to prove it
    time: 5 min
    who: you
  - title: Read history and branches
    time: 4 min
    who: you
  - title: Review app access
    time: 4 min
    who: you
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **You cannot find two-factor authentication.** Click your photo at the top right, then Settings. It is under Password and authentication.
- **The file went to `main` by mistake.** That is fine for practice. Make one more small file and choose the new-branch option this time.
- **You see no green lines.** You are looking at the file, not the commit. Click the commits link first.

## Done when

- [ ] Two-factor authentication is on and recovery codes are stored safely
- [ ] A private playbook exists with house rules in the README on `main`
- [ ] An `add-decisions-log` branch holds a file that `main` does not have
- [ ] You can open a commit and point to added and removed lines
- [ ] You reviewed Applications and removed anything unfamiliar

:::coached
**For 1-on-1 coaching clients.** Set this up for your real business, with structure for the next six months.

1. List every place code or site files live today (website builder, a freelancer's laptop, a shared drive, old repos). Note who has access to each.
2. Create your playbook repo plus empty repos for each real project you'll run with agents (site, internal tools), all private by default with plain names.
3. Draft your house rules with business-specific limits: which pages touch money (checkout, pricing, invoices), which hold customer data, and which agent may touch what.
4. Write a one-paragraph access plan: which tools get GitHub App access to which repos, and who besides you (if anyone) should ever be a collaborator.

**Bring to your session:** your inventory of where code lives, the house rules, and the access plan.

**Your coach will:**
- Check your house rules for gaps around money pages, customer data and merging
- Review the access plan for over-broad app permissions
- Help you decide which repos should ever be public
:::

:::figure
id: result
kind: compare
eyebrow: What step 6 shows
title: Two branches, two versions of the same repo
alt: After step 6, Rolling Ledger's playbook has two branches. main, the live version, holds the README with house rules for every agent. The add-decisions-log branch holds that README plus notes/decisions.md, which main doesn't have until you approve it through a pull request in Exercise 2.
before:
  label: main, the live version
  title: README with house rules
  items:
    - Never commit to main
    - The founder merges
after:
  label: add-decisions-log, a draft
  title: README plus notes/decisions.md
  items:
    - Chose GitHub as the home for all code
    - Every change goes through a pull request
source: Exercise 1, Rolling Ledger example
:::

A patio builder's house rules might add: "Never change a price. Never publish a customer's address or photo without their OK."
