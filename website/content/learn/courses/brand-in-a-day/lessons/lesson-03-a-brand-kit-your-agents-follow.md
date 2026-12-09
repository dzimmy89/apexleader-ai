---
module: 1
lesson_number: 3
course: brand-in-a-day
template: v3
checked: 2026-12
needs: brand-in-a-day/1, brand-in-a-day/2
pairs: claude-for-founders/2, agent-skills/1
---

# Lesson 3: A Brand Kit Your Agents Follow

:::key-concept
A brand kit is one folder. It holds your voice guide, logo files, colors, fonts and a few templates. Making it is the easy part. The trick is to set it up so every AI tool reads it before it writes or designs. Start with a Claude Project. Two more ways come later in this lesson and are optional.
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

- Put together a brand kit folder that AI can read
- Write your colors and fonts as exact values that are easy to read on screen
- Load the kit into a Claude Project, so drafts come out on brand
- Make two or three social templates that keep posts on brand without a designer

## Before you start

You need:

- Your voice guide from Lesson 1 and your logo files from Lesson 2
- A Claude account
- About an hour

## Why this matters

Each AI tool starts from zero unless you hand it your brand.

Founders who type "use a friendly tone and our blue" into every chat get uneven work and waste time fixing it. Founders who set up the kit once get on-brand drafts every time. They spend their review time on what the draft says.

## Step 1: Make the folder

Keep it simple and use plain text files. AI reads text far more reliably than a PDF brand book.

1. On your computer, make a folder called `brand` with this layout:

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

2. Create `BRAND.md`. It is the front door. Keep it under a page.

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

3. Paste this in and replace the sample with your own details:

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

You should have a `brand` folder with your voice guide, your logo files and a one-page `BRAND.md`.

## Step 2: Write colors and fonts as exact values

"Our coral" means nothing to AI. A hex code does. A hex code is the six-character name of one exact color, such as #E8664A.

1. Create `colors.md` like this:

```text
# colors.md
| Name | Hex | Use |
| Ink | #1F2A37 | Body text, headings |
| Coral | #E8664A | Buttons, links, one highlight per design |
| Cream | #FFF8F0 | Page and post backgrounds |
| Sage | #6B8F71 | Secondary accents, icons |
Rules: Coral never used for long text. Text on Cream is always Ink.
```

2. Check that your text is easy to read on its background. The web standard asks for a contrast of at least 4.5 to 1 for normal text.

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

3. Attach `colors.md` to a Claude chat and paste this:

```text
Read brand/colors.md. Calculate the contrast ratio for every text color on every
background color. Mark each pair pass or fail for normal text (4.5:1) and large text (3:1).
Suggest the smallest change to any failing color that makes it pass, keeping its character.
```

You should see each pair marked pass or fail.

4. Fix any pair that fails.
5. Pick two fonts from a free library such as Google Fonts: one for headings and one for everything else. Write them in `type.md`.

## Step 3: Load the kit into a Claude Project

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

A Project keeps files and standing instructions together. Projects are on every Claude plan.

1. In Claude, create a project. Call it "[Business] brand desk".
2. Upload everything in your `brand` folder as project knowledge.
3. Paste this into the project instructions:

```text
You write and review content for Rolling Ledger.
Before writing anything, follow BRAND.md and voice-guide.md in project knowledge.
Use only facts, prices and quotes found in project knowledge; otherwise write [CHECK].
End every draft with: "Brand check:" and list any rule you weren't sure about.
You draft. The founder approves and sends. Never say a draft has been sent or posted.
```

4. In the project, ask for a short social post about your business.

You should see a draft in your voice that ends with a "Brand check" line.

For most one-person businesses, this is enough. Do all your writing in this project.

## Step 4: Make social templates

You do not need a designer for everyday posts. You need two or three fixed layouts that AI fills with words.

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

