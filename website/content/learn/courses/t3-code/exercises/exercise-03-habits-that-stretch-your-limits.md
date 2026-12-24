---
module: 1
lesson_number: 3
course: t3-code
template: v3
---

# Exercise 3: The Before and After

:::key-concept
At the end you have your own numbers on which working habits save time and tokens. You do the same small job twice. First the messy way, in a long thread full of corrections. Then with the habits from Lesson 3. You compare and write your top three habits into your project brief.
:::

**Time:** 40 minutes · **You'll need:** T3 Code with at least one agent, your site's project, an existing thread with a few messages in it · **Builds on:** Lesson 3

:::video
id: t3-ex3-setup
kind: exercise-setup
status: paused
src: /learn/video/t3-code/t3-ex3-setup.mp4
captions: /learn/video/t3-code/t3-ex3-setup.vtt
poster: /learn/video/t3-code/t3-ex3-setup.jpg
transcript: In this exercise you'll prove the habits to yourself. The job is the same both times: add an FAQ section to the Rolling Ledger home page. Round one happens in an old, long thread, and you fix things by typing corrections. Round two starts fresh in a worktree with a setup script, one clear prompt, a revert and line comments. Record tokens and turns for both, then write your top three habits into AGENTS.md.
:::

## Warm-up

:::checkpoint
Q: Why does the same short message cost more late in a long thread?
- [ ] Providers charge more after the first hour
- [x] The agent works from the whole thread so far, which keeps growing
- [ ] T3 Code adds a fee per message
Why: Every turn carries the conversation so far. Caching makes repeated parts cheaper, but the longer the thread, the more each turn costs.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with an old thread full of messages and habits you haven't measured. You finish with the same FAQ job done twice, a two-row table comparing messages, tokens, minutes and quality, a saved t3.json setup script, only the clean second round's changes kept, and your top three habits written into AGENTS.md.
before:
  label: Where you start
  title: Habits you haven't measured
  items:
    - An old thread with several messages
    - T3 Code and one agent
after:
  label: What you'll have
  title: Your own evidence
  items:
    - A before-and-after table
    - t3.json saved
    - Your top three habits in AGENTS.md
source: Exercise 3
:::

1. **Pick the job.** Add an FAQ section to your home page with four questions. For Rolling Ledger, use: "What does monthly bookkeeping include?", "Do I need to switch banks?", "How do I send receipts?", "What if I'm behind on my books?"

2. **Round 1, the messy way.** Open a thread that already has several messages, on the current checkout. Send: "Add an FAQ section to the home page." Fix everything by typing corrections, such as "no, put it below pricing". Stop when it looks right, or after eight messages.

3. **Record Round 1.** Write down four numbers: messages you sent, tokens the thread used, minutes it took and a quality score from 1 to 5. Then throw the changes away by reverting to before the job.

4. **Write a setup script.** In a fresh thread, ask: "Write a t3.json for this project with defaultThreadEnvMode set to worktree, an install script that runs on worktree creation, and a preview script. Use the schema at https://t3.codes/schema/t3.json." Review it and save it.

5. **Round 2, with the habits.** Save the four questions and short answers to `notes/faq.md`. Start a **new** thread in a **new worktree** and send one brief:

```text
Goal: Add an FAQ section to index.html with the four questions in
notes/faq.md, below the pricing section.
Constraints: Only edit index.html and styles.css. Match the existing
fonts and colours. No new scripts.
Done when: It looks right at 375px and 1280px, with screenshots.
```

   You should see the FAQ below pricing, with nothing else changed.

6. **Fix with the tools.** If something goes wrong, use **Revert to this message** and send a clearer request. For small fixes, comment on the line in the diff. Put any side question in a side chat.

7. **Record Round 2.** The same four numbers: messages, tokens, minutes, quality.

8. **Compare.** Put both rounds in a two-row table in `notes/before-after.md`.

