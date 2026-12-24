---
module: 1
lesson_number: 5
course: claude-code
template: v3
---

# Exercise 5: Add Guardrails and Put Your Site on Autopilot

:::key-concept
At the end your project has two locks, called hooks. One blocks edits to secret files. One alerts you when Claude needs you. You also have a helper that checks your wording, a job run in the cloud and a weekly site check that opens pull requests for you to approve.
:::

**Time:** 35 minutes · **You'll need:** Claude Code, your website project on GitHub from Exercise 4, a Pro or Max plan · **Builds on:** Lesson 5

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with your website repo on GitHub, where rules live only in CLAUDE.md and Claude works only while you watch. You finish with a PreToolUse hook you saw block a .env edit, a read-only copy-checker subagent with findings, a cloud session pull request you merged, and a weekly scheduled health check scoped to one repository that has run once.
before:
  label: Where you start
  title: Rules on paper, Claude while you watch
  items:
    - The repo from Exercise 4
    - Guidance in CLAUDE.md only
after:
  label: What you'll have
  title: Enforced rules and a weekly helper
  items:
    - A hook that blocked a .env edit
    - A copy-checker subagent
    - A cloud-session PR, merged
    - A weekly task on one repo
source: Exercise 5
:::

## Warm-up

:::checkpoint
Q: Your weekly scheduled task finds a broken link. What should it do?
- [ ] Fix it directly on main so the site is fixed fast
- [x] Fix it on a new branch and open a pull request for you to review and merge
- [ ] Email your customers that the site had a problem
Why: Automations follow the same approval rule as everything else: they propose changes, and you merge.
:::

## Steps

1. **Start a branch:**

```text
Create a branch called guardrails.
```

2. **Add the lock on secret files:**

```text
Write a PreToolUse hook for this project that blocks edits to .env files,
anything in .git/, and any file with "secret" in its name. Put the script in
.claude/hooks/ and the config in .claude/settings.json. Explain each line in
plain English and wait for my OK before saving.
```

3. **Test the lock.** Ask Claude to "create a file called .env with TEST=1."

   You should see the hook block it. Type `/hooks` to find your hook in the list.

4. **Add the alert.** Ask Claude for a notification hook for your computer, saved in your personal settings. Approve it only after Claude explains the command.

5. **Make the wording checker:**

```text
Create a project subagent called copy-checker in .claude/agents/. It reviews page
copy against the voice rules in CLAUDE.md, flags invented claims, numbers or
testimonials, and checks for jargon. Read-only: it may read files but not edit.
```

6. **Run it.** Ask: "Use the copy-checker subagent on every page and give me a table of findings." Fix the ones you agree with.

7. **Send the branch for approval.** Ask Claude to save the work, push it and open a pull request. Review and merge it yourself.

8. **Run a job in the cloud.** Go to claude.ai/code. Connect GitHub if you have not. Choose your project and the main branch, pick **Plan** mode and send:

```text
Add an FAQ page with 6 questions a customer would ask, written using the voice
rules in CLAUDE.md, and link it from the nav. Plan first, then build after I
approve. Run the tests before you finish.
```

9. **Review the cloud job.** Approve the plan and let it work. Then read the changes, comment on one line and click **Create PR**. Merge it on GitHub after you check it.

10. **Schedule the weekly check.** Go to claude.ai/code/routines and click **New task**. Select only this project and no extra connectors. Use the scheduled request from Lesson 5.

11. **Run it once now.** Start it by hand and read what it made.

    You should see a report, and a pull request if it found something to fix.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: Your 35 minutes, step by step
alt: On a guardrails branch, add the protected-files hook and test it by asking for a .env file. Add a notification hook to your personal settings. Create the copy-checker subagent and run it on every page. Commit, open a pull request and merge it. Run a cloud session for an FAQ page in Plan mode and merge its PR. Schedule the weekly health check on one repository and run it once.
steps:
  - title: Protected-files hook
    text: Test it with a .env file
    time: 7 min
  - title: Notification hook
    text: Personal settings, your OS
    time: 3 min
    who: you
  - title: copy-checker subagent
    text: A table of findings
    time: 6 min
  - title: Merge the guardrails PR
    time: 3 min
    who: you
  - title: Cloud session, FAQ page
    text: Plan mode, then Create PR
    time: 10 min
  - title: Weekly task, run once
    text: One repo, no connectors
    time: 6 min
    who: you
source: Exercise 5, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The hook does not block the .env file.** Type `/hooks`. If yours is missing, ask Claude to check where it saved the settings.
- **The cloud job cannot see your project.** GitHub access is too narrow. Add this one project in the Claude connection on GitHub.
- **The weekly check wants more access.** Say no. One project and no connectors is enough.

## Done when

- [ ] A hook blocks edits to .env and secret files, and you saw it block one
- [ ] A copy-checker helper exists in `.claude/agents/` and gave findings
- [ ] A cloud job made a pull request that you reviewed and merged
- [ ] A weekly job is set up with access to one project only and has run once

:::coached
**For 1-on-1 coaching clients.** Design your automation layer on your real project:

1. Add a Stop hook that runs your test command so Claude can't finish with failing tests.
2. Write a second scheduled task triggered by GitHub (for example, review every new PR against your REVIEW-CHECKLIST.md and comment).
3. List every automation you run, what it can reach, who it acts as, and what needs your click.

**Bring to your session:** your `.claude/settings.json`, your subagent files, the scheduled task prompts, and your automation list.

**Your coach will:**
- Review each hook and scheduled task for scope and safety
- Check that every automation proposes and never merges, sends or pays
- Help you decide what to automate next and what to keep manual
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Rolling Ledger's guardrails and autopilot
alt: At the end, Rolling Ledger's project has a PreToolUse hook that blocks edits to .env, .git and secret files, a notification hook in personal settings, a read-only copy-checker subagent that flags invented claims and jargon, and a Monday 7am scheduled task on the website repo only that opens pull requests for broken links and small text and never merges.
columns: Piece | Where it lives | What it does
rows:
  - Protected-files hook | .claude/settings.json | Blocks .env, .git/, "secret" files
  - Notification hook | ~/.claude/settings.json | Alerts you when Claude waits
  - copy-checker | .claude/agents/ | Flags invented claims and jargon. Read only.
  - Monday 7am check | claude.ai/code, one repo | Opens PRs. Never merges.
source: Exercise 5, Rolling Ledger example
:::

A patio builder's weekly check might test that the phone link and the quote form still work.
