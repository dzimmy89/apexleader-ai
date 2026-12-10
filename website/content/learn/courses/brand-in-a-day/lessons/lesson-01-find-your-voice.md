---
module: 1
lesson_number: 1
course: brand-in-a-day
template: v3
checked: 2026-12
needs: claude-for-founders/1
pairs: ai-marketing/1, claude-for-founders/2
---

# Lesson 1: Find Your Voice

:::key-concept
Your brand voice is a short set of rules for how your business sounds. It says who you are, who you are not, the words you use and the words you never use. Claude can help you find it in your own writing and your customers' words. You choose it. Once it is written down, every AI tool you use can write like you.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Brand in a Day · Lesson 1 of 3
title: From generic AI polish to a voice every agent can copy
alt: Without a voice guide, every agent writing for you defaults to the same polished, generic AI tone, and your business sounds like everyone else's. The lesson gathers your own writing and your customers' words, has Claude find the pattern without inventing, writes a one-page voice guide with this-not-that traits and word lists, and tests it by rewriting real copy.
start:
  title: Generic polish
  text: Every agent sounds the same.
steps:
  - title: Gather raw material
    text: Your words, theirs, anti-examples
  - title: Claude finds the pattern
    text: Analyze, don't invent
  - title: A one-page guide
    text: Then test it on real copy
end:
  big: Your voice
  text: One page every agent reads before it writes.
source: Brand in a Day, Lesson 1
:::

## What you'll be able to do

- Collect the raw material that shows your natural voice
- Use Claude to turn it into three or four voice traits, each with a "this, not that"
- Write a one-page voice guide with a word list and a before and after
- Test the guide by having Claude rewrite real copy

## Before you start

You need:

- A Claude account. The free plan works.
- A few emails or messages you have written about your business
- A few things customers have said, if you have them
- About an hour

No business yet? Use the course sample: Rolling Ledger, monthly bookkeeping for independent food truck owners.

## Why this matters

Soon AI will draft your web page, emails, social posts and proposals.

Without a voice guide, each draft comes out in the same polished, bland AI style. Your business sounds like everyone else's, and customers notice.

A one-page guide fixes that. It is the cheapest brand work you will ever do.

## Voice and tone

**Voice** is your personality. It does not change. **Tone** is how that personality adjusts to the moment.

A friendly, plain-spoken bookkeeper stays friendly and plain-spoken. She sounds lighter on Instagram and more careful in an email about a late invoice.

| | Voice (constant) | Tone (shifts by moment) |
|---|---|---|
| Example | Plain-spoken, warm, practical | Upbeat in a welcome email; calm and direct in a tax deadline reminder |
| Where it lives | Top of your voice guide | A short "tone by situation" table |

:::figure
id: voicetone
kind: compare
eyebrow: Voice versus tone
title: The personality stays, the moment changes
alt: Voice is your personality and doesn't change, such as plain-spoken, warm and practical, and it sits at the top of your voice guide. Tone is how that personality adjusts to the moment, upbeat in a welcome email, calm and direct in a tax deadline reminder, lighter on Instagram. It lives in a short tone by situation table.
before:
  label: Tone, shifts
  title: How it adjusts
  items:
    - Upbeat in a welcome email
    - Calm and direct before a tax deadline
    - Lighter on Instagram
after:
  label: Voice, constant
  title: Who you are
  items:
    - Plain-spoken
    - Warm
    - Practical
source: Lesson 1, Voice versus tone
:::

## Step 1: Gather your raw material

Your voice already exists. It is in how you talk about your business and how your customers talk about their problem.

1. Open a blank document.
2. Paste in **your own words**: three to five emails or messages you are proud of, and how you would explain your business to a friend.
3. Paste in **your customers' words**: things they said on calls, reviews of competitors and posts from groups where your customers talk.
4. Paste in two or three **examples you dislike** from your market.
5. Remove names, emails and phone numbers.

You should have one document with three piles.

Customer words are the most useful part. "I do my books at 11pm after I hose down the truck" tells you more about how to sound than any adjective.

