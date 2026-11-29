---
module: 1
lesson_number: 3
course: cursor
template: v2
---

# Lesson 3: Rules, Context and Docs

:::key-concept
Agents start every chat knowing nothing about your business. Rules are standing instructions they read automatically, context is what you point them at for this task, and docs are the reference material they look things up in. Get these three right and you stop repeating yourself.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Cursor · Lesson 3 of 4
title: From retyping your preferences to company policy agents follow
alt: Without rules, every agent session starts with you retyping plain HTML, no trackers and your brand colours. The lesson writes an AGENTS.md, adds Cursor project rules with the right apply setting, points agents at files with @-mentions instead of pasting, and replaces the removed @Docs feature with links, a local docs folder and rules. You finish with a staff handbook every agent reads.
start:
  title: Retype it every session
  text: And catch the times you forgot.
steps:
  - title: Rules
    text: AGENTS.md and .cursor/rules
  - title: Context
    text: '@-mention two or three files'
  - title: Docs
    text: Links, a local folder, a rule
end:
  big: Handbook
  text: Every agent, local or cloud, follows the same policy.
source: Cursor, Lesson 3
:::

## What you'll be able to do

- Write an `AGENTS.md` file and a Cursor project rule with the right settings
- Choose when a rule should always apply, apply to certain files, or apply only when asked
- Point an agent at the right files with @-mentions instead of pasting
- Give agents reference docs now that Cursor's old @Docs feature is gone

## Why this matters

Without rules, every agent session starts with you retyping "plain HTML, no trackers, our brand colors are..." and then catching the times you forgot. Rules turn your preferences into company policy that every agent follows, local or cloud, today or in six months. It's the same reason a business writes a staff handbook.

## Three kinds of instructions

Cursor reads instructions from several places. Per Cursor's rules docs:

| Type | Where it lives | Who it's for |
|---|---|---|
| `AGENTS.md` | A plain Markdown file in your project's root (or subfolders) | Any agent working in the project. Other tools like Codex and GitHub Copilot read this file too |
| Project rules | `.mdc` files in `.cursor/rules/` | Cursor agents in this project, with fine control over when each applies |
| User rules | Cursor settings, under Customize, then Rules | You, across all projects (for example, "explain things in plain English") |

Team rules also exist on Teams and Enterprise plans. When rules conflict, team rules win, then project rules, then user rules.

