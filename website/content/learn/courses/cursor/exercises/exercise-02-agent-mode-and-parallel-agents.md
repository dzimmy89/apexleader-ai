---
module: 1
lesson_number: 2
course: cursor
template: v2
---

# Exercise 2: Build the Page With a Small Agent Team

:::key-concept
You'll build the first version of your site from `SPEC.md` with one agent, then run parallel agents in separate worktrees for independent jobs, and race several attempts at the hero section with `/best-of-n`. At the end you'll have a working one-page site and a feel for supervising more than one agent.
:::

**Time:** 35 minutes · **You'll need:** Grok Build, your project folder with `SPEC.md` from Exercise 1 · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a project folder holding only SPEC.md. You finish with a committed index.html and styles.css built from the spec, an FAQ and an accessibility fix from two agents working in separate worktrees, a hero section chosen from at least two /best-of-n versions, and no leftover worktrees.
before:
  label: Where you start
  title: A spec, no page
  items:
    - SPEC.md from Exercise 1
    - One agent at a time
after:
  label: What you'll have
  title: A page built by a small team
  items:
    - index.html and styles.css, committed
    - FAQ and accessibility fixes, in parallel
    - The best of several hero designs
    - No stray worktrees
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: Which pair of tasks is safe to run as parallel agents?
- [ ] Rewrite the hero section, and restyle the hero section's button
- [x] Write content/faq.md from your notes, and compress every image in /images
- [ ] Rename index.html, and add a new section to index.html
Why: Parallel agents work best when each touches different files. The other pairs edit the same file and will collide.
:::

## Steps

1. **Make it a Git repository.** If your folder isn't one yet, ask Agent: "Initialize a git repository here and commit SPEC.md with the message 'Add site spec'." Worktrees need Git.

2. **Build version one with a single agent.** Use the brief structure from the lesson:

```text
Goal: Build the one-page site described in SPEC.md.
Context: Read SPEC.md first. Put copy in /content as Markdown files so I
can edit it, and build index.html and styles.css from it.
Constraints: Plain HTML and CSS. No frameworks, scripts, trackers or
external fonts. Use placeholder boxes where images will go.
Done when: Every section in SPEC.md is on the page, it looks right at 375px
and 1280px wide, and you've shown me screenshots of both.
Commit when done with a clear message. Ask before anything outside this.
```

3. **Steer once.** While it works, queue one message (press Enter) such as "Make the call-to-action button say 'Book a 15-minute call'." Watch it pick that up after the current step.

4. **Review.** Read the diff and screenshots. Open `index.html` in your browser. Ask for one fix if something's off, then make sure it's committed.

5. **Run two agents in parallel.** In the Agents Window, start two agents, each in its own worktree:

```text
Agent A: Write content/faq.md with six short questions and answers a
food truck owner would ask about outsourcing bookkeeping. Mark any statement about
taxes "General information, not tax advice." Only create content/faq.md.
```

```text
Agent B: Review index.html for accessibility: headings in order, alt text
placeholders, button contrast, link text. List problems and fix them in
index.html and styles.css only. Don't change any wording.
```

6. **Bring results in one at a time.** Review Agent B's diff first and bring it into your main folder (in the Agents Window, or with `/apply-worktree` in the Editor). Then review Agent A's file and bring it in. Commit.

7. **Race the hero.** In the Editor's agent input:

```text
/best-of-n Redesign the hero section of index.html to feel warm and
trustworthy for independent food truck owners. Keep the exact headline and
button text. Follow SPEC.md. Plain HTML and CSS only.
```

Use models your plan includes. Open each result in the browser at phone width, pick one, apply it with `/apply-worktree`, and delete the others with `/delete-worktree`.

8. **Clean up.** Ask: "Run git worktree list and tell me if any worktrees are left over." Delete leftovers you don't need.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 35 minutes, step by step
alt: Make the folder a Git repository. Build version one with one agent using the four-part brief, and queue one steering message. Review the diff and screenshots. Run Agent A on the FAQ and Agent B on accessibility in separate worktrees, then bring in B, then A. Race the hero with /best-of-n and apply one. Finish by listing and deleting leftover worktrees.
steps:
  - title: git init, commit SPEC.md
    time: 2 min
  - title: Version one, one agent
    text: Queue one steering message
    time: 10 min
  - title: Review and commit
    text: Diff and screenshots
    time: 4 min
    who: you
  - title: Agents A and B
    text: FAQ and accessibility, own worktrees
    time: 8 min
  - title: /best-of-n hero
    text: Compare at phone width
    time: 8 min
    who: you
  - title: Clean up worktrees
    time: 3 min
source: Exercise 2, steps 1 to 8
note: Times are estimates
:::

## Done when

- [ ] A working `index.html` and `styles.css` built from `SPEC.md` are committed
- [ ] Two parallel agents finished separate jobs in separate worktrees, and both results are in your main folder
- [ ] You compared at least two `/best-of-n` hero versions and kept one
- [ ] No stray worktrees are left

:::coached
**For 1-on-1 coaching clients.** Run a real sprint with an agent team.

1. Break your real spec into five to eight tasks and mark which can run in parallel (different files) and which must be sequential.
2. Run one batch of two or three parallel agents on your real project, timing how long each review takes you.
3. Use `/best-of-n` on the one design decision you've been stuck on, and write two sentences on why you picked the winner.

**Bring to your session:** your task breakdown, the review times, and the best-of-n results.

**Your coach will:**
- Check your task split for hidden file collisions
- Help you set a sustainable number of parallel agents for your review capacity
- Review the chosen design against your audience
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Who did what on Rolling Ledger's page
alt: On Rolling Ledger's page, a single agent built index.html and styles.css from SPEC.md in the main folder. Agent A wrote content/faq.md with six questions in its own worktree. Agent B fixed heading order, alt text and button contrast in its own worktree without changing wording. The /best-of-n race produced three hero versions and you kept one.
columns: Agent | Where it worked | What it delivered
rows:
  - Version one | Main folder | index.html, styles.css, /content
  - Agent A | Its own worktree | content/faq.md, six questions
  - Agent B | Its own worktree | Headings, alt text, contrast
  - /best-of-n | One worktree per model | Three heroes. You kept one.
source: Exercise 2, Rolling Ledger example
:::

