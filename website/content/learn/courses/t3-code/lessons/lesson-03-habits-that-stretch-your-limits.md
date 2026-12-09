---
module: 1
lesson_number: 3
course: t3-code
template: v3
checked: 2026-12
needs: t3-code/1
pairs: claude-code/2, cursor/2
---

# Lesson 3: Habits That Stretch Your Limits

:::video
id: t3-l3-overview
kind: overview
status: paused
src: /learn/video/t3-code/t3-l3-overview.mp4
captions: /learn/video/t3-code/t3-l3-overview.vtt
poster: /learn/video/t3-code/t3-l3-overview.jpg
transcript: Most wasted tokens come from habits, not from the plan you picked. Every turn in a thread sends the conversation so far back to the model, so a long thread costs more each time you type. Corrections typed as chat pile up. Questions asked mid-job bloat the context. In this lesson you'll learn seven habits that keep threads short and clean, using T3 Code's side chats, revert, diff comments, setup scripts and auto-resume. Then you'll measure the difference yourself.
:::

:::key-concept
Each time you send a message, the AI works from the whole thread so far, not just your last line. A long, messy thread makes every new turn cost more. It often makes the AI worse too, because old mistakes stay in view. Short threads and clean corrections stretch the same plan much further. Brief a contractor fresh for each job. Do not hand them a year of emails every morning.
:::

:::figure
id: map
kind: lessonmap
eyebrow: T3 Code · Lesson 3 of 4
title: From a week-long thread to short, clean jobs
alt: Two founders on the same plan get very different amounts of work, mostly because of how they run threads. The lesson shows why long threads cost more on every turn, then seven habits that keep them short, side chats, revert, diff comments, a t3.json setup script and auto-resume, and finishes by measuring the difference on the Usage page. You get more from the same plan, with cleaner results.
start:
  title: One thread for a week
  text: '"No, undo that", and every turn costs more.'
steps:
  - title: See why turns grow
    text: The whole thread, every time
  - title: Seven habits
    text: Short threads, clean corrections
  - title: Measure it
    text: The same job, twice
end:
  big: Further
  text: The same plan lasts later into the week, with cleaner work.
source: T3 Code, Lesson 3
:::

## What you'll be able to do

- Explain why long threads use more of your plan on every turn
- Use side chats, revert and line comments in place of long corrections
- Add a setup file so builders do not relearn your project each time
- Queue work to resume when a limit resets, without paying extra

## Before you start

You need:

- T3 Code set up with a project (Lesson 1)
- One small job to run, such as a text change on your site
- About 30 minutes

## Why this matters

Two founders on the same plan can get very different amounts of work out of it. The difference is mostly how they run threads.

One keeps a single thread open for a week and types "no, undo that" when something goes wrong. The other starts a fresh thread per job, rolls back with one click and points at the exact line to fix.

The second founder runs out later in the week and gets cleaner results.

## Why long threads cost more

An AI does not remember a thread the way a person does. On every turn, it reads the whole chat so far, plus the files it opens.

So the twentieth message in a thread costs far more than the first. That is true even if you only typed "thanks, now the footer."

:::figure
id: turns
kind: bars
eyebrow: Why long threads cost more
title: Every turn carries the whole thread
alt: An example with relative sizes, not real token numbers. In one long thread, each of ten turns carries more context than the last, so turn ten is about ten times turn one. Split into three short threads, the tenth turn of work starts a fresh thread and carries only about a quarter as much. Caching makes repeats cheaper, but they still count.
unit: x turn one
items:
  - label: Long thread, turn 3
    value: 3
  - label: Long thread, turn 6
    value: 6
  - label: Long thread, turn 10
    value: 10
    tone: bad
  - label: Short threads, worst turn
    value: 4
    tone: ok
note: Example only, relative sizes
source: Lesson 3, Why long threads cost more
:::

## Seven habits

**1. One job per thread.** Start a new thread for each job. Close it when the job is done. T3 Code can link a thread to its pull request and settle it when the change goes live. Settled threads stay searchable but out of your way.

