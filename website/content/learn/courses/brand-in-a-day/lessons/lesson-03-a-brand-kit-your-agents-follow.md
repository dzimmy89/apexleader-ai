---
module: 1
lesson_number: 3
course: brand-in-a-day
template: v2
---

# Lesson 3: A Brand Kit Your Agents Follow

:::key-concept
A brand kit is one folder: your voice guide, logo files, colors, fonts and a few templates. The trick is not making it, it's wiring it in so every agent reads it before it writes or designs: as Project knowledge in Claude, as a skill, and through a CLAUDE.md or AGENTS.md file in your code.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Brand in a Day · Lesson 3 of 3
title: From pasting "our blue" into every chat to on-brand by default
alt: Founders who paste use a friendly tone and our blue into every chat get inconsistent work. The lesson builds one text-first brand folder with BRAND.md as the entry point, defines colors and fonts as exact values with contrast checked, wires the kit into a Claude Project, a Claude skill and CLAUDE.md or AGENTS.md, and adds social templates agents fill with words.
start:
  title: '"Use our blue"'
  text: Pasted into every chat.
steps:
  - title: One brand folder
    text: BRAND.md first
  - title: Exact values
    text: Hex, fonts, contrast
  - title: Wire it in
    text: Project, skill, CLAUDE.md
end:
  big: By default
  text: On-brand drafts, so review time goes to substance.
source: Brand in a Day, Lesson 3
:::

## What you'll be able to do

- Assemble a brand kit folder with a clear, agent-readable structure
- Define colors and fonts as exact values, with contrast that passes accessibility checks
- Load the kit into a Claude Project, package it as a Claude skill, and reference it from CLAUDE.md or AGENTS.md
- Create two or three social templates that keep posts on-brand without a designer

## Why this matters

You'll soon have agents drafting posts, emails, proposals and pages. Each one starts from zero unless you hand it your brand. Founders who paste "use a friendly tone and our blue" into every chat get inconsistent work and waste time correcting it. Founders who wire the kit in once get on-brand drafts by default, and spend their review time on substance.

## The kit: one folder, plain files

Keep it simple and text-first. Agents read text far more reliably than PDFs of brand books.

```text
brand/
  BRAND.md            the one-page summary every agent reads first
  voice-guide.md      from Lesson 1
  colors.md           names, hex values, where each is used
  type.md             fonts and sizes
  logo/
    logo.svg          primary, vector
    logo-dark.svg     for dark backgrounds
    logo-mark.png     square mark, 512 x 512, transparent
    favicon.png
  templates/
    social-quote.html
    social-announcement.html
  examples/
    good-post-1.md    real examples you approved
    good-email-1.md
```

`BRAND.md` is the entry point. Keep it under a page:

:::figure
id: folder
kind: org
eyebrow: The kit
title: One folder, with BRAND.md read first
alt: The brand folder is text-first. BRAND.md is the one-page summary every agent reads first. It points to the voice guide from Lesson 1, colors and type as exact values, the logo folder with SVG and PNG files, templates for social posts, and examples of real posts and emails you approved.
top:
  title: BRAND.md
  text: The one page every agent reads first
  icon: file-text
nodes:
  - name: voice-guide.md
    role: From Lesson 1
  - name: colors.md, type.md
    role: Exact values
  - name: logo/
    role: SVG and PNG files
  - name: templates/
    role: Social layouts
  - name: examples/
    role: Posts you approved
takeaway: Agents read text far more reliably than PDF brand books.
source: Lesson 3, The kit
:::

```text
# Rolling Ledger brand, read this first
Who we are: monthly bookkeeping for independent food truck owners.
Voice: see voice-guide.md. Short version: plain, warm, practical, honest.
Colors: see colors.md. Primary Ink #1F2A37, Accent Coral #E8664A, Background Cream #FFF8F0.
Type: headings Fraunces, body Inter (both free from Google Fonts).
Logo: use logo/logo.svg. Never stretch, recolor or add effects. Minimum 24px tall on screen.
Never: invent customer quotes or numbers; use food puns in money or deadline messages;
use stock photos of people in suits.
Approval: every draft that leaves the business goes to the founder first.
```

## Colors and fonts as exact values

"Our coral" means nothing to an agent. A hex code does.

```text
# colors.md
| Name | Hex | Use |
| Ink | #1F2A37 | Body text, headings |
| Coral | #E8664A | Buttons, links, one highlight per design |
| Cream | #FFF8F0 | Page and post backgrounds |
| Sage | #6B8F71 | Secondary accents, icons |
Rules: Coral never used for long text. Text on Cream is always Ink.
```

