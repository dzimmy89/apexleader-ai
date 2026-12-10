---
module: 1
lesson_number: 3
course: codex
template: v3
checked: 2026-12
needs: codex/1
pairs: build-product-and-site/3, brand-in-a-day/2
---

# Lesson 3: Images and Mockups

:::key-concept
Codex can make and edit images in the same place it builds pages. A mockup is a picture of a screen before it is built. Sketch the screen, agree on the look, then have Codex build it and compare. A picture settles taste questions in minutes that words cannot.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Codex · Lesson 3 of 4
title: From "make it look friendly" to a picture you both agree on
alt: Clean and friendly means something different to you and to an agent. The lesson generates two or three mockups of an intake form, picks and refines one, builds it in plain HTML and CSS and compares it in the in-app browser, makes real assets like icons and a social image, and checks every image for text, detail, honesty and size. You settle taste in minutes, before any rework.
start:
  title: Words for a look
  text: '"Clean and friendly" means different things.'
steps:
  - title: Mock up first
    text: Three directions, pick one
  - title: Build and compare
    text: Mockup, build, compare, comment
  - title: Make and check assets
    text: Icons, share image, favicon
end:
  big: One prompt
  text: Changing a picture costs one prompt. Changing a built page costs a rework.
source: Codex, Lesson 3
:::

## What you'll be able to do

- Make two or three mockups of a screen and pick one before anything is built
- Turn the chosen mockup into a working page and compare the two
- Make simple images, like icons and a social share image
- Check images for the mistakes that embarrass small businesses

## Before you start

You need:

- Codex set up with a project folder and an `AGENTS.md` file (Lesson 1)
- A screen you want, such as a form or a landing page
- About 40 minutes

## Why this matters

"Make it look clean and friendly" means one thing to you and another to an AI. A mockup is a shared picture.

It is also cheap. Changing a picture costs one request. Changing a built page costs a rework.

Codex makes the image and builds the page, so the handoff happens in one chat, not across three tools.

## What Codex can do with images

- **Make and revise images.** OpenAI added this to the Codex app in April 2026.
- **Clear backgrounds.** Since late September 2026, you can ask for a transparent background. That matters for icons and logos.
- **Edit images you give it.** Attach a screenshot, a photo or an earlier image and ask for changes.
- **See your page.** The in-app browser shows what Codex built. You can comment on parts of the page to ask for changes.

Image work uses your credits like any other job, and it uses them faster. Keep an eye on the Usage panel.

:::figure
id: can
kind: cards
eyebrow: What Codex can do with images
title: Four image skills in the same thread as the code
alt: Codex can generate and revise images, added in April 2026. Since late September 2026 it can make transparent backgrounds for icons and logos. It can edit images you attach, such as a screenshot or photo. And it can see your built page in the in-app browser, where you comment on parts of it. Image-heavy sessions use credits faster.
items:
  - title: Generate and revise
    tag: Since April
    icon: image
  - title: Transparent backgrounds
    tag: Since September
    text: For icons and logos.
    icon: layers
  - title: Edit what you attach
    text: Screenshots, photos, earlier images.
    icon: image-plus
  - title: See your page
    text: Comment on parts of it in the browser.
    icon: eye
takeaway: Image-heavy sessions use credits faster. Watch the Usage panel.
source: Lesson 3, What Codex can do with images
:::

## Step 1: Mock up before you build

Say you want a client intake form for Rolling Ledger. New clients fill it in before their first call. Ask for whole-screen mockups, not art:

```text
Read AGENTS.md. Generate three mockups of a one-page client intake form for
Rolling Ledger, phone size (9:16). Fields: name, business name, email, number
of bank accounts, monthly transactions (dropdown), "What's your biggest
bookkeeping headache?" (text box), Submit button.
Direction A: warm, cream background, rounded fields.
Direction B: clean and white, strong teal accent.
Direction C: one question per screen with a progress bar.
Use real labels, no lorem ipsum. Save to /mockups.
```

