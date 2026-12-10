---
module: 1
lesson_number: 3
course: build-product-and-site
template: v3
checked: 2026-12
needs: build-product-and-site/2
pairs: brand-in-a-day/3
---

# Lesson 3: Mockups and Images With Codex

:::key-concept
Codex is OpenAI's AI builder app. It can make and edit pictures, then put them straight into your site's folder. Use it twice. First, mock up how the page should look. Second, make the real pictures at the right sizes.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 3 of 8
title: From "clean and friendly" to a picture everyone agrees on
alt: Words are a weak way to describe taste, and a page with no visuals or generic stock photos looks unfinished. The lesson uses Codex to mock up three directions before polishing code, hands the winner to the coding agent as the visual target, makes the real assets at the right sizes, and checks every image for text errors, file size, alt text and honesty.
start:
  title: '"Clean and friendly"'
  text: Means something different to everyone.
steps:
  - title: Three mockups
    text: Pick a direction
  - title: The real assets
    text: Hero, share image, icons
  - title: Check every image
    text: Text, size, alt, honesty
end:
  big: On target
  text: A page that matches the mockup, with words kept as real text.
source: Build the Product and the Site, Lesson 3
:::

## What you'll be able to do

- Make two or three mockups of your page and pick a look before more code is written
- Make a main picture, a link preview picture and simple icons, sized for the web
- Hand the winning mockup to your builder as the target
- Spot the picture problems that hurt a launch

## Before you start

You need:

- Your site folder from Lesson 2, with SPEC.md and the `content` folder
- The Codex app, signed in with a ChatGPT account. Making pictures uses up your ChatGPT plan's allowance. Check OpenAI's Codex pricing page to see what your plan includes.
- About 40 minutes

No Codex? ChatGPT or Gemini can make the same pictures. You then move the files into your folder by hand.

## Why this matters

Words are a weak way to describe taste. "Clean and friendly" means one thing to you and another to an AI. A picture settles it in seconds.

You also need real pictures. A page with none looks unfinished. Stock photos of laughing people in offices make a small business look like every other one.

## What Codex can do here

- **Make and edit pictures.** It handles small text and page layouts better than older tools, in wide and tall shapes.
- **Make see-through backgrounds** for icons and logos.
- **Look at your page.** It has a browser inside the app. You can comment right on the page.
- **Work in your project folder.** It can move a new picture into `images` and add it to the page in one session.

Think of Codex in this lesson as your in-house designer. Claude Code stays your builder. Let only one of them edit at a time.

## Step 1: Mock up before you build more

1. Open Codex. Choose your site folder.
2. Paste this. Change the three directions to suit your business.

```text
Read SPEC.md and /content/hero.md.
Generate three mockups of the landing page hero section, phone width (9:16),
for independent food truck owners who read on their phone between services.
Direction A: warm and friendly, cream background, one illustration.
Direction B: clean and professional, white background, a real-looking photo.
Direction C: bold, one strong accent color, big type, no image.
Use the exact headline and button text from hero.md. Save them to /mockups.
```

You should see three pictures in a new `mockups` folder.

:::figure
id: directions
kind: cards
eyebrow: Step 1 · Mock up before you build more
title: Three hero directions, same headline
alt: Ask Codex for three phone-width mockups of the hero using the exact headline and button text. Direction A is warm and friendly with a cream background and one illustration. Direction B is clean and professional with a white background and a real-looking photo. Direction C is bold, with one strong accent color, big type and no image. Pick one and refine it.
items:
  - title: A, warm and friendly
    text: Cream, one illustration.
    icon: sun
  - title: B, clean and professional
    text: White, a real-looking photo.
    icon: image
  - title: C, bold
    text: One accent, big type, no image.
    icon: type
takeaway: Mockups are cheap. Changing your mind after the code is built is not.
source: Lesson 3, Step 1
:::

3. Pick one. Ask for specific changes: "Make the button larger. Drop the truck icon. The headline must fit in three lines."

Mockups are cheap. Changing your mind after the code is built is not.

4. Go back to Claude Code. Give it the winner as the target:

```text
Use /mockups/hero-B-v2.png as the visual target for the hero section.
Match layout, spacing and colors as closely as plain HTML and CSS allow.
Keep all text as real HTML text, not part of an image.
Take a screenshot at 375px and list the differences from the mockup.
```

You should see your page change to match the mockup, and a short list of what still differs.

The third line of that request matters. Words baked into a picture cannot be read by Google or by a screen reader for blind visitors. You cannot edit them later either.

:::figure
id: text
kind: compare
eyebrow: Keep text as real text
title: A headline in the image, or on top of it
alt: A headline painted into an image can't be read by search engines or screen readers, can't be edited later, and may be misspelled. Keep the headline as real HTML text on top of an image with no text, so it's searchable, accessible and editable, and the image only sets the mood.
before:
  label: Painted into the image
  title: Locked in
  items:
    - Invisible to search and screen readers
    - Can't be edited
    - May be misspelled
after:
  label: Real HTML text
  title: On top of a text-free image
  items:
    - Searchable and accessible
    - Edit it any time
    - The image sets the mood
source: Lesson 3, Step 1
:::

## Step 2: Make the real pictures

A landing page needs a small set. Make each one at the size it will be used.