- **Quote or tip card.** Cream background, one sentence in Ink, small logo at the bottom right.
- **Announcement.** Coral band at the top, a headline, one line of detail and the logo.
- **Photo post.** Your own photo with the same crop each time and a small logo.

The easy route is a design tool such as Canva. Save your colors and fonts there and build each layout once.

If you already use Claude Code, it can build them as files. Paste this in your site's folder:

```text
Create brand/templates/social-tip.html: 1080x1080, background Cream, one sentence
in Ink using the heading font at a size that fits three lines, logo-mark.png bottom
right at 80px. Use only values from brand/colors.md and brand/type.md.
Render three examples with these tips: [tip 1], [tip 2], [tip 3]. Save as PNG.
```

You should have two or three layouts ready to reuse.

The template fixes the look. AI supplies only the words. You approve each post before it goes out.

## Optional: a skill that works in every chat

A Project's knowledge stays inside that project. A **skill** is a folder of instructions that Claude loads by itself whenever the job matches, in any chat.

Skills work on every Claude plan. You need code execution turned on in settings.

1. Make a new folder. Copy in `BRAND.md`, `voice-guide.md` and `colors.md`.
2. Add a file called `SKILL.md` with this text:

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

3. Zip the folder. In Claude, upload it under Customize, Skills.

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

The Agent Skills course covers this in depth.

## Optional: point your website's AI builder at the kit

If you built a site in Build the Product and the Site, your project already has a rules file called `CLAUDE.md`.

1. Copy the `brand` folder into your site's folder.
2. Add these lines to `CLAUDE.md`:

```text
# Brand
- Follow @brand/BRAND.md and @brand/voice-guide.md for all copy.
- Use colors from @brand/colors.md as CSS variables. No other colors.
- Use logo files from /brand/logo only. Never generate a new logo.
```

Grok Build and other tools read a file called `AGENTS.md`. Write the same lines there with plain file paths.

:::warning
A brand kit makes drafts faster. It does not make them safe to publish unread. Keep the approval rule everywhere you put the kit: AI drafts, and you approve anything that leaves the business. Do not put client names, private numbers or logins in brand files. They get copied into many tools.
:::

:::try-it
Write the first three lines of your BRAND.md now: who you are in one sentence, your voice in four words and one "never" rule. That is the heart of the kit.
:::

## If it goes wrong

- **Drafts ignore the voice guide.** Check that the files were uploaded to the project and that the instructions name them.
- **Claude uses a color you never chose.** Add "No other colors" to `BRAND.md`.
- **The skill never loads.** Make its description say plainly when to use it. Check that code execution is on.
- **Your kit is out of date in one place.** Keep one master folder. Upload it again after each change.

:::checkpoint
Q: You want every Claude chat, not just one project, to apply your brand rules when you write a post. What's the best fit?
- [ ] Paste the voice guide into each new chat
- [x] Package the kit as a Claude skill with a clear description of when to use it
- [ ] Add the hex codes to your Claude profile name
Why: A skill loads automatically whenever the task matches its description, in any chat. A Project is great for focused work, but its knowledge stays inside that project.
:::

:::takeaways
- One `brand` folder of plain text files, with BRAND.md as the front door.
- Exact values: hex colors, named fonts, logo rules and contrast checked at 4.5 to 1.
- Start with a Claude Project. Add a skill or a CLAUDE.md line when you need them.
- Templates fix the look. AI fills in the words. You approve every post.
:::

## Go deeper

- [Using skills in Claude](https://support.claude.com/en/articles/12512180) - plans, turning on code execution and uploading your own skill
- [Agent Skills standard](https://agentskills.io) - the shared format. The Agent Skills and Plugins course splits this kit into voice and design skills.
- [What are Projects?](https://support.claude.com/en/articles/9519177) - project knowledge, instructions and sharing
- [How Claude remembers your project](https://code.claude.com/docs/en/memory) - CLAUDE.md, AGENTS.md and `@path` imports
- [Cursor rules](https://cursor.com/docs/rules) - AGENTS.md for Grok Build
