---
module: 1
lesson_number: 3
course: codex
template: v3
---

# Exercise 3: Design and Build a Client Intake Form

:::key-concept
At the end you have a client intake form that works on screen, though it does not send anywhere yet. Codex draws three versions as pictures. You pick one, it builds the page to match and it makes a small set of matching icons.
:::

**Time:** 30 minutes · **You'll need:** Codex, your tools project from Exercises 1 and 2 · **Builds on:** Lesson 3

## Warm-up

:::checkpoint
Q: Your favorite mockup has the headline painted into the image. What's the right way to build it?
- [ ] Use the image as the page, since it already looks right
- [x] Rebuild the layout in HTML and CSS with the headline as real text
- [ ] Put the image on the page and repeat the headline underneath
Why: Text inside an image can't be edited, read by screen readers or found by search engines, and may contain spelling errors.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with the tools project and only a description of the intake form you want. You finish with three mockups and one refined final design, a working intake form in real HTML that matches it and sends no data yet, four matching icons with transparent backgrounds under 20 KB each, every image checked, and everything merged through a pull request.
before:
  label: Where you start
  title: An idea for a form
  items:
    - The tools project
    - No design, no assets
after:
  label: What you'll have
  title: A form and a small brand kit
  items:
    - intake-final.png from three mockups
    - /intake/index.html, sends no data
    - Four icons under 20 KB
    - Merged through a PR
source: Exercise 3
:::

1. **Create a branch.** A branch is a separate line of work that does not touch the main version. In Codex on your computer, ask: "Create a new branch called intake-form." All of this exercise goes there.

2. **Make three mockups.** A mockup is a picture of how a page could look. Send:

```text
Read AGENTS.md. Generate three phone-size (9:16) mockups of a one-page
client intake form for Rolling Ledger. Fields: name, business name, email,
number of bank accounts, monthly transactions (dropdown: under 150,
150 to 300, over 300), "What's your biggest bookkeeping headache?"
(text box), Submit button. Use made-up sample entries only.
A: warm cream with rounded fields. B: clean white with teal accent.
C: one question per screen with a progress bar. Save to /mockups.
```

3. **Pick and refine.** Choose one. Give two or three specific changes. Save the final as `/mockups/intake-final.png`. Stop after three rounds.

4. **Build it.** Send:

```text
Build /intake/index.html to match /mockups/intake-final.png as closely as
plain HTML and CSS allow. All text as real HTML. Labels tied to inputs.
The form must not send data anywhere: on submit, show "Thanks, we'll be in
touch within one business day." Add a one-line privacy note under the
email field. Open it in the in-app browser at phone width, screenshot it,
and list every difference from the mockup.
```

   You should see the form in the in-app browser.

5. **Compare and comment.** Put the mockup and the in-app browser side by side. Comment on two things in the browser view. Let Codex fix them.

6. **Make matching icons.** Send:

```text
Create four simple line icons in the same style as the intake form: bank
feeds, receipt photos, monthly report, tax-time ready. Transparent
background, 512 x 512. Save to /images/icons, then make web copies under
20 KB each and report file sizes.
```

7. **Check every image.** Zoom in on each icon and mockup. Look for odd shapes, stray text or anything that looks like a real brand. Remake any that fail.

8. **Save and merge.** Ask Codex to commit on the branch, push and open a pull request that lists the files added. Review it on GitHub and merge.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 30 minutes, step by step
alt: Create an intake-form branch. Generate three phone-size mockups with made-up sample entries. Pick one and refine it for up to three rounds. Build the form to match, with real HTML text and no data sent. Compare side by side and comment on two things. Make four matching icons, check every image, then commit, open a pull request and merge.
steps:
  - title: Branch, three mockups
    time: 5 min
  - title: Pick and refine
    text: Three rounds at most
    time: 6 min
    who: you
  - title: Build to match
    text: Real text, sends no data
    time: 6 min
  - title: Compare and comment
    text: Two things in the browser
    time: 4 min
    who: you
  - title: Four icons, check all
    time: 6 min
  - title: Commit, PR, merge
    time: 3 min
    who: you
source: Exercise 3, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The mockup has the headline drawn into the picture.** Use the picture for layout only. The built page must use real text.
- **The built page does not match.** Comment on the two biggest gaps first. Small ones can wait.
- **An icon has a white box behind it.** Ask again for "transparent background, PNG" and check it on a dark color.

## Done when

- [ ] Three mockups were generated and one was refined into `intake-final.png`
- [ ] `/intake/index.html` matches the mockup closely, uses real HTML text, and sends no data
- [ ] Four icons with transparent backgrounds, each under 20 KB for the web
- [ ] Every image passed your text, detail and likeness check
- [ ] Everything was merged through a pull request

:::figure
id: result
kind: cards
eyebrow: Finished example
title: What Rolling Ledger's intake branch holds
alt: Rolling Ledger's intake-form branch holds the three mockups and intake-final.png in /mockups, the working form at /intake/index.html with a privacy note and a thanks message that sends no data, and four 2 pixel teal line icons for bank feeds, receipt photos, monthly report and tax-time ready, each under 20 KB for the web.
items:
  - title: /mockups
    text: A, B, C and intake-final.png. Made-up sample entries.
    icon: image
  - title: /intake/index.html
    text: Real HTML text, privacy note, "Thanks, we'll be in touch". Sends nothing.
    icon: file-code
  - title: /images/icons
    text: Bank feeds, receipt photos, monthly report, tax-time ready. Under 20 KB.
    icon: shapes
source: Exercise 3, Rolling Ledger example
:::

A patio builder's intake form would ask for the address, the size of the area, photos and what surface is there now.

:::coached
**For 1-on-1 coaching clients.** Design the screen that matters most to your revenue.

1. Pick your highest-value screen (booking, quote request, onboarding) and generate three mockups that test different approaches, not just colors.
2. Build the strongest one, and write the five questions you'd ask a real customer looking at it.
3. Draft the plan for connecting the form to where data should go (CRM, inbox), including what you'll approve before it goes live and what customer data it collects and why.

**Bring to your session:** the mockups, the built screen, your five questions, and the data plan.

**Your coach will:**
- Critique the design against your audience and goal
- Review the data plan for privacy and collection you don't need
- Help you plan a short test with two or three real customers
:::