You should see three pictures saved in a `mockups` folder.

A patio builder could ask for a quote request form with fields for address, patio size and paver type.

Pick one and give exact feedback:

```text
Go with B. Make the Submit button full width, move the headache question
to the top, and add a one-line privacy note under the email field.
Save as /mockups/intake-B-v2.png.
```

Two or three rounds is normal. Stop when you would be happy to show it to a client.

:::figure
id: mock
kind: picker
eyebrow: Step 1 · mock up before you build
title: Three directions for Rolling Ledger's intake form
alt: Codex generates three phone-size mockups of Rolling Ledger's client intake form with real labels. Direction A is warm with a cream background and rounded fields. Direction B is clean and white with a strong teal accent. Direction C asks one question per screen with a progress bar. The founder picks B and refines it with a full-width Submit button, the headache question first and a privacy note.
question: Which direction would you show a client?
options:
  - name: A, warm
    when: Cream background, rounded fields
    text: Friendly and soft
  - name: B, clean teal
    tag: Chosen
    when: White with a strong teal accent
    text: 'Then: full-width Submit, headache question first, privacy note'
  - name: C, one per screen
    when: One question at a time, a progress bar
    text: Calm, but more taps
source: Lesson 3, Step 1, Rolling Ledger example
:::

## Step 2: Build from the mockup and compare

Hand the chosen picture to Codex as the target:

```text
Build /intake/index.html to match /mockups/intake-B-v2.png as closely as
plain HTML and CSS allow. All text must be real HTML text, not part of an
image. The form must not send data anywhere yet: show a "Thanks, we'll be
in touch" message on submit. Open it in the in-app browser at phone width,
take a screenshot, and list every difference from the mockup.
```

You should see the page in the in-app browser and a list of differences.

Then look for yourself. Comment on anything that is off, such as "this field is too close to the label".

The loop is mockup, build, compare, comment. It gets you a page that matches your taste without reading code.

:::figure
id: loop
kind: loop
eyebrow: Step 2 · build from the mockup
title: Mockup, build, compare, comment
alt: Hand the chosen mockup to Codex as the target. It builds intake/index.html in plain HTML and CSS with real text, not text in an image, and a thanks message instead of sending data. It screenshots the page at phone width and lists every difference from the mockup. You comment directly on anything off in the in-app browser, and the loop repeats until it matches your taste.
center: Until it matches
steps:
  - title: Mockup is the target
    text: intake-B-v2.png
  - title: Codex builds it
    text: Real text. Sends no data yet.
  - title: Compare
    text: Screenshot plus a list of differences
  - title: You comment on the page
    text: '"This field is too close to the label"'
    who: you
source: Lesson 3, Step 2
:::

Note the line about not sending data. Linking a form to your inbox is a separate step that you approve. Lesson 4 covers the approval rule.

## Step 3: Make real images

A small business site needs a short list of images. Make each one at the size you will use.

:::figure
id: assets
kind: table
eyebrow: Step 3 · make real assets
title: The short list of images a small site needs
alt: A small business site needs a social share image at 1200 by 630 pixels with a short headline at most, three to six square feature icons with transparent backgrounds in the same style and line weight, a favicon started at 512 by 512 pixels transparent and simple, and hero or section images at about 16 by 9 with no text inside.
columns: Asset | Size | Notes
rows:
  - Social share image | 1200 x 630 | A short headline is fine
  - Feature icons | 3 to 6, square, transparent | Same style and line weight
  - Favicon | 512 x 512 to start, transparent | Detail vanishes when small
  - Hero or section image | About 16:9 | No text inside the image
source: Lesson 3, Step 3
:::