| Picture | Size | Notes |
|---|---|---|
| Main picture | About 1600 x 900, or a tall crop for phones | No words in it |
| Link preview picture | 1200 x 630 | Shows when someone pastes your link into a text or a post. A short headline is fine here |
| Section icons | 3 to 6 simple icons, see-through background | Same style for all |
| Browser tab icon | Start at 512 x 512, square | Keep it simple. Detail vanishes when it is tiny |

:::figure
id: assets
kind: table
eyebrow: Step 2 · Make the real assets
title: Four images, each at the size it's used
alt: A landing page needs four kinds of image at their real sizes. A hero image at about 1600 by 900 with no text. A social share image at 1200 by 630 that shows when your link is pasted into LinkedIn, Slack or iMessage, where a short headline is fine. Three to six section icons with transparent backgrounds in one style. And a 512 pixel square favicon with a simple shape.
columns: Asset | Size | Rule
rows:
  - Hero | 1600 x 900 | No text
  - Social share | 1200 x 630 | A short headline is fine
  - Section icons | 3 to 6, transparent | One style
  - Favicon | 512 x 512 | Simple at 32 px
source: Lesson 3, Step 2
:::

1. In Codex, paste this. Describe a scene from your own trade.

```text
Create a hero image for Rolling Ledger, a bookkeeping service for independent food truck owners.
Scene: a tidy food truck after closing, a food truck owner at the counter smiling at a tablet,
string lights glowing over the service window. Warm natural light, realistic photo style.
No text, no logos, no brand names on any object. 16:9, leave calm space on the left
for a headline. Save to /images/hero.png.
Then create a compressed web version as /images/hero.webp under 250 KB.
```

You should see two new files in your `images` folder.

2. Ask Codex to add it to the page properly:

```text
Add /images/hero.webp to the hero section with descriptive alt text.
Add Open Graph and Twitter card meta tags pointing to /images/og.png.
Set width and height on every image so the page doesn't jump while loading.
Report the file size of every image in /images.
```

You should see the picture on your page and a list of file sizes.

Do you have real photos of your work? Use them. A real job photo beats any made picture. Ask Codex to crop and shrink it.

## Step 3: Check every picture before it goes live

Run this list yourself. It takes three minutes.

:::figure
id: check
kind: checklist
eyebrow: Step 3 · Check every image before it ships
title: Three minutes per image
alt: Check every image before it ships. Zoom in on any text for misspellings. Look at hands and faces for extra fingers or odd eyes. Allow no real people, brands, logos or living artists' styles. Keep files under about 300 KB. Give every meaningful image short alt text. And make sure it doesn't imply something untrue, like a team of ten.
items:
  - status: check
    title: Text, zoomed in
  - status: check
    title: Hands and faces
  - status: no
    title: Real people, brands or logos
  - status: check
    title: Under about 300 KB
  - status: check
    title: Alt text
  - status: ask
    title: Honest
    text: No team of ten when it's just you
source: Lesson 3, Step 3
:::

- **Words.** Zoom in. One wrong letter means make it again or remove the words.
- **Hands and faces.** Look for extra fingers, odd eyes and bent tools.
- **No real people, brands or logos.** No known faces. No real company logos on mugs or laptops.
- **File size.** Under about 300 KB each, so the page stays fast.
- **Description.** Every picture that means something has a short, plain description for visitors who cannot see it.
- **Honesty.** The picture does not hint at things that are not true, such as a team of ten when it is just you.

:::warning
Do not make pictures of real people you could name, and that includes "someone who looks like" a star. Do not make real company logos or cartoon characters someone owns. Do not upload photos of clients or their property without asking. For your logo, see the Brand in a Day course. A picture made only by AI may not be protected by copyright, so how you make a logo matters.
:::

:::try-it
In Codex or ChatGPT, make a 1200 x 630 link preview picture with your business name and one short line. Zoom in and check every letter. If any is wrong, ask for a version with no words at all.
:::

## If it goes wrong

- **The words in the picture are misspelled.** Ask for the picture with no words. Put the words on the page as real text.
- **The mockups all look the same.** Make the three directions more different: change the background, the picture style and the type size.
- **The page got slow.** Ask: "List every picture over 300 KB and shrink it."
- **Codex and Claude Code undid each other's work.** Close one. Use one builder at a time.
- **You ran out of picture allowance.** Wait for it to reset, or make the rest in another tool.

:::checkpoint
Q: Codex made a beautiful main picture with your headline painted into it. What should you do?
- [ ] Use it as is, since it matches the mockup exactly
- [x] Make it again without words and keep the headline as real text on top
- [ ] Add the headline again as text under the picture so it shows twice
Why: Words inside a picture cannot be edited, read aloud by a screen reader or read by search engines. They may also be misspelled. Keep words as text and let the picture set the mood.
:::

:::takeaways
- Use mockups to agree on a look before more code is written.
- Make a small, sized set: main picture, 1200 x 630 link preview, icons, tab icon.
- Keep words as real text. Shrink the files. Describe each picture.
- No real people, brands or logos, and nothing that overstates your business.
:::

## Go deeper

- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - OpenAI's 2026 Codex update, with pictures and the in-app browser
- [OpenAI announces ChatGPT Images 2.0](https://thurrott.com/a-i/openai-a-i/335196/openai-announces-chatgpt-images-2-0) - what the newer picture tool added
- [Codex updates (release tracker)](https://releasebot.io/updates/openai/codex) - recent Codex changes