:::figure
id: layers
kind: table
eyebrow: Three kinds of instructions
title: Where each kind lives, and who reads it
alt: AGENTS.md is a Markdown file in the project root read by any agent, including Codex and GitHub Copilot. Project rules are .mdc files in .cursor/rules read by Cursor agents in this project, with control over when each applies. User rules live in Cursor settings and cover you across all projects. When rules conflict, team rules win, then project, then user rules.
columns: Type | Where it lives | Who reads it
rows:
  - AGENTS.md | Project root, in Git | Any agent, Codex and Copilot too
  - Project rules | .cursor/rules/*.mdc | Cursor agents, this project
  - User rules | Cursor settings | You, every project
takeaway: "Start with AGENTS.md. Conflicts: team, then project, then user rules win."
source: Lesson 3, Three kinds of instructions. Cursor rules docs
:::

**Start with `AGENTS.md`.** It's plain text, it travels with your project in Git, and other agents read it as well, so you write your policy once. Use project rules when you need something only for certain files.

## Write your AGENTS.md

Keep it short and concrete. Cursor recommends staying under 500 lines and adding a rule when an agent repeats a mistake, not for every possible edge case. A good starting point:

```text
# Rolling Ledger: rules for agents

## About the business
Monthly bookkeeping service for independent food truck owners in the US.
Audience reads on phones between services. Tone: warm, plain, no jargon.

## How we build
- Plain HTML and CSS. No frameworks, no build step.
- Must look right at 375px and 1280px wide.
- Brand: cream background #FFF8EE, text #2B2B2B, accent #2F7D6D.
- Images go in /images, compressed under 250 KB, with alt text.

## Never
- No new third-party scripts, trackers, fonts or external services without asking.
- Never put passwords, API keys or customer data in any file.
- Never commit to main or merge. Work on a branch and open a pull request.
- Don't change pricing or legal text unless the task says so.

## Reference
- Copy and facts: /content
- Product spec: SPEC.md
- Docs for tools we use: /docs-reference
```

The "Reference" section matters. Cursor's docs advise pointing to files instead of copying their contents into rules, so rules don't go stale.

:::figure
id: agents
kind: annotated
eyebrow: Write your AGENTS.md
title: What each section of Rolling Ledger's file does
alt: Rolling Ledger's AGENTS.md has four sections. About the business gives the audience and tone. How we build sets plain HTML and CSS and both widths to check. The Never list bans trackers, secrets in files, and commits to main. Reference points to the content folder and spec instead of copying them in, so the rules don't go stale. Keep it under 500 lines.
lang: text
code: |
  Audience reads on phones between services. [1]
  - Must look right at 375px and 1280px wide. [2]
  - Never commit to main or merge. Work on a branch. [3]
  - Copy and facts: /content [4]
notes:
  - title: About the business
    text: Who reads it, and the tone.
  - title: How we build
    text: A check the agent can run.
  - title: Never
    text: The policy lines every agent must keep.
  - title: Reference
    text: Point to files, don't copy them in.
takeaway: Under 500 lines. Add a rule when an agent repeats a mistake.
source: Lesson 3, Write your AGENTS.md
:::

## Project rules for specific situations

For rules that should apply only sometimes, create a project rule. Type `/create-rule` in the agent chat and describe it, or go to Customize, then Rules, then Add Rule. Cursor saves it as an `.mdc` file in `.cursor/rules/` with a short header. Plain `.md` files in that folder are ignored, because they lack the header.

The header decides when the rule applies:

:::figure
id: apply
kind: picker
eyebrow: Project rules
title: When should this rule apply?
alt: A project rule's header decides when it applies. Always Apply covers every chat, such as a company-wide never list. Apply Intelligently uses a description the agent matches to the task, such as writing customer-facing copy. Apply to Specific Files uses globs such as content/**/*.md. Apply Manually runs only when you @-mention it, like a launch-day checklist.
question: How often should agents see this rule?
options:
  - name: Always Apply
    tag: alwaysApply true
    when: Every chat
    text: A company-wide never list
  - name: Apply Intelligently
    tag: description
    when: The task matches the description
    text: '"Writing customer-facing copy"'
  - name: Specific Files
    tag: globs
    when: A matching file is in play
    text: content/**/*.md for copy style
  - name: Apply Manually
    tag: '@-mention'
    when: Only when you ask
    text: A launch-day checklist
source: Lesson 3, Project rules
:::

| Setting | Applies when | Example |
|---|---|---|
| Always Apply (`alwaysApply: true`) | Every chat | Company-wide "never" list |
| Apply Intelligently (`description`) | The agent decides the description matches the task | "Writing customer-facing copy" |
| Apply to Specific Files (`globs`) | A matching file is in play | `content/**/*.md` for copy style |
| Apply Manually | Only when you @-mention it | A checklist for launch day |

An example copy-style rule, scoped to your content files:

```text
---
description: Style rules for customer-facing copy
globs: content/**/*.md
alwaysApply: false
---
- Short sentences. Talk to one food truck owner as "you".
- Use "books" or "bookkeeping", never "accounting solutions".
- No prices in copy. Prices live only in content/pricing.md.
- Any claim about taxes ends with: "General information, not tax advice."
```

## Context: point, don't paste

For each task, tell the agent exactly where to look. Type `@` in the agent input and pick a file or folder, for example `@content/faq.md`. Cursor's docs explain the agent then reads that file with its own tools when needed. You can also @-mention a rule to apply it, and past chat transcripts show up in @ search, which helps when you want an agent to continue earlier work.

Good context habits:

:::figure
id: context
kind: compare
eyebrow: Context
title: Point, don't paste
alt: Pasting whole files, dumping the entire project and continuing one long chat for every task gives the agent stale, noisy context. Instead, @-mention the two or three files that matter, attach a screenshot when the problem is visual, and start a new chat for each new task. The agent then reads the files itself with its own tools when needed.
before:
  label: Noisy
  title: Paste everything
  items:
    - Whole files pasted into chat
    - One long chat for every task