9. **Write your habits down.** Add your top three habits to `AGENTS.md` under "How I work with agents". Base them on your numbers.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 40 minutes, step by step
alt: Pick the four-question FAQ job. Do Round 1 the messy way in an old thread, correcting in chat for up to eight messages, record four numbers and throw the changes away. Write a t3.json. Do Round 2 in a fresh worktree thread with one brief, fixing with revert, line comments and side chats, and record the same numbers. Compare in a table and write your top three habits into AGENTS.md.
steps:
  - title: Round 1, the messy way
    text: Old thread, up to 8 messages
    time: 10 min
  - title: Record, then discard
    text: Messages, tokens, minutes, quality
    time: 3 min
    who: you
  - title: Write t3.json
    time: 5 min
  - title: Round 2, with the habits
    text: Fresh worktree, one brief
    time: 10 min
  - title: Revert, comment, side chat
    time: 5 min
    who: you
  - title: Table and top three habits
    time: 7 min
    who: you
source: Exercise 3, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **Round 2 costs more than Round 1.** That can happen on a tiny job. Note it. The gap shows on longer work.
- **You cannot throw away Round 1.** Ask the agent: "Discard all uncommitted changes in this folder."
- **The setup script fails.** Paste the error to the agent and ask it to fix `t3.json`.

## Done when

- [ ] `notes/before-after.md` has a two-row table: messages, tokens, minutes, quality
- [ ] `t3.json` is saved in the project
- [ ] Round 2 used a fresh worktree thread and at least one revert or line comment
- [ ] `AGENTS.md` lists your top three habits
- [ ] Round 1's changes were thrown away, so only Round 2's remain

:::example
title: See an example result

In this example run on Rolling Ledger, Round 1 took 7 messages in an old thread, including two "undo" corrections, and scored 3 out of 5 because a stray font change slipped through. Round 2 took 2 messages and one line comment in a fresh worktree, scored 5 out of 5, and used well under half the tokens of Round 1. The founder's top three habits were one job per thread, revert instead of undo, and always brief with goal, constraints and done-when. Your numbers will differ. What matters is that you now have your own.

:::video
id: t3-ex3-reveal
kind: exercise-reveal
status: paused
src: /learn/video/t3-code/t3-ex3-reveal.mp4
captions: /learn/video/t3-code/t3-ex3-reveal.vtt
poster: /learn/video/t3-code/t3-ex3-reveal.jpg
transcript: Here's an example result for Rolling Ledger. Round one took seven messages, two of them undo corrections, and a stray font change slipped through, so it scored three out of five. Round two took two messages and one line comment in a fresh worktree, scored five, and used well under half the tokens. The founder wrote three habits into AGENTS.md: one job per thread, revert instead of undo, and brief with goal, constraints and done when.
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Rolling Ledger's before and after
alt: In this example run, Round 1 took 7 messages in an old thread including two undo corrections and scored 3 out of 5 because a stray font change slipped through. Round 2 took 2 messages and one line comment in a fresh worktree, scored 5 out of 5, and used well under half the tokens. Your numbers will differ.
columns: Round | Messages | Tokens | Quality
rows:
  - 1, old thread | 7, two "undo" | Baseline | 3 of 5
  - 2, fresh worktree | 2, one line comment | Well under half | 5 of 5
takeaway: "Top three habits: one job per thread, revert instead of undo, brief with goal, constraints and done-when."
note: Example run. Your numbers will differ.
source: Exercise 3, Rolling Ledger example
:::

A patio builder could run the same test with "add a warranty section below the gallery".
:::

:::coached
**For 1-on-1 coaching clients.** Audit a real week.

1. Export or screenshot your three longest threads from the past week in any coding agent.
2. Mark every correction message and every side question.
3. Redo one of those jobs with the habits and record both rounds.

**Bring to your session:** the marked-up threads and your before-and-after table.

**Your coach will:**
- Point out where context was wasted in your real threads
- Review your `t3.json` and `AGENTS.md`
- Pick the one habit that will save you the most next week
:::
