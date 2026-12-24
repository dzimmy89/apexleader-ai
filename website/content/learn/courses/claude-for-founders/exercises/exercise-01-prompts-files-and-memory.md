---
module: 1
lesson_number: 1
course: claude-for-founders
template: v3
---

# Exercise 1: Write Your Founder Brief and Train Claude's Memory

:::key-concept
At the end you have three things. A one-page founder brief you can reuse. A first email to a customer, written from that brief. And a memory in Claude that holds your business facts, which you have checked yourself.
:::

**Time:** 25 minutes · **You'll need:** A Claude account (Free is fine), one business file such as a price list or notes · **Builds on:** Lesson 1

:::figure
id: start
kind: compare
eyebrow: Exercise 1 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with a Claude account that knows nothing about your business. You finish with a saved founder brief under 200 words, a cold email draft with no invented facts, memory topics you checked and pruned yourself, and a clear sense of how an incognito chat differs from a normal one.
before:
  label: Where you start
  title: Claude knows nothing about you
  items:
    - A Claude account, Free is fine
    - One business file, such as a price list
after:
  label: What you'll have
  title: A brief, an email, a clean memory
  items:
    - A saved founder brief under 200 words
    - A cold email with no invented facts
    - Memory topics you checked yourself
source: Exercise 1
:::

## Warm-up

:::checkpoint
Q: Which prompt will get the most useful first draft?
- [ ] "Write me a marketing email."
- [x] A prompt that names the role, your customer and offer, the task, and the length and tone you want
- [ ] A very long prompt that lists every idea you have ever had about the business
Why: A brief with role, context, task and output gives Claude what it needs without burying the task in noise.
:::

## Steps

1. **Pick your business.** Use your own. If you do not have one yet, use the sample: Rolling Ledger, monthly bookkeeping for food trucks.

2. **Get interviewed.** Open a new chat in Claude and paste this:

```text
I'm a solo founder. Interview me to write a one-page FOUNDER BRIEF I can reuse
at the start of important chats. Ask me one question at a time, up to 8 questions,
covering: business, customer, offer, pricing model, voice, goals this quarter,
and rules you must never break. Then write the brief in under 200 words using
short labeled lines.
```

3. **Answer the questions.** Short answers are fine.

   You should see a brief of under 200 words in short labeled lines.

4. **Ask for one fix.** Type: "Tighten the customer line so it names a specific type of owner and a specific pain."

5. **Save the brief.** Put it in a note or a document called `founder-brief.md`, where you can find it again.

6. **Write an email from it.** Attach one real file, such as a price list or call notes. Then send:

```text
Using my founder brief above and the attached file, write a first-touch cold email
to my ideal customer. Under 120 words, one call to action, two subject lines.
Then list any facts you assumed that are not in the brief or file.
```

   You should see a short email, two subject lines and a list of facts Claude assumed.

7. **Fix the assumptions.** Reply with the correct facts. Keep the final email.

8. **Tell Claude what to remember:**

```text
Please remember these facts about my business for future chats: [paste the
Business, Customer, Offer and Voice lines from the brief].
```

9. **Check the memory.** Open Settings > Memory and look under Topics. Fix anything wrong. Delete anything stale or personal.

   You should see your business facts listed.

10. **Compare two chats.** Start an incognito chat (the ghost icon) and ask "What do you know about my business?" Then ask the same in a normal new chat.

    You should see that the incognito chat knows nothing and the normal chat knows your facts.

:::figure
id: route
kind: flow
eyebrow: Exercise 1 · route map
title: Your 25 minutes, step by step
alt: Eight minutes for Claude to interview you and write the founder brief, two to tighten and save it, five to write a cold email from the brief and a real file, three to fix the facts Claude assumed, four to tell Claude what to remember and check Settings, Memory, and three to compare an incognito chat with a normal one.
steps:
  - title: Get interviewed
    text: Up to 8 questions, then the brief
    time: 8 min
    who: you
  - title: Tighten and save
    text: A specific owner, a specific pain
    time: 2 min
  - title: Email from brief and file
    text: Plus a list of assumed facts
    time: 5 min
  - title: Fix the assumptions
    text: Reply with the correct facts
    time: 3 min
    who: you
  - title: Remember, then check
    text: Settings, Memory, Topics
    time: 4 min
    who: you
  - title: Incognito vs normal
    text: Ask both what they know
    time: 3 min
source: Exercise 1, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The brief is too long.** Say "Cut it to 150 words and keep the labels."
- **Memory shows nothing.** Check that memory is switched on in Settings. Then repeat step 8.
- **The email invents a fact.** Tell Claude the true fact, or say "Remove anything not in the brief or the file."

## Done when

- [ ] You have a saved founder brief under 200 words
- [ ] You have an email draft with no invented facts
- [ ] Settings > Memory shows your business facts and nothing you did not want saved
- [ ] You have seen how an incognito chat differs from a normal chat

:::coached
**For 1-on-1 coaching clients.** Do this on your real business, and push it further:

1. Write two versions of the founder brief: one for your current customer and one for the customer you want in 12 months.
2. Generate three cold emails from each brief and pick the one you would actually send.
3. Upload a real sales or pipeline export (personal data removed) and have Claude produce a one-page "where my revenue comes from" summary.

**Bring to your session:** both briefs, your chosen email, the revenue summary, and a screenshot of your Memory topics.

**Your coach will:**
- Pressure-test your customer definition and offer wording
- Review your memory entries and prune anything that will steer Claude wrong
- Help you pick which brief to run with this quarter
:::

:::figure
id: result
kind: compare
eyebrow: What step 9 shows
title: The same question, two kinds of chat
alt: After the exercise, ask both chats what Claude knows about your business. The incognito chat knows nothing, because it reads and writes no memory. A normal new chat lists the Business, Customer, Offer and Voice lines you asked it to remember, for Rolling Ledger monthly bookkeeping for food trucks with a flat fee and a plain voice.
before:
  label: Incognito chat
  title: '"I don''t have any information about your business."'
  items:
    - Reads no memory, saves nothing
    - Right for personal or one-off questions
after:
  label: Normal new chat
  title: Your four remembered lines
  items:
    - Monthly bookkeeping for independent food trucks
    - Owner-operators who hate paperwork
    - Flat monthly fee, a one-page profit report
    - Plain, warm, short sentences
source: Exercise 1, step 9
note: Rolling Ledger example
:::

A patio builder's brief might name the customer as "homeowners in two named neighbourhoods who want a paver patio before summer".
