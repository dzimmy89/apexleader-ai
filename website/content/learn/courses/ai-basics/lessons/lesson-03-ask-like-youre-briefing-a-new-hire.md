---
module: 1
lesson_number: 3
course: ai-basics
template: v3
checked: 2026-12
needs: ai-basics/2
pairs: claude-for-founders/1
---

# Lesson 3: Ask Like You're Briefing a New Hire

:::key-concept
A good request has four parts: the job, the background, an example and the shape you want back. Give all four and the first answer is close. Leave them out and you get something bland that could be for any business.
:::

:::figure
id: map
kind: lessonmap
eyebrow: AI Basics · Lesson 3 of 8 · free
title: From bland answers to drafts that sound like you
alt: You start with one-line requests and bland answers. The lesson teaches four parts of a good request, which are the job, the background, an example and the shape. You finish with a request you can reuse and a draft that sounds like your business.
start:
  title: One-line requests
  text: '"Write a quote email." The answer could be for anyone.'
steps:
  - title: Say the job
    text: What you want, and who it is for
  - title: Give the background
    text: Your business, your customer, your prices
  - title: Show an example and the shape
    text: One you wrote before, and how long it should be
end:
  big: A request you can reuse
  text: Save it. Change the details each time.
source: AI Basics, Lesson 3
note: Free course
:::

## What you'll be able to do

- Write a request with four parts
- Get a draft that sounds like you, not like a robot
- Fix a weak answer without starting over
- Save a good request to use again

## Before you start

You need the Claude account from Lesson 2 and about 10 minutes. It helps to have one email or text you sent a customer and were happy with. The free plan is enough.

## Why short requests get bland answers

Picture a new helper on day one. You say "write a quote email" and walk off. They don't know the customer, the job or your prices. So they write something safe and empty.

The tool is the same. It is not being lazy. It just has nothing to go on.

## The four parts

Brief it the way you would brief a person.

1. **The job.** What you want, and who will read it.
2. **The background.** The facts it can't know: your business, this customer, the price, the date.
3. **An example.** One message you wrote before that sounds like you.
4. **The shape.** How long, and in what form. A text, an email, a list.

:::figure
id: four-parts
kind: annotated
eyebrow: The four parts
title: One request, with each part marked
alt: A request for a follow-up email. The first line gives the job. The next lines give the background, which is the customer, the work and the price. Then comes an example of the owner's own writing. The last line gives the shape, which is under 120 words with one clear next step.
file: request
code: |
  Write a follow-up email to a customer who got my quote last week. [1]
  I run Rolling Ledger. We do monthly books for food trucks.
  The customer is Dana, who owns one taco truck.
  The quote was $149 a month. She has not replied. [2]
  Here is how I normally write, so match it:
  "Hi Sam, quick note to say your March books are done." [3]
  Keep it under 120 words. End with one clear next step. [4]
notes:
  - title: The job
    text: What you want and who reads it.
  - title: The background
    text: Facts it can't guess. Names, the price, what happened.
  - title: An example
    text: A line or two you really wrote. It copies your tone.
  - title: The shape
    text: Length and form. This stops the long, stiff answers.
source: AI Basics, Lesson 3
:::

A contractor would write the same four parts with different facts: a quote for a 400 square foot paver patio, sent last Tuesday, no reply yet.

## Try it

1. Open Claude and start a **new chat**.
2. Type the job in one sentence.
3. Add three or four lines of background. Use real facts.
4. Paste in a message you wrote before. Say "match this tone".
5. Say how long it should be.
6. Press Enter.

You should see a draft that uses your facts and sounds close to you.

## Fix it without starting over

The first draft is rarely perfect. Stay in the same chat and say what to change, in plain words.

- "Too long. Cut it in half."
- "Don't say 'I hope this finds you well'."
- "Add that the price is good until the end of the month."
- "Give me two more versions, one more direct."

Each time, it keeps what you told it before and changes only what you asked.

:::try-it
Take the starred job from Lesson 1. Write the four parts for it. Send it. Then ask for one change.
:::

## Save the good ones

When a request works, keep it. Put it in a note on your phone or a document called "My AI requests". Next time, paste it in and change the name, the price and the date.

After a month you will have five or six. That small list is worth more than any tips you read online, because it is about your business.

## If it goes wrong

- **The answer is still bland.** You left out the background. Add three real facts and send it again.
- **It sounds nothing like me.** Paste in two messages you wrote. Say "copy this tone, these are mine".
- **It made up a detail.** It filled a gap. Tell it the real fact, and add "if you don't know something, ask me".
- **It is far too long.** Give a number. "Under 80 words" works better than "short".

:::checkpoint
Q: Your draft comes back polite but empty, with no price and no customer name. Which part did you leave out?
- [ ] The shape
- [x] The background
- [ ] The example
Why: Names, prices and what happened are background. The tool can't guess them, so it writes around the gap.
:::

:::takeaways
- Give four parts: the job, the background, an example, the shape
- Background is the part people skip, and the part that matters most
- Fix a draft by saying what to change, in the same chat
- Save requests that work and reuse them
:::
