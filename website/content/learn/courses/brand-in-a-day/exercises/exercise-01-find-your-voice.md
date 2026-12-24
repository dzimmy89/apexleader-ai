---
module: 1
lesson_number: 1
course: brand-in-a-day
template: v3
---

# Exercise 1: Write Your One-Page Voice Guide

:::key-concept
At the end you have a one-page voice guide saved as `voice-guide.md`. It tells any AI helper how your business sounds, with rules and examples taken from your own writing and your customers' words. It is the first file in your brand kit.
:::

**Time:** 35 minutes · **You'll need:** a Claude account (free works; a Project is best), 3 to 5 samples of your own writing, customer quotes or competitor reviews, the words on your website if you have one · **Builds on:** Lesson 1

## Warm-up

:::checkpoint
Q: Which is a usable voice trait for an agent?
- [ ] Friendly
- [ ] Best-in-class and customer-centric
- [x] Plain, not dumbed down: short sentences, and any money term explained in five words or fewer
Why: A trait with a contrast and a concrete rule tells an agent exactly what to do and lets you check the result.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a few emails you like, some customer quotes and competitor copy you dislike. You finish with brand/voice-guide.md on one page, three or four this-not-that traits with examples, a use-word list with at least five real customer phrases, rules for AI writers, and a test rewrite that sounds like you on a good day.
before:
  label: Where you start
  title: Scattered writing
  items:
    - Emails you're proud of
    - Customer quotes, competitor copy
after:
  label: What you'll have
  title: brand/voice-guide.md
  items:
    - 3 or 4 this-not-that traits
    - 5+ customer phrases to use
    - Rules for AI writers
    - A rewrite that sounds like you
source: Exercise 1
:::

1. **Set up your workspace.** In Claude, create a Project called "[Business] brand desk", or use the one from earlier courses. Make a folder on your computer called `brand`.

2. **Gather raw material.** Take 10 minutes. Into one document, paste:
    - 3 to 5 pieces of your own writing that you like, such as emails or posts
    - 5 to 15 customer quotes about their problem, with names and contact details removed
    - 2 or 3 pieces of writing in your market that you dislike

    No business yet? Use Rolling Ledger. Search food truck owner forums or competitor reviews for real wording.

3. **Find the pattern.** Upload the document to the Project and paste:

    ```text
    Attached: my writing, customer quotes, and writing I dislike. My business: [one sentence].
    1. Describe how I naturally write, quoting examples.
    2. List the exact phrases customers repeat about their problem.
    3. Describe what I dislike in the anti-examples.
    4. Propose 3 or 4 voice traits. For each: the trait, one-line meaning,
       "this, not that," and one example sentence.
    Base everything on the material. Don't flatter me.
    ```

    You should see a list of traits with a quote from your samples for each.

4. **Choose.** Cut any trait that could describe anyone. Edit the rest until each would sound odd coming from a competitor. Keep 3 or 4.

5. **Draft the guide.** Paste:

    ```text
    Write voice-guide.md, under one page, with these sections:
    Who we sound like (one line), Traits (my final traits, each "this, not that"),
    Words we use / words we avoid (pull "use" words from customer quotes),
    Tone by situation (social, sales email, reminders and deadlines, bad news),
    Before and after (three pairs using my real copy),
    Rules for AI writers (American spelling, no em dashes, never invent quotes,
    numbers or prices, mark unknowns [CHECK]).
    ```

    Save it as `brand/voice-guide.md`. Upload it to the Project.

6. **Test it.** In a new chat in the Project, paste:

    ```text
    Using voice-guide.md, rewrite: 1) my landing page hero [paste],
    2) an email I sent recently [paste], 3) a 40-word social caption announcing [news].
    After each, list the rules you applied and any you weren't sure how to apply.
    ```

    Read each result out loud. Tighten every rule Claude was unsure about. Run the test once more.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 35 minutes, step by step
alt: Set up a brand desk Project and a brand folder. Spend 10 minutes gathering your writing, customer quotes and anti-examples, with names removed. Have Claude analyze them and propose traits. Cut generic traits and settle on three or four. Draft the one-page guide and save it. Then test it by rewriting real copy, read aloud, tighten, and test again.
steps:
  - title: Project and folder
    time: 3 min
    who: you
  - title: Gather raw material
    text: Names removed
    time: 10 min
    who: you
  - title: Claude analyzes
    time: 5 min
  - title: Choose 3 or 4 traits
    time: 4 min
    who: you
  - title: Draft the guide
    time: 5 min
  - title: Test, tighten, retest
    time: 8 min
    who: you
source: Exercise 1, steps 1 to 6
note: Times are estimates
:::

## If you get stuck

- **The traits are bland, like "friendly" and "professional".** Ask: "Which of these would a competitor also claim? Replace those."
- **You have no writing samples.** Record yourself explaining your business for two minutes. Paste the text of that.
- **The rewrite does not sound like you.** Add two "say this, not that" pairs to the guide and test again.

## Done when

- [ ] brand/voice-guide.md exists and fits on one page
- [ ] It has 3 or 4 traits, each written as "this, not that" with an example
- [ ] The "use" word list includes at least five phrases taken from real customers
- [ ] It includes rules for AI writers, including never inventing quotes, numbers or prices
- [ ] A test rewrite of your own copy sounds like you on a good day, read aloud

:::figure
id: result
kind: compare
eyebrow: What step 6 shows
title: The same hero line, before and after the guide
alt: Rolling Ledger's landing page hero before the guide read, our innovative platform seamlessly streamlines your financial workflows, generic and full of words the guide bans. After the guide, it reads, send us your receipts and we'll send you your numbers by the 5th, plain and practical with one clear next step. Read it aloud to check it sounds like you.
before:
  label: Before
  title: '"Our innovative platform seamlessly streamlines your financial workflows."'
  items:
    - Innovative, seamlessly, workflows
    - No next step
after:
  label: After
  title: '"Send us your receipts. We''ll send you your numbers by the 5th."'
  items:
    - Customers' words
    - One clear next step
    - A date
source: Exercise 1, Rolling Ledger example
:::

A patio builder's voice rules might be: name the material, name the street or town, and never use a word a customer would not say on site.

:::coached
**For 1-on-1 coaching clients.** Pressure-test the voice with real customers and real situations.

1. Write the same message three ways (one per trait pushed to the extreme) and send them to two customers or prospects with one question: "Which sounds most like someone you'd trust with this?"
2. Add a "Hard moments" section to the guide: how you say no, how you apologize for a mistake, how you announce a price rise. Write one real example of each.
3. Have Claude audit your last ten sent emails or posts against the guide and score each, then fix the guide or your habits where they disagree.

**Bring to your session:** voice-guide.md, the customer feedback, the hard-moment examples and the audit results.

**Your coach will:**
- Read the guide aloud with you and cut anything that isn't really you
- Role-play a difficult customer message so you can hear the voice under pressure
- Agree which rules become hard "never" rules for every agent
:::
