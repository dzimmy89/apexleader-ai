---
module: 1
lesson_number: 2
course: claude-for-founders
template: v2
---

# Exercise 2: Build Your Company HQ Project

:::key-concept
You'll build a working "Company HQ" Project with instructions, five knowledge files and a decision log, then test it on a real planning question. At the end you have a business brain that every future strategy chat starts from.
:::

**Time:** 30 minutes · **You'll need:** Your founder brief from Exercise 1, a Claude account (Free allows up to 5 Projects) · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2
title: Where you start, and what you'll have
alt: You start with a founder brief you paste into chats by hand. You finish with a Company HQ Project whose instructions hold Always and Never lists, five checked knowledge files with no guesses left, a 30-day plan produced without re-explaining your business, and a decision log with at least five dated entries.
before:
  label: Where you start
  title: A brief you paste by hand
  items:
    - Your founder brief from Exercise 1
    - Facts about your offer in your head
after:
  label: What you'll have
  title: A Company HQ that starts briefed
  items:
    - Instructions with Always and Never lists
    - Five knowledge files, no [CHECK] guesses left
    - A 30-day plan, no re-explaining
    - A decision log with five dated entries
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: Which file will most reduce the number of times you re-explain past choices to Claude?
- [ ] A copy of every email you sent last month
- [x] A dated decision log with one-line reasons
- [ ] A long history of your industry
Why: A decision log tells Claude what is already settled and why, so it builds on decisions instead of reopening them.
:::

## Steps

1. Go to Projects and click **+ New Project**. Name it "Company HQ" (or "Rolling Ledger HQ" if you're using the sample business).
2. Click **Set project instructions** and paste the template from Lesson 2. Replace the business details with yours. Keep the Never list, including "Never give tax or legal advice" and the DRAFT FOR FOUNDER APPROVAL rule.
3. Create your knowledge files. If you don't have them yet, have Claude draft them in a normal chat, then review each one before you upload:

```text
Using my founder brief below, draft three short documents, each under one page:
1) OFFER AND PRICING: what we sell, who it's for, price, what's included and excluded.
2) BRAND VOICE: 6 rules for how we write, plus 2 short examples and 2 "never write like this" examples.
3) CUSTOMER NOTES: the top 8 questions or objections our customer is likely to have.
Mark anything you guessed with [CHECK].

[paste founder brief]
```

4. Fix every [CHECK] item with real facts or remove it. Do not upload guesses as facts.
5. Create a fifth file called DECISION LOG with today's date and at least three decisions you have already made (for example: "Flat monthly fee, not hourly, because owners hate surprise bills").
6. Upload all five to the Project knowledge panel with **+**.
7. Start a chat inside the Project and run this test:

```text
Using only project knowledge, give me a 30-day plan to land my first 3 customers.
One page. Week by week. End with the single riskiest assumption in the plan.
```

8. Check the answer for invented facts. If you find one, add the true fact to the right knowledge file and re-upload it.
9. At the end of the chat, ask Claude to summarize the decisions you made as dated bullets. Add them to the decision log and re-upload.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: From an empty Project to a tested one
alt: Create the Company HQ Project and paste the instructions template with its Never list. Have Claude draft offer, voice and customer files marking guesses with CHECK, fix every CHECK yourself, add a decision log with three decisions, upload all five, run the 30-day plan test, fix any invented fact in the right file, then add the chat's decisions to the log.
steps:
  - title: Create Company HQ
    text: Instructions template, Never list kept
  - title: Draft three files
    text: Guesses marked [CHECK]
  - title: Fix every [CHECK]
    text: Real facts, or remove it
    who: you
  - title: Decision log, upload all 5
    text: At least three decisions to start
  - title: Run the 30-day test
    text: Using only project knowledge
  - title: Fix and log
    text: True facts in, decisions dated
    who: you
source: Exercise 2, steps 1 to 9
:::

## Done when

- [ ] Company HQ exists with instructions that include Always and Never lists
- [ ] Five knowledge files are uploaded, with no [CHECK] guesses left in them
- [ ] A 30-day plan was produced without you re-explaining your business
- [ ] The decision log has at least five dated entries

:::coached
**For 1-on-1 coaching clients.** Build the full three-Project setup for your real business:

1. Create Company HQ, Marketing and Sales, and Operations, each with its own instructions.
2. Turn off "Use account memory" on one Project and test that it does not know your account facts.
3. Run the same planning prompt in Company HQ and in a plain chat, and compare the quality.

**Bring to your session:** your three sets of Project instructions, your knowledge file list, and both versions of the plan.

**Your coach will:**
- Tighten your instructions so they are specific and testable
- Spot knowledge files that are stale, too long, or contain data that should not be there
- Agree a weekly 10-minute maintenance routine with you
:::

:::figure
id: result
kind: timeline
eyebrow: Example decision log · Rolling Ledger
title: What five dated decisions look like
alt: An example Rolling Ledger decision log with five dated entries, each with its reason. A flat monthly fee, not hourly, because owners hate surprise bills. Books closed by the 10th so owners see last month early. A one-page profit report instead of full statements. No tax advice, referrals to a CPA. And the first 3 customers from Austin, where the founder knows truck owners.
items:
  - when: Entry 1
    title: Flat monthly fee, not hourly
    text: Owners hate surprise bills
  - when: Entry 2
    title: Books closed by the 10th
    text: Owners see last month while it still matters
  - when: Entry 3
    title: A one-page profit report
    text: Full statements go unread
  - when: Entry 4
    title: No tax advice, refer to a CPA
    text: Keeps us inside what we're licensed for
  - when: Entry 5
    title: First 3 customers from one city
    text: Where the founder already knows truck owners
    you: true
source: Exercise 2, step 5
note: Illustrative Rolling Ledger entries
:::

