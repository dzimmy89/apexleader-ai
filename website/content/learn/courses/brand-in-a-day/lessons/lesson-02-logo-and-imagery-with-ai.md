---
module: 1
lesson_number: 2
course: brand-in-a-day
template: v3
checked: 2026-12
needs: brand-in-a-day/1
pairs: validate-the-idea/4, google-gemini/4
---

# Lesson 2: Logo and Imagery With AI

:::key-concept
AI image tools are very good for trying logo ideas and making on-brand pictures fast. They are a poor place to stop for your final logo. A picture made only by AI may not be protected by copyright. A logo that looks like someone else's is a trademark problem. Explore with AI. Then finish the logo with real human choices, and check it before you use it.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Brand in a Day · Lesson 2 of 3
title: From a one-shot AI logo to a mark you can use and defend
alt: Typing logo for a bookkeeping business and shipping the first result gives a generic mark, a blurry file or a lookalike of someone else's. The lesson briefs concepts rather than a finished logo, finishes the chosen one as a vector with human design choices, checks the name and look for trademark conflicts, and writes image style rules so every future image looks like one business.
start:
  title: A one-shot logo
  text: Generic, blurry, or someone else's.
steps:
  - title: Brief concepts
    text: Eight, then narrow to two
  - title: Finish as a vector
    text: Human choices, SVG
  - title: Check it
    text: Name and look
end:
  big: Defensible
  text: A clean logo set, plus style rules for every image.
source: Brand in a Day, Lesson 2
:::

## What you'll be able to do

- Use ChatGPT or Gemini to try logo directions and a steady image style
- Turn one concept into a clean, simple logo set you can use anywhere
- Run a basic trademark search and know when to call a lawyer
- Write image style rules so every later image looks like the same business

## Before you start

You need:

- Your business name, checked as in Validate the Idea Lesson 4
- Your voice guide from Lesson 1
- A ChatGPT or Gemini account. Check each tool's plan page for image limits.
- About two hours

## Why this matters

Your logo goes on your site, your invoices, your social pages and maybe the side of a truck. Changing it later costs money and recognition.

AI makes it tempting to type "logo for a bookkeeping business" and use the first result. That is how founders end up with a bland mark, a blurry file they cannot resize or a lookalike of a company they have never heard of.

One focused day avoids all three.

## The tools

| Tool | What it's good at | Notes |
|---|---|---|
| ChatGPT Images (in ChatGPT) | Fast concepts, text in images, many variations | Runs on OpenAI's gpt-image-2, announced April 21, 2026, which handles text and small details better than earlier versions and supports formats from 3:1 to 1:3 |
| Codex | The same image maker, inside a project folder | Good when you want logo files saved straight into your site's folder; can request transparent backgrounds |
| Gemini app (Nano Banana) | Editing, style consistency across many images, using several reference images | Google's Nano Banana 2 reached the Gemini app in February 2026; newer variants followed. Google marks its generated images with an invisible SynthID watermark |

Any one of these is enough for this lesson. Pick the one you already use.

:::figure
id: tools
kind: table
eyebrow: The tools, as of October 2026
title: Three image tools, three strengths
alt: ChatGPT Images, running on gpt-image-2 from April 21, 2026, is best for fast concepts, text in images and many variations. Codex uses the same image model inside a project folder, saving logo files straight to your repo with transparent backgrounds. The Gemini app's Nano Banana models are strongest at editing and keeping a style consistent across many images with references, and add an invisible SynthID watermark.
columns: Tool | Best for
rows:
  - ChatGPT Images | Fast concepts, text in images
  - Codex | Logo files saved to your repo
  - Gemini, Nano Banana | Consistent style across many images
source: Lesson 2, as of October 2026
:::

## Step 1: Brief the concept, not the logo

Good logos for small businesses are simple. Most are a wordmark, which is your name in a well-chosen font. Some add a small symbol.

1. Open ChatGPT or Gemini.
2. Paste this, changed to fit your business:

```text
I'm creating a logo for Rolling Ledger, monthly bookkeeping for independent food truck owners.
Voice: plain, warm, practical, honest (not cute, not corporate).
Generate 8 different logo concepts on a white background:
- 4 wordmarks using different type styles (serif, rounded sans, geometric sans, slab)
- 4 with a simple symbol plus the name (ideas: a ledger line that becomes a road,
  a tag shape, a truck wheel combined with a check mark)
Flat, two colors maximum, no gradients, no shadows, no tiny details.
Must still read clearly at 32 pixels wide. Show them in a grid, numbered.
```

You should see a numbered grid of eight concepts.

