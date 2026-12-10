---
module: 1
lesson_number: 4
course: agent-skills
template: v3
checked: 2026-12
needs: agent-skills/1, claude-code/5
pairs: cursor/4, t3-code/4
---

# Lesson 4: Give Your Agent Eyes and Brakes

:::video
id: sk-l4-overview
kind: overview
status: paused
src: /learn/video/agent-skills/sk-l4-overview.mp4
captions: /learn/video/agent-skills/sk-l4-overview.vtt
poster: /learn/video/agent-skills/sk-l4-overview.jpg
transcript: Skills tell your agent how to work. Plugins can also change what it can see and what it's allowed to get away with. Three free ones matter most for a solo founder. A language server plugin lets the agent see errors the moment it makes them, the way a code editor does. The security guidance plugin reviews every change for risky code before you ever see it. And Context7 makes the agent read the current documentation for a tool before it writes code against it, so it stops using last year's instructions. In this lesson you'll install all three on the Rolling Ledger site.
:::

:::key-concept
An AI builder without plugins works like a builder with no level and no inspector. It guesses whether things are straight and whether they are safe. Three plugins fix that. A **language server plugin** gives it **eyes**. It sees errors as it edits. The **security guidance** plugin is the **brakes**. It flags risky changes before they land. **Context7** is the **manual**. It fetches the current instructions for a tool before the builder uses it.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Agent Skills · Lesson 4 of 4
title: From quiet failures to an agent that checks its work
alt: Agent code fails quietly, using outdated instructions for a tool or writing something that works but isn't safe, and you'd only catch it by reading closely. The lesson installs a language server plugin so the agent sees its own errors, the security guidance plugin with your own rules to flag risky edits, and Context7 for current docs, and shows when to turn each off.
start:
  title: Quiet failures
  text: Outdated docs, unsafe code, both look fine.
steps:
  - title: Eyes
    text: A language server plugin
  - title: Brakes
    text: security-guidance plus your rules
  - title: The manual
    text: Context7, current docs
end:
  big: Checked
  text: The close reading done for you, before you review.
source: Agent Skills, Lesson 4
:::

## What you'll be able to do

- Install a language server plugin and see the builder catch its own errors
- Install the security guidance plugin, add your own rules and know what it costs
- Set up Context7, so the builder checks current instructions first
- Know when to turn each one off

## Before you start

You need:

- Claude Code with plugins working (Lesson 1)
- A site or tool project that has some code in it
- About 40 minutes

Some steps use the command line. You can ask Claude Code to run them for you.

## Why this matters

AI-written code goes wrong in two quiet ways.

It uses an old version of a tool's instructions, because that is what it learned. The code looks right and fails.

Or it writes something that works but is not safe, like a form that trusts whatever a visitor types.

You would only catch either by reading the code closely. These plugins do the close reading for you.

:::figure
id: three
kind: cards
eyebrow: Eyes, brakes and a manual
title: Three plugins around one agent
alt: Three plugins give an agent what a builder needs. Eyes are a language server plugin, so it sees errors and connections as it edits. Brakes are the security guidance plugin, which flags risky edits before they land. The manual is Context7, which fetches current docs for a library before the agent uses it.
items:
  - title: Eyes
    tag: Language server
    text: Sees errors and connections as it edits.
    icon: eye
  - title: Brakes
    tag: security-guidance
    text: Flags risky edits before they land.
    icon: shield-alert
    key: true
  - title: Manual
    tag: Context7
    text: Current docs before it uses a library.
    icon: book-open
source: Lesson 4, Eyes, brakes and a manual
:::

## Step 1: Add eyes with a language server plugin

A language server is the part of a code editor that underlines mistakes. Claude Code can use one through a plugin. After each edit, the builder sees the same errors a programmer would see.

Pick the one for your code:

| Your code | Plugin | Also install |
|---|---|---|
| JavaScript or TypeScript, which most websites use | `typescript-lsp` | `npm install -g typescript-language-server typescript` |
| Python | `pyright-lsp` | `npm install -g pyright` |

1. In Claude Code, run:

```text
/plugin install typescript-lsp@claude-plugins-official
```

2. Ask Claude Code to run the "Also install" command from the table.

You should see the builder mention errors it found and fixed after an edit.

There are two installs, not one. The plugin only links Claude Code to the language server. The second command installs the server itself.

