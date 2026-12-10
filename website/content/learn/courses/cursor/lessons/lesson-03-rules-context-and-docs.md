---
module: 1
lesson_number: 3
course: cursor
template: v3
checked: 2026-12
needs: cursor/1, claude-code/2
pairs: brand-in-a-day/3, agent-skills/3
---

# Lesson 3: Rules, Context and Docs

:::key-concept
An agent starts every chat knowing nothing about your business. Rules are standing instructions it reads by itself. Context is what you point it at for this one job. Docs are the reference material it looks things up in. Get these three right and you stop repeating yourself.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Grok Build · Lesson 3 of 4
title: From retyping your preferences to company policy agents follow
alt: Without rules, every agent session starts with you retyping plain HTML, no trackers and your brand colours. The lesson writes an AGENTS.md, adds Grok Build project rules with the right apply setting, points agents at files with @-mentions instead of pasting, and replaces the removed @Docs feature with links, a local docs folder and rules. You finish with a staff handbook every agent reads.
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
source: Grok Build, Lesson 3
:::

## What you'll be able to do

- Write an `AGENTS.md` file and a Grok Build project rule
- Choose when a rule applies: always, for certain files or only when asked
- Point an agent at the right files with @, not by pasting
- Give agents reference docs, now that the old @Docs feature is gone

## Before you start

You need:

- Grok Build with a project folder open, as in Lesson 1
- Your brand colors and a short list of things you never want an agent to do
- About 30 minutes

## Why this matters

Without rules, every session starts with you retyping "plain HTML, no trackers, our brand colors are..." Then you catch the times you forgot.

Rules turn your wishes into company policy that every agent follows, today or in six months. It is why a business writes a staff handbook.

## Three kinds of instructions

Grok Build reads instructions from several places.

| Type | Where it lives | Who it's for |
|---|---|---|
| `AGENTS.md` | A plain Markdown file in your project's root (or subfolders) | Any agent working in the project. Other tools like Codex and GitHub Copilot read this file too |
| Project rules | `.mdc` files in `.cursor/rules/` | Grok Build agents in this project, with fine control over when each applies |
| User rules | Grok Build settings, under Customize, then Rules | You, across all projects (for example, "explain things in plain English") |

The folder is still named `.cursor` after the rename.

Team rules also exist on Team and Enterprise plans. When rules clash, team rules win, then project rules, then user rules.