3. Pick two.
4. Ask to see each one four ways: tiny, on a dark background, in one color and next to a competitor's name.

A logo that falls apart when tiny or in black and white is not finished.

:::figure
id: stress
kind: checklist
eyebrow: Step 1 · Narrow to two
title: Four tests before a concept is a candidate
alt: Before a concept is a candidate, see it at 32 pixels as a favicon, on a dark background, in one color, and next to a competitor's name. A logo that falls apart at 32 pixels or in black and white isn't finished. Flat, two colors at most, no gradients or tiny details.
items:
  - status: check
    title: At 32 pixels
    text: Does it still read as a favicon?
  - status: check
    title: On a dark background
  - status: check
    title: In one color
  - status: check
    title: Next to a competitor's name
source: Lesson 2, Step 1
:::

## Step 2: Finish the logo with human choices

This step matters for quality and for ownership.

**Quality.** AI image tools make pictures out of dots. A logo needs to be an SVG file, which stays sharp at any size, on a phone or a banner.

The cleanest route for a wordmark is to rebuild it.

1. Choose a real font. A free Google Font avoids licence questions.
2. Open your AI builder, such as Claude Code, in your site's folder.
3. Paste this, with your own concept number, font and color:

```text
Recreate concept #3 as an SVG wordmark. Use the Google Font "Fraunces" at semibold,
letter-spacing slightly tighter than default, color #1F2A37.
Convert text to paths so it renders without the font installed.
Also make: a one-color black version, a white version for dark backgrounds,
and a square mark using just the "R" in a rounded square, at 512x512 PNG.
Save to /brand/logo.
```

You should see a folder of logo files: the main one, a black one, a white one and a square mark.

4. For a symbol, ask a designer to redraw it, or redraw it yourself in a drawing tool. Change the shape, spacing and proportions on purpose.
5. Keep your drafts and notes on the choices you made.

:::figure
id: finish
kind: flow
eyebrow: Step 2 · Finish with human choices
title: From a pixel concept to a logo set
alt: An image model gives you a pixel concept. Choose a real free Google Font, set your name, and adjust spacing and color. Convert the text to paths and save as SVG. Then make the set, a one-color black version, a white version for dark backgrounds, and a square mark using the R in a rounded square at 512 pixels. Keep drafts and notes of your choices.
steps:
  - title: Pixel concept
    text: PNG or WebP from the model
    icon: image
    who: tool
  - title: Real font, your spacing
    text: A free Google Font
    icon: type
    who: you
  - title: SVG, text to paths
    icon: pen-tool
    who: agent
  - title: The logo set
    text: Black, white, square mark
    icon: layers
    who: agent
takeaway: Keep your drafts and notes. Human choices strengthen your claim to the artwork.
source: Lesson 2, Step 2
:::

**Ownership.** In January 2025 the US Copyright Office reported on AI. It found that typing a request alone does not usually make you the author of what comes out. Protection depends on what a human added, such as your own changes or arrangement.

So a logo straight from a request may be hard to protect from copying. Redrawing and refining it puts real human work into the final mark.

Read the terms of the tool you use. OpenAI's terms say that you own the output as far as the law allows. They also say other users may get similar output. The tool cannot promise your image is unique, and it does not check trademarks for you.

:::figure
id: own
kind: compare
eyebrow: Ownership
title: Straight from a prompt, or refined by you
alt: The US Copyright Office's January 2025 report concluded prompts alone generally don't make you the author, so a logo straight from a prompt may be hard to protect, and tool terms can't promise it's unique. A logo you redraw and refine with deliberate human changes has human-authored expression, which can be protected. Neither clears trademarks, so search before you use it.
before:
  label: Straight from a prompt
  title: Hard to protect
  items:
    - Prompts alone generally aren't authorship
    - Others may get similar output
after:
  label: Refined by you
  title: Your expression
  items:
    - Deliberate changes to shape and spacing
    - Drafts and notes kept
    - Still needs a trademark search
source: Lesson 2, US Copyright Office, January 2025
:::

## Step 3: Check it before you use it

Copyright protects the artwork. Trademark stops customers being confused about who is selling what. Trademark is the one that bites small businesses.

1. **Search the name and the look.** Use the USPTO's trademark search for your name and close spellings. For a symbol, use its design search codes. Marks can clash if they look or sound alike and the goods or services are related.
2. **Search the real world.** Search for your name plus your field. Check app stores, web addresses and social handles. Run a reverse image search on your logo.
3. **Avoid lookalikes.** If your symbol looks like a well-known brand, change it now while it is cheap.
4. **Know when to get help.** The USPTO itself suggests a trademark lawyer for these searches. If you plan to register a trademark or spend real money on signs, book an hour with one.

