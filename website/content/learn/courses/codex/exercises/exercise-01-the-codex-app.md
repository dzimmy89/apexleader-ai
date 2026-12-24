---
module: 1
lesson_number: 1
course: codex
template: v3
---

# Exercise 1: Build Your First Internal Tool With Codex

:::key-concept
At the end you have a working price quote calculator you can use on sales calls. Codex builds it as one file from your pricing rules. You check the math, ask for one visual change and save a version.
:::

**Time:** 25 minutes · **You'll need:** the ChatGPT desktop app with Codex, a ChatGPT plan that includes Codex, your pricing (or the sample below) · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Where should Codex's standing rules for your business live?
- [ ] In a long first message you paste at the start of every chat
- [x] In an `AGENTS.md` file in the project folder
- [ ] In Codex's memory, so you never have to write them down
Why: `AGENTS.md` is read by every Codex task in that project, travels with the folder, and is also read by other coding agents like Grok Build and Copilot.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with the ChatGPT desktop app, a plan that includes Codex and your pricing, quoted by hand on sales calls. You finish with a tools project folder holding AGENTS.md, pricing-rules.md and a single-file quote calculator that gets three test cases right, one checked by you, plus one change made by commenting in the browser and a first Git commit.
before:
  label: Where you start
  title: Quotes worked out by hand
  items:
    - The ChatGPT desktop app with Codex
    - Your pricing, or the sample
after:
  label: What you'll have
  title: A quote calculator for sales calls
  items:
    - AGENTS.md and pricing-rules.md
    - quote-calculator.html, three cases right
    - One browser-comment change
    - A first commit
source: Exercise 1
:::

1. **Install and sign in.** Install the ChatGPT desktop app, sign in and switch to Codex. Open settings and find the **Usage** panel. That is where you check your credits.

2. **Create the project folder.** Make an empty folder called `<yourbusiness>-tools`. Add it as a project. No business yet? Use **Rolling Ledger**, monthly bookkeeping for independent food truck owners.

3. **Add your pricing rules.** Create `pricing-rules.md` in the folder. Use your own rules, or this sample:

```text
# Rolling Ledger pricing (sample)
- Base fee: $149 per month, includes 1 bank account and up to 150 transactions
- Each extra bank account: $25 per month
- 151 to 300 transactions: add $50 per month
- Over 300 transactions: add $100 per month
- Catch-up bookkeeping: quoted separately, not in this calculator
```

4. **Write AGENTS.md with Codex.** This file holds the standing rules for the project. Send:

```text
Write AGENTS.md for this project. Include: a two-line summary of Rolling
Ledger; "build simple, single-file tools a non-developer can open in a
browser"; "never put passwords, API keys or client data in files"; "ask
before installing anything or using the internet"; "never send emails or
submit data to outside services"; "explain every change in plain English".
Show me the file before saving.
```

   Edit anything that does not sound like you. Then let it save.

5. **Build the calculator.** Send:

```text
Build quote-calculator.html as a single file using pricing-rules.md.
Inputs: number of bank accounts, monthly transactions. Show the monthly
fee and a one-line breakdown. Add a note that catch-up work is quoted
separately. Open it in the in-app browser and test these three cases:
1 account/100 transactions, 3 accounts/220, 2 accounts/450.
Show me the results next to what pricing-rules.md says they should be.
```

   You should see the calculator open in the in-app browser with three test cases.

6. **Check the math yourself.** Work out one of the three cases by hand. If it is off, tell Codex which rule it got wrong.

7. **Comment in the browser.** Use the in-app browser to comment on one visual detail, such as "make the total larger and bold". Check Codex applies it.

8. **Save a version.** Ask: "Make this folder a git repository and commit everything with a clear message. Don't push anywhere yet."

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Install the app, switch to Codex and find the Usage panel. Create an empty tools folder and add pricing-rules.md. Write AGENTS.md with Codex and edit it to sound like you. Build the calculator and test three cases in the in-app browser. Work out one case by hand. Comment on one visual detail in the browser, then make the folder a Git repository and commit.
steps:
  - title: Install, find Usage
    time: 3 min
    who: you
  - title: Folder and pricing rules
    time: 3 min
    who: you
  - title: AGENTS.md with Codex
    text: Edit it to sound like you
    time: 5 min
  - title: Build and test three cases
    text: In the in-app browser
    time: 7 min
  - title: One case by hand
    time: 3 min
    who: you
  - title: Comment, then commit
    time: 4 min
    who: you
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A total is wrong.** Name the rule and the right answer: "Extra accounts are $25 each, so this case is $199."
- **Codex made several files.** Say: "One file only, quote-calculator.html. Remove the others."
- **You cannot find Codex in the app.** Update the app. Check your plan includes Codex on the Usage panel.

## Done when

- [ ] Your tools project folder has `AGENTS.md`, `pricing-rules.md` and `quote-calculator.html`
- [ ] The calculator gives correct results for three test cases, one checked by hand
- [ ] You made one change by commenting in the in-app browser
- [ ] The folder is a Git repository with at least one commit
- [ ] You know where the Usage panel is

:::figure
id: result
kind: table
eyebrow: Finished example
title: The three test cases, against the sample pricing rules
alt: Using the sample Rolling Ledger pricing, one bank account and 100 transactions costs the 149 dollar base fee. Three accounts and 220 transactions costs 149 plus 50 for two extra accounts plus 50 for 151 to 300 transactions, 249 dollars. Two accounts and 450 transactions costs 149 plus 25 plus 100, 274 dollars. The calculator should match all three.
columns: Case | Breakdown | Monthly fee
rows:
  - 1 account, 100 transactions | Base fee only | $149
  - 3 accounts, 220 transactions | $149 + 2 x $25 + $50 | $249
  - 2 accounts, 450 transactions | $149 + $25 + $100 | $274
takeaway: Work one out by hand. If it differs, tell Codex which rule it got wrong.
source: Exercise 1, sample pricing rules
:::

A patio builder could build a rough estimator: square feet times a material rate, plus base prep. Label it "estimate only, final price after site visit".

:::coached
**For 1-on-1 coaching clients.** Build the tool your sales calls actually need.

1. Write your real pricing rules, including edge cases you usually handle in your head.
2. Have Codex build the calculator, then generate ten test cases from the rules and check every result.
3. Ask Codex to add a "copy quote summary" button that produces a short, plain text summary you can paste into an email you send yourself.

**Bring to your session:** your pricing rules, the calculator, and the ten test cases with any mismatches.

**Your coach will:**
- Review your pricing logic for gaps and confusing tiers
- Check the calculator against tricky cases
- Help you decide where the tool should live and who can use it
:::