**2. Ask side questions in a side chat.** A side chat is a question that sits beside the main thread, such as "What does this rule do?" The answer does not bloat the main thread.

**3. Revert, don't argue.** Every turn saves a checkpoint. **Revert to this message** puts your files and the chat back to that point. Then you send a clearer request. Typing "undo that" costs a whole new turn and keeps the mistake in the thread. Checkpoints are not backups, so keep your work on GitHub too.

:::figure
id: revert
kind: compare
eyebrow: Habit 3
title: Revert, don't argue
alt: Typing undo that costs a whole new turn, often leaves stray changes and keeps the mistake in the thread for every later turn. Choosing Revert to this message on the last good turn puts both the files and the conversation back, then you send a clearer prompt such as change only the headline text in index.html. Checkpoints aren't backups, so keep work in GitHub.
before:
  label: Arguing
  title: '"No, undo that"'
  items:
    - A whole new turn
    - Stray changes left behind
    - The mistake stays in view
after:
  label: Reverting
  title: Revert to this message
  items:
    - Files and conversation go back
    - One clearer prompt
    - The thread stays short
source: Lesson 3, Seven habits
:::

**4. Comment on the line.** In the changes view, comment on the exact lines you would change, such as "make this button orange". Then send the comments back. Short and exact beats a long description.

**5. Write a setup file once.** A file called `t3.json` tells T3 Code how to start your site and prepare new copies of it. Without it, builders spend turns working out how your project runs. A simple one for a site:

```json
{
  "$schema": "https://t3.codes/schema/t3.json",
  "defaultThreadEnvMode": "worktree",
  "scripts": [
    { "name": "Install", "command": "npm install", "icon": "build", "runOnWorktreeCreate": true },
    { "name": "Preview", "command": "npm run dev", "icon": "play", "previewUrl": "http://localhost:3000" }
  ]
}
```

You do not write this by hand. Ask a builder to write yours from this example, then check it.

:::figure
id: t3json
kind: annotated
eyebrow: Habit 5
title: A setup script, so agents stop rediscovering your project
alt: A t3.json file tells T3 Code how to start your site, run tests and prepare worktrees. defaultThreadEnvMode worktree gives every new thread its own copy. The Install script runs on each new worktree. The Preview script starts the site with a preview URL. Without it, agents spend turns working out how your project runs. Plain HTML sites need a simpler command.
lang: json
code: |
  "defaultThreadEnvMode": "worktree", [1]
  { "name": "Install", "command": "npm install", "runOnWorktreeCreate": true }, [2]
  { "name": "Preview", "command": "npm run dev", "previewUrl": "http://localhost:3000" } [3]
notes:
  - title: Worktree by default
    text: Every thread gets its own copy.
  - title: Install once per worktree
    text: No turns spent figuring it out.
  - title: One-click preview
    text: You and the agent see the same page.
source: Lesson 3, Seven habits
:::

**6. Start small.** A focused request works better than a long one. Give the goal, the files, the limits and what done looks like. Start with a tiny change before a big one.

**7. Wait for the reset.** When a plan hits its limit, queue your next messages. Queued messages wait on your computer and survive restarts. T3 Code can resume a thread on its own when the limit resets. That usually beats paying per use.

:::video
id: t3-l3-revert
kind: inline
status: paused
src: /learn/video/t3-code/t3-l3-revert.mp4
captions: /learn/video/t3-code/t3-l3-revert.vtt
poster: /learn/video/t3-code/t3-l3-revert.jpg
transcript: Watch the difference. The agent rewrote the whole Rolling Ledger hero section when we only wanted a new headline. Typing undo that would cost a full turn and keep the mistake in the thread. Instead we choose revert to this message on our last good turn. The files and the conversation go back. Now we send a clearer prompt: change only the headline text in index.html. One clean turn, and the thread stays short.
:::

