---
module: 1
lesson_number: 3
course: agent-skills
template: v2
---

# Lesson 3: Your Four House Skills

:::video
id: sk-l3-overview
kind: overview
status: paused
src: /learn/video/agent-skills/sk-l3-overview.mp4
captions: /learn/video/agent-skills/sk-l3-overview.vtt
poster: /learn/video/agent-skills/sk-l3-overview.jpg
transcript: Downloaded skills make your agent better at general work. House skills make it better at your work. A one-person company needs four of them: how you write, what your brand looks like, how you write a spec, and a running list of the mistakes your agents have made. Write them once and every agent you use starts each job already knowing how your company does things. In this lesson you'll see what goes in each one, where they live, and how one bad afternoon becomes a rule that stops the same mistake from ever happening again.
:::

:::key-concept
A **house skill** captures how *your* business does a job, so the agent doesn't have to guess. Four cover most of a solo founder's work: **voice** (how you write), **design system** (how your brand looks), **specs** (how you describe work before it's built) and **mistakes** (rules learned the hard way). Keep the master copies in one place, in GitHub, so every agent installs the same version and every fix reaches all of them.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Agent Skills · Lesson 3 of 4
title: From better prompts each time to a handbook agents read
alt: The founders who get most from agents write the prompt once, as a skill, and improve it weekly. The lesson writes four house skills, voice, a design system, specs and a mistakes list of dated rules, then keeps them in one GitHub repo every agent installs from. You finish with a staff handbook your agents actually read.
start:
  title: A better prompt every time
  text: And the same mistakes, again.
steps:
  - title: Voice and design
    text: From your writing and brand kit
  - title: Specs and mistakes
    text: Your format, your rules
  - title: One repo
    text: house-skills, installed everywhere
end:
  big: Handbook
  text: Every agent mistake becomes a rule, and happens once.
source: Agent Skills, Lesson 3
:::

## What you'll be able to do

- Write a voice skill from your own past writing
- Turn your Brand in a Day kit into a design system skill
- Write a spec skill that matches how you plan work
- Turn each agent mistake into a rule, so it only happens once
- Keep house skills in one GitHub repo and install them into every agent

## Why this matters

Greg Isenberg, who runs a large team largely through agents, put it in four words: "every agent mistake becomes a new skill." The founders who get the most from agents aren't writing better prompts each time. They write the prompt once, as a skill, and improve it every week. Your house skills are the closest thing your company has to a staff handbook, and unlike a handbook, your staff actually reads it.

## The four skills

| Skill | What it holds | Where it comes from |
|---|---|---|
| `voice` | Tone, sentence length, words you use and avoid, two short examples | Your Brand in a Day voice guide, plus five pieces of your own writing |
| `design-system` | Colours, fonts, spacing, components, what never to do | `colors.md` and `type.md` from your Brand in a Day kit |
| `specs` | Your spec headings: Goal, Audience, Sections, Rules, Out of scope, Done when | The SPEC.md format from Build the Product, Lesson 1 |
| `mistakes` | Dated rules, each from a real mistake, grouped by job | Your weekly review |

:::figure
id: four
kind: table
eyebrow: The four skills
title: Four house skills, where each comes from
alt: The voice skill holds tone, sentence length, words used and avoided and two examples, from your voice guide and five pieces of your writing. The design-system skill holds colours, fonts, spacing, components and a never list, from your Brand in a Day kit. The specs skill holds your SPEC.md headings. The mistakes skill holds dated rules from real mistakes, updated every week.
columns: Skill | What it holds | Comes from
rows:
  - voice | Tone, words to avoid, two examples | Voice guide plus 5 pieces you wrote
  - design-system | Colours, fonts, spacing, a never list | colors.md and type.md
  - specs | Goal, Audience, Sections, Rules, Out of scope, Done when | SPEC.md from Build the Product
  - mistakes | Dated rules, grouped by job | Your weekly review
source: Lesson 3, The four skills
:::

## What a house skill looks like

Every skill starts with a short header. The `description` is the most important line, because it's what the agent reads to decide whether to use the skill. Keep the name under 64 characters and the description under 200, as in the Claude course.

:::figure
id: voice
kind: annotated
eyebrow: What a house skill looks like
title: Rolling Ledger's voice skill, line by line
alt: Rolling Ledger's voice skill has a description that says when to use it, anything a customer reads. Its rules use words a busy truck owner understands on a phone, like your books not reconciliation, keep sentences under 20 words, and ban hype words. Its example rewrites unlock seamless financial clarity as we keep your books every month, so tax time takes an hour, not a weekend.
lang: markdown
code: |
  description: Use when writing anything a customer will read for Rolling Ledger. [1]
  - Say "your books", not "reconciliation". [2]
  - Sentences under 20 words. No "revolutionary", "seamless", "unlock". [3]
  After: "We keep your books every month, so tax time takes an hour." [4]
notes:
  - title: The description
    text: The line the agent reads to decide. Under 200 characters.
  - title: The reader's words
    text: A truck owner on a phone between services.
  - title: Checkable rules
    text: A length and a banned list, not "be friendly".
  - title: A before and after
    text: Shows the voice better than any adjective.
source: Lesson 3, What a house skill looks like
:::

```markdown
---
name: rolling-ledger-voice
description: Use when writing anything a customer will read for Rolling Ledger: site copy, emails, posts, proposals.
---

# Rolling Ledger voice

- Plain words a busy truck owner understands on a phone between services. Say "your books", not "reconciliation".
- Sentences under 20 words. One idea per paragraph.
- Warm and direct. No hype words: "revolutionary", "seamless", "unlock".
- Prices in dollars with the period: "$149 a month".

## Example
Before: "Unlock seamless financial clarity for your food truck business."
After: "We keep your books every month, so tax time takes an hour, not a weekend."
```

### Voice

If you made a brand skill in Brand in a Day Lesson 3, you already have a start: this lesson splits it into separate voice and design skills, so a writing job doesn't load your colour codes and a design job doesn't load your email rules. Don't describe your voice from memory; you'll describe the voice you wish you had. Give `skill-creator` your voice guide and five things you've written that you're happy with (an email, a post, a page) and ask it to write the skill from them. Then test it: have the agent rewrite one dull paragraph and see if it sounds like you.

### Design system

Open your Brand in a Day kit. The design system skill lists the exact values: colour codes, font names and sizes, the spacing step, the button style, and a short "never" list ("no gradients", "no stock photos of laptops"). Tell the skill to use these values over anything the `frontend-design` skill suggests. That matters for Rolling Ledger: its kit is Ink #1F2A37, Coral #E8664A and Cream #FFF8F0, close to the cream-and-terracotta look `frontend-design` calls a cliché. It's a deliberate brand choice, so the design system skill says so ("cream and coral are our brand colours; keep them"), and the agent stops second-guessing it. Add one screenshot of a page you like as an example, if you have one.

:::figure
id: palette
kind: cards
eyebrow: Design system
title: Rolling Ledger's brand values win over generic advice
alt: Rolling Ledger's design system skill lists exact values, Ink 1F2A37, Coral E8664A and Cream FFF8F0, plus fonts, spacing and a never list such as no gradients and no stock photos of laptops. Because cream and coral sit close to the look frontend-design calls a cliché, the skill says they are the brand colours on purpose, so the agent stops second-guessing them.
items:
  - title: Ink
    tag: "#1F2A37"
    text: Text and dark surfaces.
    icon: circle
  - title: Coral
    tag: "#E8664A"
    text: The accent. Kept on purpose.
    icon: circle
  - title: Cream
    tag: "#FFF8F0"
    text: Background. Kept on purpose.
    icon: circle
  - title: Never
    text: No gradients. No stock photos of laptops.
    icon: ban
takeaway: '"Cream and coral are our brand colours; keep them." Your values beat frontend-design''s.'
source: Lesson 3, Design system. Rolling Ledger brand kit
:::

### Specs

Use the SPEC.md format from Build the Product and Site: Goal, Audience, Sections, Rules, Out of scope and Done when, under one page. That lesson had Claude interview you with a long prompt; the skill replaces the prompt. Add one instruction at the top: "Before writing a spec, run `/grill-me` until the goal and done-when are settled." Now every spec starts with an interview.

:::video
id: sk-l3-write-house-skills
kind: inline
status: paused
src: /learn/video/agent-skills/sk-l3-write-house-skills.mp4
captions: /learn/video/agent-skills/sk-l3-write-house-skills.vtt
poster: /learn/video/agent-skills/sk-l3-write-house-skills.jpg
transcript: Here the Rolling Ledger founder pastes five past emails into Claude Code and asks skill creator for a voice skill. It drafts one, runs three test rewrites, and shows them side by side. The founder flags one phrase that sounds too formal, and the skill is updated. Next, the brand kit's colours and fonts go into a design system skill. Two skills done in about twenty minutes.
:::

## Mistakes become skills

Every time an agent gets something wrong in a way that could happen again, write a rule. Not a long story, a rule:

```markdown
## Site edits
- 2026-11-02: Never change prices on the pricing page without asking. (Agent "rounded" $149 to $150.)
- 2026-11-04: Check the page on a 390-pixel-wide phone before saying it's done.
```

Then decide where the rule belongs:

- A rule for one job goes in that job's skill. A voice slip goes in `voice`, a spec gap in `specs`.
- A rule that doesn't fit anywhere goes in `mistakes`.
- A rule that must *never* be broken, like "never edit `.env`", is a job for a hook, not a skill. Skills are instructions the agent follows; hooks are locks it can't skip. You set those up in Claude Code Lesson 5.

The fastest way: at the end of a session that went wrong, ask "What went wrong in this session, and what one rule would have prevented it? Add it to the right house skill." Then read the change before you accept it.

:::figure
id: mistake
kind: flow
eyebrow: Mistakes become skills
title: From mistake to rule, so it happens once
alt: When an agent makes a mistake that could repeat, such as rounding 149 dollars to 150 on the pricing page, write one dated rule. Put it in the matching skill, a voice slip in voice and a spec gap in specs, or in mistakes if it fits nowhere. If it must never happen, like editing .env, it needs a hook instead. After that it only happens once.
steps:
  - title: The agent slips
    text: Rounded $149 to $150
    icon: triangle-alert
    tone: bad
  - title: You write one dated rule
    text: '"2026-11-02: Never change prices without asking."'
    icon: pen-line
    who: you
  - title: Into the matching skill
    text: Or mistakes, if it fits nowhere
    icon: folder-input
  - title: Must never happen?
    text: That's a hook, not a skill
    icon: lock
  - title: It happens once
    icon: check
    tone: ok
takeaway: Ask at session end, "What one rule would have prevented this?"
source: Lesson 3, Mistakes become skills
:::

## Keep one copy for every agent

Put your house skills in one private GitHub repo, for example `house-skills`, with one folder per skill:

:::figure
id: repo
kind: org
eyebrow: Keep one copy for every agent
title: One private house-skills repo, installed everywhere
alt: Keep the four house skills in one private GitHub repo called house-skills, one folder per skill. Claude Code loads them from ~/.claude/skills or a project's .claude/skills. Other agents install them from a clone into their own skills folder. To update, change the skill in the repo, commit, and copy it out again, so history shows every rule and when it arrived.
top:
  title: house-skills, private repo
  text: voice, design-system, specs, mistakes. History shows every rule.
  icon: folder-git-2
nodes:
  - name: Claude Code
    role: ~/.claude/skills/
    text: Or .claude/skills/ in a project
  - name: Codex
    role: Its own skills folder
    text: Installed from a clone
  - name: Grok Build
    role: Its own skills folder
    text: Installed from a clone
takeaway: Read every change to a skill. A bad rule spreads to every agent at once.
source: Lesson 3, Keep one copy for every agent
:::

```text
house-skills/
  skills/
    rolling-ledger-voice/SKILL.md
    rolling-ledger-design-system/SKILL.md
    rolling-ledger-specs/SKILL.md
    rolling-ledger-mistakes/SKILL.md
```

- **Claude Code:** personal skills live in `~/.claude/skills/`, and project skills in `.claude/skills/` inside the project. Copy the folders there, or ask Claude Code to do it.
- **Other agents:** each agent loads skills from its own folder. Open the agent in a clone of `house-skills` and ask it: "Install every skill in `skills/` where you load skills from, and tell me the folder you used." For a public repo, `npx skills add <your-github-name>/house-skills` does this for you.
- **Updating:** change the skill in `house-skills`, commit it, then copy it out again. The repo's history shows you every rule you've added and when.

:::warning
House skills describe how you work, so they're tempting places to put account details. Don't. No passwords, API keys, client names or bank details in any skill. Keep the repo private, and read every change an agent makes to a skill before you accept it, because a bad rule spreads to every agent at once.
:::

:::try-it
Ask your agent: "Look at our last three sessions. What's one thing you got wrong that a written rule would have prevented?" Write that rule down. That's the first line of your `mistakes` skill.
:::

:::checkpoint
Q: An agent edited your `.env` file, which holds your API keys. It must never happen again. Where does the fix go?
- [ ] A line in the `mistakes` skill
- [ ] A line in the `voice` skill
- [x] A hook that blocks edits to `.env`, plus a note in `mistakes`
Why: Skills are instructions the agent follows, not locks. Anything that must never happen needs a hook, which the agent can't skip. The note in `mistakes` explains why.
:::

:::checkpoint
Q: What's the best source for your voice skill?
- [ ] A description of how you'd like to sound
- [x] Five pieces of your own writing you're happy with
- [ ] A popular writer's style
Why: Your past writing shows how you really sound. A description from memory usually describes a voice you wish you had, and the agent can't match that.
:::

:::takeaways
- Four house skills cover most solo work: voice, design system, specs and mistakes.
- Write voice from your own writing, design from your brand kit, and specs from the Build the Product format with `/grill-me` first.
- Every mistake becomes one dated rule in the right skill. Must-never rules become hooks.
- Keep one copy in a private GitHub repo and install it into every agent.
:::

## Go deeper

- [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) - the `SKILL.md` structure and best practice
- [Claude Code skills](https://code.claude.com/docs/en/skills) - personal and project skill folders
- [Anthropic's skill template](https://github.com/anthropics/skills/tree/main/template) - a blank skill to copy
- [Agent Skills standard](https://agentskills.io) - the shared format other agents load
