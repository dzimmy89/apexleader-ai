---
module: 1
lesson_number: 5
course: claude-code
template: v3
checked: 2026-12
needs: claude-code/4
pairs: always-on-agents/0, github-for-founders/4
---

# Lesson 5: Hooks, Automations and Cloud Sessions

:::key-concept
A hook is a rule that always runs. Claude Code fires it at a fixed moment, such as before every file change. A subagent is a helper that does one job at its own desk and reports back. A cloud session lets Claude work while your laptop is closed. Use them in that order: guardrails first, helpers second, autopilot last.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Lesson 5 of 5
title: From watching every step to work that runs while you're away
alt: So far Claude worked while you watched, which doesn't scale. The lesson adds hooks as rules that always run, subagents as helpers with their own context, then cloud sessions and scheduled tasks that work while your laptop is closed. Use them in that order, guardrails first, helpers second, autopilot last. You finish with a scoped weekly task that opens pull requests you merge.
start:
  title: Claude only works while you watch
  text: A one-person company can't scale that way.
steps:
  - title: Hooks
    text: Guardrails that always run
  - title: Subagents
    text: Helpers with their own desk
  - title: Cloud and schedules
    text: Autopilot, scoped to the minimum
end:
  big: Laptop closed
  text: Work lands as pull requests. You still merge.
source: Claude Code, Lesson 5
:::

## What you'll be able to do

- Add a hook that blocks edits to files you want protected
- Use a subagent to keep research and review out of your main session
- Run a cloud session that hands you back a pull request
- Set up a scheduled task safely

## Before you start

This is an advanced lesson. It is optional. Come back to it when you are tired of watching Claude work.

You need:

- Your project on GitHub with the "nothing ships until" rule, from Lesson 4
- A Pro plan or higher
- About 40 minutes

## Why this matters

So far, Claude has worked while you watched. A one-person company needs work to happen while you are on a sales call or asleep.

There is a catch. The less you watch, the more your rules must be enforced by the system and not by good intentions. Hooks do the enforcing. Cloud sessions and scheduled tasks give you the time back.

## Hooks: rules that cannot be skipped

CLAUDE.md is guidance that Claude tries to follow. A hook is a command that Claude Code runs every time, whatever Claude decides.

:::figure
id: events
kind: timeline
eyebrow: Hooks
title: Where hooks fire in one Claude turn
alt: In one turn, a PreToolUse hook runs right before a tool and can block edits to secrets. A PostToolUse hook runs right after, for example to auto-format an edited file. A Notification hook fires when Claude waits for you, so a desktop alert lets you work elsewhere. A Stop hook runs as Claude finishes, such as running tests until they pass.
items:
  - when: PreToolUse
    title: Right before a tool runs
    text: Block edits to .env and protected files
  - when: PostToolUse
    title: Right after a tool runs
    text: Auto-format each file Claude edits
  - when: Notification
    title: Claude is waiting on you
    text: A desktop alert, so you can work elsewhere
  - when: Stop
    title: Claude is about to finish
    text: Run tests and keep going until they pass
takeaway: CLAUDE.md is guidance. A hook runs every time, whatever Claude decides.
source: Lesson 5, Hooks
:::

| Hook name | Runs when | What an owner uses it for |
| --- | --- | --- |
| Notification | Claude is waiting for you | An alert on your screen, so you can do other work |
| PostToolUse | Right after Claude uses a tool, such as editing a file | Tidy each file after an edit |
| PreToolUse | Right before a tool runs | Block edits to protected files |
| Stop | Claude is about to finish | Run your tests and keep going until they pass |

### Add your first hook

1. In your project, type:

```text
Write a hook for this project that blocks any edit to secrets files, anything
in the .git folder, and package-lock.json. Explain what it does, show me the
settings change, and wait for my OK before saving it.
```

2. Read the explanation. Ask about any line you do not follow.
3. Say OK.
4. Type `/hooks`. You should see your new hook in the list.
5. Test it. Ask Claude to change a protected file.

You should see the edit blocked, with a note that says why. Claude reads the same note and changes its approach.

