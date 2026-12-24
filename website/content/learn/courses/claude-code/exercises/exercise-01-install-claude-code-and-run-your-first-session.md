---
module: 1
lesson_number: 1
course: claude-code
template: v3
---

# Exercise 1: Install Claude Code and Build Your First Web Page

:::key-concept
At the end Claude Code is installed and working. You also have a one-page website for your business in a folder on your computer. You can open it in your browser and keep improving it through this course.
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

1. **Install the app.** Download the Claude desktop app, install it and sign in. Click **Code**.

   You should see the Code tab open with no upgrade message.

2. **Make a folder.** On your computer, make a folder called `my-business-site`.

3. **Open it.** In the app, choose **Local**, then **Open folder…**, and pick the folder.

4. **Ask for the page.** Paste this, with your details or the sample business:

```text
I'm not a developer. Build a simple one-page website in this folder using plain
HTML and CSS, no frameworks, no external scripts. Business: [name], [one-line offer]
for [customer]. Sections: headline, three benefits, how it works in 3 steps,
pricing placeholder, and a contact email link to [your email]. Mobile friendly,
readable fonts, good contrast. When done, list the files you created and tell me
how to open the page.
```

5. **Watch what Claude does.** When it asks for permission, read what it wants to do before you approve.

6. **Open the page.** In the folder, double-click `index.html`.

   You should see your page in your browser.

7. **Ask for three changes.** One at a time, in plain words. For example a shorter headline, a brand colour and a button. Refresh the browser after each.

8. **Stop it once.** While Claude is working, press Esc or the stop button. Then give it a new instruction. Now you know how to steer.

9. **Ask what the files are:**

```text
Explain each file in this folder in two sentences for a non-developer, and tell
me which file I would edit to change the headline text myself.
```

10. **Change one word yourself.** Open the file Claude named, change one word of the headline, save and refresh the browser.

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

## If you get stuck

- **The Code tab asks you to upgrade.** Claude Code needs a paid plan. Check which account you signed in with.
- **The page looks unchanged.** Refresh the browser. If it is still the same, ask Claude "Did you save the change to index.html?"
- **You prefer typing commands.** The lesson shows the command-line path. It builds the same page.

## Done when

- [ ] The Code tab opens without an upgrade message
- [ ] Your folder holds a working `index.html` you can open in a browser
- [ ] You made three changes by asking and one by hand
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

A patio builder's page might lead with "Paver patios, walls and driveways" and put the phone number at the top.
