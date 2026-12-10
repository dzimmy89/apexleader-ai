---
module: 1
lesson_number: 3
course: brand-in-a-day
template: v3
---

# Exercise 3: Assemble Your Brand Kit and Wire It Into Your Agents

:::key-concept
At the end your `brand` folder is complete, and your AI helpers read it in three places: a Claude Project, a Claude skill and your website project. A fresh chat then writes a post that fits your brand with no extra help from you.
:::

**Time:** 35 minutes · **You'll need:** a Claude account, your voice guide (Exercise 1) and logo files (Exercise 2), your AI builder and website project from Build the Product and the Site (optional but best) · **Builds on:** Lesson 3

## Warm-up

:::checkpoint
Q: Your coral accent on cream scores a 2.9:1 contrast ratio. Where can you still use it?
- [ ] For body text, since it's your brand color
- [x] For buttons with dark text or large decorative shapes, but not for normal-size text
- [ ] Nowhere; delete it from the palette
Why: Normal text needs at least 4.5:1 under WCAG. A color that fails can still work for shapes or backgrounds, as long as text on it passes.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a voice guide and logo files. You finish with a complete brand folder, BRAND.md, voice guide, colors, type, logo files and two templates, every text pair passing 4.5 to 1 contrast, the kit wired into a Claude Project, a skill and your repo's rules file with the approval rule in each, and a fresh chat producing an on-brand draft unprompted.
before:
  label: Where you start
  title: Two files and a logo
  items:
    - voice-guide.md
    - brand/logo
after:
  label: What you'll have
  title: A kit agents follow
  items:
    - BRAND.md, colors, type, templates
    - Contrast checked
    - Project, skill and repo, wired
    - An on-brand draft, unprompted
source: Exercise 3
:::

1. **Fill the folder.** Check that `brand/` holds `voice-guide.md` and the `logo/` folder. Then, in your brand Project, ask Claude to draft the rest:

    ```text
    Using my voice guide and logo files, draft:
    1. colors.md: a table of 3 to 5 colors (name, hex, use) based on my logo colors,
       plus two rules for using them.
    2. type.md: one heading font and one body font from Google Fonts that fit my voice,
       with sizes for web and social.
    3. BRAND.md: under one page. Who we are, voice in four words, colors, fonts,
       logo rules, three "never" rules, and the approval rule
       "every draft that leaves the business goes to the founder first."
    ```

    Edit each file. Save them into `brand/`.

2. **Check the colors can be read.** Contrast is how well text stands out from its background. Paste:

    ```text
    Read colors.md. Calculate the contrast ratio for each text color on each background.
    Mark pass or fail for normal text (4.5:1) and large text (3:1). Suggest the smallest
    change that makes any failing pair I need pass.
    ```

    Update `colors.md` with the fixes. Add a line that says which pairs are allowed for text.

3. **Add it to a Claude Project.** In your "[Business] brand desk" Project, upload every file in `brand/`. Set the project instructions:

    ```text
    You write and review content for [Business]. Before writing, follow BRAND.md and
    voice-guide.md. Use only facts, prices and quotes in project knowledge; otherwise
    write [CHECK]. End each draft with "Brand check:" listing rules you were unsure about.
    You draft; the founder approves and sends. Never claim something was sent or posted.
    ```

4. **Package a skill.** A skill is a folder of instructions Claude loads when a task calls for it. Create a folder named `[business]-brand`, in lowercase with hyphens. Ask Claude to write its `SKILL.md`: a name that matches the folder, a description that starts "Use whenever writing, editing or designing anything for [Business]", and four short steps. Copy `BRAND.md`, `voice-guide.md` and `colors.md` into the folder. Zip it. Upload it in Claude under Customize, then Skills. Turn on code execution in Settings, Capabilities if asked. Switch the skill on.

