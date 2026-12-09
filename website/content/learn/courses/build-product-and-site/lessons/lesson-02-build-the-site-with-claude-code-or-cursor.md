---
module: 1
lesson_number: 2
course: build-product-and-site
template: v3
checked: 2026-12
needs: claude-code/1, build-product-and-site/1
pairs: claude-code/3, github-for-founders/2
---

# Lesson 2: Build the Site With Claude Code or Grok Build

:::key-concept
You hand your spec to an AI builder. It proposes a plan. You approve. It builds the page and checks its own work. Your job is to set the rules, approve the plan, look at what changed and say "not yet" until the page matches the spec.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 2 of 8
title: From a spec to a page you've checked on your phone
alt: The difference between a good agent-built page and a mess isn't the tool, it's whether you run it like a manager. The lesson picks Claude Code or Grok Build, sets up a project folder with a short rules file, runs the plan, build, verify loop with evidence against the spec, reviews the page, change list and report, and stops, rewinds or restarts when the agent drifts.
start:
  title: SPEC.md
  text: And a blank folder.
steps:
  - title: Standing rules
    text: CLAUDE.md or AGENTS.md
  - title: Plan, build, verify
    text: Evidence, not reassurance
  - title: Review like an owner
    text: Page, changes, report
end:
  big: Built
  text: A hand-coded page that matches the spec, on phone and laptop.
source: Build the Product and the Site, Lesson 2
:::

## What you'll be able to do

- Get a first build session running in a project folder
- Give the builder standing rules, so you do not repeat yourself
- Run the plan, build, check loop on your landing page
- Review changes and go back cleanly when the builder drifts

## Before you start

You need:

- Your SPEC.md from Lesson 1
- Claude Code working in the desktop app. Claude Code Lesson 1 shows you how. It needs a Pro plan ($20 a month) or higher.
- About 45 minutes

## Why this matters

Not long ago, "build me a website" meant hiring someone or fighting a page builder. Now an AI builder can make a clean, fast page in under an hour.

The tool is not what separates a good result from a mess. What matters is whether you run it like a manager: a clear order, a plan you review, proof that it is done, and small changes you can undo.

## Claude Code or Grok Build

Both are AI builders. Both work. This lesson uses Claude Code in the Claude desktop app, since you already have it and it has buttons where others have a blank black window.

:::figure
id: pick
kind: table
eyebrow: Pick one
title: Claude Code or Grok Build for this course
alt: Claude Code is Anthropic's coding agent in the terminal, the Claude desktop app's Code tab, the web and VS Code, needing a Claude Pro or higher plan. It reads CLAUDE.md, and AGENTS.md if there's none. Grok Build is a full editor built around agents with a free plan of limited requests, a built-in browser with Design Mode, and reads AGENTS.md. Both use Shift+Tab for plan mode.
columns: Feature | Claude Code | Grok Build
rows:
  - Feels like | A builder in your folder | An editor with an agent panel
  - Preview | Browser pane, screenshots | Built-in browser, Design Mode
  - Plan mode | Shift+Tab | Shift+Tab
  - Rules file | CLAUDE.md | AGENTS.md
takeaway: Never opened a terminal? Start with the desktop app's Code tab, or Grok Build.
source: Lesson 2, as of October 2026
:::

Grok Build is a second builder that works in much the same way. It was called Cursor until November 30, 2026. If you already use it, every step here has a match. The Grok Build course covers it.

## Step 1: Set up the folder

1. Make one folder for your site. Call it `rolling-ledger-site`, or use your own name.
2. Put your SPEC.md in it.
3. Make a folder inside it called `content`. Put your real words there, in plain text files: the headline, the FAQ, the About text.
4. Make an empty folder inside it called `images`. Lesson 3 fills it.

```text
rolling-ledger-site/
  SPEC.md          (from Lesson 1)
  content/         (your real copy: hero.md, faq.md, about.md)
  images/          (empty for now; Lesson 3 fills it)
```

5. Open the Claude desktop app. Click the **Code** tab. Choose your folder.