You should have found no close match for your name or your mark.

:::warning
This lesson is general information, not legal advice. Never ask for a logo "in the style of" an existing brand. Never include another company's logo or a famous person's face. Do not assume an AI-made mark is yours to protect. To register a mark or handle a dispute, talk to a trademark lawyer in your country.
:::

## Step 4: Set an image style, not just images

You will need dozens of images over the next year for posts, articles and emails. A steady style makes them look like one business.

1. Write your style rules once. Start from this sample:

```text
# Image style (paste into every image prompt)
- Realistic photo style, warm natural light, slightly muted colors
- Settings: small independent food trucks, service windows, commissary kitchens; never corporate offices
- Trucks clean and busy; people shown from the side or behind, no faces in focus
- Accent color #E8664A appears once in each scene (an apron, an awning, a mug)
- No text, no logos, no brand names on objects
- Leave clear space on one side for a headline
```

2. Make one "hero" image you love, using those rules.

:::figure
id: style
kind: cards
eyebrow: Step 4 · An image style, not just images
title: Rolling Ledger's image style rules
alt: Rolling Ledger's image rules, pasted into every prompt. Realistic photos in warm natural light with slightly muted colors. Small independent food trucks, service windows and commissary kitchens, never corporate offices. People from the side or behind with no faces in focus. Accent coral appears once per scene. No text or logos, and clear space on one side for a headline.
items:
  - title: Light
    text: Realistic, warm, slightly muted.
    icon: sun
  - title: Settings
    text: Trucks, service windows. Never offices.
    icon: truck
  - title: People
    text: From the side or behind.
    icon: user
  - title: One coral accent
    text: '#E8664A, once per scene.'
    icon: palette
    key: true
  - title: No text or logos
    text: Clear space for a headline.
    icon: square-dashed
source: Lesson 2, Step 4
:::

3. In Gemini, attach the hero image and paste this:

```text
Using the attached image as the style reference, create three more images in the same
light, palette and mood: 1) a food truck parked at dawn, 2) a receipt box on a
truck counter, 3) a food truck owner checking a phone between services.
Follow the style rules below. [paste rules]
```

You should see three new images that match the first.

4. Save your best images and the style rules in your brand folder. Lesson 3 turns this into a kit.

:::try-it
Open ChatGPT or Gemini. Ask for six wordmark concepts of your business name in different type styles, flat, one color, on white. Then ask to see your favorite at 32 pixels wide. Does it still read?
:::

## If it goes wrong

- **The name is misspelled in the image.** Ask again and spell the name letter by letter. The rebuilt SVG fixes it for good.
- **Every concept looks the same.** Name four different type styles in your request.
- **The logo is blurry when you enlarge it.** You are using the picture file. Use the SVG.
- **New images drift from your style.** Attach the hero image every time and paste the rules again.

:::checkpoint
Q: You love a logo that ChatGPT generated in one shot. What's the best next step before printing it on business cards?
- [ ] Print it as is; the AI tool's terms say you can use it commercially
- [x] Rebuild it as a vector with deliberate human design changes, then run a trademark search on the name and look
- [ ] Ask the AI tool to confirm it's unique
Why: Commercial-use terms don't make a mark unique or protectable. Human refinement strengthens your claim to the artwork, and a trademark search catches conflicts before you spend money.
:::

:::takeaways
- Use AI to explore logo concepts and image style. Finish the logo as a clean SVG with human choices.
- A typed request alone does not usually create copyright. Your edits and arrangement can.
- Run a trademark search, a web search and a reverse image search. Use a lawyer to register.
- Write image style rules once and reuse them, so every image looks like one business.
:::

## Go deeper

- [Copyright Office releases Part 2 of AI report](https://copyright.gov/newsnet/2025/1060.html) - January 29, 2025: what a human must add for protection
- [Federal trademark searching (USPTO)](https://www.uspto.gov/trademarks/search/federal-trademark-searching) - how to search names and design codes
- [OpenAI announces ChatGPT Images 2.0](https://thurrott.com/a-i/openai-a-i/335196/openai-announces-chatgpt-images-2-0) - gpt-image-2 in ChatGPT and Codex
- [Nano Banana 2 Lite and Gemini Omni Flash](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/) - Google's June 2026 image update and SynthID watermarking
- [OpenAI terms of use](https://www.openai.com/policies/terms-of-use/) - who owns output, and the note that others may get similar output
