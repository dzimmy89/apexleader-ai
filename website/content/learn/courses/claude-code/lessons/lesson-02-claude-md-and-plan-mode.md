---
module: 1
lesson_number: 2
course: claude-code
template: v3
checked: 2026-12
needs: claude-code/1
pairs: cursor/3, brand-in-a-day/3
---

# Lesson 2: CLAUDE.md and Plan Mode

:::key-concept
CLAUDE.md is a short file of rules in your project. Claude Code reads it at the start of every session. Plan mode makes Claude write a plan before it touches any file. Together they turn "build me something" into "build it my way, after I have approved the plan".
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude Code · Lesson 2 of 5
title: From re-explaining every session to rules and an approved plan
alt: Without CLAUDE.md you re-explain your business and rules every session, and without plan mode Claude may build the wrong thing quickly. The lesson creates a CLAUDE.md with /init, trims it to short checkable rules, and uses plan mode to get a plan you approve, edit or reject before any file changes. You end with work built your way, after you approved the approach.
start:
  title: Re-explain everything, every time
  text: And Claude may build the wrong thing fast.
steps:
  - title: /init a CLAUDE.md
    text: Then cut it to sharp rules
  - title: Plan mode
    text: Research and a plan, no edits
  - title: Approve or push back
    text: Read it like a contractor's quote
end:
  big: Your way
  text: Every session starts with your rules, every build with your OK.
source: Claude Code, Lesson 2
:::

## What you'll be able to do

- Make a CLAUDE.md with one command and trim it into a short, sharp set of rules
- Know which CLAUDE.md file does what
- Get a plan you can read before any file changes
- Approve, change or reject a plan

## Before you start

You need:

- Claude Code working, and the `rolling-ledger-site` folder from Lesson 1
- About 20 minutes

## Why this matters

Each Claude Code session starts fresh. It does not recall your last one.

Without CLAUDE.md, you explain your business, your style and your "never do this" rules every time. One day you will forget one. Without plan mode, Claude may build the wrong thing fast.

Your power as the owner is in two places: setting the rules and approving the plan.

## CLAUDE.md: the handbook for your builder

CLAUDE.md is a plain text file. You write it. Claude follows it.

### Where it lives

| File | Who it covers | Use it for |
| --- | --- | --- |
| `CLAUDE.md` in the project folder | This project, and anyone who works on it | Your business, how the project works, your rules |
| `CLAUDE.md` in the `.claude` folder in your home folder | All your projects, only you | Personal likes, such as "explain changes in plain English" |
| `CLAUDE.local.md` in the project folder | This project, only you | Private notes |

Claude Code also keeps its own notes from your corrections. It calls this auto memory. Type `/memory` to see your CLAUDE.md files and those notes.

:::figure
id: files
kind: cards
eyebrow: Where it lives
title: Three CLAUDE.md files, three scopes
alt: The project CLAUDE.md in the project root is shared through git and holds business context, commands, conventions and rules. The personal file at ~/.claude/CLAUDE.md applies to all your projects and holds preferences like plain-English explanations. CLAUDE.local.md is for this project and just you, kept out of git, for private notes. Run /memory to see them all.
items:
  - title: ./CLAUDE.md
    tag: This project, shared
    text: Business context, commands, conventions, rules. Committed to git.
    icon: folder-git-2
  - title: ~/.claude/CLAUDE.md
    tag: Every project, just you
    text: Personal preferences, like "explain changes in plain English".
    icon: user
  - title: ./CLAUDE.local.md
    tag: This project, just you
    text: Private notes and local test data. Add it to .gitignore.
    icon: lock
takeaway: Run /memory to open them and see auto memory. Run /context to check they loaded.
source: Lesson 2, Where it lives
:::

### Make one in a minute

1. Open your project folder in Claude Code.
2. Type this and press Enter.

```text
/init
```

3. Wait while Claude looks through the project.

You should see a new file called CLAUDE.md in the folder, with what Claude found. If you already had one, Claude suggests changes and does not write over it.

4. Open the file and make it yours. Use the example below.

### What good looks like

Anthropic's advice is clear. Keep it under about 200 lines. Make each rule specific enough to check. Cut anything Claude would do anyway.

For each line, ask: "If I took this out, would Claude make mistakes?"