after:
  label: Focused
  title: Point at what matters
  items:
    - '@content/faq.md and one or two more'
    - A screenshot for visual problems
    - A new chat per task
source: Lesson 3, Context
:::

- Mention the two or three files that matter, not the whole project.
- Attach a screenshot when the problem is visual.
- Start a new chat for a new task. Long chats collect stale context and the agent gets worse, not better.

## Docs: what replaced @Docs

Cursor used to index outside documentation sites under an @Docs feature. Cursor removed it in version 3.14.2 in August 2026; a staff member said the agent's ability to find docs had improved enough that a separate index was no longer needed. What to do instead, per Cursor's staff:

:::figure
id: docs
kind: cards
eyebrow: What replaced @Docs
title: Three ways to give agents reference docs
alt: Cursor removed @Docs in version 3.14.2 in August 2026. Instead, put a link to the official guide in your prompt so the agent reads it from the web. Keep a local copy of docs that matter, like your booking tool's embed guide, in a docs-reference folder mentioned in AGENTS.md. And write key facts into a rule if the agent keeps getting the same thing wrong.
items:
  - title: A link in your prompt
    text: '"Use the official guide at [link]."'
    icon: link
  - title: A local copy
    tag: /docs-reference
    text: Embed guides and brand guidelines, named in AGENTS.md.
    icon: folder-open
  - title: A rule
    text: For the fact it keeps getting wrong.
    icon: file-text
takeaway: Downloaded docs can hold text written to trick an agent. Review every change.
source: Lesson 3, Docs
:::

- **Put a link in your prompt.** "Use the official guide at [link] to add a booking widget." The agent can search and read the web.
- **Keep a local copy** of the docs that matter in a `/docs-reference` folder, and mention it in `AGENTS.md`. Good for your booking tool's embed guide or your brand guidelines.
- **Write the key facts into a rule** if the agent keeps getting the same thing wrong.

Cursor also has a plugins marketplace that bundles MCP servers, skills and subagents. A plugin can give an agent proper access to a tool you use. Install only from publishers you trust, and give each plugin only the access the job needs.

:::warning
Rules files are committed to your repository and read by every agent and anyone with repo access. Never put passwords, API keys, client names or financial details in `AGENTS.md`, `.cursor/rules` or any reference doc. Also be wary of instructions inside downloaded docs or web pages: an agent can be tricked by text written to manipulate it, which is one more reason you review every change.
:::

:::try-it
Open your project in Cursor and type `/create-rule` followed by: "Always write in plain US English for non-technical readers and explain any technical term in one sentence." Look at the `.mdc` file it creates and check which application setting it chose.
:::

:::checkpoint
Q: You want every agent, in Cursor and in other tools, to know your "never commit to main" policy. Where should it go?
- [ ] In a user rule in your Cursor settings
- [x] In `AGENTS.md` at the project root, committed to the repository
- [ ] In an @Docs index of your company handbook
Why: `AGENTS.md` lives with the project and is read by Cursor and other coding agents, while user rules only cover you in Cursor, and @Docs has been removed.
:::

:::takeaways
- `AGENTS.md` is your handbook for every agent; project rules handle special cases.
- Rule settings decide when they apply: always, intelligently, by file, or manually.
- @-mention the files that matter instead of pasting; start fresh chats for new tasks.
- @Docs is gone: use links, a local docs folder, or rules instead.
:::

## Go deeper

- [Rules](https://cursor.com/docs/rules) - project rules, user rules, team rules and AGENTS.md
- [Cursor 3.14.2 sunsetting @Docs](https://forum.cursor.com/t/cursor-3-14-2-sunsetting-docs/167423) - staff explanation and recommended alternatives
- [Agent overview](https://cursor.com/docs/agent/overview) - how the agent searches, reads and uses context
- [Cursor 3.0 changelog](https://cursor.com/changelog/3-0) - plugins, MCP and past chats in @-mention search
