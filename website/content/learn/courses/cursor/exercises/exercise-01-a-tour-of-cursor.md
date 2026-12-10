---
module: 1
lesson_number: 1
course: cursor
template: v3
---

# Exercise 1: Set Up Grok Build and Plan Your Site

:::key-concept
At the end Grok Build is installed and set to ask before it runs anything risky. You have a project folder with a file called `SPEC.md`: a plain plan for a one-page website. Every later exercise builds from it.
:::

**Time:** 25 minutes · **You'll need:** a computer (macOS, Windows or Linux), a Grok Build account on any plan, a description of your business (or the sample business) · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: A friend suggests switching Grok Build to Run Everything "so it stops asking." Your laptop has client files and your bank logins saved. What do you do?
- [ ] Switch, since Grok Build's classifier will catch anything risky
- [x] Keep Auto-review or a strict Allowlist; Run Everything runs every tool call with no checks
- [ ] Switch only while the agent is working on the website
Why: Run Everything removes the sandbox and classifier entirely, and even Auto-review is "not a security boundary" per Grok Build's docs, so stricter is better on a computer with sensitive data.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with a computer, a Grok Build account on any tier and a description of your business. You finish with Grok Build installed and your tier noted, a safe run mode set, a project folder you can open in both the Agents Window and Editor, and a SPEC.md for a one-page site with an Out of scope list that every later exercise builds from.
before:
  label: Where you start
  title: An account and an idea
  items:
    - A Grok Build account, any tier
    - Your business description, or Rolling Ledger
after:
  label: What you'll have
  title: A safe setup and a spec
  items:
    - Auto-review or an empty Allowlist
    - A project folder you can navigate
    - SPEC.md with an Out of scope list
source: Exercise 1
:::

1. **Install and sign in.** Download Grok Build from [grok.com/product/download](https://grok.com/product/download#build). Install it and sign in. Look at your plan in the account settings. Check [grok.com/pricing](https://grok.com/pricing) so you know what it includes.

2. **Set your run mode.** Open Settings, then Agents, then Approvals & Execution. Choose **Auto-review**, the default. Or choose **Allowlist** with an empty list if you want to approve every command. Do not choose Run Everything.

3. **Make the project folder.** Create a folder called `<yourbusiness>-site`. If you did the GitHub course, use your site project from there. Open the folder in Grok Build. No business yet? Use **Rolling Ledger**, monthly bookkeeping for independent food truck owners.

4. **Open the Agents Window.** Press Cmd+Shift+P (Ctrl+Shift+P on Windows). Type "Agents Window" and open it. Find the list of agents on the side. Switch back to the Editor and find the list of files.

5. **Plan, do not build.** Start an agent. Press Shift+Tab until it says **Plan**. Paste:

```text
I'm a non-technical founder. This folder will hold a one-page website for
Rolling Ledger, a monthly bookkeeping service for independent food truck owners in
the US. The goal of the page is to get food truck owners to book a 15-minute call.
Ask me up to five questions first. Then propose a plan: page sections in
order, what each section says, files you'll create (plain HTML and CSS only),
and the content you need from me. Don't write any code yet.
```

   You should see questions and then a plan. No files change yet.

6. **Answer its questions.** Use plain words. Push back on anything bigger than a one-page site.

7. **Save the plan as a file.** When you are happy with it, send:

```text
Save the agreed plan as SPEC.md in this folder. Include: business summary,
audience, page goal, sections in order with one line each, design notes,
and an "Out of scope" list (no checkout, no logins, no tracking).
Only create SPEC.md. Don't create any other files.
```

8. **Review the change.** Open the diff, which shows what was added and removed. Read `SPEC.md`. Fix anything wrong by hand or by asking. Find the checkpoint in the chat so you know where you could go back to.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Install Grok Build, sign in and note your tier. Set the run mode to Auto-review or an empty Allowlist. Make the project folder and open the Agents Window and Editor. Start an agent in Plan Mode with the one-page site prompt, answer its questions and push back on scope. Save the agreed plan as SPEC.md only, then read the diff and find the checkpoint.
steps:
  - title: Install, note your tier
    time: 4 min
    who: you
  - title: Set the run mode
    text: Never Run Everything
    time: 2 min
    who: you
  - title: Folder, both views
    text: Agents Window and Editor
    time: 4 min
  - title: Plan Mode prompt
    text: Up to five questions first
    time: 5 min
  - title: Answer and push back
    text: Keep it one page
    time: 5 min
    who: you
  - title: Save SPEC.md, review
    text: Find the checkpoint
    time: 5 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **You cannot find Plan.** Click in the agent's typing box first. Then press Shift+Tab until it says Plan.
- **The agent started building.** You were not in Plan. Click Revert on the checkpoint and start again.
- **The plan has five pages and a blog.** Say: "One page only. Cut everything else."

## Done when

- [ ] Grok Build is installed, signed in, and your tier is noted
- [ ] Run mode is Auto-review or Allowlist, not Run Everything
- [ ] Your project folder contains a `SPEC.md` you've read and agree with
- [ ] `SPEC.md` has an "Out of scope" list
- [ ] You can open the Agents Window and the Editor and explain what each is for

:::figure
id: result
kind: annotated
eyebrow: Finished example
title: Rolling Ledger's SPEC.md, the parts that matter
alt: Rolling Ledger's finished SPEC.md names the audience, independent US food truck owners reading on phones, and one page goal, booking a 15-minute call. It lists sections in order with one line each, ending in the booking button, and an Out of scope list of no checkout, no logins and no tracking that stops later agents adding them.
lang: text
code: |
  Audience: independent US food truck owners, on phones [1]
  Page goal: book a 15-minute call [2]
  Sections: Hero, Problem, How it works, Pricing, FAQ, Book a call [3]
  Out of scope: no checkout, no logins, no tracking [4]
notes:
  - title: Audience
    text: Every agent writes for this person.
  - title: One goal
    text: Every section points at the booking button.
  - title: Sections in order
    text: One line each, so you can check the page against it.
  - title: Out of scope
    text: The list that stops agents adding extras.
source: Exercise 1, Rolling Ledger example
:::

A patio builder's spec would list: what you build, the towns you serve, photos of finished jobs and one "Request a quote" button.

:::coached
**For 1-on-1 coaching clients.** Plan the real thing, not a practice page.

1. Use Plan Mode to draft a spec for the most valuable small piece of software your business needs next (landing page, intake form, quote calculator), including who uses it and how you'll know it works.
2. Ask the agent to list every account, key or customer data the build would touch, and mark which ones it must never see.
3. Price it out: check your Grok Build tier against cursor.com/pricing and decide whether you need Premium for cloud agents and Bugbot.

**Bring to your session:** your SPEC.md, the access list, and your tier decision.

**Your coach will:**
- Tighten the spec's scope and "done when" so agents can build it
- Check the access list for anything touching money or customer data
- Sanity-check the tier choice against how much you'll actually build
:::