:::figure
id: good
kind: annotated
eyebrow: What good looks like
title: A founder-sized CLAUDE.md, line by line
alt: The Rolling Ledger CLAUDE.md opens with who the business serves and the voice, then how the project works, plain HTML and CSS with no build step, then specific rules such as never invent testimonials or prices. Exactly one rule is marked IMPORTANT, do not commit or push unless asked. Keep the file under about 200 lines and cut any line Claude would follow anyway.
lang: text
code: |
  Audience: truck owners, busy, not technical, mostly on phones. [1]
  - Plain HTML and CSS, no frameworks, no build step. [2]
  - Never invent testimonials, client names, statistics or prices. [3]
  - Mobile first. Check every page at phone width. [4]
  - IMPORTANT: Do not commit or push unless I ask. [5]
notes:
  - title: Who it's for
    text: Context Claude can't guess from the code.
  - title: How the project works
    text: Stops Claude adding frameworks you never asked for.
  - title: Specific enough to check
    text: A rule you can verify beats "be accurate".
  - title: A check, not a wish
    text: Phone width is something Claude can test.
  - title: One loud rule
    text: Mark one line IMPORTANT. Ten marked means none stand out.
takeaway: For each line ask, would removing this cause Claude to make mistakes?
source: Lesson 2, What good looks like
:::

```text
# Rolling Ledger website

## About the business
Monthly bookkeeping for independent food trucks in the US.
Audience: truck owners, busy, not technical, mostly on phones.
Voice: plain, warm, practical. Short sentences. No accounting jargon.

## How this project works
- Plain HTML and CSS, no frameworks, no build step.
- Pages live in the project root. Shared styles in styles.css.
- Preview: open index.html in a browser.

## Rules
- Explain every change in plain English for a non-developer.
- Never invent testimonials, client names, statistics or prices.
- Never add tracking scripts, analytics or third-party embeds without asking.
- Never put secret keys, passwords or personal data in any file.
- Mobile first. Check every page at phone width.
- IMPORTANT: Do not save or publish my work unless I ask.
```

Tips that matter:

- **Specific beats vague.** "Use 16px or larger body text" works better than "make it readable".
- **One loud rule at most.** Marking one line IMPORTANT helps. Marking ten makes none stand out.
- **Add a rule when Claude repeats a mistake.** Write down what you would have to explain again.
- **Check it loaded.** Type `/context` and look for CLAUDE.md under Memory files.
- **Ask Claude to update it.** "Add a rule to CLAUDE.md: buttons always use our green, #2F7D5B."

CLAUDE.md is guidance. It is not a lock. Claude reads it and tries to follow it. For a rule that must hold every single time, you will use a hook in Lesson 5. A hook is a check that runs by itself.

:::figure
id: rules
kind: checklist
eyebrow: Tips that matter
title: Is your CLAUDE.md pulling its weight?
alt: A five-point check for CLAUDE.md. Rules are specific, such as 16px minimum body text, not make it readable. At most one rule is marked IMPORTANT. A rule is added whenever Claude repeats a mistake. You check it loaded with /context. Anything that must happen every time, such as blocking edits to secrets, needs a hook, because CLAUDE.md is guidance, not a lock.
items:
  - status: pass
    title: Specific beats vague
    text: '"16px minimum body text", not "make it readable"'
  - status: pass
    title: One loud rule at most
    text: IMPORTANT on one line only
  - status: pass
    title: Add a rule when Claude repeats a mistake
    text: Write down what you'd otherwise re-explain
  - status: check
    title: Check it loaded
    text: /context, then Memory files
  - status: fail
    title: Relying on it for must-never-happen rules
    text: That's a hook, in Lesson 5
source: Lesson 2, Tips that matter
:::

## Plan mode: think first, build second

In plan mode, Claude reads your files and writes a plan. It cannot change your files until you approve.

Anthropic suggests four steps: explore, plan, build, save.

:::figure
id: rhythm
kind: flow
eyebrow: Plan mode
title: Explore, plan, implement, commit
alt: Anthropic's four-step rhythm. Claude explores by reading files in plan mode. Claude writes a plan listing files to change, sections and decisions you must make. You approve it, edit it with Ctrl+G, or keep planning. Only then does Claude implement, and the work is committed. Enter plan mode with Shift+Tab, /plan, or the Plan selector in the desktop app or web.
steps:
  - title: Explore
    text: Reads files, changes nothing
    icon: search
  - title: Plan
    text: Files, sections, your decisions
    icon: list-checks
  - title: You approve
    text: Yes, edit with Ctrl+G, or keep planning
    icon: badge-check
    who: you
  - title: Implement
    text: Auto mode or approve each edit
    icon: hammer
  - title: Commit
    text: Lesson 4
    icon: git-commit-horizontal
