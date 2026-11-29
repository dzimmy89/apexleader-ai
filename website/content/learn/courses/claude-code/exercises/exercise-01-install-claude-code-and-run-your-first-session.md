---
module: 1
lesson_number: 1
course: claude-code
template: v2
---

# Exercise 1: Install Claude Code and Build Your First Web Page

:::key-concept
You'll install Claude Code, run your first session, and build a one-page website for your business in a folder on your computer. At the end you have a working install and a real `index.html` page you can open in your browser and keep improving through this course.
:::

**Time:** 30 minutes · **You'll need:** A Pro or Max Claude plan, a Mac or Windows computer, your founder brief or the Rolling Ledger sample · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a Claude Pro or Max plan, a computer and your founder brief or the Rolling Ledger sample, with no coding tools installed. You finish with a working Claude Code install, a one-page index.html you can open in a browser, three improvements made by prompting, one made by hand, and practice stopping and redirecting Claude.
before:
  label: Where you start
  title: A plan, a computer, no code
  items:
    - A Pro or Max Claude plan
    - Your founder brief or the Rolling Ledger sample
after:
  label: What you'll have
  title: A working install and a real page
  items:
    - Claude Code installed and signed in
    - index.html that opens in your browser
    - Three prompted changes, one by hand
    - One stop-and-redirect practiced
source: Exercise 1
:::

## Warm-up

:::checkpoint
Q: Where should you start Claude Code for this exercise?
- [ ] In your home folder, so Claude can see everything
- [x] In a new, dedicated project folder for the website
- [ ] On your Desktop, where your files are
Why: Claude works on the folder you start it in, so a dedicated project folder keeps its reach limited to what the task needs.
:::

## Steps

1. Choose your path: desktop app (Code tab) or terminal. If you've never used a terminal, choose the desktop app.
2. Install:
   - Desktop: download and install the Claude desktop app, sign in, click **Code**.
   - Terminal: run the install command for your system from Lesson 1, open a new terminal, and run `claude --version`. If it fails, run `claude doctor` and follow the fix it suggests.
3. Create a folder called `my-business-site` (or `rolling-ledger-site`). In the desktop app, choose **Local** and **Open folder…**. In the terminal, run `cd my-business-site` and then `claude`, and sign in when the browser opens.
4. Paste this prompt, filling in your details or using the sample business:

```text
I'm not a developer. Build a simple one-page website in this folder using plain
HTML and CSS, no frameworks, no external scripts. Business: [name], [one-line offer]
for [customer]. Sections: headline, three benefits, how it works in 3 steps,
pricing placeholder, and a contact email link to [your email]. Mobile friendly,
readable fonts, good contrast. When done, list the files you created and tell me
how to open the page.
```

5. Watch what Claude does. If it asks for permission, read what it wants to do before approving.
6. Open `index.html` in your browser. Then make three improvements in plain English, one at a time, for example a shorter headline, a brand color, and a call-to-action button.
7. Press Esc (or the stop button) once while Claude is working, then redirect it with a new instruction, so you've practiced steering.
8. Ask Claude:

```text
Explain each file in this folder in two sentences for a non-developer, and tell
me which file I would edit to change the headline text myself.
```

9. Change one word of the headline yourself in that file, save, and refresh the browser.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 30 minutes, step by step
alt: Choose the desktop app or the terminal and install it. Make a my-business-site folder and open Claude there. Paste the one-page site prompt and read each permission request. Open index.html and make three improvements one at a time. Press Esc once and redirect. Ask Claude to explain each file, then change one headline word yourself and refresh.
steps:
  - title: Choose and install
    text: Desktop app if a terminal is new
    time: 8 min
    who: you
  - title: Folder, then open Claude
    text: my-business-site, sign in
    time: 3 min
    who: you
  - title: Paste the site prompt
    text: Read each permission before approving
    time: 6 min
  - title: Three improvements
    text: One at a time, in plain English
    time: 7 min
    who: you
  - title: Stop and redirect
    text: Esc once, then a new instruction
    time: 2 min
    who: you
  - title: Explain, then edit by hand
    text: One headline word, save, refresh
    time: 4 min
    who: you
source: Exercise 1, steps 1 to 9
note: Times are estimates
:::

## Done when

- [ ] `claude --version` prints a version, or the Code tab opens without an upgrade prompt
- [ ] Your folder contains a working `index.html` you can open in a browser
- [ ] You made at least three improvements by prompting and one by hand
- [ ] You stopped and redirected Claude at least once

:::coached
**For 1-on-1 coaching clients.** Go beyond the sample page:

1. Install both the desktop app and the terminal version, and run the same request in each.
2. Have Claude build a three-page site (home, services, about) from your real founder brief, with no invented testimonials.
3. Ask Claude to audit the site for accessibility and mobile issues and fix the top five.

**Bring to your session:** the site folder (or screenshots), the prompts you used, and any errors you hit.

**Your coach will:**
- Review the site copy and structure against your offer
- Help you fix any install or PATH issues live
- Agree which surface (desktop or terminal) you'll use day to day
:::

:::figure
id: result
kind: annotated
eyebrow: Finished example
title: What's in Rolling Ledger's folder at the end
alt: The finished rolling-ledger-site folder holds index.html with the headline, three benefits, three steps, a pricing placeholder and a contact link, plus styles.css with the warm green brand colour. The headline line in index.html is the one you edit by hand. Nothing else is needed, no frameworks and no external scripts.
lang: text
code: |
  rolling-ledger-site/
    index.html    page sections, top to bottom [1]
    styles.css    colours, fonts, phone layout [2]
  <h1>Books done for food trucks, monthly</h1> [3]
notes:
  - title: index.html
    text: Headline, three benefits, three steps, pricing placeholder, contact email link.
  - title: styles.css
    text: The warm green and the button style you asked for. No frameworks.
  - title: Your hand edit
    text: The one line you change yourself, save and refresh to see it.
source: Exercise 1, Rolling Ledger example
:::