You should see your folder name under the typing box.

:::figure
id: folder
kind: org
eyebrow: Set up the project folder
title: Three things in the folder before you start
alt: Before starting the agent, the rolling-ledger-site folder holds three things. SPEC.md from Lesson 1. A content folder with your real copy, hero, FAQ and about. And an empty images folder that Lesson 3 fills. Add a short rules file, CLAUDE.md or AGENTS.md, of about ten lines that the agent reads every session.
top:
  title: rolling-ledger-site/
  text: A dedicated folder, never your home folder
  icon: folder
nodes:
  - name: SPEC.md
    role: From Lesson 1
  - name: content/
    role: hero.md, faq.md, about.md
  - name: images/
    role: Empty until Lesson 3
  - name: AGENTS.md
    role: About ten standing rules
source: Lesson 2, Set up the project folder
:::

## Step 2: Give the builder standing rules

A spec covers one job. A rules file covers how you always work. Claude Code reads a file called CLAUDE.md at the start of every session.

Keep it short. Ten lines is plenty for a landing page.

Type: "Create CLAUDE.md in this folder with these rules, word for word." Then paste:

```text
# How we work on this site
- Read SPEC.md before any change. If a request conflicts with SPEC.md, ask me.
- Plain HTML and CSS. No frameworks, no build step, no npm packages.
- Use copy from /content exactly. Never invent testimonials, prices, numbers or client names.
- Mobile first. Check every change at 375px and 1280px wide.
- After each change: run the page locally, take screenshots, and list what you checked.
- Never add analytics, tracking, cookies or third-party scripts without asking.
- Never put passwords or secret keys in any file.
- Small changes. One section at a time. Tell me which files you changed.
```

You should see a new file called CLAUDE.md in your folder.

Other builders read a file called AGENTS.md. The exercise shows how one file can serve both.

## Step 3: Plan

1. Choose **Plan** in the mode selector under the typing box. In plan mode the builder reads and thinks. It does not change your files.
2. Type:

```text
Read SPEC.md, CLAUDE.md and everything in /content.
Propose a build plan: the files you will create, the order of sections,
and how you will check each "Done when" item in SPEC.md.
List every assumption and every [TODO] you expect. Don't build yet.
```

You should see a written plan and no new files.

3. Read the plan. If something is wrong, fix SPEC.md and ask for a new plan.

## Step 4: Build

Approve the plan. Let the builder make the page.

You should see two new files in your folder: `index.html` and `styles.css`.

## Step 5: Check

Ask for proof, not comfort. Type:

```text
Start a local preview of index.html. Take screenshots at 375px and 1280px.
Go through every "Done when" item in SPEC.md and mark it pass or fail with evidence.
Fix anything that fails, then show me the final screenshots and the list of [TODO]s.
```

You should see screenshots and a pass or fail list.

Without a check it can run, "looks done" is all the builder has to go on, and you become the tester.

:::figure
id: loop
kind: flow
eyebrow: The loop
title: Plan, build, verify
alt: In plan mode the agent reads the spec, rules and content, proposes files, section order and how it will check each done-when item, and lists assumptions, without editing. You fix the spec and approve. It builds index.html and styles.css. Then it starts a local preview, screenshots at 375 and 1280 pixels, marks each done-when item pass or fail with evidence, and fixes failures.
steps:
  - title: Plan
    text: No edits, assumptions listed
    icon: map
    who: agent
  - title: You approve
    text: After fixing the spec
    icon: check
    who: you
  - title: Build
    text: index.html, styles.css
    icon: hammer
    who: agent
  - title: Verify
    text: Screenshots, pass or fail per check
    icon: monitor-check
    who: agent
takeaway: Ask for evidence, not reassurance.
source: Lesson 2, The loop
:::

## Step 6: Review like an owner

You do not need to read code. Read three things.

1. **The page itself**, on your phone and on a laptop. Does it say what the spec says? Would your customer get it in five seconds?
2. **The list of changes.** The app shows which files changed. Look for surprises, such as a file you did not ask for.
3. **The builder's own report.** Pass or fail on each check, with screenshots.

