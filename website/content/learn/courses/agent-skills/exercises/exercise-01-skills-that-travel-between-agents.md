---
module: 1
lesson_number: 1
course: agent-skills
template: v2
---

# Exercise 1: One Skill, Two Agents

:::key-concept
You'll check one shared skill before installing it, install it in two agents, and give both the same job. At the end you'll have a trust check you can reuse for every skill, and proof that one skill makes two different agents work the same way.
:::

**Time:** 40 minutes · **You'll need:** Claude Code, plus Codex or Grok Build, installed and signed in; your site's folder (or the Rolling Ledger site from Build the Product and Site) · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with Claude Code and a second agent, each with its own unknown set of skills. You finish with both skill lists saved, a written trust check you can reuse for every skill, one code review skill installed in both agents, and two reviews of the same page compared, with no site files changed.
before:
  label: Where you start
  title: Two agents, unknown skills
  items:
    - Claude Code, plus Codex or Grok Build
    - Your site's folder
after:
  label: What you'll have
  title: A trust check and matching reviews
  items:
    - Both agents' skill lists
    - A reusable five-line trust check
    - One skill, installed in both
    - Two reviews, compared
source: Exercise 1
:::

:::video
id: sk-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/agent-skills/sk-ex1-setup.mp4
captions: /learn/video/agent-skills/sk-ex1-setup.vtt
poster: /learn/video/agent-skills/sk-ex1-setup.jpg
transcript: In this exercise you'll put one skill into two agents. First list what each agent already has. Then pick one code review skill from the wshobson agents collection, read it, and run the five trust checks. Install it in Claude Code and in your second agent, and ask both to review the same page of the Rolling Ledger site. You'll finish with a short note comparing the two reviews.
:::

## Warm-up

:::checkpoint
Q: Where should "our site is plain HTML and CSS on GitHub Pages" go?
- [x] The project rules file, like `CLAUDE.md` or `AGENTS.md`
- [ ] A skill
- [ ] A marketplace
Why: It's a fact every session needs, so it belongs in the rules file that loads every time. Skills hold procedures you only need sometimes.
:::

## Steps

1. **Take stock.** In Claude Code, type `/plugin` and note what's installed. Then ask: "List every skill you can use right now, with its one-line description." Do the same in your second agent. Save both lists in `notes/skills-before.md`.

2. **Pick one skill.** Open the plugin catalog in the wshobson/agents repository on GitHub and find a code review skill in the `developer-essentials` plugin. Write down its name.

3. **Read it.** Open its `SKILL.md` on GitHub and read it to the end.

4. **Run the five checks.** In `notes/skills-before.md`, add a short trust check:

```text
Skill:
Source:            (who maintains it, last updated)
What it does:      (one sentence, your words)
Scripts or commands it runs:
Files it changes:
Install where:     (this project or everywhere)
Verdict:           install / don't install
```

For the scripts and files lines, ask your agent: "Read this SKILL.md and list every command it would run and every file it would change."

5. **Install in Claude Code.** Run `/plugin marketplace add wshobson/agents`, then `/plugin install developer-essentials@claude-code-workflows`.

6. **Install in your second agent.** For Codex: `codex plugin marketplace add wshobson/agents`, then `codex plugin add developer-essentials@claude-code-workflows`. For Grok Build or another agent, install only the one skill with `npx skills add wshobson/agents --skill <skill-name>` and pick your agent.

7. **Same job, both agents.** Keep approval on. In each agent, send:

```text
Use your code review skill on index.html. List the five most important
problems, most serious first, one line each. Don't change any files.
```

8. **Compare.** Save both answers in `notes/skills-compare.md` and add three lines: what both caught, what only one caught, and whether the skill made the two reviews look alike.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: List the skills each agent has now. Pick a code review skill from developer-essentials and read its SKILL.md to the end. Fill the trust check, asking your agent which commands and files it touches. Install it in Claude Code and your second agent. Give both the same read-only review of index.html, then save and compare the two answers in three lines.
steps:
  - title: Take stock
    text: Each agent's skill list
    time: 5 min
  - title: Pick and read the skill
    text: SKILL.md, to the end
    time: 7 min
    who: you
  - title: Five-line trust check
    time: 6 min
    who: you
  - title: Install in two agents
    time: 7 min
  - title: Same review, both agents
    text: Read-only, index.html
    time: 8 min
  - title: Compare in three lines
    time: 7 min
    who: you
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## Done when

- [ ] `notes/skills-before.md` lists each agent's skills and a completed trust check
- [ ] The skill is installed in two agents
- [ ] `notes/skills-compare.md` holds both reviews and your three lines
- [ ] No site files changed (check the diff)

:::example
title: See an example result

For Rolling Ledger, the founder checked a code review skill from `developer-essentials`: one page of steps, no scripts, read-only. Both agents found the same top problem, a phone menu that couldn't be opened from the keyboard, and listed their findings in the same severity order the skill asks for. Codex also caught a missing page title; Claude Code caught an image with no alt text. The founder noted that the skill made both reviews follow one format, which made them easy to compare.

:::video
id: sk-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/agent-skills/sk-ex1-reveal.mp4
captions: /learn/video/agent-skills/sk-ex1-reveal.vtt
poster: /learn/video/agent-skills/sk-ex1-reveal.jpg
transcript: Here's a finished result for Rolling Ledger. The trust check took four minutes: one page of steps, no scripts, read-only. Both agents put the same problem first, a phone menu that doesn't work from the keyboard. Each caught one thing the other missed. Because both followed the same skill, the reviews came out in the same format, which is exactly what a shared skill is for.
:::

:::figure
id: result
kind: compare
eyebrow: Finished example
title: One skill, two agents, one format
alt: For Rolling Ledger, both agents using the same code review skill found the same top problem, a phone menu that couldn't be opened from the keyboard, and listed findings in the severity order the skill asks for. Codex also caught a missing page title, and Claude Code caught an image with no alt text. The shared format made the reviews easy to compare.
before:
  label: Claude Code
  title: Keyboard menu first
  items:
    - The phone menu won't open by keyboard
    - Also, an image with no alt text
after:
  label: Codex
  title: Keyboard menu first
  items:
    - The phone menu won't open by keyboard
    - Also, a missing page title
takeaway: Same skill, same severity order, so the two reviews line up.
source: Exercise 1, Rolling Ledger example
:::
:::

:::coached
**For 1-on-1 coaching clients.** Do the same with the skills that matter to your business.

1. Run the trust check on three skills you're considering, not just one.
2. Install the one that passes in every agent you pay for.
3. Run it on a real page or file from your business.

**Bring to your session:** both notes files and your three trust checks.

**Your coach will:**
- Review your trust checks and flag anything you missed
- Help you choose which plugins are worth keeping
- Check that approval settings are still on in each agent
:::