source: Lesson 2, Plan mode. Claude Code best practices
:::

### Turn it on

- **Desktop app:** choose **Plan** in the mode selector under the typing box.
- **Terminal:** press **Shift+Tab** until the bar at the bottom shows plan mode.
- **Web:** choose **Plan** in the permission mode control.

You should see the word "plan" near the typing box.

### Ask for a plan

Type this:

```text
I want to add a Pricing page with three plans (Starter, Standard, Plus) and a
short FAQ. Read the current site and CLAUDE.md first. Then give me a plan:
which files you'll create or change, the page sections, how it links from the
home page, and anything you need me to decide. Don't write code yet.
```

You should see a written plan and no changed files.

For a bigger job, let Claude ask you questions first:

```text
I want to build [feature]. Interview me one question at a time about what it
should do, who uses it, and edge cases. When we're done, write the spec to SPEC.md.
```

### Approve the plan

When the plan is ready, you get choices like these:

- **Yes, and use auto mode.** Claude builds, with safety checks running behind it.
- **Yes, manually approve edits.** Claude builds, and you review each edit.
- **No, keep planning.** You stay in plan mode and say what to change.

Read the plan like a contractor's quote. Look for three things:

1. Files you did not expect it to touch
2. Features you did not ask for
3. Choices it made for you, such as colors, prices or wording

Push back in plain English: "Don't touch the styles on the home page. Leave prices as placeholders. Skip the newsletter signup."

### When to skip the plan

Planning adds a step. If you can say the change in one sentence, such as fixing a typo, just ask for it.

Plan when the change touches several files, when you are not sure how to do it, or when you do not know the project well.

:::figure
id: when
kind: picker
eyebrow: When to plan
title: Plan it, or just ask for it?
alt: If you can describe the change in one sentence, such as fixing a typo or changing a colour, just ask for it. Use plan mode when the change touches several files, when you are unsure of the approach, or when you don't know the code. For bigger features, let Claude interview you one question at a time and write SPEC.md first.
question: Can you describe the change in one sentence?
options:
  - name: Just ask
    tag: One sentence
    when: A typo, a colour, one line of copy
    text: Planning would only add a step
  - name: Plan mode
    tag: Several files
    when: Several files, an unclear approach, or code you don't know
    text: Read the plan before any edit
  - name: Interview, then plan
    tag: Bigger feature
    when: You know the goal but not the details
    text: Claude asks one question at a time, then writes SPEC.md
source: Lesson 2, When to skip planning
:::

:::try-it
In your project from Lesson 1, type `/init`. Open CLAUDE.md and delete any line that would not change how Claude acts. Then add two rules of your own from the example above.
:::

## If it goes wrong

- **Claude ignores a rule.** Make the rule more specific. Then start a new session, since the file is read at the start.
- **`/init` wrote a very long file.** That is normal. Cut it down. Short files get followed.
- **Claude started building while you wanted a plan.** Stop it. Switch to Plan and ask again.
- **The plan is vague.** Ask: "List every file you will change and what changes in each."
- **You cannot find the file.** Ask Claude: "Where is CLAUDE.md? Show me what is in it."

:::checkpoint
Q: Claude keeps adding made-up customer testimonials to your pages. What's the best fix?
- [ ] Correct it in chat each time it happens
- [x] Add "Never invent testimonials, client names, statistics or prices" to the project CLAUDE.md
- [ ] Switch to a different plan
Why: Claude reads CLAUDE.md at the start of every session. A specific rule there stops the repeat mistake, and you do not have to remember it.
:::

:::takeaways
- CLAUDE.md holds your project rules. `/init` makes it and `/memory` shows it.
- Keep it short and specific. Add a rule each time Claude repeats a mistake.
- Plan mode lets Claude propose before it edits. You approve, change or keep planning.
- Plan for big or unclear changes. Skip the plan for one-sentence fixes.
:::

## Go deeper

- [How Claude remembers your project](https://code.claude.com/docs/en/memory) - where CLAUDE.md lives, /init and auto memory
- [Choose a permission mode](https://code.claude.com/docs/en/permission-modes) - plan mode, auto mode and how to switch
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - explore, plan, build, save, and writing a good CLAUDE.md