:::figure
id: layers
kind: table
eyebrow: Three kinds of instructions
title: Where each kind lives, and who reads it
alt: AGENTS.md is a Markdown file in the project root read by any agent, including Codex and GitHub Copilot. Project rules are .mdc files in .cursor/rules read by Grok Build agents in this project, with control over when each applies. User rules live in Grok Build settings and cover you across all projects. When rules conflict, team rules win, then project, then user rules.
columns: Type | Where it lives | Who reads it
rows:
  - AGENTS.md | Project root, in Git | Any agent, Codex and Copilot too
  - Project rules | .cursor/rules/*.mdc | Grok Build agents, this project
  - User rules | Grok Build settings | You, every project
takeaway: "Start with AGENTS.md. Conflicts: team, then project, then user rules win."
source: Lesson 3, Three kinds of instructions. Grok Build rules docs
:::

**Start with `AGENTS.md`.** It is plain text. It travels with your project. Other AI builders read it too, so you write your policy once. Use project rules when you need something only for certain files.

## Step 1: Write your AGENTS.md

Keep it short and concrete. Stay under 500 lines. Add a rule when an agent repeats a mistake, not for every case you can imagine.

1. In your project folder, create a file called `AGENTS.md`.
2. Paste this and replace the details with your own:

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

3. Start a new agent chat and ask: "What are the rules for this project?"

You should see the agent repeat your rules back.

The "Reference" part matters. Point to files. Do not copy what is in them into your rules, or the rules go stale.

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

## Step 2: Add a project rule for one situation

For a rule that should apply only sometimes, create a project rule.

1. In the agent chat, type `/create-rule` and describe the rule.

Grok Build saves it as an `.mdc` file in `.cursor/rules/` with a short header. A plain `.md` file in that folder is ignored, because it has no header.

You should see a new `.mdc` file in `.cursor/rules/`.

The header decides when the rule applies.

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

Here is a rule for writing style that applies only to your content files:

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

2. Open the file and check which setting it chose.

## Step 3: Point, don't paste

For each job, tell the agent exactly where to look.

1. In the agent's typing box, type `@` and pick a file or folder, such as `@content/faq.md`.
2. Add your request and send it.

You should see the agent read that file before it answers.

You can also @-mention a rule to apply it. Past chats show up in @ search too, which helps when you want an agent to carry on earlier work.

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

Good habits:

- Mention the two or three files that matter, not the whole project.
- Attach a screenshot when the problem is visual.
- Start a new chat for a new job. Long chats fill up with old material, and the agent gets worse, not better.

## Step 4: Give agents reference docs

Cursor used to keep its own copy of outside documentation sites, under a feature called @Docs. It was removed in August 2026. Do one of these three things in its place.

:::figure
id: docs
kind: cards
eyebrow: What replaced @Docs
title: Three ways to give agents reference docs
alt: Grok Build removed @Docs in version 3.14.2 in August 2026. Instead, put a link to the official guide in your prompt so the agent reads it from the web. Keep a local copy of docs that matter, like your booking tool's embed guide, in a docs-reference folder mentioned in AGENTS.md. And write key facts into a rule if the agent keeps getting the same thing wrong.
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

- **Put a link in your request.** "Use the official guide at [link] to add a booking widget." The agent can search and read the web.
- **Keep your own copy.** Save the docs that matter in a `/docs-reference` folder and mention it in `AGENTS.md`. This suits your booking tool's setup guide or your brand guide.
- **Write the key facts into a rule** if the agent keeps getting the same thing wrong.

1. Make a `/docs-reference` folder and save one guide you use often in it.

You should see the folder in your project, and a line in `AGENTS.md` that points to it.

Grok Build also has a marketplace of add-ons. An add-on can give an agent proper access to a tool you use. Install only from publishers you trust, and give each one only the access the job needs. In October 2026 a tampered add-on sat in the marketplace for about 11 hours.

:::warning
Rules files are saved with your project. Every agent and every person with access can read them. Never put passwords, secret keys, client names or money details in `AGENTS.md`, `.cursor/rules` or any reference doc. Be wary of instructions inside downloaded docs or web pages. Text can be written to trick an agent. That is one more reason you review every change.
:::

:::try-it
Open your project in Grok Build and type `/create-rule` followed by: "Always write in plain US English for non-technical readers and explain any technical term in one sentence." Look at the `.mdc` file it creates and check which setting it chose.
:::

## If it goes wrong

- **The agent ignores a rule.** Check the file ends in `.mdc` and has a header. Check which setting it uses.
- **The agent ignores AGENTS.md.** The file must be in the project's top folder, with that exact name.
- **Rules clash.** Team rules win, then project rules, then user rules. Remove the copy you do not need.
- **The agent used out-of-date docs.** Put the link in your request, or update your saved copy.

:::checkpoint
Q: You want every agent, in Grok Build and in other tools, to know your "never commit to main" policy. Where should it go?
- [ ] In a user rule in your Grok Build settings
- [x] In `AGENTS.md` at the project root, committed to the repository
- [ ] In an @Docs index of your company handbook
Why: `AGENTS.md` lives with the project and is read by Grok Build and other coding agents, while user rules only cover you in Grok Build, and @Docs has been removed.
:::

:::takeaways
- `AGENTS.md` is your handbook for every agent. Project rules handle special cases.
- A rule's setting decides when it applies: always, by the agent's judgment, by file or by hand.
- Use @ to point at the files that matter. Start a fresh chat for a new job.
- @Docs is gone. Use links, your own docs folder or rules.
:::

## Go deeper

- [Rules](https://docs.grok.com/build/agents-window/help/customization/rules) - project rules, user rules, team rules and AGENTS.md
- [Cursor 3.14.2 sunsetting @Docs](https://forum.cursor.com/t/cursor-3-14-2-sunsetting-docs/167423) - the staff explanation and what to do now
- [Grok Build help](https://docs.grok.com/build/agents-window/help) - how the agent searches, reads and uses your files
- [Grok Build changelog](https://grok.com/product/build/changelog) - recent changes