:::figure
id: lsp
kind: table
eyebrow: Eyes
title: Two installs, not one
alt: For JavaScript or TypeScript, including plain .js files, install the typescript-lsp plugin and then the server with npm install -g typescript-language-server typescript. For Python, install pyright-lsp and then npm install -g pyright. The plugin only connects Claude Code to the language server, so without the second install it has nothing to talk to.
columns: Your code | Plugin | Also install
rows:
  - JavaScript or TypeScript | typescript-lsp | npm install -g typescript-language-server typescript
  - Python | pyright-lsp | npm install -g pyright
takeaway: Skip the second command and the plugin has nothing to talk to.
source: Lesson 4, Eyes
:::

## Step 2: Add brakes with security guidance

Anthropic's `security-guidance` plugin reviews code the builder writes, in three layers:

1. **Pattern warnings.** Instant, free reminders when an edit matches a known-dangerous pattern, such as a password written into a file.
2. **A review when the builder finishes.** Any serious finding goes back to the builder to fix before you see the answer.
3. **A review when you save to GitHub.** It reads related files to catch problems that span several, like a page that skips the login check.

Install it in Claude Code:

```text
/plugin install security-guidance@claude-plugins-official
```

You should see a security note the next time an edit matches a risky pattern.

It needs a recent Claude Code and Python 3.8 or later on your computer.

### Add your own rules

Write rules for your business in a file called `.claude/claude-security-guidance.md` in your project. For Rolling Ledger:

```markdown
# Rolling Ledger security rules
- The contact form must never store card numbers or bank details.
- Client names and emails never appear in page source, logs or error messages.
- No new third-party scripts on any page without asking first.
```

A patio builder might add: "The quote form never asks for a gate code or alarm code."

Every review sends your changes and these rules to the AI. Never put secrets in this file.

:::figure
id: brakes
kind: timeline
eyebrow: Brakes
title: Three checks before risky code lands
alt: The security guidance plugin checks one change three times. On each edit, an instant, free pattern check matches about 25 dangerous patterns like hardcoded secrets. When the agent finishes, a fast model reviews the diff and sends serious findings back to fix. On commit, a reviewer reads related files for problems across files. Then you review a cleaner change.
items:
  - when: Each edit
    title: Pattern warnings
    text: About 25 patterns. Instant and free.
  - when: Agent finishes
    title: A model reviews the diff
    text: Serious findings go back to fix
  - when: On commit
    title: A reviewer reads related files
    text: Catches problems across files
  - when: Then
    title: You review a cleaner change
    tone: ok
takeaway: A second pair of eyes, not a guarantee. You still review every pull request.
source: Lesson 4, Brakes. security-guidance 2.0.17
:::

### What it costs and when to turn it off

- **It uses your plan.** Layers two and three run extra AI reviews on your Claude sign-in. On a busy day you will notice. Watch your usage for the first week.
- **Several builders in one folder.** Set `ENABLE_STOP_REVIEW=0`, so one builder's review does not trip over another's changes. Keep the save-time review on.
- **Kill switch.** `SECURITY_GUIDANCE_DISABLE=1` turns the whole plugin off.

It is a second pair of eyes, not a guarantee. You still review every pull request before it goes live.

:::figure
id: cost
kind: table
eyebrow: What it costs and when to turn it off
title: Three settings to know
alt: The second and third security review layers use your Claude Code plan, so watch usage for the first week. If several agents share one folder, set ENABLE_STOP_REVIEW=0 so reviews don't trip over each other, and keep the commit review on. SECURITY_GUIDANCE_DISABLE=1 turns the whole plugin off.
columns: Situation | Setting | Effect
rows:
  - A busy first week | None, just watch usage | Reviews use your plan
  - Parallel agents, one folder | ENABLE_STOP_REVIEW=0 | Commit review stays on
  - Turn it all off | SECURITY_GUIDANCE_DISABLE=1 | The kill switch
source: Lesson 4, What it costs
:::

:::video
id: sk-l4-security-guidance
kind: inline
status: paused
src: /learn/video/agent-skills/sk-l4-security-guidance.mp4
captions: /learn/video/agent-skills/sk-l4-security-guidance.vtt
poster: /learn/video/agent-skills/sk-l4-security-guidance.jpg
transcript: Here we ask the agent to add a contact form to the Rolling Ledger site, and it writes the visitor's message straight into the page. The security guidance plugin flags it as a cross-site scripting risk before the agent replies, and the agent fixes it on its own. Then we add our own rule, never store card numbers, and commit it. Every review from now on checks that rule too.
:::

