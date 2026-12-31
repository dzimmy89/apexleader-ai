---
module: 1
lesson_number: 1
course: google-gemini
template: v2
---

# Exercise 1: Set Up Gemini as Your First Staff Member

:::key-concept
You'll set up the Gemini app with a business profile, connect only the apps you need, and run one real task on two models to see the difference. At the end you'll have a saved "Business Profile" Google Doc you'll reuse in every exercise of this course.
:::

**Time:** 25 minutes · **You'll need:** A Google account (Google AI Pro recommended, free works with limits), access to gemini.google.com · **Builds on:** Lesson 1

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

## Warm-up

:::checkpoint
Q: Which model should you start with for a routine job like rewriting a customer email?
- [ ] The strongest one, always, because it's the best
- [x] Helium, then move up only if the answer is weak
- [ ] It doesn't matter; all models give the same answer
Why: Helium handles everyday work well and uses less of your allowance. Save Neon for hard or high-stakes work.
:::

## Steps

1. **Pick your business.** If you don't have an idea yet, use the sample business for this course: "Rolling Ledger," monthly bookkeeping for independent food truck owners in the US.
2. **Check your plan.** In the Gemini app, open the model menu by the prompt box and write down which models you see. Compare with the [Google AI plans page](https://gemini.google/subscriptions/). Note whether you have Helium and Neon. On the free plan you will see no menu, because Auto picks for you.
3. **Draft your business profile.** Start a new chat on Helium (or Auto) and paste:

```text
Interview me to write a business profile for my AI assistant.
Ask one question at a time, eight questions total, covering: what I sell, who buys, their main problem, my prices or price range, my tone of voice, what I never do, my tools, and my goal for the next 90 days.
After the last answer, write a profile under 200 words in second person ("You are working for...").
```

4. **Save it.** Copy the profile into a new Google Doc named "Business Profile." This is your source of truth.
5. **Add it to Customize.** Open Customize in the left menu of the Gemini app and add the profile so Gemini uses it in every chat. If you don't see Customize yet, keep the Doc and attach it to chats for now.
6. **Connect apps on purpose.** In the same area, connect Gmail and Drive only if you'll use them in this course. Write one line in your Doc listing what you connected and why.
7. **Run a model test.** Paste the same prompt into a Helium chat and a Neon chat. On AI Plus, compare Helium on low and on high. On the free plan, run it once and note the answer:

```text
Using my business profile, write the three questions a skeptical first-time customer would ask before buying, and a short, honest answer to each.
```

8. **Compare.** In your Doc, add a short table: model, what it did well, what it got wrong, which you'd use for this job.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Check which models your plan shows. Let Gemini interview you with eight questions and write a profile under 200 words. Save it as a Business Profile Doc and add it to Customize. Connect only the apps you'll use and note why. Then run the same customer-questions prompt on Helium and Neon, and compare them in a small table.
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
  - title: Helium vs Neon, same prompt
    text: Compare in a table
    time: 7 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## Done when

- [ ] You have a "Business Profile" Google Doc under 200 words
- [ ] The profile is in Customize, or you've noted it isn't available yet on your account
- [ ] You've listed which apps you connected and why
- [ ] You've compared two answers to the same prompt and picked a default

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

:::figure
id: result
kind: table
eyebrow: What step 8 looks like
title: A model comparison for Rolling Ledger
alt: A sample comparison table for Rolling Ledger. Helium answered the three skeptical customer questions fast and plainly but gave a generic answer on pricing. Neon tied its answers to the profile, such as food truck receipts and seasonal cash flow, but ran longer. The pick for this job is Helium, with Neon for pricing or contract questions. Your own results will differ.
columns: Model | Did well | Got wrong | Use for
rows:
  - Helium | Fast, plain answers | Generic on pricing | Default
  - Neon | Tied to food truck receipts | Ran long | Pricing, contracts
takeaway: Start on Helium. Step up when the answer is thin.
source: Exercise 1, sample result
:::