:::figure
id: raw
kind: cards
eyebrow: Step 1 · Gather your raw material
title: Three piles that reveal your voice
alt: Collect three piles in one document. Your own words, three to five emails you're proud of, a voice memo explaining your business, your LinkedIn about section. Your customers' words, interview quotes, competitor reviews and community posts, the most valuable pile. And two or three anti-examples from your market that make you cringe. Remove names and private details first.
items:
  - title: Your own words
    text: Proud emails, a voice memo, your about section.
    icon: pen-line
  - title: Your customers' words
    tag: Most valuable
    text: '"I do my books at 11pm after I hose down the truck."'
    icon: quote
    key: true
  - title: Anti-examples
    text: Two or three that make you cringe.
    icon: thumbs-down
takeaway: Keep the quote, drop the identity.
source: Lesson 1, Step 1
:::

:::warning
Remove names, emails, phone numbers and anything private before you paste customer messages into any AI tool. Keep the quote. Drop the person. If a customer told you something in confidence, leave it out.
:::

## Step 2: Have Claude find the pattern

1. Open Claude and start a new chat.
2. Attach your document.
3. Paste this:

```text
Attached: samples of my own writing, customer quotes, and writing I dislike.
My business: [one sentence].

1. Describe how I naturally write: sentence length, formality, humor, the words I reach for.
2. Describe how my customers talk about their problem: the exact phrases they repeat.
3. Describe what I dislike in the anti-examples.
4. Propose three or four voice traits for my business. For each give:
   the trait, what it means in one line, "this, not that" (e.g. "plain, not dumbed down"),
   and one example sentence.
Base everything on the material. Quote it. Don't flatter me.
```

You should see three or four traits, each with a "this, not that" and an example sentence.

4. Push back. Cut any trait that every business claims, such as "professional" or "innovative".
5. Keep the traits a competitor could not copy without sounding odd.

:::figure
id: traits
kind: compare
eyebrow: Step 2 · Push back on the draft
title: Traits every business claims, and traits that are yours
alt: Cut traits every business claims, like professional, innovative and customer-focused, because they don't change what an agent writes. Keep this-not-that traits a competitor's copywriter couldn't use, like plain, not dumbed down, warm, not cute, practical, not preachy, and honest, not hyped. Each gives a rule an agent can follow and you can check.
before:
  label: Cut
  title: What everyone says
  items:
    - Professional
    - Innovative
    - Customer-focused
after:
  label: Keep
  title: This, not that
  items:
    - Plain, not dumbed down
    - Warm, not cute
    - Practical, not preachy
    - Honest, not hyped
source: Lesson 1, Step 2
:::

## Step 3: Write the one-page voice guide

A guide that gets followed is short and concrete.

1. Open a new document called "Voice guide".
2. Copy this structure and replace the sample with your own traits and words:

```text
# Rolling Ledger voice guide

## Who we sound like
A sharp friend who happens to be good with numbers. We talk like food truck owners talk.

## Traits
- Plain, not dumbed down. Short sentences. Explain any money term in five words or fewer.
- Warm, not cute. We like a good taco. We don't do food puns in serious moments.
- Practical, not preachy. Every message ends with one clear next step.
- Honest, not hyped. No "revolutionary," no guarantees about taxes, no fake urgency.

## Words we use / words we avoid
Use: books, receipts, money in, money out, your truck, slow season
Avoid: leverage, synergy, solutions, seamless, game-changer, "financial wellness"

## Tone by situation
- Social posts: lighter, one idea, can be funny
- Sales emails: direct, short, one question
- Reminders and deadlines: calm, specific dates, no exclamation marks
- Bad news (errors, price changes): own it first, then fix

## Before and after
Before: "Our innovative platform seamlessly streamlines your financial workflows."
After: "Send us your receipts. We'll send you your numbers by the 5th."

## Rules for AI writers
- Use American spelling. No em dashes. No emoji in emails.
- Never invent customer quotes, numbers, prices or results.
- When unsure about a claim, write [CHECK] and flag it.
```

You should have a guide that fits on one page.

If it grows past a page, you and the AI will both stop reading it closely.