## Step 3: Add the manual with Context7

An AI learned from code written before its training ended. Tools change after that. Context7, made by Upstash, fetches the current instructions for a tool and hands them to the builder before it writes code.

Install it in Claude Code:

```text
/plugin install context7@claude-plugins-official
```

You should see it in your `/plugin` list.

It works without a key. A free key from the Context7 dashboard gives you higher limits. The setup command `npx ctx7 setup --claude` signs you in and creates one.

To use it, add "use context7" to a request:

```text
Add a booking form to the Rolling Ledger site that sends to our form service.
Check the form service's current docs before writing any code. use context7
```

You should see the builder say it fetched the docs before it writes anything.

To make it automatic for one project, add this line to `CLAUDE.md`: "Always use Context7 for library or API documentation, setup or configuration steps."

:::figure
id: ctx7
kind: flow
eyebrow: The manual
title: How Context7 keeps the agent current
alt: Run npx ctx7 setup --claude once, which signs you in, creates a free key and installs a skill. When a job involves a library, such as a booking form for your form service, the skill fetches that library's current, version-specific docs from Context7, or you add use context7 to the request. The agent writes code from those docs instead of what it learned before training ended.
steps:
  - title: npx ctx7 setup --claude
    text: Free key and a skill
    icon: terminal
    who: you
  - title: A job touches a library
    text: A booking form for your form service
    icon: package
  - title: Fetch current docs
    text: Automatic, or "use context7"
    icon: book-open
  - title: Code from today's docs
    text: Not what it learned in training
    icon: code
source: Lesson 4, The manual. Context7 by Upstash
:::

:::video
id: sk-l4-context7
kind: inline
status: paused
src: /learn/video/agent-skills/sk-l4-context7.mp4
captions: /learn/video/agent-skills/sk-l4-context7.vtt
poster: /learn/video/agent-skills/sk-l4-context7.jpg
transcript: Without Context7, the agent writes the booking form using an option the form service renamed months ago, and it fails. With Context7, the agent first looks up the service's current docs, finds the new name, and the form works on the first try. Same request, one extra line: use context7.
:::

## If it goes wrong

- **The builder still misses errors.** The language server itself is not installed. Run the "Also install" command from Step 1.
- **Your usage jumps.** The security reviews use your plan. Turn off the finish-time review with `ENABLE_STOP_REVIEW=0`.
- **Context7 says you hit a limit.** Get the free key from its dashboard.
- **A plugin gets in the way.** Type `/plugin` and switch it off. Switch it back on before your next real build.

:::warning
Each plugin adds something that runs or reads on your behalf. The security plugin sends your code changes to an AI for review. Context7 sends your questions about a tool to Context7's service. Neither should ever see a password or API key. Keep those in `.env` files the builder can't edit, as you set up in Claude Code Lesson 5.
:::

:::try-it
Install `typescript-lsp` and its language server. Ask the agent: "Rename a function in this project and tell me every file the change touches, using the language server." Compare its answer with a plain text search for the same name.
:::

:::checkpoint
Q: You installed the `typescript-lsp` plugin, but the agent still doesn't see errors. What's the likely cause?
- [ ] The plugin only works in Grok Build
- [x] The language server itself isn't installed, so run `npm install -g typescript-language-server typescript`
- [ ] You need a paid plan
Why: The plugin only connects Claude Code to a language server. The server is a separate program you install once.
:::

:::checkpoint
Q: Your agent writes code for a tool that changed its setup last month. What prevents it from using the old instructions?
- [ ] The security guidance plugin
- [x] Context7, which fetches the tool's current docs first
- [ ] A longer prompt
Why: Context7 pulls current, version-specific docs into the agent's context before it writes code, so it doesn't rely on what it learned in training.
:::

:::takeaways
- A language server plugin lets the builder see errors as it edits. Install the server too.
- Security guidance checks edits, finished turns and saves. It takes your own rules in `.claude/claude-security-guidance.md`.
- Its reviews use your plan. Turn off the finish-time review when builders share a folder.
- Context7 fetches current docs. Install the plugin, then add "use context7" to a request.
:::

## Go deeper

- [Claude Code plugins directory](https://github.com/anthropics/claude-plugins-official) - the official plugins, including the language servers
- [security-guidance](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/security-guidance) - layers, settings and privacy
- [typescript-lsp](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp) - setup for JavaScript and TypeScript
- [Context7](https://github.com/upstash/context7) - setup for each agent and how it picks docs