Check contrast. The web accessibility standard (WCAG) asks for a contrast ratio of at least 4.5:1 for normal-size text. Ask an agent to check every text and background pair you plan to use:

:::figure
id: colors
kind: table
eyebrow: Colors as exact values
title: Rolling Ledger's palette, and where each color goes
alt: Rolling Ledger's colors as exact values. Ink, hex 1F2A37, is for body text and headings. Coral, E8664A, is for buttons, links and one highlight per design, never long text. Cream, FFF8F0, is the page and post background. Sage, 6B8F71, is for secondary accents and icons. Text on Cream is always Ink. Check every text and background pair against WCAG's 4.5 to 1.
columns: Name | Hex | Use
rows:
  - 'Ink | #1F2A37 | Body text, headings'
  - 'Coral | #E8664A | Buttons, links, one highlight'
  - 'Cream | #FFF8F0 | Backgrounds'
  - 'Sage | #6B8F71 | Secondary accents, icons'
takeaway: Normal text needs 4.5:1 contrast. Have an agent check every pair.
source: Lesson 3, colors.md
:::

```text
Read brand/colors.md. Calculate the contrast ratio for every text color on every
background color. Mark each pair pass or fail for normal text (4.5:1) and large text (3:1).
Suggest the smallest change to any failing color that makes it pass, keeping its character.
```

For fonts, pick from a free library like Google Fonts so every tool and agent can use them without license questions. Two fonts is plenty: one for headings, one for everything else.

## Wire it in, three ways

:::figure
id: wire
kind: cards
eyebrow: Wire it in, three ways
title: Where the kit lives, and what each place reaches
alt: Wire the kit in three ways. A Claude Project holds the folder as project knowledge with standing instructions, for everyday writing inside that project. A Claude skill loads automatically in any chat whenever the task matches its description. And CLAUDE.md or AGENTS.md in your website repo imports the kit into every coding session, with changes made through pull requests.
items:
  - title: Claude Project
    tag: Inside one project
    text: Knowledge plus standing instructions.
    icon: folder
  - title: Claude skill
    tag: Any chat
    text: Loads when the task matches.
    icon: sparkles
    key: true
  - title: CLAUDE.md or AGENTS.md
    tag: Every coding session
    text: Changed through pull requests.
    icon: code
source: Lesson 3, Wire it in
:::

### 1. A Claude Project for everyday writing

Projects keep files and standing instructions together, and they're available on every Claude plan (free accounts have a limit on how many). Create a project called "[Business] brand desk," upload everything in `brand/` as project knowledge, and set project instructions:

```text
You write and review content for Rolling Ledger.
Before writing anything, follow BRAND.md and voice-guide.md in project knowledge.
Use only facts, prices and quotes found in project knowledge; otherwise write [CHECK].
End every draft with: "Brand check:" and list any rule you weren't sure about.
You draft. The founder approves and sends. Never say a draft has been sent or posted.
```

On Team and Enterprise plans you can share the project with others; on individual plans it's yours alone.

### 2. A Claude skill that travels

A skill is a folder with a `SKILL.md` file (a name, a description of when to use it, then instructions) plus any supporting files. Claude loads it automatically when the task matches the description, in any chat, not just one project. Skills are available on Free, Pro, Max, Team and Enterprise plans and need code execution turned on in settings. To add one, zip the folder and upload it under Customize, Skills.

```text
---
name: rolling-ledger-brand
description: Use whenever writing, editing or designing anything for Rolling Ledger,
  including posts, emails, web copy, proposals and images.
---
# Rolling Ledger brand
1. Read BRAND.md, then voice-guide.md and colors.md in this folder.
2. Write in the voice; use exact hex colors and the named fonts.
3. Never invent quotes, numbers or prices. Mark unknowns [CHECK].
4. Finish with a "Brand check" listing any rule you weren't sure about.
```

Put `BRAND.md`, `voice-guide.md` and `colors.md` in the same folder as `SKILL.md` before zipping. Claude Code reads skills too, from `.claude/skills/` in a project.

:::figure
id: skill
kind: annotated
eyebrow: A Claude skill that travels
title: The skill's SKILL.md, line by line
alt: The rolling-ledger-brand skill's description says to use it whenever writing, editing or designing anything for Rolling Ledger, which is how Claude knows when to load it. It reads BRAND.md, then the voice guide and colors. It writes in the voice with exact hex colors and named fonts. It never invents quotes, numbers or prices, marking unknowns, and ends with a brand check.
lang: text
code: |
  description: Use whenever writing or designing for Rolling Ledger. [1]
  1. Read BRAND.md, then voice-guide.md and colors.md. [2]
  3. Never invent quotes, numbers or prices. Mark unknowns [CHECK]. [3]
  4. Finish with a "Brand check" listing rules you weren't sure about. [4]
