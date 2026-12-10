---
module: 1
lesson_number: 3
course: build-product-and-site
template: v3
---

# Exercise 3: Mock Up the Look and Make Your Site Images
:::key-concept
At the end your page has its real images. You make three mockups of the top of the page, pick one and then make the set: a main image, a share image for social media, section icons and a small tab icon. They are shrunk for the web, described in words for screen readers and placed on your page.
:::

**Time:** 30 minutes · **You'll need:** the Codex app signed in with a ChatGPT plan that includes image generation (or ChatGPT Images or Gemini as a fallback), your project folder from Exercise 2 · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a working page and no images or agreed look. You finish with three mockup directions and one chosen final named in SPEC.md as the visual target, a hero, a 1200 by 630 share image, three or more icons and a favicon checked at full zoom, every image under about 300 KB with alt text, nothing untrue or borrowed, and a page that matches the chosen direction.
before:
  label: Where you start
  title: A page with no look
  items:
    - The page from Exercise 2
    - Codex signed in
after:
  label: What you'll have
  title: A chosen look and real images
  items:
    - A visual target in SPEC.md
    - Hero, share image, icons, favicon
    - Under 300 KB, alt text on each
    - A page that matches the mockup
source: Exercise 3
:::

## Warm-up

:::checkpoint
Q: Which image is safe to put on your landing page?
- [ ] A generated photo of a food truck owner who looks like a well-known TV host
- [ ] A generated laptop with a real software company's logo on the lid
- [x] A generated scene of a tidy food truck with no faces in focus, no text and no brands
Why: Recognizable people and real logos create legal and trust problems. A generic scene with no text or brands is the safe default.
:::

## Steps

1. **Open your project in Codex.** Start a session on your site folder. Make a folder called `mockups` for drafts.

2. **Ask for three directions.** Paste:

    ```text
    Read SPEC.md and content/hero.md.
    Generate three mockups of the hero section at phone size (9:16) for [your customer].
    A: warm and friendly, cream background, one simple illustration.
    B: clean and professional, white background, realistic photo.
    C: bold, one strong accent color, large type, no image.
    Use the exact headline and button text from hero.md. Save to /mockups.
    ```

    You should see three pictures in the `mockups` folder.

3. **Pick one and refine it.** Give two rounds of exact feedback on layout, button size or image crop. Save the final as `/mockups/hero-final.png`.

4. **Record the choice.** Add one line under Rules in SPEC.md: "Visual target: /mockups/hero-final.png".

5. **Make the real images.** Paste this, with the scene changed to fit your business:

    ```text
    Create these images for the site, matching the style of /mockups/hero-final.png:
    1. /images/hero.png, 16:9, [describe the scene]. No text, no logos, no real people.
    2. /images/og.png, 1200x630, business name and the hero headline, large and legible.
    3. Three icons for the "How it works" steps, same line style, transparent background,
       saved as /images/icon-1.png, icon-2.png, icon-3.png.
    4. /images/favicon.png, 512x512, a simple mark, transparent background.
    Then make web versions: hero as WebP under 250 KB, icons under 30 KB each.
    Report every file and its size.
    ```

    You should see a list of every file and its size.

6. **Check each image yourself.** Zoom in on og.png and read every letter. Look at hands and faces in the main image. Make again anything with errors. If the text keeps coming out wrong, ask for a version with no text.

7. **Place them on the page.** Paste:

    ```text
    Add the hero, icons and favicon to index.html. Write short, descriptive alt text
    for each meaningful image (empty alt for decorative ones). Add Open Graph and
    Twitter card meta tags using /images/og.png and the hero headline. Set width and
    height on every image. Screenshot at 375px and 1280px and list differences
    from /mockups/hero-final.png.
    ```

8. **Close the gap.** Fix the differences that matter. Leave the rest.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 30 minutes, step by step
alt: Open your project in Codex and make a mockups folder. Generate three directions. Choose one and refine it in two rounds, naming it in SPEC.md. Make the real assets at their sizes. Inspect every image yourself at full zoom for text, hands and faces. Have Codex wire them in with alt text and share tags, then close any gaps that matter.
steps:
  - title: Three directions
    time: 5 min
  - title: Choose and refine
    text: Name it in SPEC.md
    time: 6 min
    who: you
  - title: The real assets
    time: 7 min
  - title: Inspect each at full zoom
    time: 5 min
    who: you
  - title: Wire in, close gaps
    time: 7 min
    who: agent
source: Exercise 3, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **Your plan cannot make images.** Use ChatGPT Images or Gemini for the pictures. Save them into the same folders.
- **A file is too big.** Ask "Shrink it to under 250 KB without a visible drop in quality."
- **The image shows a real brand or person.** Do not use it. Ask again and say "no logos, no real people".

## Done when

- [ ] /mockups holds three directions and one chosen final, and SPEC.md names it as the visual target
- [ ] /images holds a hero, a 1200 x 630 share image, at least three icons and a favicon, all checked by you at full zoom
- [ ] Every image on the page is under about 300 KB and has appropriate alt text
- [ ] No image contains a real person, real brand or logo, or a claim that isn't true
- [ ] Screenshots at phone and laptop width match the chosen direction closely

:::coached
**For 1-on-1 coaching clients.** Build a reusable visual system, not just a page.

1. Ask Codex to extract a mini style guide from your chosen mockup: two fonts, three to five colors with hex codes, button style, image style rules. Save it as /brand/visual-notes.md.
2. Generate three more images for future use (a LinkedIn banner, an email header and a slide background) using only that guide, and check they look like one family.
3. Run a speed check on your page (ask your agent to measure page weight and the largest image) and get the total page under 1 MB.

**Bring to your session:** the mockups, /images, /brand/visual-notes.md and your page weight numbers.

**Your coach will:**
- Review the images for trust: do they look like your business, not a stock library
- Spot any likeness, logo or claim risk before it goes live
- Agree with you which visual notes move into your Brand in a Day kit
:::

:::figure
id: result
kind: table
eyebrow: What step 6 reports
title: Every image in /images, with its size
alt: A sample report of Rolling Ledger's images after wiring in. hero.webp at about 240 KB with alt text describing a food truck after closing. og.png at 1200 by 630 for link previews. Three icons with transparent backgrounds at a few KB each. And favicon.png at 512 square. Each is under about 300 KB and has alt text where it carries meaning.
columns: File | Size | Alt text
rows:
  - hero.webp | About 240 KB | yes
  - og.png, 1200 x 630 | Under 300 KB | yes
  - Three icons | A few KB each | yes
  - favicon.png, 512 x 512 | Small | Not needed
takeaway: Decorative icons and favicons can skip alt text. Meaningful images can't.
source: Exercise 3, sample report
:::

A patio builder should use real job photos for the main image where they can. Generated pictures of patios you did not build would mislead a customer.
