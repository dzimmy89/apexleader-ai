---
module: 1
lesson_number: 2
course: validate-the-idea
template: v3
checked: 2026-12
needs: validate-the-idea/1
pairs: google-gemini/3, ai-sales/4
---

# Lesson 2: Customer Interviews an AI Helps You Run

:::key-concept
Customer interviews tell you what research cannot. You learn how people really handle the problem today and what they have already paid to fix it. AI helps with everything around the talk: finding people, writing questions, turning the call into text and spotting patterns. The talk itself stays human.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Validate the Idea · Lesson 2 of 4
title: From polite yeses to evidence about real behavior
alt: Friends and strangers are polite, so asking whether they'd use your idea gets yeses that never buy. The lesson finds 8 to 10 people who have the problem now, writes a Mom Test script about past behavior, records with consent and synthesizes transcripts with AI, then scores each risky assumption as supported, mixed or not supported. AI does the prep and analysis, the conversation stays human.
start:
  title: Polite yeses
  text: '"I''d definitely use it!"'
steps:
  - title: Find 8 to 10 people
    text: Who have the problem now
  - title: A Mom Test script
    text: Past behavior, not opinions
  - title: Synthesize with AI
    text: Then read the quotes
end:
  big: Scored
  text: Each assumption supported, mixed or not supported.
source: Validate the Idea, Lesson 2
:::

## What you'll be able to do

- Find 8 to 10 people to interview without paying for leads or spamming anyone
- Write questions that get facts, not compliments
- Record calls with permission, then sum them up with AI
- Decide whether your riskiest beliefs held up

## Before you start

You need:

- Your top three risky beliefs from Lesson 1
- A way to record a call: Google Meet, Zoom or your phone's recorder
- About a week to fit in the calls. Each one takes 20 minutes.

## Why this matters

Friends and strangers are polite. Ask "Would you use this?" and most will say yes, then never buy.

Rob Fitzpatrick's book The Mom Test is built on that problem. People lie to be nice. So you ask about what they did in the past, not about your idea.

Ten good interviews can save months of building the wrong thing. AI makes the prep and the review fast enough to do them in a week.

## Step 1: Find the right people

You want people who have the problem now. For Rolling Ledger, that is owners of small food trucks who do their own books.

Where to look:

- **Your own circle.** Ask friends: "Do you know anyone who owns a food truck?" A warm introduction gets the most yeses.
- **Groups.** Trade Facebook groups, Reddit, trade associations and local business groups. Read the rules first. Many ban promotion. Ask to learn, not to sell.
- **Walk in.** For local businesses, a short visit at a quiet time works well.
- **LinkedIn and email.** Short, specific, no pitch.

:::figure
id: find
kind: cards
eyebrow: Find the right people
title: Four places to find people who have the problem now
alt: Four places to find interviewees. Your own network, asking friends whether they know a food truck owner, gets the most yeses. Communities like Facebook groups, subreddits and trade associations work if you read the rules and ask to learn, not sell. Walking in at a quiet time works surprisingly well. And short, specific LinkedIn or email messages with no pitch.
items:
  - title: Your network
    tag: Most yeses
    text: '"Do you know anyone who owns a food truck?"'
    icon: users
    key: true
  - title: Communities
    tag: Read the rules
    text: Groups, subreddits, associations. Ask to learn.
    icon: messages-square
  - title: Walk in
    text: A short visit at a quiet time.
    icon: store
  - title: LinkedIn and email
    text: Short, specific, no pitch.
    icon: mail
source: Lesson 2, Find the right people
:::

1. Paste this into your AI assistant, changed to fit your customer:

```text
Write a 70-word message to a food truck owner asking for a 20-minute call.
I'm researching how small food truck owners handle bookkeeping. I'm not selling anything on this call.
Offer a $25 gift card or a summary of what I learn from other food truck owners.
Plain, friendly, no hype, no exclamation marks.
```

2. Edit the message so it sounds like you.
3. Send it yourself, one person at a time.

Aim for 8 to 10 calls. Patterns usually show by call five or six.

## Step 2: Write questions that pass The Mom Test

The book has three main rules.

