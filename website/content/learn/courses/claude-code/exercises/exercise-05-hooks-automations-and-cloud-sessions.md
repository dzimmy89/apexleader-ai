---
module: 1
lesson_number: 5
course: claude-code
template: v2
---

# Exercise 5: Add Guardrails and Put Your Site on Autopilot

:::key-concept
You'll add two hooks (a notification and a protected-files block), create a copy-checker subagent, run your first cloud session from claude.ai/code, and schedule a weekly site health check that opens pull requests. At the end your project has enforced guardrails and a safe automation working for you every week.
:::

**Time:** 35 minutes · **You'll need:** Claude Code, your website repo on GitHub from Exercise 4, a Pro or Max plan · **Builds on:** Lesson 5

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

1. Open your project in Claude Code on a new branch:

```text
Create a branch called guardrails.
```

2. Add the protected-files hook:

```text
Write a PreToolUse hook for this project that blocks edits to .env files,
anything in .git/, and any file with "secret" in its name. Put the script in
.claude/hooks/ and the config in .claude/settings.json. Explain each line in
plain English and wait for my OK before saving.
```

3. Test it: ask Claude to "create a file called .env with TEST=1." Confirm the hook blocks it. Run `/hooks` and find your hook in the list.
4. Add a notification hook to your personal settings (`~/.claude/settings.json`) so you get an alert when Claude needs you. Ask Claude for the version that matches your operating system, and approve it only after it explains the command.
5. Create the subagent:

```text
Create a project subagent called copy-checker in .claude/agents/. It reviews page
copy against the voice rules in CLAUDE.md, flags invented claims, numbers or
testimonials, and checks for jargon. Read-only: it may read files but not edit.
```

Then run it: "Use the copy-checker subagent on every page and give me a table of findings." Fix the findings you agree with.

6. Commit, push and open a PR for the guardrails branch. Review and merge it yourself.
7. Run a cloud session. Go to claude.ai/code, connect GitHub if you haven't, choose your repo and the main branch, pick **Plan** mode, and submit:

```text
Add an FAQ page with 6 questions a customer would ask, written using the voice
rules in CLAUDE.md, and link it from the nav. Plan first, then build after I
approve. Run the tests before you finish.
```

Approve the plan, let it work (close your laptop if you like), then review the diff, comment on at least one line, and click **Create PR**. Merge it on GitHub after you check it.

8. Schedule the weekly health check. Run `/schedule` in the terminal, or go to claude.ai/code/routines and click **New task**. Select only this repository and no extra connectors. Use the scheduled task prompt from Lesson 5.
9. Run the scheduled task once on demand and review what it produced.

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

## Done when

- [ ] A PreToolUse hook blocks edits to .env and secrets files, and you saw it block one
- [ ] A copy-checker subagent exists in `.claude/agents/` and produced findings
- [ ] A cloud session produced a PR that you reviewed and merged
- [ ] A weekly scheduled task is set up with access to one repository only and has run once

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

