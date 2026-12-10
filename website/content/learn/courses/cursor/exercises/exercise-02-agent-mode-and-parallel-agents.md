---
module: 1
lesson_number: 2
course: cursor
template: v3
---

# Exercise 2: Build the Page With a Small Agent Team

:::key-concept
At the end you have a working one-page site built from `SPEC.md`. One agent builds the first version. Then two agents work at the same time on separate jobs. Last, several agents each try the top section and you keep the best one.
:::

**Time:** 35 minutes · **You'll need:** Grok Build, your project folder with `SPEC.md` from Exercise 1 · **Builds on:** Lesson 2

## Warm-up

:::checkpoint
Q: Which pair of tasks is safe to run as parallel agents?
- [ ] Rewrite the hero section, and restyle the hero section's button
- [x] Write content/faq.md from your notes, and compress every image in /images
- [ ] Rename index.html, and add a new section to index.html
Why: Parallel agents work best when each touches different files. The other pairs edit the same file and will collide.
:::

## Steps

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

1. **Turn on version history.** Git is the tool that saves versions of a project. If your folder does not use it yet, ask the agent: "Initialize a git repository here and commit SPEC.md with the message 'Add site spec'."

2. **Build version one with a single agent.** Use the brief shape from the lesson:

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

3. **Steer once.** While it works, type one more message and press Enter. For example: "Make the call-to-action button say 'Book a 15-minute call'." It picks that up after its current step.

4. **Review.** Read the diff and the screenshots. Open `index.html` in your browser.

   You should see your one-page site. Ask for one fix if something is off. Then make sure the work is saved as a commit.

5. **Run two agents at once.** A worktree is a separate copy of the project, so two agents do not trip over each other. In the Agents Window, start two agents, each in its own worktree:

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

6. **Bring the results in one at a time.** Review Agent B's diff first. Bring it into your main folder from the Agents Window, or with `/apply-worktree` in the Editor. Then do the same for Agent A's file. Commit.

7. **Race the top section.** In the Editor's agent box, paste:

```text
/best-of-n Redesign the hero section of index.html to feel warm and
trustworthy for independent food truck owners. Keep the exact headline and
button text. Follow SPEC.md. Plain HTML and CSS only.
```

   Use models your plan includes. Open each result in the browser at phone width. Pick one and apply it with `/apply-worktree`. Delete the others with `/delete-worktree`.

8. **Clean up.** Ask: "Run git worktree list and tell me if any worktrees are left over." Delete the ones you do not need.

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

## If you get stuck

- **The worktree option is missing.** The folder is not using Git yet. Do step 1 again.
- **Two results change the same file and clash.** Apply one. Ask the other agent to redo its work on top of the new version.
- **The race uses more credits than you expected.** Run it with two models, not four.

## Done when

- [ ] A working `index.html` and `styles.css` built from `SPEC.md` are committed
- [ ] Two parallel agents finished separate jobs in separate worktrees, and both results are in your main folder
- [ ] You compared at least two `/best-of-n` hero versions and kept one
- [ ] No stray worktrees are left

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

A patio builder could have one agent write the FAQ about pavers and drainage while a second checks the page reads well on a phone.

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