1. **Talk about their life, not your idea.** Do not pitch until the end, if at all.
2. **Ask about real past events, not guesses about the future.** "When did you last..." beats "Would you ever..."
3. **Talk less. Listen more.**

Ask the AI to draft the questions and then to check its own work.

1. Paste this:

```text
Write a 20-minute customer interview script for owners of small food trucks.
Goal: learn how they handle bookkeeping today, what it costs them in time and money, and what they've tried.
Follow The Mom Test: ask about past behavior and specifics, never ask if they'd buy or like my idea, don't mention my product.
Include: a 1-sentence opener, 8 to 10 questions, follow-up probes, and a closing ask for intros to other food truck owners.
Then list any question you wrote that a strict Mom Test reviewer would reject, and fix it.
```

You should get an opener, 8 to 10 questions and a closing ask.

2. Read each question. Remove any that mentions your idea.

Good questions look like this:

- "Walk me through the last time you did your books. When was it? How long did it take?"
- "What did you do about it last tax season?"
- "Have you ever paid someone or bought software to help? What happened?"
- "What is the most annoying part? Why?"

Bad questions sound like "Would you pay $200 a month for this?" or "Do you think this is a good idea?"

:::figure
id: momtest
kind: compare
eyebrow: Write a script that passes The Mom Test
title: Questions that get compliments, and questions that get facts
alt: Questions about the future or your idea, like would you pay 200 dollars a month for this, or do you think this is a good idea, get compliments. Questions about specific past behavior get facts, like walk me through the last time you did your books, what did you do about it last tax season, and have you ever paid someone or bought software to help.
before:
  label: Gets compliments
  title: Opinions about the future
  items:
    - '"Would you pay $200 a month for this?"'
    - '"Do you think this is a good idea?"'
after:
  label: Gets facts
  title: Specifics from the past
  items:
    - '"Walk me through the last time you did your books."'
    - '"What did you do last tax season?"'
    - '"Have you ever paid someone to help?"'
takeaway: Compliments are not data. Commitments are.
source: Lesson 2, The Mom Test, Rob Fitzpatrick
:::

At the end of a good call, ask for a small **commitment**. That could be an introduction to another owner, a second call or a yes to seeing your offer when it is ready. Compliments are not proof. Commitments are.

:::figure
id: signal
kind: bars
eyebrow: Compliments are not data
title: How much each answer is worth as evidence
alt: Not all interview answers count the same. A compliment like that sounds great counts for almost nothing. A promise about the future, like I'd definitely use it, counts for little. A story about past behavior, like how long their books took last quarter, is real evidence. A commitment, such as an intro, a follow-up call or permission to send the offer, is the strongest signal.
unit: evidence weight
items:
  - label: '"That sounds great"'
    value: 1
    display: Noise
    tone: muted
  - label: '"I''d definitely use it"'
    value: 1
    display: Noise
    tone: muted
  - label: A story about the last time
    value: 3
    display: Evidence
  - label: An intro or follow-up call
    value: 4
    display: Commitment
    tone: ok
source: Lesson 2, The Mom Test
:::

## Step 3: Record the call, with permission

Record the call so you can listen, not scribble.

1. Start every call with: "Is it OK if I record so I can focus on listening? Only I will hear it."
2. If they say yes, start recording.

- **Video calls.** Google Meet can take notes with Gemini on some Google plans. Zoom has a similar feature. Check what your plan includes.
- **Phone or in person.** Use your phone's recorder. Afterward, use a tool that turns speech into text.

3. Right after each call, spend five minutes writing the three things that surprised you. Memory fades fast.

You should have a text file for each call and three notes of your own.

Recording laws differ by place. Some US states need everyone on the call to agree. This is general information, not legal advice.

:::figure
id: record
kind: flow
eyebrow: Record, transcribe and take notes
title: From a call to a transcript you can use
alt: Ask for consent every time, saying you'd like to record so you can focus on listening and only you will hear it, since some US states require everyone's consent. Record with Meet notes, Zoom or your phone. Get the transcript. Right after the call, spend five minutes writing the three things that surprised you, before your memory fades.
steps:
  - title: Ask first, every time
    text: Some states need everyone's consent
    icon: mic
    who: you
  - title: Record the call
    text: Meet, Zoom or your phone
    icon: video
    who: tool
  - title: Get the transcript
    icon: file-text
    who: tool
  - title: Three surprises
    text: Within five minutes
    icon: pen-line
    who: you