notes:
  - title: The description
    text: Decides when Claude loads it.
  - title: Read order
    text: The entry point first.
  - title: The never rule
    text: Unknowns flagged, not invented.
  - title: Brand check
    text: Tells you where to look.
source: Lesson 3, A Claude skill
:::

### 3. CLAUDE.md or AGENTS.md in your code

Your website repo from Build the Product and the Site already has a rules file. Copy the `brand/` folder into the repo and point to it. Claude Code supports importing files with `@path`, so one line pulls the kit into every session:

```text
# Brand
- Follow @brand/BRAND.md and @brand/voice-guide.md for all copy.
- Use colors from @brand/colors.md as CSS variables. No other colors.
- Use logo files from /brand/logo only. Never generate a new logo.
```

Cursor and other agents read `AGENTS.md`; write the same lines there with plain file paths. Change the kit through a pull request, like any other change, so you always know which version your agents are using.

## Social templates

You don't need a designer for everyday posts. You need two or three fixed layouts that agents fill with words.

:::figure
id: templates
kind: cards
eyebrow: Social templates
title: Three fixed layouts, agents supply the words
alt: Three social templates fix the look. A quote or tip card, cream background, one sentence in Ink, small logo bottom right. An announcement with a coral band, headline, one line of detail and logo. A photo post with your own photo, a consistent crop and a small logo. Sizes are 1080 square, 1080 by 1350 portrait and 1200 by 630 for link previews.
items:
  - title: Tip card
    tag: 1080 x 1080
    text: Cream, one sentence in Ink, small logo.
    icon: quote
  - title: Announcement
    text: Coral band, headline, one line.
    icon: megaphone
  - title: Photo post
    tag: 1080 x 1350
    text: Your photo, same crop, small logo.
    icon: image
takeaway: The template fixes the look. You approve every post.
source: Lesson 3, Social templates
:::

- **Quote or tip card:** cream background, one sentence in Ink, small logo bottom right.
- **Announcement:** coral band at the top, headline, one line of detail, logo.
- **Photo post:** your own photo with a consistent crop and a small logo.

Have your coding agent build them as simple HTML files at the right size (1080 x 1080 for square, 1080 x 1350 for portrait, 1200 x 630 for link previews) using your exact colors and fonts, then screenshot them to PNG. Or build them in a design tool like Canva with your colors and fonts saved. Either way, the template fixes the look; the agent supplies only the words, and you approve each post before it goes out.

```text
Create brand/templates/social-tip.html: 1080x1080, background Cream, one sentence
in Ink using the heading font at a size that fits three lines, logo-mark.png bottom
right at 80px. Use only values from brand/colors.md and brand/type.md.
Render three examples with these tips: [tip 1], [tip 2], [tip 3]. Save as PNG.
```

:::warning
A brand kit makes drafts faster; it doesn't make them safe to publish unreviewed. Keep the approval rule in every place you wire the kit: agents draft, you approve anything that leaves the business. Don't put client names, private numbers or logins in brand files, since they get copied into many tools.
:::

:::try-it
Write the first three lines of your BRAND.md now: who you are in one sentence, your voice in four words, and one "never" rule. That's the core of the kit.
:::

:::checkpoint
Q: You want every Claude chat, not just one project, to apply your brand rules when you write a post. What's the best fit?
- [ ] Paste the voice guide into each new chat
- [x] Package the kit as a Claude skill with a clear description of when to use it
- [ ] Add the hex codes to your Claude profile name
Why: A skill loads automatically whenever the task matches its description, in any chat. A Project is great for focused work, but its knowledge stays inside that project.
:::

:::takeaways
- One brand/ folder, text-first, with BRAND.md as the entry point.
- Exact values: hex colors, named fonts, logo rules, and contrast checked against 4.5:1.
- Wire it in three ways: Claude Project, Claude skill, and CLAUDE.md or AGENTS.md in your repo.
- Templates fix the look; agents fill in words; you approve every post.
:::

## Go deeper

- [Using skills in Claude](https://support.claude.com/en/articles/12512180) - plans, turning on code execution, and uploading a custom skill
- [Agent Skills standard](https://agentskills.io) - the shared skill format; the Agent Skills and Plugins course splits this kit into voice and design system skills for every coding agent
- [What are Projects?](https://support.claude.com/en/articles/9519177) - project knowledge, instructions and sharing
- [How Claude remembers your project](https://code.claude.com/docs/en/memory) - CLAUDE.md, AGENTS.md and `@path` imports
- [Cursor rules](https://cursor.com/docs/rules) - AGENTS.md and .cursor/rules for Cursor's agents