5. **Add it to your website project.** Ask your AI builder:

    ```text
    On a new branch: copy my brand/ folder into the repo. Add to CLAUDE.md
    (and AGENTS.md if present) a "Brand" section: follow brand/BRAND.md and
    brand/voice-guide.md for all copy; use colors from brand/colors.md as CSS
    variables and no other colors; use logos from brand/logo only.
    Update styles.css to use those CSS variables. Open a pull request with
    before and after screenshots. Don't merge.
    ```

    Review and approve it yourself.

6. **Build two social templates.** Ask your AI builder, or use a design tool:

    ```text
    Create brand/templates/social-tip.html (1080x1080) and
    brand/templates/social-announcement.html (1080x1350) using only brand/colors.md,
    brand/type.md and brand/logo. Render each with sample text to PNG and show me.
    ```

7. **Run the blind test.** Open a brand-new Claude chat outside the Project. Ask: "Write a LinkedIn post announcing that [Business] now offers [something]." Add no other instructions.

    You should see a post that follows `BRAND.md`. If it misses, fix the file that caused the miss.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 35 minutes, step by step
alt: Have Claude draft colors.md, type.md and BRAND.md, then edit them. Check contrast for every pair and fix failures. Load the folder into a Claude Project with instructions. Package it as a skill. Wire it into your repo on a branch with a pull request you merge. Build two social templates. Finally run the blind test in a fresh chat.
steps:
  - title: Fill the folder
    time: 6 min
  - title: Check contrast
    time: 3 min
  - title: Claude Project
    time: 4 min
    who: you
  - title: Package a skill
    time: 5 min
    who: you
  - title: Wire into the repo
    text: Pull request, you merge
    time: 7 min
    who: agent
  - title: Templates, blind test
    time: 10 min
source: Exercise 3, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **The blind test ignores your brand.** The skill is off, or its description is vague. Switch it on and start the description with "Use whenever writing".
- **Your accent color fails for text.** Keep it for buttons and shapes. Use your dark color for words.
- **You have no website project yet.** Skip step 5. The Project and the skill are enough for now.

## Done when

- [ ] brand/ contains BRAND.md, voice-guide.md, colors.md, type.md, logo/ files and two templates
- [ ] Every text and background pair you use passes 4.5:1, or is marked large-text only
- [ ] The kit is in a Claude Project with instructions, uploaded as an enabled skill, and referenced from your repo's rules file
- [ ] Every place the kit is wired includes the rule that the founder approves anything that leaves the business
- [ ] A fresh chat produced an on-brand draft with no extra instructions from you

:::figure
id: result
kind: checklist
eyebrow: What step 7 checks
title: The blind test, scored against BRAND.md
alt: In a fresh chat outside the Project, ask for a LinkedIn post with no extra instructions and score it against BRAND.md. The skill loaded on its own. The post is in the voice and uses words from the use list. It invents no quotes, numbers or prices, marking unknowns. And it ends with a brand check. Fix whichever file caused any miss.
items:
  - status: pass
    title: The skill loaded on its own
  - status: pass
    title: In the voice, using your words
  - status: pass
    title: No invented quotes, numbers or prices
    text: Unknowns marked [CHECK]
  - status: check
    title: A brand check at the end
    text: Fix the file behind any miss
source: Exercise 3, step 7
:::

A patio builder's kit is small: logo, two colors, the voice guide and a template for before-and-after job photos.

:::coached
**For 1-on-1 coaching clients.** Turn the kit into a working content desk.

1. Write five real posts for the next two weeks with the skill, rendered through your templates, and keep a log of every edit you had to make.
2. Turn the three most common edits into new rules in BRAND.md or the voice guide, then regenerate one post to confirm the rules work.
3. Write a one-paragraph "brand changes" policy: who can change the kit, how (pull request), and how agents get the new version.

**Bring to your session:** the brand/ folder, the five posts with your edit log, and the change policy.

**Your coach will:**
- Review the posts side by side for consistency in look and voice
- Check every place the kit is wired for missing approval rules or private data
- Plan which department agents (marketing, sales) get the kit first in the Run the Business stage
:::