:::figure
id: block
kind: flow
eyebrow: The protected-files hook
title: How a blocked edit plays out
alt: Claude tries to edit a file such as .env. The PreToolUse hook runs a small script that checks the file path against the protected list of .env files, .git and package-lock.json. On a match it exits with code 2, which blocks the edit, and Claude is told why so it can adjust its approach instead of retrying. Other files pass through normally.
steps:
  - title: Claude tries an edit
    text: For example, .env
    icon: file-pen
  - title: PreToolUse hook runs
    text: A script checks the path
    icon: shield-alert
  - title: Protected? Exit 2
    text: .env, .git/, package-lock.json
    icon: ban
    tone: bad
  - title: Claude is told why
    text: It adjusts instead of retrying
    icon: message-square
source: Lesson 5, Hooks. Claude Code hooks guide
:::

:::warning
A hook runs commands on your computer with your permissions. Only add a hook you understand, or one Claude has explained line by line. Be careful with hooks inside projects you download from other people.
:::

## Subagents: helpers with their own desk

A subagent is a second Claude that works apart from your main session, with its own tools. It does one focused job and sends back a summary. Your main session stays tidy.

Claude Code has some built in. **Explore** searches and reads your project without changing it. Claude uses these by itself when they help. You can also ask:

```text
Use subagents to investigate how the site handles forms and whether anything
sends data to a third party. Report findings only; don't change anything.
```

You should see Claude start a helper, wait, then show you a summary.

You can make your own. Ask Claude to write it:

```text
Create a project subagent called copy-checker in .claude/agents/. It reviews
page copy against CLAUDE.md voice rules, flags invented claims, numbers or
testimonials, and checks reading level. It can read files but not edit them.
```

Then type: "Use the copy-checker subagent on the Pricing page."

:::figure
id: agents
kind: cards
eyebrow: Subagents
title: Helpers with their own desk
alt: A subagent is a separate Claude with its own context window and tools that reports back a summary. Built-in Explore searches and reads the codebase without changing it. Built-in Plan does research for plan mode. A custom subagent such as copy-checker lives as a Markdown file in .claude/agents and can read pages but not edit them, flagging invented claims and checking voice.
items:
  - title: Explore
    tag: Built in
    text: Searches and reads the code. Changes nothing.
    icon: search
  - title: Plan
    tag: Built in
    text: Research for plan mode.
    icon: list-checks
  - title: copy-checker
    tag: Yours, .claude/agents/
    text: Checks copy against CLAUDE.md voice and flags invented claims. Read only.
    icon: spell-check
takeaway: Your main session gets a summary, not the clutter.
source: Lesson 5, Subagents
:::

## Cloud sessions: work while your laptop is closed

A cloud session runs Claude Code on Anthropic's computers. It keeps going after you close the laptop. You can check on it from a browser or the Claude phone app.

Cloud sessions come with Pro, Max, Ultra and Team plans, and with Enterprise seats that include Claude Code. They count against your normal plan use.

