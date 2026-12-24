---
module: 1
lesson_number: 2
course: build-product-and-site
template: v3
---

# Exercise 2: Build Version 1 of Your Landing Page

:::key-concept
At the end you have a working landing page on your own computer, built by an AI builder from your SPEC.md. It planned first, then built, then showed you screenshots as proof. The page passes your own "Done when" checks.
:::

**Time:** 45 minutes · **You'll need:** Claude Code (Claude Pro or higher), your project folder from Exercise 1 · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with SPEC.md and your copy. You finish with index.html and styles.css showing every section in order, screenshots at 375 and 1280 pixels plus a check on your own phone, every done-when item passed or its fail accepted in writing, no TODOs and no invented text left, and a rules file holding your standing rules.
before:
  label: Where you start
  title: A spec and copy
  items:
    - SPEC.md and content/
    - Claude Code or Grok Build
after:
  label: What you'll have
  title: A built, checked page
  items:
    - index.html and styles.css
    - Screenshots at 375 and 1280
    - Every done item passed
    - AGENTS.md with your rules
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: You've corrected the agent three times about the same button and it keeps getting it wrong. What's the best next move?
- [ ] Keep correcting in the same chat, with more capital letters
- [ ] Give up on the agent and hand-edit the HTML
- [x] Add the rule to SPEC.md, clear or restart the session, and ask again with a sharper prompt
Why: A long session full of failed attempts confuses the agent. A fresh session with the rule written into the spec usually gets it right first time.
:::

## Steps

1. **Open your folder.** In the Claude desktop app, click **Code** and choose your project folder. Lesson 2 names other builders you can use the same way.

2. **Write the rules file.** Ask:

    ```text
    Create AGENTS.md in this folder with these rules, word for word:
    - Read SPEC.md before any change. If a request conflicts with SPEC.md, ask me.
    - Plain HTML and CSS. No frameworks, no build step, no npm packages.
    - Use copy from /content exactly. Never invent testimonials, prices, numbers or names.
    - Mobile first. Check every change at 375px and 1280px wide.
    - After each change, preview the page, take screenshots, and list what you checked.
    - Never add analytics, tracking, cookies or third-party scripts without asking.
    - Never put passwords, API keys or tokens in any file.
    - Tell me which files you changed.
    ```

    Then ask for a second file called CLAUDE.md that holds the single line `@AGENTS.md`. Claude Code reads that file, so it loads the same rules.

    You should see AGENTS.md and CLAUDE.md in your folder.

3. **Switch to plan mode.** Press Shift+Tab until it says plan mode. In plan mode nothing is built. Then paste:

    ```text
    Read SPEC.md, AGENTS.md and everything in /content.
    Propose a build plan: files to create, section order, and how you'll check each
    "Done when" item. List every assumption and every [TODO]. Don't build yet.
    ```

4. **Settle the guesses.** Edit SPEC.md wherever you disagree with a guess. Ask for a new plan if you need one.

5. **Build.** Approve the plan and let Claude make the page.

6. **Ask for proof.** Paste:

    ```text
    Preview index.html locally. Take screenshots at 375px and 1280px.
    Mark every "Done when" item in SPEC.md as pass or fail with evidence.
    Fix failures, then show me the final screenshots and the list of [TODO]s.
    ```

    You should see screenshots at two widths and a pass or fail for each "Done when" line.

7. **Review like an owner.** Open the page in your own browser and on your phone. Write one numbered list of feedback and send it. Ask for proof again.

8. **Close the [TODO]s.** Write any missing words in /content yourself. Then ask Claude to update the page from them.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 45 minutes, step by step
alt: Install and open Claude Code or Grok Build in your project folder. Have the agent write the rules file. Ask for a plan in plan mode and fix the spec where it's wrong. Approve and let it build. Ask for screenshots and pass or fail on every done-when item. Review on your own phone with one batch of numbered feedback, then close the TODOs with your own copy.
steps:
  - title: Install and open
    time: 6 min
    who: you
  - title: Rules file
    time: 4 min
    who: agent
  - title: Plan mode
    text: Fix the spec
    time: 8 min
    who: you
  - title: Build
    time: 10 min
    who: agent
  - title: Verify with evidence
    time: 7 min
    who: agent
  - title: Review, close TODOs
    time: 10 min
    who: you
source: Exercise 2, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **Claude builds before you approve.** You are not in plan mode. Press Shift+Tab and ask again.
- **You fix the same thing three times.** Stop. Put the rule in SPEC.md, start a new session and ask again.
- **You cannot open the page on your phone.** Ask Claude: "How do I view this page on my phone from my computer?"

## Done when

- [ ] index.html and styles.css exist and the page shows every section in SPEC.md, in order
- [ ] You've seen screenshots at 375px and 1280px, and the page looks right on your own phone
- [ ] The agent reported pass on every "Done when" item, or you've accepted each fail in writing in SPEC.md
- [ ] No [TODO]s remain and no text on the page was invented by the agent
- [ ] AGENTS.md (and CLAUDE.md if you use Claude Code) holds your standing rules

:::coached
**For 1-on-1 coaching clients.** Build two directions and choose with data from real people.

1. Ask the agent to build a second version of the hero and price sections on a copy of the page (`index-b.html`), using one of your alternative hero options.
2. Show both versions on your phone to three people who match your customer. Ask only: "What does this business do, and what would you click?" Write down their exact words.
3. Turn the winning version's lessons into SPEC.md changes, rebuild, and delete the losing version.

**Bring to your session:** both versions (screenshots or live on your laptop), the three people's answers, and your updated SPEC.md.

**Your coach will:**
- Review the page on a phone, live, against your spec and your customer
- Help you decide what to cut, which is usually more valuable than what to add
- Check your rules file for gaps before agents touch the site again
:::

:::figure
id: result
kind: table
eyebrow: What step 5 looks like
title: The agent's verification report
alt: A sample verification report for Rolling Ledger. The W3C validator check passes with no errors. The 375 pixel screenshot fails at first, the hero image pushes the button below the fold, and the agent fixes it. The 1280 pixel screenshot passes. Every link works except the booking link, still a TODO until you add the real URL. Images are under 300 KB with alt text.
columns: Done when | Result
rows:
  - W3C validator, no errors | pass
  - Every section at 375px | fail
  - Every section at 1280px | pass
  - Every link goes somewhere real | maybe
  - Images under 300 KB, with alt | pass
takeaway: A fail with a screenshot beats "looks great." Fix it, then re-run.
source: Exercise 2, sample report
:::

A patio builder's proof list might include: "Phone number is tappable on a phone" and "Request an estimate button shows without scrolling".