:::figure
id: guide
kind: annotated
eyebrow: Step 3 · The one-page voice guide
title: Rolling Ledger's guide, the parts that do the work
alt: Rolling Ledger's voice guide names who it sounds like, a sharp friend who's good with numbers. Its traits are this-not-that rules, such as plain, not dumbed down, explaining money terms in five words or fewer. It lists words to use, books and receipts, and words to avoid, leverage and seamless. A before and after shows the change. Rules for AI writers ban invented quotes and numbers.
lang: text
code: |
  Who we sound like: a sharp friend who's good with numbers. [1]
  Plain, not dumbed down. Money terms in five words or fewer. [2]
  Use: books, receipts. Avoid: leverage, seamless, solutions. [3]
  After: "Send us your receipts. We'll send your numbers by the 5th." [4]
  Never invent customer quotes, numbers, prices or results. [5]
notes:
  - title: A person, not an adjective
    text: Easier to imitate than a list.
  - title: Trait plus a rule
    text: Something an agent can check.
  - title: Word lists
    text: From customer calls, updated monthly.
  - title: Before and after
    text: The fastest way to show the voice.
  - title: Rules for AI writers
    text: Unknowns get a [CHECK].
source: Lesson 1, Step 3
:::

## Step 4: Test it on real copy

A guide is only good if it changes what gets written.

1. Start a fresh chat in Claude.
2. Attach your voice guide and two pieces of your own copy.
3. Paste this:

```text
Here is my voice guide [attach]. Rewrite each of these three pieces in this voice:
1. My landing page hero (attached)
2. This cold email I sent last month (attached)
3. A 40-word Instagram caption announcing that we now do quarterly tax estimates.
After each, list which rules in the guide you applied and any you weren't sure how to apply.
```

You should see three rewrites, each with the rules Claude used.

4. Read the results aloud. Do they sound like you on a good day?
5. Where Claude was unsure, the guide is vague. Tighten that line and run it again.

Two rounds is usually enough.

:::figure
id: test
kind: loop
eyebrow: Step 4 · Test it on real copy
title: Rewrite, read aloud, tighten
alt: Test the guide in a fresh chat. Claude rewrites your landing page hero, an old cold email and a new caption in the voice, then lists which rules it applied and where it was unsure. Read the results aloud. Wherever Claude was unsure, the guide is vague, so tighten that line and run it again. Two rounds is usually enough.
steps:
  - title: Claude rewrites real copy
    icon: pen-line
  - title: It lists rules it was unsure of
    icon: circle-question-mark
  - title: You read it aloud
    icon: volume-2
  - title: Tighten the vague line
    icon: wrench
center: Two rounds
source: Lesson 1, Step 4
:::

## Keep it steady

Voice drifts when you are busy. Three habits help.

- **One home for the guide.** Keep one file. Lesson 3 shows how to make every AI tool read it.
- **Add fresh customer words each month.** New phrases from calls and emails go into the word list.
- **You approve what goes out.** AI drafts in your voice. You click send. A good guide makes your review faster. It does not replace it.

:::try-it
Open Claude and paste two emails you have written. Ask: "Describe my writing voice in three traits, each as 'this, not that', using quotes from these emails as evidence." Notice which trait surprises you.
:::

## If it goes wrong

- **The traits sound like any business.** Ask Claude to quote the exact line each trait came from. Cut traits with no quote.
- **The rewrites still sound like AI.** Add more words to your avoid list, and one more before and after.
- **You have no customer quotes yet.** Use competitor reviews for now. Add real quotes after your first calls.
- **The guide runs to two pages.** Cut the traits to three. Keep the word lists.

:::checkpoint
Q: Claude proposes the trait "Professional and innovative." What should you do with it?
- [ ] Keep it, because every business should sound professional
- [x] Replace it with a specific "this, not that" trait drawn from your own and your customers' words
- [ ] Add more adjectives so it's clearer
Why: Generic traits don't change what an agent writes. A specific contrast like "plain, not dumbed down" gives a clear rule an agent can follow and you can check.
:::

:::takeaways
- Voice stays the same. Tone shifts with the moment. Write both down.
- Find your voice in your own writing and your customers' words. Claude sorts it. It does not invent it.
- Keep the guide to one page: traits, words to use and avoid, a before and after, and rules for AI.
- Test it on real copy. Tighten anything Claude was unsure about.
:::

## Go deeper

- [What are Projects? (Claude Help Center)](https://support.claude.com/en/articles/9519177) - keep files and standing instructions in one place
- [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) - why short, specific instructions get followed, which applies to voice guides too
- [Using skills in Claude](https://support.claude.com/en/articles/12512180) - how to package a voice guide so Claude applies it without being asked