1. Go to [claude.ai/code](https://claude.ai/code). Connect GitHub and allow the Claude GitHub App on your repository.
2. Accept the **Default** environment.
3. Pick your repository and branch.
4. Pick a mode: **Auto**, **Accept edits** or **Plan**. Cloud sessions have no Manual mode.
5. Describe the job clearly and send it. For example: "Fix the broken link on the Pricing page."

You should see Claude copy your project to a fresh machine and start work. When it is done, you see the changes.

6. Read the changes. Leave a comment on any line you want fixed.
7. Click **Create PR** when it is right. Then merge it yourself on GitHub, as in Lesson 4.

Your GitHub sign-in stays on Anthropic's servers. It does not go into the session machine.

:::figure
id: cloud
kind: flow
eyebrow: Cloud sessions
title: From a prompt to a pull request, laptop closed
alt: Connect GitHub at claude.ai/code and accept the Default environment. Pick the repository, branch and a permission mode, Auto, Accept edits or Plan. Describe the task. Claude clones the repo into a fresh cloud machine, does the work, runs checks and pushes a branch. You open the diff, comment on lines, and click Create PR when it is right.
steps:
  - title: Connect GitHub
    text: Authorize the Claude GitHub App
    icon: plug
    who: you
  - title: Repo, branch, mode
    text: Auto, Accept edits or Plan
    icon: settings
    who: you
  - title: Describe the task
    text: '"Execute the plan in PLAN-faq.md"'
    icon: message-square
    who: you
  - title: Claude works in the cloud
    text: Clones, builds, checks, pushes a branch
    icon: cloud
  - title: Review, then Create PR
    text: Comment on lines first
    icon: git-pull-request
    who: you
source: Lesson 5, Cloud sessions
:::

Other ways in:

- **Desktop app:** pick **Cloud** in place of **Local** in the environment selector.
- **Terminal:** type `claude --cloud` and then your request in quotes.
- **Phone:** the **Code** tab in the Claude app.

## Scheduled tasks: Claude on a calendar

A scheduled task saves a request and a repository, then runs by itself. It can run on a timer, such as every Monday. It can also run when something happens on GitHub, such as a new pull request.

Scheduled tasks are still marked as a preview. They come with Pro, Max, Team and Enterprise.

1. In the desktop app's Code tab, click **Scheduled**, then **New task**.
2. Pick your repository.
3. Paste a safe first job:

```text
Every Monday at 7am: check every page of this site for broken links, missing
images, and text under 16px at phone width. If you find problems, fix them on
a new branch and open a pull request describing each fix in plain English.
Never merge. Never change prices or copy beyond the fix.
```

You should see the task in your list with its next run time.

Know two things.

- **It acts as you.** Each commit carries your GitHub name. Any connector it uses works through your accounts.
- **It reaches only what you give it.** That means the repository you pick, the network access of the environment and the connectors you add. Give each task the least it needs.

:::figure
id: scope
kind: table
eyebrow: Scheduled tasks
title: What a scheduled task can reach, and how to scope it
alt: A scheduled task acts as you, so commits carry your GitHub name and connector actions use your linked accounts. It reaches only the repositories you select, the environment's network access, and the connectors you include. For the Monday site-check task, pick one repository, default network, no connectors, and tell it to open pull requests and never merge.
columns: It can reach | Because | Monday site check
rows:
  - Repositories | You selected them | Just the website repo
  - Network | The environment allows it | Default access
  - Connectors | You included them | None needed
  - Your name | It acts as you | Opens PRs, never merges
takeaway: Scope each task to the minimum it needs.
source: Lesson 5, Scheduled tasks
:::

:::warning
An automation follows the same rules you do. Give it the least access. Have it open a pull request, never merge. Have it draft, never send. Never give it payment or banking tools. Review the first few runs of any scheduled task before you stop watching.
:::

:::try-it
Type `/hooks` in a session to see what is set up. Then ask Claude: "Which one hook would protect this project most, and why?"
:::

## If it goes wrong

- **The hook does not block the edit.** Hooks load when a session starts. Start a new session and test again.
- **The hook blocks too much.** Ask: "Show me the hook and loosen it so it only covers these files."
- **claude.ai/code cannot see your repository.** Allow the Claude GitHub App on that repository in your GitHub settings.
- **A cloud session went the wrong way.** Do not click Create PR. Start a new session with a clearer request.
- **A scheduled task did something odd.** Pause it. Read the run. Tighten the request before you turn it back on.

:::checkpoint
Q: You wrote "Never edit secrets files" in CLAUDE.md. You need a guarantee for runs you do not watch. What should you add?
- [ ] The same rule again in capital letters
- [ ] A subagent that reminds Claude of the rule
- [x] A PreToolUse hook that blocks edits to those files
Why: CLAUDE.md is guidance. A hook runs every time at a fixed point and blocks the action, whatever Claude decides.
:::

:::takeaways
- Hooks enforce rules every time: alerts, tidy files, protected files, tests before stopping.
- Subagents do research and review apart from your main session.
- Cloud sessions run on Anthropic's machines and hand you changes to review.
- A scheduled task acts as you. Give it the least access and have it open pull requests, never merge.
:::

## Go deeper

- [Automate actions with hooks](https://code.claude.com/docs/en/hooks-guide) - alert, tidy-up and protected-file examples
- [Create custom subagents](https://code.claude.com/docs/en/sub-agents) - built-in subagents and writing your own
- [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web) - how cloud sessions work
- [Get started with cloud sessions](https://code.claude.com/docs/en/web-quickstart) - connect GitHub, start a job, review and create a PR
- [Automate work with scheduled tasks](https://code.claude.com/docs/en/routines) - timers, scope and who the task acts as
- [T3 Code](https://t3.codes/) - run Claude Code beside Codex and Grok Build from one window, covered in the T3 Code course
