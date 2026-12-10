---
module: 1
lesson_number: 1
course: t3-code
template: v2
---

# Exercise 1: Two Agents, One Question

:::key-concept
You'll set up T3 Code, connect two agents you already pay for, and ask both the same read-only question about your site in separate threads. At the end you'll have a working desk, a feel for how each agent thinks, and your first token numbers to compare.
:::

**Time:** 40 minutes · **You'll need:** A Mac, Windows or Linux computer, at least two of Claude Code, Codex or Grok Build installed and signed in, your site's folder (or the Rolling Ledger site from Build the Product and Site) · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with two or more coding agents installed and signed in, each in its own app. You finish with T3 Code connected to at least two of them in Supervised mode, both agents' answers to the same read-only question in notes/t3-first-run.md with token totals, three lines comparing them, and no other files changed.
before:
  label: Where you start
  title: Two agents, two apps
  items:
    - Claude Code, Codex or Grok Build, signed in
    - Your site's folder
after:
  label: What you'll have
  title: One desk and a first comparison
  items:
    - Two providers ready, Supervised mode
    - Both answers with token totals
    - Three lines comparing them
source: Exercise 1
:::

:::video
id: t3-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/t3-code/t3-ex1-setup.mp4
captions: /learn/video/t3-code/t3-ex1-setup.vtt
poster: /learn/video/t3-code/t3-ex1-setup.jpg
transcript: In this exercise you'll put two agents on one desk and ask them the same question. Install T3 Code, check that at least two providers are ready, and set Supervised mode. Then open two threads on the Rolling Ledger site, one on Claude Code and one on Codex, and ask each to list every page and one thing on it that could confuse a food truck owner. Save both answers and note how many tokens each one used.
:::

## Warm-up

:::checkpoint
Q: You want Claude Code and Codex to work on the same site at the same time. What keeps them from overwriting each other?
- [ ] Asking them politely in the prompt
- [x] Giving each thread its own worktree
- [ ] Running them on different days
Why: A worktree gives each thread its own copy and branch of the project. Today's questions are read-only, so the main folder is fine, but any thread that edits files alongside another needs its own worktree.
:::

## Steps

1. **Check your agents.** In a terminal, confirm each agent you'll use is signed in on this computer: `claude auth login` for Claude Code and `codex login` for Codex. If you use Grok Build, you'll sign in from T3 Code in step 3.

2. **Install T3 Code.** Download the desktop app from t3.codes, or run `npx t3@latest` if you have Node 22.16 or newer. Write down the version number shown in Settings.

3. **Connect providers.** Open **Settings → Providers**. Make sure at least two agents show as ready. Switch on Grok Build if you want it and sign in. Take a screenshot.

4. **Set Supervised mode.** Change the permission mode from Full access to **Supervised**. Take a screenshot of this too.

5. **Add your project.** Add your site's folder. If you don't have one yet, use the Rolling Ledger site, a monthly bookkeeping service for independent food truck owners at $149 a month.

6. **Thread 1, Claude Code.** Start a thread on the current checkout using Claude Code and send:

```text
Read this site's files and list every page. For each page, name one thing
that could confuse an independent food truck owner reading it on their phone.
Plain English, one line each. Don't change any files.
```

7. **Thread 2, Codex.** Start a second thread using Codex and send the same message, word for word.

8. **Save the answers.** Create `notes/t3-first-run.md` in the project and paste both answers under the headings "Claude Code" and "Codex". You can do this yourself, or approve one agent writing the file.

9. **Note the numbers.** For each thread, write down the token total T3 Code shows for it (or the totals on the Usage page for today, split by provider). Add them under each answer.

10. **Compare.** Add three lines at the bottom: which answer was more useful, which caught something the other missed, and which used fewer tokens.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: Check each agent is signed in, install T3 Code and note its version. Connect at least two providers and switch to Supervised mode, with a screenshot of each. Add the project. Ask Claude Code and Codex the same read-only question in two threads. Save both answers in notes/t3-first-run.md with token totals, then write three lines comparing them.
steps:
  - title: Check sign-ins, install
    text: Note the version
    time: 8 min
    who: you
  - title: Providers and Supervised
    text: Two screenshots
    time: 6 min
    who: you
  - title: Add the project
    time: 2 min
  - title: Same question, two threads
    text: Claude Code, then Codex
    time: 12 min
  - title: Save answers and tokens
    time: 6 min
  - title: Compare in three lines
    time: 6 min
    who: you
source: Exercise 1, steps 1 to 10
note: Times are estimates
:::

## Done when

- [ ] A screenshot shows at least two providers ready
- [ ] A screenshot shows Supervised mode
- [ ] `notes/t3-first-run.md` has both answers with token totals
- [ ] You've written three lines comparing them
- [ ] No files other than the notes file changed (check the diff)

:::example
title: See an example result

For Rolling Ledger, both agents found the same five pages. Claude Code flagged that the pricing page says "reconciliation" with no explanation, and Codex flagged that the booking form asks for a "business entity type" that most food truck owners won't know. Each caught one thing the other missed. In this example run, Codex used fewer tokens, so the founder noted it as the default for quick site checks, and Claude Code for anything about wording.

:::video
id: t3-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/t3-code/t3-ex1-reveal.mp4
captions: /learn/video/t3-code/t3-ex1-reveal.vtt
poster: /learn/video/t3-code/t3-ex1-reveal.jpg
transcript: Here's a finished result for Rolling Ledger. Both agents listed the same five pages. Claude Code spotted the unexplained word reconciliation on the pricing page. Codex spotted the confusing business entity question on the booking form. In this example Codex used fewer tokens, so the founder made it the default for quick checks and kept Claude Code for wording. Your numbers will be different, and that's the point. You now have your own.
:::

:::figure
id: result
kind: compare
eyebrow: Finished example
title: Same question, two agents, two different catches
alt: For Rolling Ledger, both agents found the same five pages. Claude Code flagged that the pricing page says reconciliation with no explanation. Codex flagged that the booking form asks for a business entity type most food truck owners won't know, and used fewer tokens. The founder made Codex the default for quick site checks and Claude Code the choice for wording.
before:
  label: Claude Code
  title: Caught the jargon
  items:
    - '"Reconciliation" on pricing, unexplained'
    - Default for anything about wording
after:
  label: Codex
  title: Caught the form field
  items:
    - '"Business entity type" on booking'
    - Fewer tokens in this run
    - Default for quick site checks
source: Exercise 1, Rolling Ledger example
:::
:::

:::coached
**For 1-on-1 coaching clients.** Run the same comparison on your real business.

1. Ask both agents the same question about your real site or tool, and add a third agent if you pay for one.
2. Ask a second question that matters to your business, such as "Which page would stop a buyer from booking a call?"
3. Record tokens for every thread.

**Bring to your session:** `notes/t3-first-run.md` with all answers and numbers, and the screenshots.

**Your coach will:**
- Help you judge which answers were worth their tokens
- Check your permission settings and project folders
- Suggest which agent to make your default for each kind of question
:::