source: Lesson 2, Record, transcribe and take notes
:::

## Step 4: Sum up with AI, then read the quotes yourself

1. Remove last names and anything private from each text file.
2. Put all the files in one place. Gemini Notebook, once called NotebookLM, works well because it shows the passage each answer came from. One long chat also works.
3. Paste this:

```text
These are transcripts of interviews with small food truck owners about bookkeeping.
1. For each interview: how they do bookkeeping now, time spent, money spent, tools used, biggest pain in their own words.
2. Across all interviews: the top 3 pains, how many people mentioned each, with a short quote for each.
3. Evidence for and against each of these assumptions: [paste your top 3 risky assumptions].
4. Anyone who already pays for a solution or has tried to: what and how much.
Only use what's in the transcripts. Quote, don't paraphrase, when it matters.
```

You should get the top three pains, each with a count and a quote.

4. Find each quote in the original file and read around it. AI summaries smooth over words like "maybe" and "I guess". Those words matter.

## Step 5: Score your beliefs

1. Score each risky belief: **supported**, **mixed** or **not supported**.
2. Add the scores and the best quotes to your Validated Offer Doc.

If your biggest belief is not supported, that is not failure. It is the cheapest change of direction you will ever make.

:::figure
id: score
kind: table
eyebrow: Synthesize, then score
title: Scoring Rolling Ledger's assumptions after ten calls
alt: A sample scoring after ten Rolling Ledger interviews. Painful enough to pay someone is supported, with seven of ten describing midnight bookkeeping. No relative already doing it is mixed, with three of ten having a spouse or cousin help. Paying general bookkeeper rates is not supported yet, with two of ten having paid anyone. Your scores come from your own transcripts.
columns: Assumption | Evidence | Score
rows:
  - Painful enough to pay | 7 of 10 describe midnight books | pass
  - No relative already doing it | 3 of 10 have family help | maybe
  - Will pay bookkeeper rates | 2 of 10 have paid anyone | fail
takeaway: An unsupported assumption isn't failure. It's the cheapest pivot you'll make.
source: Lesson 2, sample synthesis
:::

:::try-it
Write your three worst interview questions, the ones you would ask without thinking. Paste them into an AI chat and ask: "Rewrite these to pass The Mom Test: past behavior, specifics, no mention of my idea."
:::

:::warning
Ask before you record. Store the text files in an account you control. Remove last names and private details before you paste anything into an AI tool. Send your own messages. Never let AI message strangers for you without your review.
:::

## If it goes wrong

- **Nobody replies.** Ask for introductions. Shorten your message and make it about them.
- **Everyone says your idea is great.** You pitched. Go back to questions about the last time they had the problem.
- **Someone says no to recording.** Take notes by hand. Write up the call straight after.
- **The AI summary sounds too sure.** Ask it to quote the exact words, then check them in the file.

:::checkpoint
Q: An interviewee says, "That sounds great, I'd definitely use it!" How should you record that?
- [ ] Strong evidence of demand; count them as a likely customer
- [x] A compliment, not data; look for past behavior or a commitment like an intro or follow-up
- [ ] A reason to stop interviewing and start building
Why: The Mom Test treats compliments and future promises as unreliable. Past spending, effort and commitments are the real signals.
:::

:::takeaways
- Interview people who have the problem now. Aim for 8 to 10.
- Ask about real past events. Never ask "would you buy this?"
- Record with permission. Sum up with AI. Then check the quotes yourself.
- Score each risky belief as supported, mixed or not supported.
:::

## Go deeper

- [Use Deep Research in Gemini Apps](https://support.google.com/gemini/answer/15719111?hl=en&co=GENIE.Platform%3DDesktop) - add notebooks and files as research sources
- [NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) - Google's notebook that cites your files
- [Add or discover new sources for your notebook](https://support.google.com/gemininotebook/answer/16215270) - how to load call text into a notebook
