---
module: 1
lesson_number: 1
course: google-gemini
template: v3
---

# Exercise 1: Set Up Gemini as Your First Staff Member

:::key-concept
At the end Gemini knows your business. You have a saved "Business Profile" Google Doc that you reuse in every exercise of this course. You have also run one real task on two versions of Gemini to see how they differ.
:::

**Time:** 25 minutes · **You'll need:** a Google account (Google AI Pro is best, free works with limits), gemini.google.com · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Which model should you start with for a routine job like rewriting a customer email?
- [ ] Gemini 4 Argon, always, because it's the best
- [x] Flash, then move up only if the answer is weak
- [ ] It doesn't matter; all models give the same answer
Why: Flash handles everyday work well and uses less of your allowance. Save Argon for hard or high-stakes work.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with a Google account and a Gemini that knows nothing about your business. You finish with a Business Profile Doc under 200 words, the profile in Customize so every chat starts with it, a written note of which apps you connected and why, and a default model picked from a side-by-side test.
before:
  label: Where you start
  title: A Gemini that doesn't know you
  items:
    - A Google account
    - Generic answers
after:
  label: What you'll have
  title: Your first staff member
  items:
    - A Business Profile under 200 words
    - The profile in Customize
    - Apps connected on purpose
    - A default model, tested
source: Exercise 1
:::

1. **Pick your business.** No idea yet? Use the sample for this course: "Rolling Ledger", monthly bookkeeping for independent food truck owners in the US.

2. **Check your plan.** In the Gemini app, open the menu next to the typing box. Write down the names you see there. Compare them with the [Google AI plans page](https://gemini.google/subscriptions/). Note whether you have Pro and Gemini 4 Argon.

3. **Draft your business profile.** Start a new chat on Flash, the fast version, and paste:

```text
Interview me to write a business profile for my AI assistant.
Ask one question at a time, eight questions total, covering: what I sell, who buys, their main problem, my prices or price range, my tone of voice, what I never do, my tools, and my goal for the next 90 days.
After the last answer, write a profile under 200 words in second person ("You are working for...").
```

   You should get eight questions, one at a time, and then a short profile.

4. **Save it.** Copy the profile into a new Google Doc named `Business Profile`. This is the one place your business facts live.

5. **Add it to Customize.** Open Customize in the left menu of the Gemini app. Add the profile so Gemini uses it in every chat. No Customize yet? Keep the Doc and attach it to each chat for now.

6. **Connect apps on purpose.** In the same place, connect Gmail and Drive only if you will use them in this course. Write one line in your Doc on what you connected and why.

7. **Run the same job twice.** Paste this into a Flash chat and into an Argon chat:

```text
Using my business profile, write the three questions a skeptical first-time customer would ask before buying, and a short, honest answer to each.
```

8. **Compare.** In your Doc, add a short table: which version, what it did well, what it got wrong and which you would use for this job.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Check which models your plan shows. Let Gemini interview you with eight questions and write a profile under 200 words. Save it as a Business Profile Doc and add it to Customize. Connect only the apps you'll use and note why. Then run the same customer-questions prompt on Flash and Pro or Argon, and compare them in a small table.
steps:
  - title: Check your plan
    time: 3 min
    who: you
  - title: Eight-question interview
    text: A profile under 200 words
    time: 8 min
  - title: Save it, add to Customize
    time: 4 min
    who: you
  - title: Connect apps on purpose
    time: 3 min
    who: you
  - title: Flash vs Argon, same prompt
    text: Compare in a table
    time: 7 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **You do not see Argon.** It comes with a paid plan. Compare Flash with whatever second choice your menu shows.
- **The profile sounds like an ad.** Tell Gemini: "Plain facts only. No sales words."
- **Gemini ignores your profile.** Attach the Doc to the chat and say "use my Business Profile".

## Done when

- [ ] You have a "Business Profile" Google Doc under 200 words
- [ ] The profile is in Customize, or you've noted it isn't available yet on your account
- [ ] You've listed which apps you connected and why
- [ ] You've compared two models on the same prompt and picked a default

:::figure
id: result
kind: table
eyebrow: What step 8 looks like
title: A model comparison for Rolling Ledger
alt: A sample comparison table for Rolling Ledger. Flash answered the three skeptical customer questions fast and plainly but gave a generic answer on pricing. Argon tied its answers to the profile, such as food truck receipts and seasonal cash flow, but ran longer. The pick for this job is Flash, with Pro for pricing or contract questions. Your own results will differ.
columns: Model | Did well | Got wrong | Use for
rows:
  - Flash | Fast, plain answers | Generic on pricing | Default
  - Argon | Tied to food truck receipts | Ran long | Pricing, contracts
takeaway: Start on Flash. Step up when the answer is thin.
source: Exercise 1, sample result
:::

A patio builder's profile would name the towns they serve, the kinds of jobs they take and how a customer asks for a quote.

:::coached
**For 1-on-1 coaching clients.** Do this on your real business, then push it further:

1. Write a second profile for your ideal customer ("You are a food truck owner who...") and save it as its own Doc.
2. Run the customer-question prompt on three models and score each answer 1 to 5 on accuracy and usefulness.
3. Draft a one-page "AI use policy" for your business: which data never goes into AI, which plan holds client data, and who approves outbound messages.

**Bring to your session:** your Business Profile, your customer profile, the model comparison table and your draft AI use policy.

**Your coach will:**
- Tighten your profile so it removes the generic answers you're still getting
- Review your AI use policy against your client contracts and data
- Recommend the plan (personal vs. Workspace) that fits where your business is now
:::