| Image | Size | Notes |
|---|---|---|
| Social share image | 1200 x 630 | Shows when your link is shared. A short headline is fine |
| Feature icons | 3 to 6, square, transparent background | Same style and line weight |
| Favicon (the tiny icon on a browser tab) | Start at 512 x 512, transparent | Simple shape. Detail vanishes when small |
| Main or section image | About 16:9 | No text inside the image |

```text
Create four simple line icons for: bank feeds, receipt photos, monthly
report, tax-time ready. Same style, 2px teal lines, transparent background,
512 x 512 each. Save to /images/icons. Then make web-sized copies under
20 KB each and tell me the file sizes.
```

You should see four icon files and their sizes.

## Step 4: Check every image

Spend two minutes on each image, every time.

:::figure
id: check
kind: checklist
eyebrow: Step 4 · check every image
title: Two minutes per image, every time
alt: Check every generated image. Zoom in on text for misspellings and regenerate or use HTML text instead. Look at hands, faces and melting objects. Allow no real people, brands, logos or living artists' styles. Make sure nothing implies a team, office or customers you don't have. Compress it for the web and add short alt text.
items:
  - status: check
    title: Text
    text: Zoom in. Wrong letters, regenerate or use HTML.
  - status: check
    title: Details
    text: Hands, faces, melting objects
  - status: no
    title: Real people, brands or logos
    text: Nothing "in the style of" a living artist
  - status: no
    title: A team, office or customers you don't have
  - status: pass
    title: Compressed, with alt text
source: Lesson 3, Step 4
:::

- **Text.** Zoom in. Misspellings still happen. If a letter is wrong, make the image again or take the text out and use real page text.
- **Details.** Look at hands, faces and objects that melt into each other.
- **No real people, brands or logos.** No faces you could name. No real company logos. Nothing "in the style of" a living artist.
- **Honesty.** Nothing that implies a big team, an office or customers you do not have.
- **Size and description.** Shrink it for the web and add a short plain description.

## If it goes wrong

- **The text in an image is misspelled.** Ask for a version with no text. Add the words as real page text.
- **The built page does not match the mockup.** Ask Codex to list every difference. Fix them one at a time.
- **The icons do not match each other.** Make them in one request, with one style line, as in Step 3.
- **Credits drop fast.** Images cost more than text. Settle the look in two or three rounds, then stop.

:::warning
Don't make images of real people you could name, or of real brands. Don't upload photos of clients, their trucks or their documents without permission. Mockups of forms should use made-up sample data, never a real client's details. If you plan to trademark a logo, talk to a lawyer first. Protection for AI-made images is limited and varies by country. This is general information, not legal advice.
:::

:::try-it
In Codex, ask: "Generate one 1200 x 630 social share image for my business with the name and a five-word tagline, then a second version with no text at all." Zoom in on the first. If any letter is wrong, use the no-text version and add the words in HTML.
:::

:::checkpoint
Q: Codex built your intake form from the mockup, and it looks great. The mockup shows sample client details filled in. What should the live page contain?
- [ ] The same sample details, so visitors see an example
- [x] Empty fields with real HTML labels, and no real client data anywhere
- [ ] A screenshot of the mockup, since it already looks right
Why: The mockup is a picture of the design, not content. The live form needs real, editable fields, and no client's details should ever appear in your files or images.
:::

:::takeaways
- Mock up first, pick one direction and give exact feedback.
- Build from the chosen mockup, then compare in the in-app browser and comment.
- Make a small set of sized images. Ask for transparent backgrounds for icons.
- Check text, details, likeness and honesty in every image before it ships.
:::

## Go deeper

- [Codex for (almost) everything](https://openai.com/index/codex-for-almost-everything/) - image generation and the in-app browser in the Codex app
- [Codex release tracker](https://releasebot.io/updates/openai/codex) - recent changes, including transparent background requests
- [OpenAI's ChatGPT desktop app on Linux](https://thenewstack.io/openais-chatgpt-desktop-linux/) - what the merged app includes, including the in-app browser