:::figure
id: review
kind: cards
eyebrow: Review like an owner
title: Three things to read, none of them code
alt: You don't need to read code. Read the page itself on your phone and a laptop, asking whether a customer would understand it in five seconds. Read the change list, looking for surprises like a new script tag or a file you didn't ask for. And read the agent's own report, pass or fail on each check with screenshots. Then give feedback in one batch tied to the spec.
items:
  - title: The page
    tag: Phone and laptop
    text: Understood in five seconds?
    icon: smartphone
  - title: The change list
    tag: Look for surprises
    text: A new script tag, an extra file.
    icon: file-diff
    key: true
  - title: The agent's report
    text: Pass or fail per check, with screenshots.
    icon: clipboard-check
source: Lesson 2, Review like an owner
:::

Then give your feedback in one batch, tied to the spec:

```text
Three changes, all in the hero:
1. Headline is too clever. Use the exact headline from content/hero.md.
2. The button must say "Book a free call", per SPEC.md.
3. On 375px the image pushes the button below the fold. Put the button first on mobile.
Re-run the screenshots after.
```

You should see new screenshots with all three fixed.

:::warning
An AI builder can run commands on your computer. Work in a folder made for this project. Do not use your home folder or a folder with tax returns and contracts. Never paste passwords or secret keys into the chat. If a step needs a key, the builder should tell you where to put it, and you put it there yourself.
:::

:::try-it
In your project folder, ask: "Read SPEC.md. Without building anything, tell me the three parts of this spec you find most ambiguous and suggest a fix for each." Add the fixes to SPEC.md.
:::

## If it goes wrong

Builders drift. When yours does, do not argue with it for twenty messages.

- **Stop it.** Click the stop button.
- **Rewind.** Type `/rewind` and pick an earlier point.
- **Start fresh.** Have you corrected it more than twice on the same thing? Start a new session with a sharper request.
- **Fix the spec.** Most drift comes from a gap in SPEC.md.

Rewind is not a backup. In Lesson 4 you put the site on GitHub, so every version is saved for good.

:::figure
id: drift
kind: timeline
eyebrow: When it goes wrong
title: Four moves when the agent drifts
alt: When the agent drifts, don't argue for twenty messages. Stop it with Esc in Claude Code. Rewind with Esc twice or the rewind command to restore an earlier state, or reject changes in Grok Build. If you've corrected it more than twice on the same thing, start a fresh session with a better prompt. And fix the spec, since most drift traces back to a gap there.
items:
  - when: Now
    title: Stop it
    text: Esc
  - when: Then
    title: Rewind
    text: Esc twice, or /rewind
  - when: Corrected twice?
    title: Start fresh
    text: A sharper prompt
    tone: signal
  - when: Always
    title: Fix the spec
source: Lesson 2, When it goes wrong
:::

:::checkpoint
Q: The agent says "The landing page is done and looks great!" What should you ask for next?
- [ ] A more detailed description of the design
- [ ] A second agent to build a competing version
- [x] Screenshots at phone and laptop width plus a pass or fail on each "Done when" item in SPEC.md
Why: "Looks great" is an opinion. Screenshots and a checklist tied to the spec are proof you can review in two minutes.
:::

:::takeaways
- Use one builder and learn it well. Claude Code and Grok Build both plan, preview and read a rules file.
- Put standing rules in CLAUDE.md. Keep them short and specific.
- Plan, build, check. Ask for proof against the spec.
- When the builder drifts: stop, rewind or restart, and fix the spec.
:::

## Go deeper

- [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) - install, sign in and first session
- [Claude Code desktop app](https://code.claude.com/docs/en/desktop) - the Code tab, previews, modes and planning
- [How Claude remembers your project](https://code.claude.com/docs/en/memory) - CLAUDE.md, AGENTS.md and how long they should be
- [Cursor quickstart](https://cursor.com/docs/get-started/quickstart) - the same loop in Grok Build
