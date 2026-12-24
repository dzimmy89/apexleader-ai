---
module: 1
lesson_number: 2
course: brand-in-a-day
template: v3
---

# Exercise 2: Make Your Logo Set and Image Style

:::key-concept
At the end your `brand` folder holds a clean logo set, notes on your own design choices, a record of your name checks, and three images in one style with the rules that made them.
:::

**Time:** 40 minutes · **You'll need:** ChatGPT, Codex or the Gemini app (any plan that makes images), an AI builder (Claude Code, Grok Build or Codex) for the logo files, your voice guide from Exercise 1 · **Builds on:** Lesson 2

## Warm-up

:::checkpoint
Q: Which statement about AI-generated logos is most accurate?
- [ ] If the AI tool's terms let you use it commercially, nobody else can use a similar logo
- [ ] Copyright and trademark are the same thing
- [x] A logo produced by prompts alone may be hard to protect, so add human design work and run a trademark search
Why: Commercial-use terms don't give exclusivity, and the US Copyright Office has said prompts alone generally aren't authorship. Trademark conflicts are a separate check.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with your voice guide and no logo. You finish with an SVG logo set sharp at every size, notes on at least three human design decisions plus trademark and web search results, six to eight image style rules, and three consistent images that follow them, with no other company's mark or real person's likeness.
before:
  label: Where you start
  title: A voice, no look
  items:
    - Your voice guide
    - An image tool and a coding agent
after:
  label: What you'll have
  title: brand/logo and brand/images
  items:
    - SVG logo set, sharp at any size
    - NOTES.md with 3+ human decisions
    - Name and look checked
    - Style rules and three images
source: Exercise 2
:::

1. **Brief and explore.** Take 10 minutes. In ChatGPT, Codex or Gemini, paste this with your business and voice:

    ```text
    Create 8 logo concepts for [Business], [one sentence on what you do].
    Voice: [your four voice words from voice-guide.md].
    4 wordmarks in different type styles (serif, rounded sans, geometric sans, slab);
    4 with a simple symbol plus the name. Flat, two colors max, no gradients or shadows,
    must read at 32 px wide. White background, numbered grid.
    ```

2. **Test two favorites.** Ask to see each one very small, in one color, on a dark background and on a mock business card. Pick one.

3. **Rebuild it as clean files.** An SVG is a logo file that stays sharp at any size. In your AI builder, attach the concept you chose and paste:

    ```text
    Recreate the attached logo concept as SVG files in /brand/logo:
    logo.svg (full color), logo-black.svg, logo-white.svg (for dark backgrounds),
    and logo-mark.png (square mark, 512x512, transparent background) plus favicon.png.
    Use the Google Font [font name] for the name, converted to paths.
    Show me each file rendered at 32 px, 200 px and 800 px wide.
    ```

    You should see the logo files in `brand/logo`.

    Make at least three changes of your own, such as letter weight, spacing, color or shape. Have the builder apply them. Write those choices in `brand/logo/NOTES.md` with the date.

4. **Check the name and look.** Search your business name and two close spellings in the USPTO Trademark search, or your country's trademark office. Search the web for your name with your trade. Run a reverse image search on your logo. Write what you searched and found in `brand/logo/NOTES.md`. If anything is close, change it now or talk to a trademark lawyer.

5. **Write your image style rules.** In your brand Project, ask Claude to draft six to eight rules from your voice guide: photo or drawing, light, settings, people, one accent color, no text or logos. Edit them and save as `brand/image-style.md`.

6. **Make three images in that style.** In Gemini or ChatGPT, make one image you love with the rules. Use it as the reference for two more. Check each for odd hands, faces, text and other firms' logos. Save the keepers to `brand/images/`.

7. **Swap in the new logo.** Is your site from Build the Product and the Site live? Ask your AI builder to replace the old logo and the small browser-tab icon. Have it open a pull request, which is a change that waits for your OK, with screenshots. Review and approve it yourself.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 40 minutes, step by step
alt: Brief eight concepts and explore for 10 minutes. Stress-test two favorites at favicon size, in one color and on dark, then pick one. Have your coding agent rebuild it as SVG files and make three deliberate changes yourself, noting them. Check the name and look. Write image style rules, make three images, and swap the new logo in on a branch with a pull request.
steps:
  - title: Eight concepts
    time: 10 min
  - title: Stress-test two
    time: 4 min
    who: you
  - title: Rebuild as SVG
    text: Three changes by you
    time: 10 min
    who: agent
  - title: Check name and look
    time: 6 min
    who: you
  - title: Style rules, three images
    time: 7 min
  - title: Swap in by pull request
    time: 3 min
    who: agent
source: Exercise 2, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **The logo has garbled letters.** That is normal in the concept stage. The rebuild in step 3 sets the name in real type.
- **The logo vanishes when small.** Drop the fine detail. Ask for a simpler symbol-only version for small sizes.
- **You have no AI builder set up.** Stop after step 2 and steps 4 to 6. Do the rebuild after the Claude Code course.

## Done when

- [ ] brand/logo holds an SVG logo, black and white versions, a square mark and a favicon, all sharp at every size
- [ ] NOTES.md records at least three human design decisions and your trademark and web search results
- [ ] No close conflicts turned up, or you've changed the design or booked legal advice
- [ ] brand/image-style.md has 6 to 8 rules, and brand/images holds three consistent images that follow them
- [ ] No image or logo includes another company's mark, a real person's likeness or "in the style of" a living artist

:::figure
id: result
kind: cards
eyebrow: What step 3 makes
title: The logo set in brand/logo
alt: The finished logo set in brand/logo. logo.svg in full color for most uses. logo-black.svg in one color for print and stamps. logo-white.svg for dark backgrounds. logo-mark.png, a 512 pixel square mark with a transparent background for profile pictures. And favicon.png for browser tabs. Each rendered at 32, 200 and 800 pixels wide to check it stays sharp.
items:
  - title: logo.svg
    tag: Full color
    text: Site, invoices, proposals.
    icon: pen-tool
    key: true
  - title: logo-black.svg
    text: Print, stamps, one color.
    icon: circle
  - title: logo-white.svg
    text: Dark backgrounds.
    icon: circle-dot
  - title: logo-mark.png
    tag: 512 x 512
    text: Profile pictures.
    icon: square
  - title: favicon.png
    text: Browser tabs.
    icon: app-window
takeaway: Check every file at 32, 200 and 800 pixels wide.
source: Exercise 2, step 3
:::

A patio builder's image rules might be: real job photos only, shot in daylight, no stock pictures and no people's faces without their OK.

:::coached
**For 1-on-1 coaching clients.** Take the mark from draft to defensible.

1. Put your two finalist logos in front of five target customers next to two competitors' logos, and ask which business they'd trust with their money and why. Record the answers.
2. Prepare a one-page trademark brief: the name, the logo, the goods and services you'll offer, the countries you'll sell in, and your search results, ready for a lawyer.
3. Build a logo usage sheet (clear space, minimum size, allowed backgrounds, misuse examples) as a single PNG for future agents and suppliers.

**Bring to your session:** both finalists, the customer feedback, your trademark brief and the usage sheet.

**Your coach will:**
- Pick the final mark with you based on the customer evidence, not taste alone
- Review the trademark brief so a lawyer's time is spent well
- Check every image for trust and legal risk before it goes into the brand kit
:::