:::figure
id: habits
kind: checklist
eyebrow: Seven habits
title: Seven habits that stretch your limits
alt: Seven habits. One job per thread, settled when its pull request merges. Side chats for tangent questions. Revert instead of arguing. Comment on the exact line in the diff. Write a t3.json setup script once. Start small with goal, files, constraints and done-when. And wait for the limit to reset with queued messages instead of switching to a paid API key.
items:
  - status: pass
    title: One job per thread
    text: Settled when its PR merges
  - status: pass
    title: Side chat for questions
  - status: pass
    title: Revert, don't argue
  - status: pass
    title: Comment on the line
  - status: pass
    title: Write a setup script once
    text: t3.json
  - status: pass
    title: Start small
    text: Goal, files, constraints, done when
  - status: pass
    title: Wait for the reset
    text: Queued messages auto-resume. Saves the most.
source: Lesson 3, Seven habits
:::

:::video
id: t3-l3-side-chats-and-comments
kind: inline
status: paused
src: /learn/video/t3-code/t3-l3-side-chats-and-comments.mp4
captions: /learn/video/t3-code/t3-l3-side-chats-and-comments.vtt
poster: /learn/video/t3-code/t3-l3-side-chats-and-comments.jpg
transcript: Two small tools save a lot. A side chat lets us ask what a CSS rule does without adding the answer to the main job. And in the diff view, we comment right on the line we want changed, make this button orange, and send it back. The agent gets exactly what to fix, and we skip a paragraph of explanation.
:::

## Try three habits now

1. Start a new thread for one small job.
2. Give the job in four lines: goal, files, limits, done when.
3. When the result comes back, comment on one line in the changes view and send it.
4. If the result is wrong, choose **Revert to this message** on your last good message.

You should see your files go back to how they were, and the bad turn gone from the thread.

A patio builder could try it with "change the phone number in the footer". It is one file and one line.

## Measure, don't guess

Habits only matter if they show up in your numbers. T3 Code's **Usage** page shows usage by builder and by day.

In the exercise you run the same job twice. Once the messy way and once with the habits. Then you compare. Your own numbers are the only ones that count. This course does not promise a percentage.

## If it goes wrong

- **Revert did not undo everything.** Revert only covers your project files and the chat. It cannot unsend an email or undo a change outside the project.
- **You cannot find side chats.** Update T3 Code. They arrived in version 0.1.6.
- **The setup file breaks the preview.** Ask a builder: "Check t3.json against how this project really starts and fix it."
- **A queued message did not send.** The computer that does the work must be on and awake when the limit resets.

:::warning
Revert puts back the files and chat T3 Code knows about. It can't undo things outside your project, such as an email sent or a database changed. Keep Supervised mode on for any thread that can run commands. Keep jobs that touch the outside world out of these threads.
:::

:::try-it
Open the longest thread you have in any coding agent. Count how many messages are corrections ("no", "undo", "not that"). Each one was a full turn. Which could have been a revert or a line comment?
:::

:::checkpoint
Q: The agent changed three files when you asked for one. What's the cheapest fix?
- [ ] Type "undo that and only change index.html"
- [x] Revert to the last good message, then send a clearer prompt
- [ ] Start over in a different agent
Why: Revert restores the files and the conversation in one click. A new "undo" message costs a full turn, keeps the mistake in context and may not undo everything.
:::

:::checkpoint
Q: Halfway through a job, you want to ask what a line of code does. Where should you ask?
- [ ] In the main thread, so the agent has context
- [x] In a side chat
- [ ] In a brand new project
Why: A side chat sits beside the main thread, so the answer doesn't add to the context every future turn of the job has to carry.
:::

:::takeaways
- Every turn carries the whole thread, so long threads cost more each time.
- One job per thread. Close it when the job is done.
- Side chats for questions, revert in place of "undo", line comments in place of paragraphs.
- A `t3.json` setup file saves builders from relearning your project.
- When a limit hits, queue and let the thread resume after the reset.
:::

## Go deeper

- [A deep dive into T3 Code](https://flaviocopes.com/t3-code/) - threads, checkpoints, diff review and `t3.json`
- [T3 Code on GitHub](https://github.com/pingdotgg/t3code) - release notes for side chats and auto-resume
- [T3 Code FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) - worktree cleanup and storage
